import { Component } from '@angular/core';
import { SceneCanvas } from './components/scene-canvas';
import { Navbar, SocialRail } from './components/navbar';
import { Hero } from './sections/hero';
import { Sobre } from './sections/sobre';
import { OQueFaco } from './sections/o-que-faco';
import { Trajetoria } from './sections/trajetoria';
import { Projetos } from './sections/projetos';
import { Redes } from './sections/redes';
import { Tecnologias } from './sections/tecnologias';
import { Contato } from './sections/contato';

@Component({
  selector: 'app-root',
  imports: [SceneCanvas, Navbar, SocialRail, Hero, Sobre, OQueFaco, Trajetoria, Projetos, Redes, Tecnologias, Contato],
  template: `
    <app-scene-canvas />
    <app-navbar />
    <app-social-rail />
    <div class="cursor" aria-hidden="true"></div>
    <main>
      <section id="inicio" data-stage="hero"><app-hero /></section>
      <section id="sobre" data-stage="about"><app-sobre /></section>
      <section id="o-que-faco" data-stage="desk"><app-o-que-faco /></section>
      <section id="trajetoria" data-stage="hidden"><app-trajetoria /></section>
      <section id="projetos" data-stage="hidden"><app-projetos /></section>
      <section id="redes" data-stage="social"><app-redes /></section>
      <section id="tecnologias" data-stage="hidden"><app-tecnologias /></section>
      <section id="contato" data-stage="contato"><app-contato /></section>
    </main>
  `,
  styles: `
    .cursor { position: fixed; left: 0; top: 0; width: 420px; height: 420px; margin: -210px 0 0 -210px; border-radius: 50%; pointer-events: none; z-index: 0;
      background: radial-gradient(circle, rgba(170,130,255,.14), transparent 60%); transform: translate(var(--cx, -999px), var(--cy, -999px)); transition: transform .25s ease-out; }
    @media (pointer: coarse) { .cursor { display: none; } }
  `,
  host: { '(window:pointermove)': 'cursor($event)' },
})
export class App {
  cursor(e: PointerEvent) {
    const c = document.documentElement;
    c.style.setProperty('--cx', e.clientX + 'px');
    c.style.setProperty('--cy', e.clientY + 'px');
  }
}
