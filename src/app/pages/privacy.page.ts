import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CLINIC, SITE } from '../core/data/site-content';
import { SeoService } from '../core/seo/seo.service';
import { WhatsappButtonComponent } from '../shared/whatsapp-button.component';

/**
 * Política de privacidade — TEXTO-BASE.
 * TODO: revisão jurídica (LGPD, dados sensíveis de saúde) e dados do controlador (razão social, CNPJ, encarregado/DPO).
 */
@Component({
  selector: 'app-privacy',
  imports: [RouterLink, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main id="conteudo" class="privacy" tabindex="-1">
      <div class="container privacy__inner">
        <h1 class="h2">Política de privacidade</h1>
        <p class="lead">Como a {{ site.name }} trata os dados pessoais de quem visita este site e entra em contato com a clínica.</p>

        <h2 class="h3">Quem somos</h2>
        <p>
          {{ site.name }}, clínica médica localizada em {{ clinic.neighborhood }}, {{ clinic.city }} – {{ clinic.state }}@if (clinic.cnpj) {, inscrita no CNPJ {{ clinic.cnpj }}}.
          A clínica é a controladora dos dados pessoais tratados a partir deste site.
        </p>

        <h2 class="h3">Quais dados coletamos</h2>
        <p>
          Pelo formulário de contato: nome, telefone, área ou profissional de interesse e melhor período para retorno.
          Pelo WhatsApp: os dados que você decidir enviar na conversa. Este site não pede informações sobre a sua saúde;
          por favor, não as envie pelo formulário.
        </p>

        <h2 class="h3">Para que usamos</h2>
        <p>Somente para responder ao seu contato e agendar o atendimento. Não vendemos nem compartilhamos seus dados para fins de publicidade.</p>

        <h2 class="h3">Base legal e guarda</h2>
        <p>
          O tratamento se baseia no seu consentimento e na execução dos procedimentos preliminares ao atendimento, conforme a
          Lei Geral de Proteção de Dados (Lei nº 13.709/2018). Os dados ficam guardados apenas pelo tempo necessário para essas finalidades
          ou para cumprir obrigações legais.
        </p>

        <h2 class="h3">Seus direitos</h2>
        <p>
          Você pode pedir a confirmação do tratamento, o acesso, a correção ou a exclusão dos seus dados, e revogar o consentimento a qualquer
          momento, pelos canais de atendimento da clínica.
        </p>

        <h2 class="h3">Cookies</h2>
        <p>Este site não usa cookies de rastreamento ou de publicidade.</p>

        <div class="privacy__actions">
          <app-whatsapp-button place="privacidade" label="Falar com a clínica" />
          <a class="text-link" routerLink="/">Voltar ao início</a>
        </div>
      </div>
    </main>
  `,
  styles: `
    .privacy { display: block; padding: calc(var(--header-h) + var(--space-xl)) 0 var(--space-xl); outline: none; }
    .privacy__inner { display: grid; gap: var(--space-s); max-width: 820px; }
    .privacy .h3 { margin-top: var(--space-m); }
    .privacy__actions { display: flex; flex-wrap: wrap; gap: 16px 24px; align-items: center; margin-top: var(--space-l); }
  `,
})
export class PrivacyPage {
  protected readonly site = SITE;
  protected readonly clinic = CLINIC;

  constructor() {
    const seo = inject(SeoService);
    seo.apply({
      title: `Política de privacidade | ${SITE.name}`,
      description: `Como a ${SITE.name}, em Piatã, Salvador, trata os dados pessoais de quem visita o site e entra em contato pelo formulário ou pelo WhatsApp.`,
      path: '/politica-de-privacidade',
    });
    seo.removeJsonLd('site');
  }
}
