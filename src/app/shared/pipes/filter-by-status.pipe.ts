import { Pipe, PipeTransform } from '@angular/core';

interface Post {
  id: number;
  title: string;
  status: string;
}

@Pipe({
  name: 'filterByStatus',
  standalone: true
})
export class FilterByStatusPipe implements PipeTransform {

  private cachedPosts: Post[] | null = null;
private cachedStatus = '';
private cachedResult: Post[] = [];

  transform(posts: Post[], status: string): Post[] {

  if (!posts) {
    return [];
  }

  if (
    posts === this.cachedPosts &&
    status === this.cachedStatus
  ) {
    return this.cachedResult;
  }

  //console.log('Filtering posts...');

  this.cachedPosts = posts;
  this.cachedStatus = status;

  this.cachedResult = posts.filter(
    post => post.status === status
  );

  return this.cachedResult;
}
}