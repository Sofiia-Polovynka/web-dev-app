import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]', 
  standalone: true
})
export class HighlightDirective {
  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('mouseenter') onMouseEnter() {
    this.changeStyle('0 10px 20px rgba(0,0,0,0.2)', 'translateY(-5px)');
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.changeStyle(null, null);
  }

  private changeStyle(shadow: string | null, transform: string | null) {
    this.renderer.setStyle(this.el.nativeElement, 'box-shadow', shadow);
    this.renderer.setStyle(this.el.nativeElement, 'transform', transform);
    this.renderer.setStyle(this.el.nativeElement, 'transition', '0.3s ease');
  }
}
