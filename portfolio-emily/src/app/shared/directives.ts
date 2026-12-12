import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/** Faz o elemento surgir suavemente quando aparece na tela. */
@Directive({ selector: '[appReveal]', host: { class: 'reveal', '[style.--d]': 'delay() + "s"' } })
export class RevealDirective implements OnInit, OnDestroy {
  delay = input(0, { alias: 'appReveal', transform: (v: unknown) => Number(v) || 0 });
  private el = inject(ElementRef<HTMLElement>);
  private io?: IntersectionObserver;

  ngOnInit() {
    this.io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) {
        e.target.classList.add('in');
        this.io?.unobserve(e.target);
      }
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    this.io.observe(this.el.nativeElement);
  }
  ngOnDestroy() { this.io?.disconnect(); }
}

/** Inclina o card em 3D seguindo o mouse. */
@Directive({
  selector: '[appTilt]',
  host: {
    '(pointermove)': 'move($event)',
    '(pointerleave)': 'leave()',
    style: 'transform-style: preserve-3d; transition: transform .4s cubic-bezier(.2,.8,.2,1); will-change: transform;',
  },
})
export class TiltDirective {
  max = input(8, { alias: 'appTilt', transform: (v: unknown) => Number(v) || 8 });
  private el = inject(ElementRef<HTMLElement>);

  move(e: PointerEvent) {
    if (e.pointerType !== 'mouse') return;
    const r = this.el.nativeElement.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    const m = this.max();
    this.el.nativeElement.style.transform = `perspective(900px) rotateX(${-y * m}deg) rotateY(${x * m}deg) translateY(-4px)`;
    this.el.nativeElement.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
    this.el.nativeElement.style.setProperty('--my', `${(y + 0.5) * 100}%`);
  }
  leave() { this.el.nativeElement.style.transform = ''; }
}
