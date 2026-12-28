import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-topic-editor',
  imports: [FormsModule],
  templateUrl: './topic-editor.component.html',
  styleUrl: './topic-editor.component.scss'
})
export class TopicEditorComponent {

topicContent = '';
hasUnsavedChanges = false;

onContentChange() {
  this.hasUnsavedChanges = true;
}

}
