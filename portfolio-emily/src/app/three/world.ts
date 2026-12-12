import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import gsap from 'gsap';
import { Avatar, POSES, Pose } from './avatar';
import { buildDesk, buildFloor, buildSocial, buildSparkles } from './props';

export type StageName = 'hero' | 'about' | 'desk' | 'social' | 'contato' | 'hidden';

interface Frame {
  target: [number, number, number];
  dir: [number, number, number];
  w: number; h: number;     // área do mundo que precisa caber na tela
  shiftX: number; shiftY: number; // deslocamento na tela (fração), + = direita / cima
}

interface StageDef {
  pose: keyof typeof POSES;
  root: Partial<Pose>;
  desktop: Frame;
  mobile: Frame;
  props: ('desk' | 'social')[];
  hi?: boolean;
}

const STAGES: Record<Exclude<StageName, 'hidden'>, StageDef> = {
  hero: {
    pose: 'stand', root: { rootX: 0, rootY: 0, rootZ: 0, rootRy: 0, wave: 0 }, props: [], hi: true,
    desktop: { target: [0, 1.84, 0], dir: [0, 0.04, 1], w: 1.9, h: 1.45, shiftX: 0, shiftY: -0.04 },
    mobile: { target: [0, 1.82, 0], dir: [0, 0.04, 1], w: 1.25, h: 2.1, shiftX: 0, shiftY: 0.04 },
  },
  about: {
    pose: 'stand', root: { rootX: 0, rootY: 0, rootZ: 0, rootRy: 0.32, wave: 0 }, props: [],
    desktop: { target: [0, 1.84, 0], dir: [0.1, 0.05, 1], w: 1.9, h: 1.25, shiftX: -0.23, shiftY: -0.08 },
    mobile: { target: [0, 1.84, 0], dir: [0.1, 0.05, 1], w: 1.3, h: 2.6, shiftX: 0, shiftY: 0.24 },
  },
  desk: {
    pose: 'sit', root: { rootX: 0, rootY: 0, rootZ: 0, rootRy: 0.72, wave: 0 }, props: ['desk'],
    desktop: { target: [0.3, 1.0, 0.25], dir: [-0.42, 0.34, 1], w: 5.2, h: 3.2, shiftX: -0.02, shiftY: 0 },
    mobile: { target: [0.3, 1.0, 0.25], dir: [-0.42, 0.34, 1], w: 2.5, h: 4.2, shiftX: 0, shiftY: 0.22 },
  },
  social: {
    pose: 'stand', root: { rootX: 0, rootY: 0, rootZ: 0, rootRy: 0, wave: 0 }, props: ['social'], hi: true,
    desktop: { target: [0, 1.2, 0], dir: [0, 0.1, 1], w: 5.6, h: 3.6, shiftX: 0, shiftY: -0.1 },
    mobile: { target: [0, 1.2, 0], dir: [0, 0.1, 1], w: 3.0, h: 5.6, shiftX: 0, shiftY: 0.12 },
  },
  contato: {
    pose: 'stand', root: { rootX: 0, rootY: 0, rootZ: 0, rootRy: -0.3, wave: 0 }, props: [], hi: true,
    desktop: { target: [0, 1.22, 0], dir: [0.2, 0.08, 1], w: 2.4, h: 2.9, shiftX: 0.22, shiftY: 0 },
    mobile: { target: [0, 1.22, 0], dir: [0.2, 0.08, 1], w: 2.1, h: 4.9, shiftX: 0, shiftY: 0.2 },
  },
};

export class World {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  readonly avatar = new Avatar();

  private desk = buildDesk();
  private social = buildSocial();
  private floor = buildFloor();
  private sparkles = buildSparkles();
  private last = performance.now();
  private raf = 0;
  private running = false;
  private stage: StageName = 'hero';
  private camState = { tx: 0, ty: 1.86, tz: 0, dx: 0, dy: 0.04, dz: 1, w: 1.5, h: 1.2, sx: 0, sy: 0 };
  private width = 1; private height = 1;
  private reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor(private canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.95;

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.55;

    // luzes: chave quente, preenchimento lilás e contorno rosa (o "brilho" do vídeo)
    this.scene.add(new THREE.HemisphereLight('#e9ddff', '#2a1850', 0.6));
    const key = new THREE.DirectionalLight('#fff1ea', 1.9);
    key.position.set(2.2, 3.5, 4);
    this.scene.add(key);
    const rimL = new THREE.DirectionalLight('#b68cff', 2.6);
    rimL.position.set(-3.5, 2.5, -2.5);
    this.scene.add(rimL);
    const rimR = new THREE.DirectionalLight('#ff9fd6', 1.5);
    rimR.position.set(3.5, 2, -2.5);
    this.scene.add(rimR);

    this.scene.add(this.floor.group, this.sparkles, this.avatar.root, this.desk.group, this.social.group);
    this.desk.group.visible = false;
    this.social.group.visible = false;

    this.resize();
    this.applyStage('hero', true);
  }

