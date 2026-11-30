import { ChangeDetectionStrategy, Component, DOCUMENT, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CLINIC, NAV_LINKS, SITE } from '../core/data/site-content';
import { ADDRESS, MAPS_URL } from '../core/data/location';
import { SPECIALTIES, Specialty } from '../core/data/specialties';
import { TeamUiService } from '../core/team-ui.service';
import { ParallaxDirective } from '../core/animations/media.directives';
import { WhatsappButtonComponent } from './whatsapp-button.component';
import { WhatsappService } from '../core/contact/whatsapp.service';
import { IconComponent, UiIcon } from './icon.component';

/**
 * Rodapé: faixa de CTA, 4 colunas (marca, navegação, áreas, contato) e linha inferior.
 * Dados obrigatórios da clínica (Res. CFM 2.336/2023: diretor técnico com CRM, CNPJ e registro no
 * CRM-BA) e redes sociais ficam ocultos até serem informados.
 */
@Component({
  selector: 'app-footer',
  imports: [RouterLink, ParallaxDirective, WhatsappButtonComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  private readonly doc = inject(DOCUMENT);
  private readonly ui = inject(TeamUiService);

  protected readonly site = SITE;
  protected readonly clinic = CLINIC;
  protected readonly address = ADDRESS;
  protected readonly mapsUrl = MAPS_URL;
  protected readonly waUrl = inject(WhatsappService).link({ kind: 'default' });
  protected readonly links = NAV_LINKS;
  protected readonly areas = SPECIALTIES;
  protected readonly year = new Date().getFullYear();
  protected readonly hasLegal = Boolean(CLINIC.technicalDirector || CLINIC.cnpj || CLINIC.crmRegistration);
  protected readonly socials = [
    { icon: 'instagram' as UiIcon, label: 'Instagram', href: CLINIC.instagram },
    { icon: 'facebook' as UiIcon, label: 'Facebook', href: CLINIC.facebook },
  ].filter((s) => s.href);

  /** Na página inicial, filtra a equipe pela área; nas outras, segue o link para /#equipe. */
  protected area(s: Specialty, ev: Event): void {
    if (!this.doc.getElementById('equipe')) return;
    ev.preventDefault();
    this.ui.filter(s.id, { scroll: true });
  }
}
