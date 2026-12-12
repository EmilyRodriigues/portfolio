import { Injectable, signal } from '@angular/core';
import type { StageName } from './world';

/** Liga as seções da página à cena 3D. */
@Injectable({ providedIn: 'root' })
export class StageService {
  readonly stage = signal<StageName>('hero');
  readonly hiCount = signal(0);

  sayHi() { this.hiCount.update(n => n + 1); }
}
