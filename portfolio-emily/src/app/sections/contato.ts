import { Component, inject } from '@angular/core';
import { PERFIL } from '../data/portfolio.data';
import { RevealDirective } from '../shared/directives';
import { Icon } from '../shared/icon';
import { StageService } from '../three/stage.service';

@Component({
  selector: 'app-contato',
  imports: [RevealDirective, Icon],
  template: `
    <div class="content">
      <span class="hand" appReveal>a próxima linha dessa história…</span>
      <h2 class="section-title" appReveal=".1">Vamos <em>conversar?</em></h2>
      <p appReveal=".2">
        Estou sempre aberta a novas oportunidades, projetos com impacto e boas conversas sobre tecnologia.
        Me chama no LinkedIn ou dá uma olhada no meu código no GitHub.
      </p>
      <div class="actions" appReveal=".3">
        <a class="btn" [href]="p.linkedin" target="_blank" rel="noopener"><app-icon name="linkedin" /> Falar no LinkedIn</a>
        <a class="btn ghost" [href]="p.github" target="_blank" rel="noopener"><app-icon name="github" /> Ver meu GitHub</a>
        <button class="btn ghost" (click)="stage.sayHi()"><app-icon name="hand" /> Tchau!</button>
      </div>
    </div>
    <footer>
      <span>© {{ ano }} {{ p.nome }} {{ p.sobrenome }}</span>
      <span>rodriguesemily1605@gmail.com</span>
    </footer>
  `,
  styles: `
    :host { min-height: 100svh; display: flex; flex-direction: column; width: min(1180px, 100% - 48px); margin: 0 auto; padding-top: 14vh; }
    .content { flex: 1; max-width: 560px; display: flex; flex-direction: column; justify-content: center; }
    .content p { color: var(--muted); font-size: 1.08rem; }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 12px; }
    footer { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; padding: 28px 0; border-top: 1px solid var(--line); color: var(--muted); font-size: .85rem; }
    .heart { color: var(--pink); vertical-align: -3px; }
    @media (max-width: 900px) { :host { padding-top: 56vh; } .content { flex: none; padding-bottom: 8vh; } }
  `,
})
export class Contato {
  protected p = PERFIL;
  protected stage = inject(StageService);
  protected ano = new Date().getFullYear();
}
