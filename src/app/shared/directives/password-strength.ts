import { Directive, ElementRef, HostListener, inject, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appPasswordStrength]',
})
export class PasswordStrength {
  private _elRef = inject(ElementRef<HTMLInputElement>);
  private _render = inject(Renderer2);

  @HostListener('input')
  onInput() {
    const value = this._elRef.nativeElement.value || '';
    const strength = this._calculateStrength(value);

    let color = 'text-grey-500';

    if (value.length > 0) {
      if (strength <= 1) color = 'text-red-500';
      else if (strength === 2) color = 'text-yellow-500';
      else color = 'text-green-500';
    }

    this._render.setStyle(this._elRef.nativeElement, 'border-color', color);
    this._render.setStyle(this._elRef.nativeElement, 'ring-width', strength > 0 ? '2px' : '0px');
  }

  private _calculateStrength(value: string): number {
    let score = 0;

    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;

    return score;
  }
}
