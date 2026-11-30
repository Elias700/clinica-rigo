import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CLINIC, NAV_LINKS, SITE } from '../core/data/site-content';
import { WhatsappButtonComponent } from './whatsapp-button.component';

/**
 * Rodapé. Dados obrigatórios da clínica (Res. CFM 2.336/2023): diretor técnico com CRM,
 * CNPJ e registro no CRM-BA. Ocultos até serem informados (pendência de lançamento).
 */
@Component({
  selector: 'app-footer',
  imports: [RouterLink, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  protected readonly site = SITE;
  protected readonly clinic = CLINIC;
  protected readonly links = NAV_LINKS;
  protected readonly year = new Date().getFullYear();
  protected readonly hasLegal = Boolean(CLINIC.technicalDirector || CLINIC.cnpj || CLINIC.crmRegistration);
}
