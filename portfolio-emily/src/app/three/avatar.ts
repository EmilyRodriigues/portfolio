import * as THREE from 'three';

/**
 * A bonequinha da Emily em estilo boneca 3D de anime, feita só com código.
 * Cabelo preto longo e liso com risca no meio, olhos grandes castanho-esverdeados,
 * blusa vinho sem manga, colar de florzinha, calça pantalona branca e scarpin preto.
 *
 * O rosto (olhos, sobrancelhas, boca e blush) é desenhado num canvas e aplicado
 * sobre a cabeça, como nas bonecas de anime. Ajuste as cores em AVATAR_CORES.
 */
export const AVATAR_CORES = {
  pele: '#ebb99c',
  peleSombra: '#d79b7d',
  cabelo: '#141012',
  iris: '#8f8448',
  irisEscura: '#3d3320',
  sobrancelha: '#22140f',
  labio: '#d9707e',
  blusa: '#5c1529',
  calca: '#f2eee8',
  sapato: '#0f0c12',
  ouro: '#e8c06a',
};

export interface Pose {
  rootX: number; rootY: number; rootZ: number; rootRy: number;
  hipsY: number; spineRx: number;
  headRx: number; headRy: number; headRz: number;
  lShX: number; lShZ: number; lElX: number; lElZ: number;
  rShX: number; rShZ: number; rElX: number; rElZ: number;
  lHipX: number; lKneeX: number; rHipX: number; rKneeX: number;
  lHipZ: number; rHipZ: number;
  typing: number; wave: number; look: number;
}

export const POSES: Record<string, Partial<Pose>> = {
  stand: {
    hipsY: 1.1, spineRx: 0, headRx: 0, headRy: 0, headRz: 0,
    lShX: 0.04, lShZ: 0.1, lElX: -0.12, lElZ: 0,
    rShX: 0.04, rShZ: -0.1, rElX: -0.12, rElZ: 0,
    lHipX: 0, lKneeX: 0, rHipX: 0, rKneeX: 0, lHipZ: 0.015, rHipZ: -0.015,
    typing: 0, wave: 0, look: 1,
  },
  sit: {
    hipsY: 0.66, spineRx: 0.08, headRx: 0.08, headRy: 0, headRz: 0,
    lShX: -0.95, lShZ: 0.08, lElX: -0.65, lElZ: 0.25,
    rShX: -0.95, rShZ: -0.08, rElX: -0.65, rElZ: -0.25,
    lHipX: -1.52, lKneeX: 1.5, rHipX: -1.52, rKneeX: 1.5, lHipZ: 0.05, rHipZ: -0.05,
    typing: 1, wave: 0, look: 0.3,
  },
};

const R = 0.27;   // raio da cabeça
const HC = 0.25;  // centro da cabeça acima do pescoço
const HEAD_SCALE = new THREE.Vector3(1, 1.08, 0.97);

function mat(color: string, roughness = 0.7, extra: Partial<THREE.MeshPhysicalMaterialParameters> = {}) {
  return new THREE.MeshPhysicalMaterial({ color, roughness, metalness: 0, ...extra });
}

/** Afina o queixo em "V", como nos rostos de anime. Usado na cabeça e no rosto desenhado. */
function deformHead(geo: THREE.BufferGeometry, radius: number) {
  const p = geo.attributes['position'] as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const ny = v.y / radius;
    if (ny < -0.28) {
      const k = Math.min(1, (-ny - 0.28) / 0.72);
      const front = Math.max(0, v.z / radius);
      v.x *= 1 - 0.24 * Math.pow(k, 1.8);
      v.z *= 1 - 0.12 * k * (1 - front);
      v.y *= 1 + 0.04 * k;
    }
    // bochechas um pouco mais cheias
    if (ny < 0.1 && ny > -0.6 && v.z > 0) v.x *= 1 + 0.03 * Math.sin(((ny + 0.6) / 0.7) * Math.PI);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
}

