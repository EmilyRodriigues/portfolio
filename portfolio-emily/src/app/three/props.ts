import * as THREE from 'three';

const std = (color: string, roughness = 0.6, extra: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
  new THREE.MeshPhysicalMaterial({ color, roughness, ...extra });

function box(w: number, h: number, d: number, m: THREE.Material, p: [number, number, number], r = 0.02) {
  // caixa com cantos arredondados simples (bevel via ExtrudeGeometry)
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - r * 2, bevelEnabled: true, bevelSize: r, bevelThickness: r, bevelSegments: 3, curveSegments: 4 });
  g.translate(0, 0, -(d - r * 2) / 2);
  const mesh = new THREE.Mesh(g, m);
  mesh.position.set(...p);
  return mesh;
}

/** Tela do monitor com "código" rolando. */
export function codeScreenTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#140d26';
  g.fillRect(0, 0, 512, 512);
  const cols = ['#c9a7ff', '#ff9fd0', '#8fe3ff', '#f4ecff', '#a98bf0'];
  let y = 16;
  while (y < 512) {
    let x = 18 + Math.floor(Math.random() * 4) * 22;
    const words = 2 + Math.floor(Math.random() * 5);
    for (let i = 0; i < words; i++) {
      const w = 20 + Math.random() * 70;
      g.fillStyle = cols[Math.floor(Math.random() * cols.length)];
      g.globalAlpha = 0.85;
      g.fillRect(x, y, w, 7);
      x += w + 10;
    }
    y += 18;
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export function buildDesk() {
  const group = new THREE.Group();
  const white = std('#f3f0fa', 0.45, { clearcoat: 0.4 });
  const lilac = std('#a98bf0', 0.7, { sheen: 0.8, sheenColor: new THREE.Color('#efe4ff') });
  const dark = std('#1d1830', 0.4);

  // mesa branca (tampo + gaveteiro + pé)
  group.add(box(1.5, 0.06, 0.72, white, [0.1, 0.78, 0.66], 0.02));
  group.add(box(0.42, 0.74, 0.66, white, [0.6, 0.38, 0.66], 0.02));
  for (const dy of [0.2, 0.42, 0.62]) group.add(box(0.36, 0.012, 0.012, std('#cfc6e6', 0.4), [0.6, dy, 0.995], 0.004));
  group.add(box(0.05, 0.74, 0.6, white, [-0.6, 0.38, 0.66], 0.015));

  // monitor
  const screenTex = codeScreenTexture();
  const mon = new THREE.Group();
  mon.position.set(0.05, 0.81, 0.86);
  group.add(mon);
  mon.add(box(0.2, 0.015, 0.14, dark, [0, 0.008, 0], 0.006));
  mon.add(box(0.04, 0.22, 0.03, dark, [0, 0.12, 0.02], 0.01));
  mon.add(box(0.82, 0.5, 0.035, dark, [0, 0.45, 0], 0.015));
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.77, 0.45),
    new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }));
  screen.position.set(0, 0.45, -0.019);
  screen.rotation.y = Math.PI;
  mon.add(screen);

  // teclado, mouse e caneca lilás
  group.add(box(0.5, 0.025, 0.16, std('#2a2340', 0.5), [0.02, 0.825, 0.5], 0.008));
  const keyM = std('#d8c8ff', 0.4, { emissive: new THREE.Color('#6b4dc4'), emissiveIntensity: 0.35 });
  for (let r = 0; r < 3; r++) for (let k = 0; k < 10; k++)
    group.add(box(0.036, 0.012, 0.035, keyM, [-0.2 + k * 0.045, 0.842, 0.45 + r * 0.045], 0.004));
  group.add(box(0.06, 0.025, 0.1, white, [0.38, 0.825, 0.5], 0.02));
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.11, 24), lilac);
  mug.position.set(-0.5, 0.865, 0.7);
  group.add(mug);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.01, 8, 16), lilac);
  handle.position.set(-0.56, 0.87, 0.7);
  group.add(handle);

  // cadeira lilás
  const chair = new THREE.Group();
  group.add(chair);
  chair.add(box(0.56, 0.07, 0.52, lilac, [0, 0.33, -0.02], 0.03));
  chair.add(box(0.52, 0.55, 0.07, lilac, [0, 0.66, -0.32], 0.03));
  chair.rotation.x = 0;
  chair.add(box(0.06, 0.3, 0.05, dark, [0, 0.45, -0.3], 0.01));
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.26, 12), dark);
  stem.position.set(0, 0.17, -0.02);
  chair.add(stem);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const leg = box(0.26, 0.03, 0.04, dark, [Math.cos(a) * 0.13, 0.05, -0.02 + Math.sin(a) * 0.13], 0.01);
    leg.rotation.y = -a;
    chair.add(leg);
    const wheel = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 8), dark);
    wheel.position.set(Math.cos(a) * 0.25, 0.025, -0.02 + Math.sin(a) * 0.25);
    chair.add(wheel);
  }

  // escala para as proporções da bonequinha (pernas mais longas)
  const deskPart = new THREE.Group();
  for (const child of [...group.children]) if (child !== chair) deskPart.add(child);
  deskPart.scale.setScalar(1.18);
  group.add(deskPart);
  chair.scale.set(1.05, 1.4, 1.05);

  const glow = new THREE.PointLight('#b896ff', 1.6, 2.6, 1.5);
  glow.position.set(0.05, 1.4, 0.8);
  group.add(glow);

  return { group, screenTex };
}

