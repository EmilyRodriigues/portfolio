import { Component } from '@angular/core';
import { PROJETOS } from '../data/portfolio.data';
import { RevealDirective, TiltDirective } from '../shared/directives';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-projetos',
  imports: [RevealDirective, TiltDirective, Icon],
  template: `
    <h2 class="title" appReveal>Meus <em>Projetos</em></h2>

    <div class="grid">
      @for (p of projetos; track p.nome; let i = $index) {
        <article class="card" [appReveal]="i * 0.12" appTilt="5">
          <div class="media">
            @if (p.imagem) {
            <img class="shot-bg" [src]="p.imagem" alt="" aria-hidden="true" />
            <img class="shot" [src]="p.imagem" [alt]="'Tela do projeto ' + p.nome" loading="lazy" />            } @else {
              <div class="visual">
                @switch (p.visual) {
                  @case ('elo') {
                    <div class="browser">
                      <div class="dots"><i></i><i></i><i></i><span>elomaterno.netlify.app</span></div>
                      <div class="screen">
                        <div class="logo-elo"><app-icon name="heart" /> EloMaterno</div>
                        <div class="row">
                          <div class="tile"><b>Psicólogas</b><small>gratuito</small></div>
                          <div class="tile"><b>Advogadas</b><small>voluntárias</small></div>
                          <div class="tile"><b>Fórum</b><small>acolhimento</small></div>
                        </div>
                        <div class="chat">
                          <span class="bubble me">Oi, Elô! Preciso de ajuda</span>
                          <span class="bubble elo">Estou aqui com você 💜</span>
                        </div>
                      </div>
                    </div>
                  }
                  @case ('alfa') {
                    <div class="book">
                      <div class="page l"><span class="star s1">✦</span><span class="star s2">✦</span><span class="moon"></span></div>
                      <div class="page r"><p class="typing">Era uma vez uma menina que programava estrelas…</p></div>
                    </div>
                  }
                  @case ('magia') {
                    <div class="magia">
                      <span class="spark k1">✦</span><span class="spark k2">✦</span><span class="spark k3">✦</span>
                      <svg class="hat" viewBox="0 0 120 120" aria-hidden="true">
                        <ellipse cx="60" cy="92" rx="46" ry="10" fill="#2a1a5a"/>
                        <path d="M34 92V44c0-6 52-6 52 0v48z" fill="#1a1030"/>
                        <path d="M34 72h52v10H34z" fill="#ff6fa8"/>
                        <ellipse cx="60" cy="44" rx="26" ry="6" fill="#2d1d55"/>
                        <path d="M60 40c-6-14 8-26 18-22" stroke="#b99cff" stroke-width="3" fill="none" stroke-linecap="round"/>
                        <circle cx="80" cy="17" r="5" fill="#ffe39a"/>
                      </svg>
                      <span class="balloon b1"></span><span class="balloon b2"></span>
                    </div>
                  }
                }
              </div>
            }
            <span class="tag">{{ p.etiqueta }}</span>
            @if (p.links[0]; as l) {
              <a class="go" [href]="l.url" target="_blank" rel="noopener" [attr.aria-label]="'Abrir ' + p.nome"><app-icon name="arrow" /></a>
            }
          </div>

          <div class="info">
            <p class="meta">0{{ i + 1 }} · {{ p.selo }}</p>
            <h3>{{ p.nome }}</h3>
            <p class="cat">{{ p.categorias }}</p>
            <p class="desc">{{ p.descricao }}</p>

            @if (p.tecnologias.length) {
              <p class="label">Tecnologias</p>
              <ul class="techs">
                @for (t of p.tecnologias; track t.nome) {
                  <li>
                    <span class="ic">
                      @if (t.icone) { <img [src]="t.icone" alt="" [class.inv]="t.inverter" /> } @else { {{ t.simbolo }} }
                    </span>
                    {{ t.nome }}
                  </li>
                }
              </ul>
            }

            @if (p.links.length) {
              <div class="links">
                @for (l of p.links; track l.url) {
                  <a [href]="l.url" target="_blank" rel="noopener">{{ l.texto }} <app-icon name="arrow" /></a>
                }
              </div>
            }
          </div>
        </article>
      }
    </div>
  `,
  styles: `
    :host { display: block; width: min(1180px, 100% - 48px); margin: 0 auto; padding: 14vh 0; }
    .title { font-size: clamp(2.4rem, 5vw, 3.6rem); font-weight: 500; margin-bottom: 6vh; }
    .title em { font-family: var(--font-hand); color: var(--lilac); font-size: 1.15em; font-weight: 600; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 22px; align-items: start; }
    .card { position: relative; padding: 12px; border-radius: 18px; background: rgba(18, 11, 40, .78); border: 1px solid rgba(185,156,255,.25);
      box-shadow: 0 0 0 1px rgba(185,156,255,.04), 0 30px 60px -30px rgba(120,80,230,.45); transition: border-color .3s; }
    .card:hover { border-color: rgba(185,156,255,.55); }
    .card::after { content: ''; position: absolute; inset: 0; pointer-events: none; border-radius: inherit;
      background: radial-gradient(380px circle at var(--mx, 50%) var(--my, 0%), rgba(185,156,255,.14), transparent 45%); }

    .media { position: relative; aspect-ratio: 16 / 10; border-radius: 12px; overflow: hidden;
    background: radial-gradient(circle at 30% 20%, rgba(185,156,255,.35), transparent 60%), linear-gradient(160deg, #2a1a5a, #140b30); }
    .shot-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: blur(18px) brightness(.55); transform: scale(1.15); }
    .shot { position: relative; width: 100%; height: 100%; object-fit: contain; transition: transform .6s cubic-bezier(.2,.8,.2,1); }    .card:hover .shot { transform: scale(1.05); }
    .visual { position: absolute; inset: 0; display: grid; place-items: center; }
    .tag { position: absolute; left: 10px; bottom: 10px; font-family: var(--font-mono); font-size: .66rem; padding: 5px 10px; border-radius: 99px; background: rgba(10,6,22,.75); color: var(--text); backdrop-filter: blur(6px); }
    .go { position: absolute; right: 10px; bottom: 10px; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; background: var(--lilac); color: #170c33; transition: transform .3s cubic-bezier(.2,.9,.3,1.5); }
    .go:hover { transform: rotate(45deg) scale(1.1); }

    .info { padding: 16px 8px 8px; }
    .meta { font-family: var(--font-mono); font-size: .68rem; color: var(--muted); margin: 0 0 6px; }
    h3 { font-size: 1.5rem; }
    .cat { margin: 4px 0 10px; font-family: var(--font-hand); color: var(--lilac); font-size: 1.2rem; }
    .desc { color: var(--lilac-soft); font-size: .9rem; line-height: 1.65; margin: 0 0 14px; }
    .label { font-family: var(--font-mono); font-size: .64rem; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); margin: 0 0 8px; }
    .techs { list-style: none; padding: 0; margin: 0 0 14px; display: flex; flex-wrap: wrap; gap: 12px 10px; }
    .techs li { width: 58px; text-align: center; }
    .techs li { display: grid; justify-items: center; gap: 4px; font-size: .66rem; color: var(--muted); font-family: var(--font-mono); }
    .ic { width: 30px; height: 30px; display: grid; place-items: center; font-size: 1.05rem; color: var(--lilac-soft); }
    .ic img { width: 24px; height: 24px; }
    .ic img.inv { filter: invert(1); }
    .links { display: flex; flex-wrap: wrap; gap: 8px; }
    .links a { display: inline-flex; align-items: center; gap: 6px; font-family: var(--font-mono); font-size: .72rem; padding: 7px 14px; border-radius: 99px; border: 1px solid rgba(185,156,255,.35); color: var(--lilac-soft); transition: background .25s; }
    .links a:hover { background: rgba(185,156,255,.16); }

    /* ilustrações (aparecem enquanto não houver imagem do projeto) */
    .browser { width: 84%; border-radius: 10px; overflow: hidden; background: #fdf8ff; box-shadow: 0 20px 40px -16px rgba(0,0,0,.6); transform: rotate(-3deg); transition: transform .6s cubic-bezier(.2,.8,.2,1); font-size: .7rem; }
    .card:hover .browser { transform: rotate(0) scale(1.03); }
    .dots { display: flex; align-items: center; gap: 5px; padding: 6px 10px; background: #efe6fb; font-size: .6rem; color: #8b78b0; }
    .dots i { width: 7px; height: 7px; border-radius: 50%; background: #d7c6f4; }
    .dots span { margin-left: 6px; }
    .screen { padding: 10px; color: #3b2a63; display: grid; gap: 8px; }
    .logo-elo { display: flex; align-items: center; gap: 5px; font-family: var(--font-display); font-weight: 700; color: #8a5cf0; }
    .logo-elo app-icon { color: #ff6fa8; animation: beat 1.4s infinite; }
    .row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
    .tile { background: #f2eafe; border-radius: 8px; padding: 6px; display: grid; font-size: .62rem; }
    .tile small { color: #8b78b0; font-size: .56rem; }
    .chat { display: grid; gap: 5px; }
    .bubble { padding: 5px 9px; border-radius: 12px; font-size: .6rem; max-width: 80%; }
    .bubble.me { justify-self: end; background: #8a5cf0; color: #fff; }
    .bubble.elo { background: #f2eafe; }
    .book { display: flex; perspective: 600px; filter: drop-shadow(0 20px 30px rgba(0,0,0,.5)); }
    .page { width: 110px; height: 128px; background: #fffaf0; position: relative; }
    .page.l { border-radius: 10px 0 0 10px; background: linear-gradient(160deg, #3a2a7a, #6b4dc4); transform: rotateY(12deg); transform-origin: right; }
    .page.r { border-radius: 0 10px 10px 0; padding: 14px 12px; transform: rotateY(-12deg); transform-origin: left; }
    .typing { margin: 0; font-family: var(--font-hand); color: #4a3780; font-size: 1rem; line-height: 1.2; }
    .star { position: absolute; color: #ffe39a; animation: twinkle 2s infinite; }
    .s1 { top: 20px; left: 22px; } .s2 { top: 60px; left: 70px; animation-delay: .7s; }
    .moon { position: absolute; bottom: 20px; left: 26px; width: 30px; height: 30px; border-radius: 50%; box-shadow: 7px -5px 0 0 #ffe39a; }
    .magia { position: relative; width: 100%; height: 100%; display: grid; place-items: center; }
    .hat { width: 120px; animation: bob 3s ease-in-out infinite; filter: drop-shadow(0 18px 20px rgba(0,0,0,.45)); }
    .spark { position: absolute; color: #ffe39a; font-size: 1.2rem; animation: twinkle 1.8s infinite; }
    .k1 { top: 18%; left: 30%; } .k2 { top: 30%; right: 26%; animation-delay: .5s; font-size: .9rem; } .k3 { bottom: 26%; left: 24%; animation-delay: 1s; }
    .balloon { position: absolute; width: 34px; height: 42px; border-radius: 50%; animation: bob 4s ease-in-out infinite; }
    .balloon::after { content: ''; position: absolute; left: 50%; top: 100%; width: 1px; height: 40px; background: rgba(255,255,255,.4); }
    .b1 { left: 12%; top: 18%; background: radial-gradient(circle at 35% 30%, #ffc2e2, #ff6fa8); }
    .b2 { right: 12%; top: 24%; background: radial-gradient(circle at 35% 30%, #e2d4ff, #9a72ff); animation-delay: -1.5s; }
    @keyframes beat { 50% { transform: scale(1.25); } }
    @keyframes twinkle { 50% { opacity: .3; transform: scale(.7); } }
    @keyframes bob { 50% { transform: translateY(-10px) rotate(3deg); } }
  `,
})
export class Projetos {
  protected projetos = PROJETOS;
}
