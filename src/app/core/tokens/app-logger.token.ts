import { InjectionToken } from '@angular/core';
import { LoggerService } from '../services/logger.service';

export const APP_LOGGER = new InjectionToken<LoggerService>(
  'app.logger'
);