import { Component, signal } from '@angular/core';
import { SERVICOS } from '../data/portfolio.data';
import { RevealDirective } from '../shared/directives';

@Component({
  selector: 'app-o-que-faco',
  imports: [RevealDirective],
  template: `
    <h2 class="title" appReveal>
      <b>O</b> <i>QUE</i><br /><b>EU</b> <b class="hl">FAÇO</b>
    </h2>

    <div class="cards">
      @for (s of servicos; track s.titulo; let i = $index) {
        <article class="card" [class.open]="aberto() === i" [appReveal]="i * 0.1">
          <button class="head" (click)="toggle(i)" [attr.aria-expanded]="aberto() === i">
            <h3>{{ s.titulo }}</h3>
            <span class="chev" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
          </button>
          <div class="body">
            <div>
              <p class="label">Descrição</p>
              <p class="desc">{{ s.descricao }}</p>
              <p class="label">Skills &amp; ferramentas</p>
              <div class="tags">
                @for (t of s.skills; track t) { <span>{{ t }}</span> }
              </div>
            </div>
          </div>
        </article>
      }
    </div>
  `,
  styles: `
    :host {
      min-height: 120vh; display: grid; grid-template-columns: 1fr 1.25fr minmax(320px, 390px);
      align-items: center; gap: 24px;
      width: min(1240px, 100% - 48px); margin: 0 auto; padding: 14vh 0;
    }
    .title { grid-column: 1; font-size: clamp(2.6rem, 5vw, 4.4rem); line-height: 1; text-transform: uppercase; position: sticky; top: 45vh; }
    .title b, .title i { margin-right: .2em; }
    .title b { font-weight: 700; }
    .title i { font-weight: 500; font-style: italic; }
    .title .hl { color: var(--lilac); }
    .cards { grid-column: 3; display: flex; flex-direction: column; gap: 14px; }

    .card { position: relative; background: rgba(14, 9, 32, .72); backdrop-filter: blur(12px); border: 1px solid rgba(185,156,255,.28); border-radius: 4px; transition: border-color .3s, background .3s; }
    .card::before, .card::after { content: ''; position: absolute; width: 14px; height: 14px; border: 2px solid var(--lilac); pointer-events: none; transition: .35s; }
    .card::before { top: -2px; left: -2px; border-right: 0; border-bottom: 0; }
    .card::after { bottom: -2px; right: -2px; border-left: 0; border-top: 0; }
    .card:hover, .card.open { border-color: rgba(185,156,255,.55); }
    .card.open::before, .card.open::after, .card:hover::before, .card:hover::after { width: 22px; height: 22px; }

    .head { width: 100%; display: flex; align-items: center; gap: 14px; padding: 18px 18px; background: none; border: 0; text-align: left; }
    h3 { font-size: 1.05rem; text-transform: uppercase; line-height: 1.15; letter-spacing: .01em; }
    .chev { margin-left: auto; flex: none; width: 26px; height: 26px; display: grid; place-items: center; border: 1px solid rgba(185,156,255,.45); border-radius: 3px; color: var(--lilac); transition: transform .4s cubic-bezier(.2,.9,.3,1.4), background .3s, color .3s; }
    .chev svg { width: 16px; height: 16px; }
    .open .chev { transform: rotate(180deg); background: var(--lilac); color: #170c33; }

    .body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .45s cubic-bezier(.2,.8,.2,1); }
    .body > div { overflow: hidden; padding: 0 18px; }
    .open .body { grid-template-rows: 1fr; }
    .label { font-family: var(--font-mono); font-size: .64rem; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); margin: 0 0 6px; }
    .desc { margin: 0 0 16px; color: var(--lilac-soft); font-size: .9rem; line-height: 1.65; }
    .tags { display: flex; flex-wrap: wrap; gap: 6px; padding-bottom: 18px; }
    .tags span { font-family: var(--font-mono); font-size: .68rem; padding: 4px 10px; border-radius: 99px; color: var(--lilac-soft); background: rgba(185,156,255,.1); border: 1px solid rgba(185,156,255,.25); }

    @media (max-width: 900px) {
      :host { grid-template-columns: 1fr; padding: 56vh 0 10vh; min-height: auto; }
      .title { grid-column: 1; position: static; font-size: 2.6rem; text-shadow: 0 2px 18px rgba(11,7,24,.9); }
      .cards { grid-column: 1; }
    }
  `,
})
export class OQueFaco {
  protected servicos = SERVICOS;
  protected aberto = signal<number | null>(0);
  toggle(i: number) { this.aberto.set(this.aberto() === i ? null : i); }
}
