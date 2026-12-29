import { Directive, HostBinding, HostListener, Input } from '@angular/core';


@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective {

  @Input() highlightColor = 'yellow';

  @HostBinding('style.backgroundColor')
  backgroundColor = 'transparent';

 @HostListener('mouseenter')
onMouseEnter() {
  this.backgroundColor = this.highlightColor;
}

  @HostListener('mouseleave')
  onMouseLeave() {
    this.backgroundColor = 'transparent';
  }
}
