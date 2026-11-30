import { ChangeDetectionStrategy, Component, afterNextRender, inject, isDevMode } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/header.component';
import { FooterComponent } from './shared/footer.component';
import { WhatsappFabComponent } from './shared/whatsapp-fab.component';
import { ScrollAnimationService } from './core/animations/scroll-animation.service';
import { launchPendencies } from './core/data/site-content';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, WhatsappFabComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <app-header />
    <router-outlet />
    <app-footer />
    <app-whatsapp-fab />
  `,
})
export class App {
  constructor() {
    const anim = inject(ScrollAnimationService);
    afterNextRender(() => {
      anim.init();
      if (isDevMode()) {
        const p = launchPendencies();
        if (p.length) console.info('[Pendências para o lançamento]', p);
      }
    });
  }
}
