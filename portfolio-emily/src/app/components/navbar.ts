import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Icon } from '../shared/icon';
import { PERFIL } from '../data/portfolio.data';

@Component({
  selector: 'app-navbar',
  imports: [Icon],
  template: `
    <header [class.scrolled]="scrolled()">
      <nav class="bar">
        <a class="logo" href="#inicio" (click)="open.set(false)">emily<span>.</span>dev</a>
        <ul class="links" [class.open]="open()">
          @for (l of links; track l.id) {
            <li><a [href]="'#' + l.id" [class.active]="active() === l.id" (click)="open.set(false)">{{ l.label }}</a></li>
          }
          <li class="mobile-social">
            <a [href]="perfil.linkedin" target="_blank" rel="noopener"><app-icon name="linkedin" /> LinkedIn</a>
            <a [href]="perfil.github" target="_blank" rel="noopener"><app-icon name="github" /> GitHub</a>
          </li>
        </ul>
        <button class="burger" (click)="open.set(!open())" [attr.aria-label]="open() ? 'Fechar menu' : 'Abrir menu'">
          <app-icon [name]="open() ? 'close' : 'menu'" />
        </button>
      </nav>
      <div class="progress" [style.transform]="'scaleX(' + progress() + ')'"></div>
    </header>
  `,
  styles: `
    header { position: fixed; top: 0; left: 0; right: 0; z-index: 50; transition: background .4s, border-color .4s; border-bottom: 1px solid transparent; }
    header.scrolled { background: rgba(11, 7, 24, 0.62); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-color: var(--line); }
    .bar { height: var(--nav-h); width: min(1240px, 100% - 40px); margin: 0 auto; display: flex; align-items: center; gap: 24px; }
    .logo { font-family: var(--font-display); font-weight: 700; font-size: 1.25rem; letter-spacing: -.02em; margin-right: auto; }
    .logo span { color: var(--lilac); }
    .links { display: flex; gap: 4px; list-style: none; margin: 0; padding: 0; }
    .links { gap: 8px; }
    .links a { position: relative; display: block; padding: 8px 12px; font-family: var(--font-mono); font-weight: 700; font-size: .7rem; letter-spacing: .08em; text-transform: uppercase; color: var(--text); opacity: .82; transition: color .25s, opacity .25s; }
    .links a::after { content: ''; position: absolute; left: 12px; right: 12px; bottom: 2px; height: 2px; background: var(--lilac); transform: scaleX(0); transform-origin: left; transition: transform .35s cubic-bezier(.2,.8,.2,1); }
    .links a:hover { opacity: 1; color: var(--lilac-soft); }
    .links a.active { color: var(--lilac); opacity: 1; }
    .links a.active::after, .links a:hover::after { transform: scaleX(1); }
    .burger { display: none; background: none; border: 0; font-size: 1.5rem; padding: 6px; }
    .mobile-social { display: none; }
    .progress { position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; transform-origin: left; background: linear-gradient(90deg, var(--lilac-strong), var(--pink)); }

    @media (max-width: 900px) {
      .burger { display: inline-flex; }
      .links {
        position: fixed; inset: var(--nav-h) 0 auto 0; flex-direction: column; gap: 2px;
        padding: 16px 20px 28px; background: rgba(14, 9, 32, .96); backdrop-filter: blur(16px);
        border-bottom: 1px solid var(--line);
        transform: translateY(-12px); opacity: 0; pointer-events: none; transition: .3s ease;
      }
      .links.open { transform: none; opacity: 1; pointer-events: auto; }
      .links a { font-size: .95rem; padding: 14px 14px; }
      .links a::after { left: 14px; right: auto; width: 28px; }
      .mobile-social { display: flex; gap: 10px; margin-top: 10px; }
      .mobile-social a { display: inline-flex; gap: 8px; align-items: center; border: 1px solid var(--line); border-radius: 99px; text-transform: none; letter-spacing: 0; font-family: var(--font-body); font-weight: 500; }
      .mobile-social a::after { display: none; }
    }
  `,
})
export class Navbar implements OnInit, OnDestroy {
  protected perfil = PERFIL;
  protected links = [
    { id: 'sobre', label: 'Sobre' },
    { id: 'o-que-faco', label: 'O que eu faço' },
    { id: 'trajetoria', label: 'Trajetória' },
    { id: 'projetos', label: 'Projetos' },
    { id: 'tecnologias', label: 'Tecnologias' },
    { id: 'contato', label: 'Contato' },
  ];
  protected active = signal('');
  protected scrolled = signal(false);
  protected progress = signal(0);
  protected open = signal(false);
  private io?: IntersectionObserver;

  ngOnInit() {
    addEventListener('scroll', this.onScroll, { passive: true });
    this.io = new IntersectionObserver(es => {
      for (const e of es) if (e.isIntersecting) {
        const id = e.target.id === 'redes' ? 'projetos' : e.target.id === 'inicio' ? '' : e.target.id;
        this.active.set(id);
      }
    }, { rootMargin: '-45% 0px -50% 0px' });
    setTimeout(() => document.querySelectorAll('main > section[id]').forEach(s => this.io!.observe(s)));
  }

  private onScroll = () => {
    this.scrolled.set(scrollY > 30);
    const max = document.documentElement.scrollHeight - innerHeight;
    this.progress.set(max > 0 ? scrollY / max : 0);
  };

  ngOnDestroy() { removeEventListener('scroll', this.onScroll); this.io?.disconnect(); }
}

@Component({
  selector: 'app-social-rail',
  imports: [Icon],
  template: `
    <a [href]="perfil.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn"><app-icon name="linkedin" /></a>
    <a [href]="perfil.github" target="_blank" rel="noopener" aria-label="GitHub"><app-icon name="github" /></a>
    <span class="line"></span>
  `,
  styles: `
    :host { position: fixed; left: 26px; bottom: 0; z-index: 40; display: flex; flex-direction: column; align-items: center; gap: 14px; }
    a { width: 40px; height: 40px; display: grid; place-items: center; border-radius: 50%; color: var(--muted); border: 1px solid var(--line); background: rgba(20,12,44,.5); backdrop-filter: blur(8px); transition: .3s cubic-bezier(.2,.9,.3,1.4); font-size: 1.05rem; }
    a:hover { color: #170c33; background: var(--lilac); transform: translateY(-4px) rotate(-8deg); }
    .line { width: 1px; height: 90px; background: linear-gradient(var(--lilac), transparent); }
    @media (max-width: 900px) { :host { display: none; } }
  `,
})
export class SocialRail { protected perfil = PERFIL; }
