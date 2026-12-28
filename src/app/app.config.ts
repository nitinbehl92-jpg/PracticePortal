import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { withPreloading } from '@angular/router';
import { CustomPreloadingService } from './core/services/custom-preloading.service';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { routes } from './app.routes';
import { errorInterceptor } from './core/interceptors/error.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }),
     provideRouter(routes, withPreloading(CustomPreloadingService)),
     provideHttpClient(withInterceptors([authInterceptor, errorInterceptor]))]
};
