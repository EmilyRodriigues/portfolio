import { Component, signal } from '@angular/core';
import { TECNOLOGIAS, Tech } from '../data/portfolio.data';
import { RevealDirective } from '../shared/directives';

@Component({
  selector: 'app-tecnologias',
  imports: [RevealDirective],
  template: `
    <div class="head">
      <h2 class="section-title" appReveal>Minhas <em>tecnologias</em></h2>
      <p class="hand" appReveal=".1">stack & ferramentas</p>
    </div>

    <div class="groups">
      @for (g of grupos; track g.grupo; let gi = $index) {
        <div class="group" [appReveal]="gi * 0.12">
          <h3>{{ g.grupo }}</h3>
          <div class="icons">
            @for (t of g.itens; track t.nome; let i = $index) {
              <button class="tech" [class.sel]="sel()?.nome === t.nome" [style.--i]="i"
                      (click)="pick(t)" (mouseenter)="pick(t)" [attr.aria-label]="t.nome">
                <span class="circle"><img [src]="t.icone" [alt]="" [class.inv]="t.inverter" /></span>
                <span class="label">{{ t.nome }}</span>
              </button>
            }
          </div>
        </div>
      }
    </div>

    <div class="detail glass" [class.show]="sel()">
      @if (sel(); as t) {
        <img [src]="t.icone" alt="" [class.inv]="t.inverter" />
        <div><b>{{ t.nome }}</b><span>{{ t.usoEm }}</span></div>
      }
    </div>

    <div class="marquee" aria-hidden="true">
      <div class="track">
        @for (r of [0, 1]; track r) {
          @for (w of palavras; track w) { <span>{{ w }}</span><i>✦</i> }
        }
      </div>
    </div>
  `,
  styles: `
    :host { display: block; padding: 14vh 0 10vh; }
    .head { text-align: center; margin-bottom: 7vh; }
    .head .hand { margin-top: 8px; font-size: 1.7rem; }
    .groups { width: min(1000px, 100% - 48px); margin: 0 auto; display: grid; grid-template-columns: repeat(2, 1fr); gap: 44px 40px; }
    .group h3 { text-align: center; font-size: .8rem; letter-spacing: .25em; text-transform: uppercase; color: var(--muted); font-weight: 500; margin-bottom: 22px; }
    .icons { display: flex; flex-wrap: wrap; justify-content: center; gap: 18px 14px; }
    .tech { background: none; border: 0; padding: 0; display: grid; justify-items: center; gap: 8px; width: 78px; }
    .circle { width: 64px; height: 64px; border-radius: 50%; display: grid; place-items: center;
      background: radial-gradient(circle at 30% 25%, rgba(185,156,255,.25), rgba(30,18,64,.7));
      border: 1px solid var(--line); box-shadow: inset 0 1px 0 rgba(255,255,255,.08);
      transition: transform .4s cubic-bezier(.2,.9,.3,1.5), box-shadow .3s, border-color .3s;
      animation: float 4s ease-in-out infinite; animation-delay: calc(var(--i) * -.6s); }
    .circle img { width: 30px; height: 30px; filter: grayscale(1) brightness(1.6) opacity(.75); transition: filter .3s; }
    .circle img.inv { filter: grayscale(1) invert(1) opacity(.75); }
    .label { font-size: .78rem; color: var(--muted); transition: color .3s; }
    .tech:hover .circle, .tech.sel .circle { transform: translateY(-8px) scale(1.12); border-color: var(--lilac); box-shadow: 0 0 0 6px rgba(185,156,255,.12), 0 14px 30px -8px rgba(154,114,255,.8); }
    .tech:hover img, .tech.sel img { filter: none; }
    .tech:hover img.inv, .tech.sel img.inv { filter: invert(1); }
    .tech:hover .label, .tech.sel .label { color: var(--text); }
    .detail { width: fit-content; max-width: calc(100% - 48px); margin: 6vh auto 0; display: flex; align-items: center; gap: 14px; padding: 14px 22px; opacity: 0; transform: translateY(10px); transition: .35s; }
    .detail.show { opacity: 1; transform: none; }
    .detail img { width: 34px; height: 34px; }
    .detail img.inv { filter: invert(1); }
    .detail div { display: grid; }
    .detail span { color: var(--muted); font-size: .9rem; }
    .marquee { margin-top: 9vh; overflow: hidden; border-block: 1px solid var(--line); padding: 16px 0; mask: linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent); }
    .track { display: flex; gap: 26px; width: max-content; animation: slide 30s linear infinite; font-family: var(--font-display); font-size: 1.5rem; text-transform: uppercase; color: var(--lilac-soft); }
    .track i { color: var(--lilac); font-style: normal; }
    @keyframes slide { to { transform: translateX(-50%); } }
    @keyframes float { 50% { transform: translateY(-5px); } }
    @media (max-width: 860px) { .groups { grid-template-columns: 1fr; gap: 40px; } .track { font-size: 1.15rem; } }
  `,
})
export class Tecnologias {
  protected grupos = TECNOLOGIAS;
  protected sel = signal<Tech | null>(null);
  protected palavras = ['Angular', 'C#', '.NET', 'Flask', 'UX', 'Dados', 'Lógica', 'Kotlin', 'GitLab', 'Impacto social'];
  pick(t: Tech) { this.sel.set(t); }
}
