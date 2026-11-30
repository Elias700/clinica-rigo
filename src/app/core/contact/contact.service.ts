import { Injectable, inject } from '@angular/core';
import { CONTACT_FORM, SITE } from '../data/site-content';
import { WhatsappService } from './whatsapp.service';

export interface ContactRequest {
  name: string;
  phone: string;
  interest: string;
  period: string;
}

export type ContactResult = { ok: true; via: 'endpoint' | 'whatsapp'; url?: string } | { ok: false };

/**
 * Envio do formulário, desacoplado do componente.
 * TODO: definir CONTACT_FORM.endpoint. Enquanto vazio, o pedido segue pelo WhatsApp (com os dados preenchidos).
 * Nunca coleta histórico clínico (LGPD: dados de saúde).
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly whatsapp = inject(WhatsappService);

  get usesWhatsapp(): boolean {
    return !CONTACT_FORM.endpoint;
  }

  async send(req: ContactRequest): Promise<ContactResult> {
    if (!CONTACT_FORM.endpoint) {
      const lines = [
        `Olá! Vim pelo site da ${SITE.name} e gostaria de agendar.`,
        `Nome: ${req.name}`,
        `Telefone: ${req.phone}`,
        req.interest && `Interesse: ${req.interest}`,
        req.period && `Melhor período: ${req.period}`,
      ].filter(Boolean);
      return { ok: true, via: 'whatsapp', url: this.whatsapp.link({ kind: 'custom', message: lines.join('\n') }) };
    }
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
