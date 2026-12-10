import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { PreloadAllModules, provideRouter, withPreloading } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Preloading: després de la càrrega inicial, els chunks lazy es descarreguen en segon pla
    provideRouter(routes, withPreloading(PreloadAllModules))
  ]
};
