import { Component, Input  } from '@angular/core';


@Component({
  selector: 'app-dynamic-notification',
  imports: [],
  templateUrl: './dynamic-notification.component.html',
  styleUrl: './dynamic-notification.component.scss'
})
export class DynamicNotificationComponent {

  @Input() message = '';

}