  get isMobile() { return this.width / this.height < 0.85; }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.width = w; this.height = h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.stage !== 'hidden') this.applyStage(this.stage, true);
  }

  setLook(x: number, y: number) { this.avatar.setLook(x, y); }
  sayHi() { this.avatar.sayHi(); }

  setStage(name: StageName) {
    if (name === this.stage) return;
    this.applyStage(name, false);
  }

  private applyStage(name: StageName, instant: boolean) {
    this.stage = name;
    if (name === 'hidden') return;
    const def = STAGES[name];
    const fr = this.isMobile ? def.mobile : def.desktop;
    const dur = instant || this.reduceMotion ? 0 : 1.3;

    gsap.to(this.camState, {
      tx: fr.target[0], ty: fr.target[1], tz: fr.target[2],
      dx: fr.dir[0], dy: fr.dir[1], dz: fr.dir[2], w: fr.w, h: fr.h, sx: fr.shiftX, sy: fr.shiftY,
      duration: dur, ease: 'power3.inOut', overwrite: true,
    });
    gsap.to(this.avatar.pose, { ...POSES[def.pose], ...def.root, duration: dur * 0.9, ease: 'power2.inOut', overwrite: true });

    this.toggleProp(this.desk.group, def.props.includes('desk'), dur);
    this.toggleProp(this.social.group, def.props.includes('social'), dur);
    if (def.hi && !instant) gsap.delayedCall(dur * 0.6, () => this.avatar.sayHi(2.4));
  }

  private toggleProp(g: THREE.Object3D, show: boolean, dur: number) {
    if (show && !g.visible) {
      g.visible = true;
      g.scale.setScalar(0.001);
      gsap.to(g.scale, { x: 1, y: 1, z: 1, duration: dur ? 0.9 : 0, delay: dur * 0.35, ease: 'back.out(1.6)' });
    } else if (!show && g.visible) {
      gsap.to(g.scale, { x: 0.001, y: 0.001, z: 0.001, duration: dur ? 0.4 : 0, ease: 'power2.in', onComplete: () => { g.visible = false; } });
    }
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    const loop = () => {
      if (!this.running) return;
      this.raf = requestAnimationFrame(loop);
      this.renderFrame();
    };
    loop();
  }

  stop() { this.running = false; cancelAnimationFrame(this.raf); }

  renderFrame(dtOverride?: number) {
    const now = performance.now();
    const dt = dtOverride ?? Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    this.time += dt;
    this.update(this.time, dt);
    this.renderer.render(this.scene, this.camera);
  }
  private time = 0;

  private update(t: number, dt: number) {
    const P = this.avatar.pose;

    // cena da mesa: de vez em quando ela olha para quem está vendo
    if (this.stage === 'desk') {
      const cyc = t % 7;
      const glance = cyc > 4.6 && cyc < 6.4 ? Math.sin(((cyc - 4.6) / 1.8) * Math.PI) : 0;
      P.headRy = -0.95 * glance;
      P.headRx = 0.06 - 0.1 * glance;
      P.typing = 1 - glance * 0.85;
    }
    // cena das redes: olha para um cubo e para o outro
    if (this.stage === 'social') {
      P.headRy = Math.sin(t * 0.6) * 0.35;
      if (Math.floor(t) % 6 === 0 && (t % 1) < dt * 1.5) this.avatar.sayHi(2);
    }
    if (this.stage === 'contato') {
      P.wave = 0.5 + 0.5 * Math.sin(t * 0.9) > 0.55 ? 1 : 0;
    }
    this.avatar.update(t, dt);
    this.desk.group.rotation.y = P.rootRy;
    this.desk.group.position.set(P.rootX, 0, P.rootZ);

    // monitor com código rolando
    this.desk.screenTex.offset.y = -t * 0.05;

    // cubos flutuando
    const mob = this.isMobile;
    const cx = mob ? 0.95 : 1.65;
    const s = mob ? 0.62 : 1;
    this.social.linkedin.position.set(-cx, 0.95 + Math.sin(t * 1.2) * 0.07, -0.1);
    this.social.github.position.set(cx, 0.95 + Math.sin(t * 1.2 + 1.5) * 0.07, -0.1);
    this.social.linkedin.scale.setScalar(s);
    this.social.github.scale.setScalar(s);
    this.social.linkedin.rotation.set(Math.sin(t * 0.7) * 0.12, 0.5 + Math.sin(t * 0.5) * 0.35, 0.06);
    this.social.github.rotation.set(Math.sin(t * 0.7 + 1) * 0.12, -0.5 + Math.sin(t * 0.5 + 2) * 0.35, -0.06);

    // brilhos subindo
    const pos = this.sparkles.geometry.attributes['position'] as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      let y = pos.getY(i) + dt * (0.08 + (i % 7) * 0.02);
      if (y > 4) y = 0;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;

    // sombra acompanha a bonequinha
    this.floor.shadow.position.x = P.rootX;
    this.floor.group.visible = true;

    this.updateCamera();
  }

  private updateCamera() {
    const c = this.camState;
    const fov = this.camera.fov * Math.PI / 180;
    const tanH = Math.tan(fov / 2);
    const dist = Math.max(c.h / 2 / tanH, c.w / 2 / (tanH * this.camera.aspect));
    const dir = new THREE.Vector3(c.dx, c.dy, c.dz).normalize();
    const target = new THREE.Vector3(c.tx, c.ty, c.tz);
    this.camera.position.copy(target).addScaledVector(dir, dist);
    this.camera.lookAt(target);
    // desloca o enquadramento para abrir espaço para os textos
    this.camera.setViewOffset(this.width, this.height, -c.sx * this.width, c.sy * this.height, this.width, this.height);
  }

  dispose() {
    this.stop();
    this.renderer.dispose();
  }
}
