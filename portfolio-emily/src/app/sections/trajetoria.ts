import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TRAJETORIA } from '../data/portfolio.data';
import { RevealDirective } from '../shared/directives';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-trajetoria',
  imports: [RevealDirective],
  template: `
    <div class="head">
      <span class="hand" appReveal>de 2023 até aqui</span>
      <h2 class="section-title" appReveal=".1">Minha <em>trajetória</em></h2>
      <p class="quote" appReveal=".2">“Eu nunca deixei de sonhar com a minha área.”</p>
    </div>

    <ol class="timeline">
      <span class="rail"><span class="fill"></span><span class="spark"></span></span>
      @for (m of marcos; track m.ano; let i = $index) {
        <li [class.right]="i % 2 === 1" [class.destaque]="m.destaque">
          <span class="dot"></span>
          <article class="glass" appReveal>
            <span class="ano">{{ m.ano }}</span>
            <h3>{{ m.titulo }}</h3>
            <p class="lugar">{{ m.lugar }}</p>
            <p>{{ m.texto }}</p>
            @if (m.destaque) { <span class="chip badge">✦ primeiro emprego na área</span> }
          </article>
        </li>
      }
    </ol>
  `,
  styles: `
    :host { display: block; width: min(1100px, 100% - 48px); margin: 0 auto; padding: 16vh 0 12vh; }
    .head { text-align: center; margin-bottom: 9vh; }
    .head .hand { display: inline-block; margin-bottom: 10px; }
    .quote { color: var(--muted); font-style: italic; font-size: 1.1rem; margin-top: 18px; }
    .timeline { position: relative; list-style: none; margin: 0; padding: 0; }
    .rail { position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; transform: translateX(-50%); background: var(--line); border-radius: 2px; }
    .fill { position: absolute; inset: 0; transform-origin: top; transform: scaleY(0); background: linear-gradient(var(--lilac), var(--pink)); border-radius: 2px; }
    .spark { position: absolute; left: 50%; top: 0; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: #fff; box-shadow: 0 0 18px 6px rgba(185,156,255,.9); }
    li { position: relative; width: 50%; padding: 0 48px 8vh 0; }
    li.right { margin-left: 50%; padding: 0 0 8vh 48px; }
    .dot { position: absolute; top: 26px; right: -9px; width: 18px; height: 18px; border-radius: 50%; background: var(--bg); border: 2px solid var(--lilac); z-index: 1; }
    li.right .dot { right: auto; left: -9px; }
    li.destaque .dot { background: var(--lilac); box-shadow: 0 0 0 6px rgba(185,156,255,.2), 0 0 24px rgba(185,156,255,.8); }
    article { padding: 24px 26px; position: relative; transition: transform .35s, border-color .35s; }
    article:hover { transform: translateY(-6px); border-color: rgba(185,156,255,.5); }
    li.destaque article { background: linear-gradient(140deg, rgba(154,114,255,.3), rgba(255,159,214,.12)); border-color: rgba(185,156,255,.5); }
    .ano { font-family: var(--font-display); font-weight: 700; font-size: 2.4rem; background: linear-gradient(90deg, var(--lilac), var(--pink)); -webkit-background-clip: text; background-clip: text; color: transparent; }
    h3 { font-size: 1.25rem; margin-top: 6px; }
    .lugar { color: var(--lilac); margin: 4px 0 10px; font-weight: 500; }
    article p:last-of-type { color: var(--lilac-soft); margin: 0; }
    .badge { margin-top: 14px; }
    @media (max-width: 760px) {
      .rail { left: 10px; }
      li, li.right { width: 100%; margin: 0; padding: 0 0 36px 36px; }
      .dot, li.right .dot { left: 1px; right: auto; }
      .ano { font-size: 2rem; }
    }
  `,
})
export class Trajetoria implements AfterViewInit, OnDestroy {
  protected marcos = TRAJETORIA;
  private el = inject(ElementRef<HTMLElement>);
  private ctx?: gsap.Context;

  ngAfterViewInit() {
    const host = this.el.nativeElement as HTMLElement;
    this.ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: host.querySelector('.timeline'), start: 'top 60%', end: 'bottom 60%', scrub: 0.6 },
      });
      tl.to('.fill', { scaleY: 1, ease: 'none' }, 0).to('.spark', { top: '100%', ease: 'none' }, 0);
    }, host);
  }
  ngOnDestroy() { this.ctx?.revert(); }
}
