import { Component } from '@angular/core';
import { PERFIL, STACK_HERO } from '../data/portfolio.data';

@Component({
  selector: 'app-hero',
  template: `
    <div class="left">
      <p class="hand hi">{{ p.saudacao }}</p>
      <h1 class="name" aria-label="Emily">
        @for (l of letters(p.nome); track $index) { <span [style.--i]="$index">{{ l }}</span> }
      </h1>
      <p class="surname">{{ p.sobrenome }}</p>
    </div>

    <div class="right">
      <p class="stack">{{ p.stackCurta }}</p>
      <h2 class="role">{{ p.cargo[0] }}<br /><em>{{ p.cargo[1] }}</em></h2>
      <ul class="techs" aria-label="Tecnologias que eu uso">
        @for (t of stack; track t.nome; let i = $index) {
          <li [style.--i]="i" [attr.data-nome]="t.nome">
            <img [src]="t.icone" [alt]="t.nome" [class.inv]="t.inverter" />
          </li>
        }
      </ul>
    </div>

    <a class="scroll" href="#sobre" aria-label="Rolar para baixo"><span></span></a>
  `,
  styles: `
    :host {
      position: relative; display: grid; min-height: 100svh;
      grid-template-columns: 1fr minmax(260px, 30vw) 1fr;
      align-items: center;
      padding: calc(var(--nav-h) + 10px) max(4vw, 80px) 40px;
    }
    .left { grid-column: 1; text-align: right; padding-right: 2vw; }
    .right { grid-column: 3; padding-left: 2vw; }
    .hi { font-size: 2rem; margin: 0 0 4px; animation: pop .8s .2s both cubic-bezier(.2,.9,.3,1.4); }
    .name { font-size: clamp(3.6rem, 8vw, 7.2rem); font-weight: 700; display: inline-flex; }
    .name span { display: inline-block; animation: rise .9s calc(.35s + var(--i) * .07s) both cubic-bezier(.2,.9,.25,1.3); }
    .name span:hover { color: var(--lilac); transform: translateY(-8px) rotate(-6deg); transition: .2s; }
    .surname { margin: 4px 0 0; color: var(--muted); letter-spacing: .4em; text-transform: uppercase; font-size: .8rem; animation: fade 1s .9s both; }
    .stack { font-family: var(--font-hand); color: var(--lilac); font-size: 1.45rem; margin: 0 0 8px; animation: fade 1s .6s both; }
    .role { font-size: clamp(2rem, 3.4vw, 3.3rem); text-transform: uppercase; animation: rise 1s .7s both cubic-bezier(.2,.9,.25,1.2); }
    .role em { font-style: italic; font-weight: 500; background: linear-gradient(90deg, var(--lilac), var(--pink)); -webkit-background-clip: text; background-clip: text; color: transparent; }
    .techs { list-style: none; margin: 20px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; max-width: 330px; }
    .techs li { position: relative; width: 40px; height: 40px; border-radius: 12px; display: grid; place-items: center;
      background: rgba(30, 18, 64, .65); border: 1px solid var(--line); backdrop-filter: blur(8px);
      animation: pop .6s calc(1s + var(--i) * .06s) both cubic-bezier(.2,.9,.3,1.5); transition: transform .3s cubic-bezier(.2,.9,.3,1.5), border-color .3s; }
    .techs img { width: 22px; height: 22px; }
    .techs img.inv { filter: invert(1); }
    .techs li:hover { transform: translateY(-6px) scale(1.12); border-color: var(--lilac); }
    .techs li::after { content: attr(data-nome); position: absolute; bottom: calc(100% + 8px); left: 50%; translate: -50% 4px; white-space: nowrap;
      font-family: var(--font-mono); font-size: .65rem; padding: 4px 8px; border-radius: 6px; background: var(--lilac); color: #170c33; opacity: 0; pointer-events: none; transition: .2s; }
    .techs li:hover::after { opacity: 1; translate: -50% 0; }
    .scroll { position: absolute; left: 50%; bottom: 28px; translate: -50% 0; width: 26px; height: 42px; border: 1.5px solid var(--line); border-radius: 99px; display: flex; justify-content: center; padding-top: 7px; }
    .scroll span { width: 3px; height: 8px; border-radius: 3px; background: var(--lilac); animation: wheel 1.6s infinite; }

    @keyframes rise { from { opacity: 0; transform: translateY(60px) rotate(6deg); } to { opacity: 1; transform: none; } }
    @keyframes pop { from { opacity: 0; transform: scale(.6) rotate(-8deg); } to { opacity: 1; transform: none; } }
    @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
    @keyframes wheel { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(14px); opacity: 0; } }

    @media (max-width: 900px) {
      :host { grid-template-columns: 1fr; grid-template-rows: auto 1fr auto; padding: calc(var(--nav-h) + 8px) 22px 64px; text-align: center; }
      .left { grid-column: 1; grid-row: 1; text-align: center; padding: 0; align-self: start; text-shadow: 0 2px 18px rgba(11,7,24,.9); }
      .right { grid-column: 1; grid-row: 3; padding: 14px; background: rgba(14,9,32,.6); backdrop-filter: blur(10px); border: 1px solid var(--line); border-radius: 18px; }
      .hi { font-size: 1.6rem; }
      .name { font-size: 3.4rem; }
      .role { font-size: 1.8rem; }
      .stack { font-size: 1.2rem; margin-bottom: 4px; }
      .surname { letter-spacing: .3em; }
      .techs { justify-content: center; max-width: none; margin-top: 14px; gap: 6px; }
      .techs li { width: 34px; height: 34px; border-radius: 10px; }
      .techs img { width: 19px; height: 19px; }
      .scroll { bottom: 16px; }
    }
  `,
})
export class Hero {
  protected p = PERFIL;
  protected stack = STACK_HERO;
  protected letters = (s: string) => s.split('');
}
