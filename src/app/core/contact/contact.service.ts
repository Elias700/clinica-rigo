import { Injectable, inject } from '@angular/core';
import { CONTACT_FORM, SITE } from '../data/site-content';
import { WhatsappService } from './whatsapp.service';

export type ContactType = 'consulta' | 'exame' | 'empresa';
export type ContactPeriod = '' | 'manha' | 'tarde';

export interface ContactRequest {
  name: string;
  phone: string;
  type: ContactType;
  /** Nome da área (ou "Quero orientação"). */
  area: string;
  /** Nome do profissional, se escolhido. */
  professional: string;
  period: ContactPeriod;
  insurance: string;
  message: string;
}

export type ContactResult = { ok: true; via: 'endpoint' } | { ok: false };

export const TYPE_LABEL: Record<ContactType, string> = {
  consulta: 'Consulta',
  exame: 'Exame',
  empresa: 'Empresa / medicina do trabalho',
};

export const PERIOD_LABEL: Record<ContactPeriod, string> = { '': '', manha: 'Manhã', tarde: 'Tarde' };

/**
 * Envio do formulário, desacoplado do componente.
 * - Com CONTACT_FORM.endpoint: POST JSON (estados de carregando, sucesso e erro no componente).
 * - Sem endpoint: o componente abre o WhatsApp com `whatsappLink(req)` (funciona desde já).
 * Nunca coleta histórico clínico (LGPD: dados de saúde).
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly whatsapp = inject(WhatsappService);

  get hasEndpoint(): boolean {
    return Boolean(CONTACT_FORM.endpoint);
  }

  /** Mensagem com todas as respostas, uma por linha (campos vazios ficam de fora). */
  format(req: ContactRequest): string {
    const fields: [string, string][] = [
      ['Nome', req.name],
      ['WhatsApp/telefone', req.phone],
      ['Tipo', TYPE_LABEL[req.type]],
      ['Especialidade', req.area],
      ['Profissional', req.professional],
      ['Melhor período', PERIOD_LABEL[req.period]],
      ['Convênio ou particular', req.insurance],
      ['Mensagem', req.message],
    ];
    const lines = fields.filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v.trim()}`);
    return [`Olá! Vim pelo site da ${SITE.name} e gostaria de agendar.`, '', ...lines].join('\n');
  }

  whatsappLink(req: ContactRequest): string {
    return this.whatsapp.link({ kind: 'custom', message: this.format(req) });
  }

  async send(req: ContactRequest): Promise<ContactResult> {
    if (!CONTACT_FORM.endpoint) return { ok: false };
    try {
      const res = await fetch(CONTACT_FORM.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...req, consent: true, source: 'site' }),
      });
      return res.ok ? { ok: true, via: 'endpoint' } : { ok: false };
    } catch {
      return { ok: false };
    }
  }
}
