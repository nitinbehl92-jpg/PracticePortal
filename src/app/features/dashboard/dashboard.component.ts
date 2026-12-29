import { Component, inject, OnInit, DestroyRef, ComponentRef } from '@angular/core';
import { TopicService } from '../../core/services/topic.service';
import { Topic } from '../angular-learning/models/topic.model';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Post } from '../angular-learning/models/post.model';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap, map, of, startWith,
  combineLatest,
  shareReplay } from 'rxjs';
  import { FilterByStatusPipe } from '../../shared/pipes/filter-by-status.pipe';
import { ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { signal, computed, effect } from '@angular/core';
import { APP_CONFIG } from '../../core/tokens/app-config.token';
import { LoggerService } from '../../core/services/logger.service';
import { APP_LOGGER } from '../../core/tokens/app-logger.token';
//import { ViewChild, ViewContainerRef } from '@angular/core';
//import { TemplateRef, ViewChild, ViewContainerRef} from '@angular/core';
import { DynamicNotificationComponent } from '../../shared/components/dynamic-notification/dynamic-notification.component';
import { ProjectedCardComponent } from '../../shared/components/projected-card/projected-card.component';
import { HighlightDirective } from '../../shared/directives/highlight.directive';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, ReactiveFormsModule, ProjectedCardComponent,HighlightDirective, FilterByStatusPipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
 // providers: [TopicService]
  //  providers: [{
  //   provide: APP_CONFIG,
  //   useValue: {
  //     apiUrl: 'https://dashboard-api.example.com',
  //     enableLogging: false
  //   }
  // }]
})
export class DashboardComponent  implements OnInit{

  testPosts = [
  { id: 1, title: 'Angular Basics', status: 'published' },
  { id: 2, title: 'Advanced DI', status: 'draft' },
  { id: 3, title: 'RxJS Operators', status: 'published' },
  { id: 4, title: 'Custom Directives', status: 'draft' }
];

addPublishedPost() {
  this.testPosts.push({
    id: 7,
    title: 'Angular Architecture',
    status: 'published'
  });
}

//   @ViewChild('welcomeTemplate')
// welcomeTemplate!: TemplateRef<any>;

// @ViewChild('templateContainer', { read: ViewContainerRef })
// templateContainer!: ViewContainerRef;

  private logger = inject(LoggerService);
//private appLogger = inject(APP_LOGGER);

  constructor() {
  effect(() => {
    console.log('Quantity changed:', this.quantity());
  });
}

// renderWelcomeTemplate() {
//   this.templateContainer.clear();

//   this.templateContainer.createEmbeddedView(
//     this.welcomeTemplate,
//     { name: 'Rendered from TypeScript' }
//   );
// }

// @ViewChild('notificationContainer', {
//   read: ViewContainerRef
// })
// notificationContainer!: ViewContainerRef;

private notificationRef?: ComponentRef<DynamicNotificationComponent>;

// showNotification(message: string) {
//   this.notificationContainer.clear();

//   this.notificationRef = this.notificationContainer.createComponent(
//     DynamicNotificationComponent
//   );

//   this.notificationRef.setInput('message', message);
// }

// removeNotification() {
//   this.notificationRef?.destroy();
//   this.notificationRef = undefined;
// }

appConfig = inject(APP_CONFIG);

  private cdr = inject(ChangeDetectorRef);
  posts: Post[] = [];

  allPosts: Post[] = [];

