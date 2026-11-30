import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { IMAGE_CONFIG, IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { provideClientHydration, withEventReplay, withIncrementalHydration } from '@angular/platform-browser';
import { routes } from './app.routes';

/** Larguras geradas por scripts/process-images.mjs. */
const WIDTHS = [400, 640, 960, 1280];

/** /equipe/x.webp + largura → /equipe/x-640.webp (variantes geradas pelo script de imagens). */
function localWebpLoader(config: ImageLoaderConfig): string {
  if (!config.width || !config.src.endsWith('.webp')) return config.src;
  const w = WIDTHS.find((x) => x >= config.width!) ?? WIDTHS[WIDTHS.length - 1];
  return config.src.replace(/\.webp$/, `-${w}.webp`);
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })),
    provideClientHydration(withEventReplay(), withIncrementalHydration()),
    { provide: IMAGE_LOADER, useValue: localWebpLoader },
    { provide: IMAGE_CONFIG, useValue: { breakpoints: WIDTHS, disableImageSizeWarning: true } },
  ],
};
