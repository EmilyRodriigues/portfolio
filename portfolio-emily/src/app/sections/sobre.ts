import { Component } from '@angular/core';
import { SELOS, SOBRE, Selo } from '../data/portfolio.data';
import { RevealDirective } from '../shared/directives';

@Component({
  selector: 'app-sobre',
  imports: [RevealDirective],
  template: `
    <div class="text">
      <p class="hand" appReveal>Sobre mim</p>
      @for (par of paragrafos; track $index; let pi = $index) {
        <p class="par" [class.lead]="pi === 0" [appReveal]="0.1 + pi * 0.1">
          @for (parte of par; track $index) {@if (isTexto(parte)) {<span>{{ parte }}</span>} @else {@let s = selo(parte);<span class="selo" [style.--c]="s.cor" [style.--t]="s.texto">@if (s.logo) {<img [src]="s.logo" [alt]="s.nome" />} @else {<span>{{ s.nome }}</span>}</span>}}
        </p>
      }
    </div>
  `,
  styles: `
    :host { min-height: 100vh; display: grid; grid-template-columns: 1fr 1fr; align-items: center;
      width: min(1180px, 100% - 48px); margin: 0 auto; padding: 14vh 0; }
    .text { grid-column: 2; }
    .hand { font-size: 1.9rem; margin: 0 0 14px; }
    .par { color: var(--muted); font-size: 1.05rem; line-height: 1.9; margin: 0 0 18px; }
    .par.lead { color: var(--text); font-size: 1.25rem; font-weight: 500; line-height: 2; }
    .selo { display: inline-flex; align-items: center; gap: 6px; vertical-align: middle; margin: 0 2px;
      padding: 2px 10px; border-radius: 8px; line-height: 1.5; font-family: var(--font-display); font-weight: 700; font-size: .92em;
      background: var(--c); color: var(--t); box-shadow: 0 6px 18px -8px var(--c), inset 0 1px 0 rgba(255,255,255,.25);
      transition: transform .25s cubic-bezier(.2,.9,.3,1.5); }
    .selo:hover { transform: translateY(-3px) rotate(-2deg); }
    .selo img { height: 1.3em; width: auto; }
    @media (max-width: 900px) {
      :host { grid-template-columns: 1fr; padding: 58vh 0 10vh; min-height: auto; }
      .text { grid-column: 1; background: rgba(14,9,32,.62); backdrop-filter: blur(10px); border: 1px solid var(--line); border-radius: var(--radius); padding: 22px; }
      .par.lead { font-size: 1.1rem; }
    }
  `,
})
export class Sobre {
  protected paragrafos = SOBRE;
  protected isTexto = (p: unknown): p is string => typeof p === 'string';
  protected selo = (p: unknown): Selo => SELOS[(p as { selo: string }).selo];
}
