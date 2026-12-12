import { AfterViewInit, Component, ElementRef, OnDestroy, effect, inject, viewChild } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { World, StageName } from '../three/world';
import { StageService } from '../three/stage.service';

gsap.registerPlugin(ScrollTrigger);

/**
 * Canvas 3D fixo atrás do conteúdo. Cada seção com [data-stage]
 * troca a cena da bonequinha quando entra na tela.
 */
@Component({
  selector: 'app-scene-canvas',
  template: `<canvas #cv aria-hidden="true"></canvas>`,
  styles: `
    :host { position: fixed; inset: 0; z-index: 0; pointer-events: none; transition: opacity .6s ease; }
    :host(.off) { opacity: 0; }
    canvas { width: 100%; height: 100%; display: block; }
  `,
  host: { '[class.off]': 'stages.stage() === "hidden"' },
})
export class SceneCanvas implements AfterViewInit, OnDestroy {
  private cv = viewChild.required<ElementRef<HTMLCanvasElement>>('cv');
  protected stages = inject(StageService);
  private world?: World;
  private triggers: ScrollTrigger[] = [];
  private hideTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    effect(() => {
      const s = this.stages.stage();
      if (!this.world) return;
      clearTimeout(this.hideTimer);
      if (s === 'hidden') {
        // espera o fade e pausa a renderização para poupar bateria
        this.hideTimer = setTimeout(() => this.world?.stop(), 700);
      } else {
        this.world.start();
        this.world.setStage(s);
      }
    });
    effect(() => { if (this.stages.hiCount() > 0) this.world?.sayHi(); });
  }

  ngAfterViewInit() {
    try {
      this.world = new World(this.cv().nativeElement);
    } catch (e) {
      console.warn('WebGL indisponível', e);
      return;
    }
    this.world.start();
    (window as any).__world = this.world;

    addEventListener('resize', this.onResize);
    addEventListener('pointermove', this.onPointer, { passive: true });
    document.addEventListener('visibilitychange', this.onVisibility);

    // um gatilho por seção
    requestAnimationFrame(() => {
      document.querySelectorAll<HTMLElement>('[data-stage]').forEach(el => {
        const name = el.dataset['stage'] as StageName;
        this.triggers.push(ScrollTrigger.create({
          trigger: el, start: 'top 55%', end: 'bottom 55%',
          onToggle: self => { if (self.isActive) this.stages.stage.set(name); },
        }));
      });
    });
  }

  private onResize = () => this.world?.resize();
  private onPointer = (e: PointerEvent) => {
    this.world?.setLook((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
  };
  private onVisibility = () => {
    if (document.hidden) this.world?.stop();
    else if (this.stages.stage() !== 'hidden') this.world?.start();
  };

  ngOnDestroy() {
    removeEventListener('resize', this.onResize);
    removeEventListener('pointermove', this.onPointer);
    document.removeEventListener('visibilitychange', this.onVisibility);
    this.triggers.forEach(t => t.kill());
    this.world?.dispose();
  }
}