  currentPage = 1;
pageSize = 20;
totalPages = 5;
paginatedPosts: Post[] = [];

searchControl = new FormControl('', {
  nonNullable: true
});
private topicService = inject(TopicService);
// private rootTopicService = inject(TopicService, {
//   skipSelf: true
// });
private destroyRef = inject(DestroyRef);
topics: Topic[] = [];
isLoading = false;
apiError = '';
  posts$ = this.topicService.getPosts().pipe(
  shareReplay(1)
);

filteredPosts$ = combineLatest([
  this.posts$,
  this.searchControl.valueChanges.pipe(
    startWith(''),
    debounceTime(500),
    distinctUntilChanged()
  )
]).pipe(
  map(([posts, searchTerm]) => {
    const term = searchTerm.trim().toLowerCase();

    if (!term) {
      return posts;
    }

    return posts.filter(post =>
      post.title.toLowerCase().includes(term)
    );
  })
);

testPagination() {
  this.topicService.getPostsPaginated(1, 20).subscribe(posts => {
    console.log('Paginated posts:', posts);
    console.log('Records received:', posts.length);
  });
}

loadPosts() {
  this.topicService
    .getPostsPaginated(this.currentPage, this.pageSize)
    .subscribe(posts => {
      this.paginatedPosts = posts;
    });
}

nextPage() {
  this.currentPage++;
  this.loadPosts();
}

previousPage() {
  if (this.currentPage > 1) {
    this.currentPage--;
    this.loadPosts();
  }
}


ngOnInit() {

// console.log('Dashboard instance:', this.topicService.instanceId);
// console.log('Root instance:', this.rootTopicService.instanceId);

// console.log(
//   'Same instance:',
//   this.logger === this.appLogger
// );

// this.appLogger.log('Testing useExisting');

this.topicService.topics$
  .pipe(takeUntilDestroyed(this.destroyRef))
  .subscribe(topics => {
    this.topics = topics;
  });

//this.testPagination();
this.loadPosts();

this.topicService.getPostsPaginated(3, 20).subscribe(posts => {
  console.log('Paginated posts:', posts);
  console.log('Records received:', posts.length);
});
// this.topicService.testError().subscribe({
//   next: response => console.log(response),
//   error: error => console.log('Component received error:', error.status)
// });
//  console.log('Dashboard config:', this.appConfig.apiUrl);
// console.log('Service config:', this.topicService.getApiUrl());

// this.topicService.getPosts()
//   .pipe(takeUntilDestroyed(this.destroyRef))
//   .subscribe({
//     // next: (response) => {
//     //   this.posts = response;
//     //   this.allPosts = response;
//     //   this.isLoading = false;
//     // },
//     next: (response) => {
//   this.posts = response;
//   this.allPosts = response;

//   this.cdr.markForCheck();
// },
//     error: (error) => {
//       this.apiError = 'Unable to load posts. Please try again.';
//       this.isLoading = false;
//       console.error('API Error:', error);
//     }
  //});

// this.searchControl.valueChanges
//   .pipe(
//     debounceTime(500),
//     distinctUntilChanged(),
//     switchMap(value => {
//   const searchTerm = value.trim().toLowerCase();

//   if (!searchTerm) {
//     return of(this.allPosts);
//   }

//   return of(this.allPosts).pipe(
//     map(posts =>
//       posts.filter(post =>
//         post.title.toLowerCase().includes(searchTerm)
//       )
//     )
//   );
// }),
//     takeUntilDestroyed(this.destroyRef)
//   )
//   .subscribe(posts => {
//     console.log('Filtered posts:', posts);
//     this.posts = posts;
//   });


}

  createPost() {
  const newPost: Post = {
    userId: 1,
    id: 0,
    title: 'Learning Angular HttpClient',
    body: 'Practising POST request using Angular services.'
  };

  this.topicService.addPost(newPost)
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe({
      next: (response) => {
        console.log('Created Post:', response);
      },
      error: (error) => {
        console.error('POST Error:', error);
      }
    });
}

updatePost() {
  const updatedPost: Post = {
    userId: 1,
    id: 1,
    title: 'Updated Angular Title',
    body: 'This post has been updated using PUT.'
  };

  this.topicService.updatePost(1, updatedPost)
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe({
      next: (response) => {
        console.log('Updated Post:', response);
      },
      error: (error) => {
        console.error('PUT Error:', error);
      }
    });
}

deletePost() {
  this.topicService.deletePost(1)
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe({
      next: (response) => {
        console.log('Deleted Post:', response);
      },
      error: (error) => {
        console.error('DELETE Error:', error);
      }
    });
}

count = signal(0);

increment() {
  this.count.update(value => value + 1);
}

reset() {
  this.count.set(0);
}

// price = signal(500);
// quantity = signal(2);

// total = computed(() => this.price() * this.quantity());

increaseQuantity() {
  this.quantity.update(q => q + 1);
}

price = signal(500);
quantity = signal(2);
total = computed(() => this.price() * this.quantity());

// trackByPostId(index: number, post: Post) {
//   return post.id;
// }

}
