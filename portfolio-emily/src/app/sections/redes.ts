import { AfterViewInit, Component, ElementRef, OnDestroy, inject, signal } from '@angular/core';
import { PERFIL } from '../data/portfolio.data';
import { RevealDirective } from '../shared/directives';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-redes',
  imports: [RevealDirective, Icon],
  template: `
    <div class="head">
      <span class="hand" appReveal>vamos nos conectar?</span>
      <h2 class="title" appReveal=".1"><span class="li">LinkedIn</span> <i>×</i> <span class="gh">GitHub</span></h2>
    </div>

    <div class="spacer"></div>

    <div class="links">
      <a class="card glass" [href]="p.linkedin" target="_blank" rel="noopener" appReveal>
        <app-icon name="linkedin" />
        <div><small>LinkedIn</small><b>{{ p.nome }} {{ p.sobrenome }}</b></div>
        <app-icon name="arrow" class="arr" />
      </a>
      <div class="stats">
        <div appReveal=".05"><b>+{{ horas() }}h</b><small>de cursos</small></div>
        <div appReveal=".1"><b>3</b><small>projetos em destaque</small></div>
        <div appReveal=".15"><b>2023</b><small>primeira linha de código</small></div>
      </div>
      <a class="card glass" [href]="p.github" target="_blank" rel="noopener" appReveal=".1">
        <app-icon name="github" />
        <div><small>GitHub</small><b>&#64;{{ p.githubUser }}</b></div>
        <app-icon name="arrow" class="arr" />
      </a>
    </div>
  `,
  styles: `
    :host { min-height: 110vh; display: flex; flex-direction: column; width: min(1180px, 100% - 48px); margin: 0 auto; padding: 12vh 0 8vh; }
    .head { text-align: center; }
    .title { font-size: clamp(2.4rem, 6vw, 4.6rem); font-weight: 700; }
    .title i { color: var(--lilac); font-style: normal; font-weight: 500; margin: 0 .1em; }
    .li { color: #7fb6ff; }
    .spacer { flex: 1; min-height: 46vh; }
    .links { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 20px; }
    .card { display: flex; align-items: center; gap: 14px; padding: 18px 20px; font-size: 1.6rem; transition: transform .3s cubic-bezier(.2,.9,.3,1.4), border-color .3s, background .3s; }
    .card:hover { transform: translateY(-6px); border-color: rgba(185,156,255,.6); background: var(--glass-strong); }
    .card div { display: grid; line-height: 1.25; }
    .card small { font-size: .78rem; color: var(--muted); }
    .card b { font-size: 1rem; font-weight: 500; }
    .arr { margin-left: auto; font-size: 1.1rem; color: var(--lilac); transition: transform .3s; }
    .card:hover .arr { transform: translate(3px, -3px); }
    .stats { display: flex; gap: 28px; text-align: center; }
    .stats div { display: grid; }
    .stats b { font-family: var(--font-display); font-size: 2.2rem; background: linear-gradient(90deg, var(--lilac), var(--pink)); -webkit-background-clip: text; background-clip: text; color: transparent; }
    .stats small { color: var(--muted); font-size: .8rem; max-width: 110px; }
    @media (max-width: 900px) {
      .spacer { min-height: 52vh; }
      .links { grid-template-columns: 1fr; }
      .stats { order: -1; justify-content: center; gap: 18px; background: var(--glass-strong); border: 1px solid var(--line); border-radius: var(--radius); padding: 14px 10px; backdrop-filter: blur(12px); }
      .stats b { font-size: 1.7rem; }
    }
  `,
})
export class Redes implements AfterViewInit, OnDestroy {
  protected p = PERFIL;
  protected horas = signal(0);
  private el = inject(ElementRef<HTMLElement>);
  private io?: IntersectionObserver;

  ngAfterViewInit() {
    // contador animado das horas de curso
    this.io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      this.io?.disconnect();
      const start = performance.now(), total = this.p.horasDeCurso;
      const step = (now: number) => {
        const k = Math.min(1, (now - start) / 1600);
        this.horas.set(Math.round(total * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    this.io.observe((this.el.nativeElement as HTMLElement).querySelector('.stats')!);
  }
  ngOnDestroy() { this.io?.disconnect(); }
}
