import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError, retry, timer } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  return next(req).pipe(
    retry({
  count: 2,
  delay: (error, retryCount) => {
    if (error.status === 0 || error.status >= 500) {
    return timer(retryCount * 1000);
    }

    return throwError(() => error);
  }
}),
    catchError(error => {

      if (error.status === 401) {
        console.error('Unauthorized! Please login again.');
      }
      else if (error.status === 403) {
        console.error('Access forbidden.');
      }
      else if (error.status === 404) {
        console.error('Resource not found.');
      }
      else if (error.status >= 500) {
        console.error('Server error occurred.');
      }

      return throwError(() => error);
    })
  );
};