function logoTexture(bg: string, iconUrl: string, label: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d')!;
  const paint = (img?: HTMLImageElement) => {
    const grd = g.createLinearGradient(0, 0, 512, 512);
    grd.addColorStop(0, bg);
    grd.addColorStop(1, shade(bg, -0.35));
    g.fillStyle = grd;
    g.fillRect(0, 0, 512, 512);
    if (img) {
      const tmp = document.createElement('canvas');
      tmp.width = tmp.height = 260;
      const tg = tmp.getContext('2d')!;
      tg.drawImage(img, 0, 0, 260, 260);
      tg.globalCompositeOperation = 'source-in';
      tg.fillStyle = '#ffffff';
      tg.fillRect(0, 0, 260, 260);
      g.drawImage(tmp, 126, 96);
    }
    g.fillStyle = 'rgba(255,255,255,0.85)';
    g.font = '600 38px "Space Grotesk", sans-serif';
    g.textAlign = 'center';
    g.fillText(label, 256, 438);
    tex.needsUpdate = true;
  };
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  paint();
  const img = new Image();
  img.onload = () => paint(img);
  img.src = iconUrl;
  return tex;
}

function shade(hex: string, k: number) {
  const c = new THREE.Color(hex);
  c.offsetHSL(0, 0, k * 0.5);
  return '#' + c.getHexString();
}

export function buildSocial() {
  const group = new THREE.Group();
  const make = (bg: string, icon: string, label: string) => {
    const tex = logoTexture(bg, icon, label);
    const m = new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.15 });
    const side = new THREE.MeshPhysicalMaterial({ color: shade(bg, -0.2), roughness: 0.3, clearcoat: 1 });
    const g = new THREE.Group();
    const geo = new THREE.BoxGeometry(0.8, 0.8, 0.8, 1, 1, 1);
    const cube = new THREE.Mesh(geo, [side, side, side, side, m, m]);
    g.add(cube);
    // bordas arredondadas "fake": um cubo levemente maior por trás com bevel
    return g;
  };
  const linkedin = make('#2d7fd6', 'tech/linkedin.svg', 'LinkedIn');
  const github = make('#2a2140', 'tech/github.svg', 'GitHub');
  group.add(linkedin, github);

  // corda brilhante ligando a bonequinha aos cubos
  return { group, linkedin, github };
}

export function radialTexture(inner: string, outer: string, size = 256) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grd.addColorStop(0, inner);
  grd.addColorStop(1, outer);
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function buildFloor() {
  const group = new THREE.Group();
  const spot = new THREE.Mesh(new THREE.CircleGeometry(2.2, 64),
    new THREE.MeshBasicMaterial({ map: radialTexture('rgba(185,150,255,0.55)', 'rgba(185,150,255,0)'), transparent: true, depthWrite: false }));
  spot.rotation.x = -Math.PI / 2;
  spot.position.y = 0.001;
  group.add(spot);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.6, 48),
    new THREE.MeshBasicMaterial({ map: radialTexture('rgba(10,4,25,0.75)', 'rgba(10,4,25,0)'), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.003;
  shadow.scale.set(1.2, 0.8, 1);
  group.add(shadow);
  return { group, spot, shadow };
}

export function buildSparkles(count = 160) {
  const geo = new THREE.BufferGeometry();
  const p = new Float32Array(count * 3);
  const s = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    p[i * 3] = (Math.random() - 0.5) * 9;
    p[i * 3 + 1] = Math.random() * 4;
    p[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
    s[i] = Math.random();
  }
  geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  geo.setAttribute('seed', new THREE.BufferAttribute(s, 1));
  const mat = new THREE.PointsMaterial({
    size: 0.05, map: radialTexture('rgba(235,220,255,1)', 'rgba(200,170,255,0)', 64),
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: '#e3d3ff',
  });
  const points = new THREE.Points(geo, mat);
  return points;
}