function hairTexture(withPart: boolean): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 64;
  const g = c.getContext('2d')!;
  g.fillStyle = '#9a9a9a';
  g.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 1100; i++) {
    const x = Math.random() * c.width;
    const v = 110 + Math.random() * 140;
    g.fillStyle = `rgba(${v},${v},${v + 10},${0.2 + Math.random() * 0.45})`;
    g.fillRect(x, 0, 0.5 + Math.random() * 1.2, c.height);
  }
  if (withPart) {
    const px = c.width * 0.25;
    const grd = g.createLinearGradient(px - 5, 0, px + 5, 0);
    grd.addColorStop(0, 'rgba(0,0,0,0)');
    grd.addColorStop(0.5, 'rgba(255,215,195,0.95)');
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd;
    g.fillRect(px - 5, 0, 10, c.height);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// ------------------------------------------------------------------ rosto desenhado
const FACE = { phiLen: 1.6, thetaStart: Math.PI * 0.3, thetaLen: Math.PI * 0.5, size: 512 };

class FaceCanvas {
  readonly canvas = document.createElement('canvas');
  readonly tex: THREE.CanvasTexture;
  private g: CanvasRenderingContext2D;
  private last = '';

  constructor() {
    this.canvas.width = this.canvas.height = FACE.size;
    this.g = this.canvas.getContext('2d')!;
    this.tex = new THREE.CanvasTexture(this.canvas);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = 4;
  }

  /** ax: ângulo horizontal a partir da frente (rad); th: ângulo vertical a partir do topo (fração de PI) */
  private P(ax: number, th: number): [number, number] {
    return [((ax + FACE.phiLen / 2) / FACE.phiLen) * FACE.size, ((th * Math.PI - FACE.thetaStart) / FACE.thetaLen) * FACE.size];
  }

  draw(lookX: number, lookY: number, lid: number, mouthOpen: boolean) {
    const key = `${lookX.toFixed(2)}|${lookY.toFixed(2)}|${lid.toFixed(2)}|${mouthOpen}`;
    if (key === this.last) return;
    this.last = key;
    const g = this.g;
    g.clearRect(0, 0, FACE.size, FACE.size);

    // blush
    for (const s of [-1, 1]) {
      const [x, y] = this.P(0.4 * s, 0.61);
      const grd = g.createRadialGradient(x, y, 0, x, y, 42);
      grd.addColorStop(0, 'rgba(255,120,150,0.42)');
      grd.addColorStop(1, 'rgba(255,120,150,0)');
      g.fillStyle = grd;
      g.beginPath(); g.ellipse(x, y, 46, 30, 0, 0, Math.PI * 2); g.fill();
    }

    for (const s of [-1, 1]) this.eye(s, lookX, lookY, lid);
    for (const s of [-1, 1]) this.brow(s);

    // nariz: sombrinha delicada
    const [nx, ny] = this.P(0.02, 0.605);
    g.strokeStyle = 'rgba(170,95,70,0.55)';
    g.lineWidth = 3; g.lineCap = 'round';
    g.beginPath(); g.moveTo(nx - 8, ny + 2); g.quadraticCurveTo(nx, ny + 6, nx + 6, ny + 1); g.stroke();

    this.mouth(mouthOpen);
    this.tex.needsUpdate = true;
  }

  private eye(s: number, lx: number, ly: number, lid: number) {
    const g = this.g;
    const [cx, cy] = this.P(0.295 * s, 0.545);
    const w = 136, h = 112;
    const inner: [number, number] = [cx - s * w * 0.5, cy + 8];
    const outer: [number, number] = [cx + s * w * 0.5, cy - 8];
    const upperCtl: [number, number] = [cx - s * w * 0.06, cy - h * 0.9 * lid + (1 - lid) * 18];
    const lowerCtl: [number, number] = [cx + s * w * 0.08, cy + h * 0.62 * lid + (1 - lid) * 18];

    if (lid > 0.15) {
      g.save();
      g.beginPath();
      g.moveTo(...inner);
      g.quadraticCurveTo(...upperCtl, ...outer);
      g.quadraticCurveTo(...lowerCtl, ...inner);
      g.closePath();
      g.fillStyle = '#fdfbff';
      g.fill();
      g.clip();

      // íris grande, estilo anime
      const ix = cx + lx * 14 + s * 2, iy = cy + 6 + ly * 9;
      const irx = 43, iry = 53;
      const grd = g.createLinearGradient(ix, iy - iry, ix, iy + iry);
      grd.addColorStop(0, AVATAR_CORES.irisEscura);
      grd.addColorStop(0.55, AVATAR_CORES.iris);
      grd.addColorStop(1, '#c9bc72');
      g.fillStyle = grd;
      g.beginPath(); g.ellipse(ix, iy, irx, iry, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(40,30,15,0.8)'; g.lineWidth = 3; g.stroke();
      // raios da íris
      g.strokeStyle = 'rgba(255,240,190,0.25)'; g.lineWidth = 1.5;
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 9) {
        g.beginPath(); g.moveTo(ix + Math.cos(a) * 21, iy + Math.sin(a) * 27);
        g.lineTo(ix + Math.cos(a) * 39, iy + Math.sin(a) * 48); g.stroke();
      }
      g.fillStyle = '#140c08';
      g.beginPath(); g.ellipse(ix, iy + 3, 18, 24, 0, 0, Math.PI * 2); g.fill();
      // brilhos
      g.fillStyle = '#ffffff';
      g.beginPath(); g.ellipse(ix - 15, iy - 20, 12, 15, -0.4, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(ix + 16, iy + 21, 6, 0, Math.PI * 2); g.fill();
      g.globalAlpha = 0.5;
      g.beginPath(); g.arc(ix + 4, iy - 22, 3, 0, Math.PI * 2); g.fill();
      g.globalAlpha = 1;
      // sombra da pálpebra
      const sh = g.createLinearGradient(0, cy - h * 0.6, 0, cy - h * 0.1);
      sh.addColorStop(0, 'rgba(60,30,40,0.45)');
      sh.addColorStop(1, 'rgba(60,30,40,0)');
      g.fillStyle = sh;
      g.fillRect(cx - w, cy - h, w * 2, h);
      g.restore();
    }

    // cílios de cima com "gatinho"
    g.strokeStyle = '#140a08';
    g.fillStyle = '#140a08';
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.lineWidth = lid > 0.15 ? 10 : 7;
    g.beginPath();
    g.moveTo(inner[0], inner[1] - 1);
    if (lid > 0.15) g.quadraticCurveTo(upperCtl[0], upperCtl[1], outer[0], outer[1]);
    else g.quadraticCurveTo(cx, cy + 16, outer[0], outer[1] + 6);
    g.stroke();
    const ox = lid > 0.15 ? outer[0] : outer[0], oy = lid > 0.15 ? outer[1] : outer[1] + 6;
    g.beginPath();
    g.moveTo(ox - s * 14, oy - 4);
    g.lineTo(ox + s * 20, oy - 16);
    g.lineTo(ox + s * 4, oy + 4);
    g.closePath(); g.fill();
    // cílios individuais
    g.lineWidth = 3;
    for (const t of [0.55, 0.72, 0.88]) {
      const bx = inner[0] + (outer[0] - inner[0]) * t;
      const by = (lid > 0.15 ? cy - h * 0.42 * lid : cy + 8) + (t - 0.5) * -14;
      g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + s * 10, by - 12); g.stroke();
    }
    if (lid > 0.15) {
      // vinco da pálpebra
      g.strokeStyle = 'rgba(150,80,70,0.45)'; g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(inner[0] + s * 18, inner[1] - 26);
      g.quadraticCurveTo(upperCtl[0], upperCtl[1] - 16, outer[0] - s * 6, outer[1] - 16);
      g.stroke();
      // cílio de baixo
      g.strokeStyle = 'rgba(40,20,15,0.6)'; g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(outer[0] - s * 2, outer[1] + 6);
      g.quadraticCurveTo(lowerCtl[0], lowerCtl[1] - 4, inner[0] + s * 30, inner[1] + 10);
      g.stroke();
    }
  }

  private brow(s: number) {
    const g = this.g;
    const [cx, cy] = this.P(0.3 * s, 0.415);
    g.fillStyle = AVATAR_CORES.sobrancelha;
    g.beginPath();
    g.moveTo(cx - s * 50, cy + 8);
    g.quadraticCurveTo(cx - s * 6, cy - 16, cx + s * 52, cy - 2);
    g.quadraticCurveTo(cx - s * 4, cy - 6, cx - s * 50, cy + 16);
    g.closePath();
    g.fill();
  }

  private mouth(open: boolean) {
    const g = this.g;
    const [ox, oy] = this.P(0, 0.67);
    g.save(); g.translate(ox, oy); g.scale(1.25, 1.25);
    const mx = 0, my = 0;
    if (open) {
      g.fillStyle = '#7a2434';
      g.beginPath();
      g.moveTo(mx - 26, my - 4);
      g.quadraticCurveTo(mx, my + 34, mx + 26, my - 4);
      g.quadraticCurveTo(mx, my + 2, mx - 26, my - 4);
      g.fill();
      g.fillStyle = '#ff8fa0';
      g.beginPath(); g.ellipse(mx, my + 16, 13, 7, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.moveTo(mx - 20, my - 2); g.quadraticCurveTo(mx, my + 4, mx + 20, my - 2); g.lineTo(mx + 18, my + 2); g.quadraticCurveTo(mx, my + 8, mx - 18, my + 2); g.fill();
      g.restore();
      return;
    }
    // lábios fechados com sorrisinho
    g.fillStyle = AVATAR_CORES.labio;
    g.beginPath();
    g.moveTo(mx - 26, my);
    g.quadraticCurveTo(mx - 12, my - 9, mx, my - 4);
    g.quadraticCurveTo(mx + 12, my - 9, mx + 26, my);
    g.quadraticCurveTo(mx, my + 3, mx - 26, my);
    g.fill();
    g.fillStyle = '#e48593';
    g.beginPath();
    g.moveTo(mx - 24, my + 1);
    g.quadraticCurveTo(mx, my + 20, mx + 24, my + 1);
    g.quadraticCurveTo(mx, my + 4, mx - 24, my + 1);
    g.fill();
    g.strokeStyle = '#a84656'; g.lineWidth = 2.5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(mx - 27, my - 1); g.quadraticCurveTo(mx, my + 5, mx + 27, my - 1); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.55)';
    g.beginPath(); g.ellipse(mx + 6, my + 8, 7, 2.5, 0, 0, Math.PI * 2); g.fill();
    g.restore();
  }
}

export class Avatar {
  readonly root = new THREE.Group();
  readonly pose: Pose;

  private hips = new THREE.Group();
  private spine = new THREE.Group();
  private head = new THREE.Group();
  private face = new FaceCanvas();
  private lSh = new THREE.Group(); private lEl = new THREE.Group(); private lHand = new THREE.Group();
  private rSh = new THREE.Group(); private rEl = new THREE.Group(); private rHand = new THREE.Group();
  private lHip = new THREE.Group(); private lKnee = new THREE.Group();
  private rHip = new THREE.Group(); private rKnee = new THREE.Group();
  private hairLocks: THREE.Group[] = [];

  private nextBlink = 1.5;
  private blinkT = -1;
  private lookTarget = new THREE.Vector2();
  private lookCur = new THREE.Vector2();
  private waveBurst = 0;

  constructor() {
    this.pose = { rootX: 0, rootY: 0, rootZ: 0, rootRy: 0, ...POSES['stand'] } as Pose;
    this.build();
  }

  private build() {
    const C = AVATAR_CORES;
    const skin = mat(C.pele, 0.5, { sheen: 0.5, sheenColor: new THREE.Color('#ffd6c4'), sheenRoughness: 0.5 });
    const top = mat(C.blusa, 0.8, { sheen: 0.35, sheenColor: new THREE.Color('#b85a74'), sheenRoughness: 0.6 });
    const pants = mat(C.calca, 0.78, { sheen: 0.4, sheenColor: new THREE.Color('#ffffff') });
    const crease = mat('#d9d2ca', 0.9);
    const shoe = mat(C.sapato, 0.25, { clearcoat: 1, clearcoatRoughness: 0.1 });
    const gold = new THREE.MeshStandardMaterial({ color: C.ouro, metalness: 1, roughness: 0.22 });

    const add = (parent: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material,
      p: [number, number, number] = [0, 0, 0], s?: [number, number, number], r?: [number, number, number]) => {
      const mesh = new THREE.Mesh(geo, m);
      mesh.position.set(...p);
      if (s) mesh.scale.set(...s);
      if (r) mesh.rotation.set(...r);
      parent.add(mesh);
      return mesh;
    };

    this.root.add(this.hips);
    this.hips.position.y = 1.1;

    // ---------- calça pantalona de cintura alta + scarpin
    add(this.hips, new THREE.SphereGeometry(0.2, 32, 20), pants, [0, 0.0, 0], [1.08, 0.72, 0.8]);
    for (const [hip, knee, side] of [[this.lHip, this.lKnee, 1], [this.rHip, this.rKnee, -1]] as const) {
      hip.position.set(0.095 * side, 0, 0);
      this.hips.add(hip);
      add(hip, new THREE.CylinderGeometry(0.112, 0.118, 0.52, 28), pants, [0, -0.25, 0]);
      add(hip, new THREE.BoxGeometry(0.006, 0.5, 0.006), crease, [0, -0.25, 0.115]);
      knee.position.y = -0.5;
      hip.add(knee);
      add(knee, new THREE.SphereGeometry(0.118, 24, 12), pants, [0, 0, 0], [1, 0.5, 1]);
      add(knee, new THREE.CylinderGeometry(0.12, 0.165, 0.55, 28, 1, true), pants, [0, -0.27, 0]);
      add(knee, new THREE.BoxGeometry(0.006, 0.54, 0.006), crease, [0, -0.27, 0.142], undefined, [-0.08, 0, 0]);
      add(knee, new THREE.CircleGeometry(0.165, 28), mat('#ddd6cf', 0.9), [0, -0.545, 0], undefined, [Math.PI / 2, 0, 0]);
      // scarpin bico fino
      const toe = add(knee, new THREE.ConeGeometry(0.045, 0.2, 20), shoe, [0, -0.565, 0.13], [1, 1, 0.55], [Math.PI / 2, 0, 0]);
      toe.rotation.set(Math.PI / 2 + 0.12, 0, 0);
      add(knee, new THREE.SphereGeometry(0.055, 16, 10), shoe, [0, -0.56, 0.02], [1, 0.45, 1.2]);
    }

    // ---------- tronco: blusa vinho sem manga, gola alta
    this.spine.position.y = 0.04;
    this.hips.add(this.spine);
    // cós da calça
    add(this.spine, new THREE.CylinderGeometry(0.168, 0.18, 0.1, 32), pants, [0, 0.0, 0], [1, 1, 0.74]);
    add(this.spine, new THREE.BoxGeometry(0.03, 0.08, 0.01), crease, [0, 0.0, 0.135]);
    const prof = [
      [0.0, 0.04], [0.162, 0.04], [0.168, 0.1], [0.18, 0.18], [0.2, 0.27], [0.212, 0.33],
      [0.205, 0.4], [0.198, 0.45], [0.17, 0.5], [0.1, 0.54], [0.062, 0.57], [0.0, 0.575],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    add(this.spine, new THREE.LatheGeometry(prof, 48), top, [0, 0, 0], [1, 1, 0.72]);

    // pescoço + colar de florzinha
    add(this.spine, new THREE.CylinderGeometry(0.048, 0.055, 0.16, 20), skin, [0, 0.6, 0]);
    add(this.spine, new THREE.TorusGeometry(0.058, 0.0035, 6, 40), gold, [0, 0.58, 0.012], [1, 1, 1], [Math.PI / 2 + 0.35, 0, 0]);
    const chain = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.05, 0.575, 0.03), new THREE.Vector3(-0.03, 0.535, 0.095), new THREE.Vector3(0, 0.505, 0.112),
      new THREE.Vector3(0.03, 0.535, 0.095), new THREE.Vector3(0.05, 0.575, 0.03),
    ]);
    add(this.spine, new THREE.TubeGeometry(chain, 24, 0.0028, 5), gold);
    const flower = new THREE.Group();
    flower.position.set(0, 0.49, 0.117);
    flower.rotation.x = -0.4;
    this.spine.add(flower);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      add(flower, new THREE.SphereGeometry(0.009, 10, 8), gold, [Math.cos(a) * 0.011, Math.sin(a) * 0.011, 0], [1, 1, 0.5]);
    }
    add(flower, new THREE.SphereGeometry(0.006, 10, 8), mat('#fff7e0', 0.15), [0, 0, 0.004]);

    // ---------- braços (pele, sem manga) + pulseira
    for (const [sh, el, hand, side] of [[this.lSh, this.lEl, this.lHand, 1], [this.rSh, this.rEl, this.rHand, -1]] as const) {
      sh.position.set(0.19 * side, 0.47, 0);
      this.spine.add(sh);
      add(sh, new THREE.SphereGeometry(0.058, 20, 14), skin);
      add(sh, new THREE.CapsuleGeometry(0.05, 0.22, 8, 20), skin, [0, -0.15, 0]);
      el.position.y = -0.3;
      sh.add(el);
      add(el, new THREE.CapsuleGeometry(0.043, 0.2, 8, 20), skin, [0, -0.13, 0]);
      add(el, new THREE.TorusGeometry(0.042, 0.004, 6, 24), gold, [0, -0.255, 0], undefined, [Math.PI / 2, 0, 0]);
      hand.position.y = -0.29;
      el.add(hand);
      add(hand, new THREE.SphereGeometry(0.042, 20, 14), skin, [0, -0.02, 0], [0.72, 1.3, 0.48]);
      add(hand, new THREE.CapsuleGeometry(0.012, 0.03, 4, 8), skin, [0.03 * side, -0.01, 0.012], undefined, [0, 0, 0.5 * side]);
      for (let f = 0; f < 3; f++)
        add(hand, new THREE.CapsuleGeometry(0.0105, 0.035, 4, 8), skin, [(-0.012 + f * 0.012) * side, -0.07, 0.002]);
    }

    // ---------- cabeça
    this.head.position.y = 0.66;
    this.spine.add(this.head);
    const headGeo = new THREE.SphereGeometry(R, 72, 56);
    deformHead(headGeo, R);
    add(this.head, headGeo, skin, [0, HC, 0], HEAD_SCALE.toArray() as [number, number, number]);

    // rosto desenhado (decalque sobre a cabeça)
    const faceR = R * 1.004;
    const faceGeo = new THREE.SphereGeometry(faceR, 64, 48, Math.PI / 2 - FACE.phiLen / 2, FACE.phiLen, FACE.thetaStart, FACE.thetaLen);
    deformHead(faceGeo, faceR);
    const faceMat = new THREE.MeshStandardMaterial({
      map: this.face.tex, transparent: true, roughness: 0.55, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    });
    add(this.head, faceGeo, faceMat, [0, HC, 0], HEAD_SCALE.toArray() as [number, number, number]);
    this.face.draw(0, 0, 1, false);


    // orelhas + brincos
    for (const sx of [-1, 1]) {
      add(this.head, new THREE.SphereGeometry(0.042, 16, 12), skin, [0.262 * sx, HC - 0.02, -0.01], [0.45, 1, 0.75]);
      add(this.head, new THREE.SphereGeometry(0.011, 12, 8), gold, [0.272 * sx, HC - 0.06, 0.005]);
    }

    this.buildHair();
  }

  private buildHair() {
    const capTex = hairTexture(true);
    const lockTex = hairTexture(false);
    const hairMat = (t: THREE.Texture) => new THREE.MeshPhysicalMaterial({
      color: AVATAR_CORES.cabelo, map: t, roughness: 0.42, metalness: 0,
      sheen: 0.8, sheenColor: new THREE.Color('#7d6a9a'), sheenRoughness: 0.35,
      clearcoat: 0.25, clearcoatRoughness: 0.35, side: THREE.DoubleSide,
    });
    const capMat = hairMat(capTex);
    const lockMat = hairMat(lockTex);
    const v = new THREE.Vector3();

    // calota com risca no meio
    const capR = R * 1.05;
    const cap = new THREE.SphereGeometry(capR, 72, 40, 0, Math.PI * 2, 0, Math.PI * 0.68);
    const pos = cap.attributes['position'] as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const theta = Math.acos(THREE.MathUtils.clamp(v.y / capR, -1, 1));
      const horiz = Math.hypot(v.x, v.z) || 1e-6;
      const front = Math.max(0, v.z / horiz);
      const side = Math.abs(v.x / horiz);
      let limit = THREE.MathUtils.lerp(Math.PI * 0.68, Math.PI * 0.37, Math.pow(front, 2.2));
      limit += front * side * 0.3;
      const t = Math.min(theta, limit);
      const phi = Math.atan2(v.z, -v.x);
      v.set(-capR * Math.cos(phi) * Math.sin(t), capR * Math.cos(t), capR * Math.sin(phi) * Math.sin(t));
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    cap.computeVertexNormals();
    const capMesh = new THREE.Mesh(cap, capMat);
    capMesh.position.set(0, HC + 0.012, -0.006);
    capMesh.scale.copy(HEAD_SCALE);
    this.head.add(capMesh);

    // cabelo longo nas costas até a cintura
    const L = 1.12;
    const backGeo = new THREE.CylinderGeometry(R * 1.02, R * 1.15, L, 56, 14, true, Math.PI * 0.34, Math.PI * 1.32);
    const bp = backGeo.attributes['position'] as THREE.BufferAttribute;
    for (let i = 0; i < bp.count; i++) {
      v.fromBufferAttribute(bp, i);
      const k = (L / 2 - v.y) / L;
      const ang = Math.atan2(v.x, v.z);
      if (k > 0.94) v.y += Math.sin(ang * 11) * 0.025 + Math.sin(ang * 5) * 0.015;
      // estreita na altura do pescoço e abre nas costas
      const neck = Math.exp(-Math.pow((k - 0.33) / 0.12, 2)) * 0.18;
      v.x *= 1 - neck;
      v.z -= k * 0.05;
      bp.setXYZ(i, v.x, v.y, v.z);
    }
    backGeo.computeVertexNormals();
    const back = new THREE.Mesh(backGeo, lockMat);
    back.position.set(0, HC - L / 2 + 0.02, -0.045);
    back.scale.set(1.0, 1, 0.75);
    this.head.add(back);

    // mechas da frente caindo sobre os ombros até a cintura
    for (const sx of [-1, 1]) {
      const lock = new THREE.Group();
      this.head.add(lock);
      this.hairLocks.push(lock);
      for (let k = 0; k < 3; k++) {
        const pts = [
          [0.07, HC + 0.16, 0.17], [0.19, HC + 0.1, 0.16], [0.27, HC - 0.02, 0.08], [0.272, HC - 0.2, 0.05],
          [0.235, HC - 0.37, 0.1], [0.19, HC - 0.6, 0.12], [0.17, HC - 0.85, 0.1], [0.16, HC - 1.0, 0.085],
        ].map(([x, y, z], i) => new THREE.Vector3(
          (x + k * 0.018 * Math.min(i, 3) / 3) * sx,
          y - (i === 7 ? k * 0.05 : 0),
          z - k * 0.03 * Math.min(i, 2) / 2));
        const curve = new THREE.CatmullRomCurve3(pts);
        const segs = 56, radial = 12;
        const tube = new THREE.TubeGeometry(curve, segs, 0.026, radial);
        const tp = tube.attributes['position'] as THREE.BufferAttribute;
        const center = new THREE.Vector3(), n = new THREE.Vector3(), tg = new THREE.Vector3();
        for (let si = 0; si <= segs; si++) {
          const u = si / segs;
          curve.getPointAt(u, center);
          n.set(center.x, 0, center.z).normalize();
          tg.set(-n.z, 0, n.x);
          const taper = u > 0.85 ? 1 - ((u - 0.85) / 0.15) * 0.8 : u < 0.08 ? 0.5 + u * 6 : 1;
          for (let r = 0; r <= radial; r++) {
            const idx = si * (radial + 1) + r;
            v.fromBufferAttribute(tp, idx).sub(center);
            const on = v.dot(n), ot = v.dot(tg), oy = v.y;
            v.copy(n).multiplyScalar(on * 0.5 * taper).addScaledVector(tg, ot * 2.2 * taper);
            v.y += oy * taper;
            v.add(center);
            tp.setXYZ(idx, v.x, v.y, v.z);
          }
        }
        tube.computeVertexNormals();
        lock.add(new THREE.Mesh(tube, lockMat));
      }
    }
  }

  // ---------------------------------------------------------------- runtime
  setLook(x: number, y: number) { this.lookTarget.set(x, y); }
  sayHi(seconds = 2.2) { this.waveBurst = Math.max(this.waveBurst, seconds); }

  update(t: number, dt: number) {
    const P = this.pose;
    this.root.position.set(P.rootX, P.rootY, P.rootZ);
    this.root.rotation.y = P.rootRy;

    const breath = Math.sin(t * 1.6);
    this.hips.position.y = P.hipsY;
    this.spine.rotation.x = P.spineRx + breath * 0.01;
    this.spine.scale.set(1 + breath * 0.005, 1 + breath * 0.008, 1 + breath * 0.005);
    this.hips.rotation.z = (1 - P.typing) * Math.sin(t * 0.7) * 0.012;

    this.lookCur.lerp(this.lookTarget, Math.min(1, dt * 4));
    const lx = this.lookCur.x * P.look, ly = this.lookCur.y * P.look;
    const idleYaw = Math.sin(t * 0.45) * 0.05 + Math.sin(t * 0.21) * 0.04;
    this.head.rotation.set(
      P.headRx - ly * 0.22 + Math.sin(t * 0.6) * 0.012,
      P.headRy + lx * 0.38 + idleYaw * (1 - P.typing * 0.5),
      P.headRz + Math.sin(t * 0.5) * 0.035 - lx * 0.05,
    );
    for (const l of this.hairLocks) l.rotation.z = Math.sin(t * 1.1) * 0.01;

    // piscar
    this.nextBlink -= dt;
    if (this.nextBlink <= 0 && this.blinkT < 0) { this.blinkT = 0; this.nextBlink = 2 + Math.random() * 3.5; }
    let lid = 1;
    if (this.blinkT >= 0) {
      this.blinkT += dt;
      const k = this.blinkT / 0.16;
      lid = k < 0.5 ? 1 - k * 2 : (k - 0.5) * 2;
      if (k >= 1) { this.blinkT = -1; lid = 1; }
    }

    this.waveBurst = Math.max(0, this.waveBurst - dt);
    const wave = Math.min(1, Math.max(P.wave, this.waveBurst > 0 ? Math.min(1, this.waveBurst * 3) : 0));
    this.face.draw(
      Math.round(this.lookCur.x * P.look * 20) / 20,
      Math.round(this.lookCur.y * P.look * 20) / 20,
      lid < 0.5 ? 0 : 1,
      wave > 0.3,
    );

    const typ = P.typing;
    const tapL = typ * (Math.max(0, Math.sin(t * 13)) * 0.1);
    const tapR = typ * (Math.max(0, Math.sin(t * 11 + 1.7)) * 0.1);
    this.lSh.rotation.set(P.lShX + Math.sin(t * 1.6) * 0.015 * (1 - typ), 0, P.lShZ);
    this.lEl.rotation.set(P.lElX - tapL, 0, P.lElZ);
    this.lHand.rotation.set(-tapL * 1.5, 0, 0);

    const wShZ = THREE.MathUtils.lerp(P.rShZ, -2.6, wave);
    const wShX = THREE.MathUtils.lerp(P.rShX, -0.25, wave);
    const wElZ = THREE.MathUtils.lerp(P.rElZ, -0.25 + Math.sin(t * 10) * 0.45, wave);
    const wElX = THREE.MathUtils.lerp(P.rElX - tapR, -0.15, wave);
    this.rSh.rotation.set(wShX + Math.sin(t * 1.6 + 1) * 0.015 * (1 - typ), 0, wShZ);
    this.rEl.rotation.set(wElX, 0, wElZ);
    this.rHand.rotation.set(-tapR * 1.5 * (1 - wave), 0, 0);

    this.lHip.rotation.set(P.lHipX, 0, P.lHipZ);
    this.rHip.rotation.set(P.rHipX, 0, P.rHipZ);
    const kick = typ * Math.sin(t * 2.2) * 0.1;
    this.lKnee.rotation.x = P.lKneeX + kick;
    this.rKnee.rotation.x = P.rKneeX - kick;
  }
}
