import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withPreloading } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { CustomPreloadingService } from './core/services/custom-preloading.service';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { routes } from './app.routes';
import { errorInterceptor } from './core/interceptors/error.interceptor';
import { APP_CONFIG } from './core/tokens/app-config.token';
import { APP_LOGGER } from './core/tokens/app-logger.token';
import { LoggerService } from './core/services/logger.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withPreloading(CustomPreloadingService)),
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),

  {
  provide: APP_CONFIG,
  useFactory: () => {
    const isDevelopment = true;

    return {
      apiUrl: isDevelopment
        ? 'https://jsonplaceholder.typicode.com'
        : 'https://production-api.example.com',
      enableLogging: isDevelopment
    };
  }
  
},
{
  provide: APP_LOGGER,
  useExisting: LoggerService
}
  ]
};