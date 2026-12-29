import { Injectable, inject } from '@angular/core';
import { Topic } from '../../features/angular-learning/models/topic.model';
import { BehaviorSubject, shareReplay, Observable, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Post } from '../../features/angular-learning/models/post.model';
import { APP_CONFIG } from '../tokens/app-config.token';

@Injectable({
  providedIn: 'root'
})
export class TopicService {

 // instanceId = Math.random();

  private appConfig = inject(APP_CONFIG);

  private postsCache$?: Observable<Post[]>;

  private http = inject(HttpClient);

  getApiUrl(): string {
  return this.appConfig.apiUrl;
}

  private topics: Topic[] = [
    {
      id: 1,
      topicName: 'Angular Components',
      description: 'Understanding Angular components',
      category: 'Angular',
      difficulty: 'Beginner',
      resources: ['Official Documentation']
    },
    {
      id: 2,
      topicName: 'Angular Services',
      description: 'Understanding dependency injection',
      category: 'Angular',
      difficulty: 'Intermediate',
      resources: ['Angular Tutorial', 'YouTube Course']
    }
  ];

  private topicsSubject = new BehaviorSubject<Topic[]>(this.topics);

topics$ = this.topicsSubject.asObservable();

  getAllTopics(): Topic[] {
  return this.topics;
}

// addTopic(topic: Topic): void {
//   this.topics.push(topic);
// }

addTopic(topic: Topic): void {
  this.topics.push(topic);
  this.topicsSubject.next(this.topics);
}

// deleteTopic(id: number): void {
//   this.topics = this.topics.filter(topic => topic.id !== id);
// }

deleteTopic(id: number): void {
  this.topics = this.topics.filter(topic => topic.id !== id);
  this.topicsSubject.next(this.topics);
}

// updateTopic(updatedTopic: Topic): void {
//   const index = this.topics.findIndex(
//     topic => topic.id === updatedTopic.id
//   );

//   if (index !== -1) {
//     this.topics[index] = updatedTopic;
//   }
// }

updateTopic(updatedTopic: Topic): void {
  const index = this.topics.findIndex(topic => topic.id === updatedTopic.id);

  if (index !== -1) {
    this.topics[index] = updatedTopic;
    this.topicsSubject.next(this.topics);
  }
}

// getPosts() {
//   return this.http.get<Post[]>(
//     'https://jsonplaceholder.typicode.com/posts'
//   );
// }

getPosts() {
  if (!this.postsCache$) {
    this.postsCache$ = this.http.get<Post[]>(
      `${this.appConfig.apiUrl}/posts`
    ).pipe(
      shareReplay(1)
    );
  }

  return this.postsCache$;
}

getPostsPaginated(page: number, pageSize: number) {
  return this.http.get<Post[]>(
    `${this.appConfig.apiUrl}/posts`,
    {
      params: {
        _page: page,
        _limit: pageSize
      }
    }
  );
}

private invalidatePostsCache(): void {
  this.postsCache$ = undefined;
}

addPost(post: Post) {
  return this.http.post<Post>(
    `${this.appConfig.apiUrl}/posts`,
    post
  ).pipe(
    tap(() => this.invalidatePostsCache())
  );
}

updatePost(id: number, post: Post) {
  return this.http.put<Post>(
     `${this.appConfig.apiUrl}/posts/${id}`,
    post
  ).pipe(
    tap(() => this.invalidatePostsCache())
  );
}

deletePost(id: number) {
  return this.http.delete(
    `${this.appConfig.apiUrl}/posts/${id}`
  ).pipe(
    tap(() => this.invalidatePostsCache())
  );
}

// testError() {
//   return this.http.get(
//     'https://jsonplaceholder.typicode.com/invalid-endpoint'
//   );
// }

}