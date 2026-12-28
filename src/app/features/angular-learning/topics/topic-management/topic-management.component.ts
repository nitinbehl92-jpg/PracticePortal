import {
  FormBuilder,
  FormControl,
  Validators,
  ReactiveFormsModule,
  AbstractControl,
  FormArray
} from '@angular/forms';
import { Component , inject , OnInit } from '@angular/core';
import { TopicService } from '../../../../core/services/topic.service';
//import { FormControl, FormGroup, Validators  } from '@angular/forms';
//import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Topic } from '../../models/topic.model';
import { DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-topic-management',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './topic-management.component.html',
  styleUrl: './topic-management.component.scss'
})
export class TopicManagementComponent  implements OnInit {

  //constructor(private fb: FormBuilder) {}

  private fb = inject(FormBuilder);
  private topicService = inject(TopicService);
  private destroyRef = inject(DestroyRef);

  topicForm = this.fb.group({
  topicName: ['', [
    Validators.required,
    Validators.minLength(3),
    Validators.maxLength(30),
     this.noTestValidator
  ]],
  description: [''],
  category: [''],
  difficulty: [''],
  resources: this.fb.array([])
});
//   topicForm = new FormGroup({
//   topicName: new FormControl('', [
//   Validators.required,
//   Validators.minLength(3),
//   Validators.maxLength(30)
// ]),
//   description: new FormControl(''),
//   category: new FormControl(''),
//   difficulty: new FormControl('')
// });

showFormData() {
  console.log(this.topicForm.value);
}

noTestValidator(control: AbstractControl) {
  if (control.value?.toLowerCase().includes('test')) {
    return { containsTest: true };
  }

  return null;
}

get resources(): FormArray {
  return this.topicForm.get('resources') as FormArray;
}

addResource() {
  this.resources.push(new FormControl(''));
}

removeResource(index: number) {
  this.resources.removeAt(index);
}

// submitForm() {
//   if (this.topicForm.invalid) {
//     this.topicForm.markAllAsTouched();
//     return;
//   }

//   console.log('Form Submitted:', this.topicForm.value);
//   this.topicForm.reset();
// }

submitForm() {
  if (this.topicForm.invalid) {
    this.topicForm.markAllAsTouched();
    return;
  }

  const topicData: Topic = {
    id: this.editingTopicId ?? Date.now(),
    topicName: this.topicForm.value.topicName!,
    description: this.topicForm.value.description ?? '',
    category: this.topicForm.value.category ?? '',
    difficulty: this.topicForm.value.difficulty ?? '',
    resources: this.resources.value as string[]
  };

  if (this.editingTopicId !== null) {
    this.topicService.updateTopic(topicData);
  } else {
    this.topicService.addTopic(topicData);
  }

  this.topics = this.topicService.getAllTopics();

  this.editingTopicId = null;
  this.topicForm.reset();
  this.resources.clear();
}

topics: Topic[] = [];

// ngOnInit() {
//   this.topics = this.topicService.getAllTopics();
// }

ngOnInit() {
   this.topicService.topics$
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(topics => {
      this.topics = topics;
    });
}

deleteTopic(id: number) {
  this.topicService.deleteTopic(id);
  this.topics = this.topicService.getAllTopics();
}

editingTopicId: number | null = null;

editTopic(topic: Topic) {
  this.editingTopicId = topic.id;

  this.topicForm.patchValue({
    topicName: topic.topicName,
    description: topic.description,
    category: topic.category,
    difficulty: topic.difficulty
  });

  this.resources.clear();

  topic.resources.forEach(resource => {
    this.resources.push(new FormControl(resource));
  });
}

}



