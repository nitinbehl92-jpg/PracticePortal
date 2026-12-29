import { Component } from '@angular/core';
import { ContentChild, ElementRef, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-projected-card',
  imports: [CommonModule],
  templateUrl: './projected-card.component.html',
  styleUrl: './projected-card.component.scss'
})
export class ProjectedCardComponent {

@ContentChild('cardFooter')
cardFooter?: TemplateRef<any>;
}
