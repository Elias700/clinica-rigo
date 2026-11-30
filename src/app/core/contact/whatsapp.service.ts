import { Injectable, isDevMode } from '@angular/core';
import { WHATSAPP } from '../data/site-content';

export type WhatsappContext =
  | { kind: 'default' }
  | { kind: 'specialty'; specialty: string }
  | { kind: 'professional'; message: string }
  | { kind: 'companies' }
  | { kind: 'ultrasound' }
  | { kind: 'nursing' }
  | { kind: 'therapy' }
  | { kind: 'custom'; message: string };

/**
 * ÚNICO lugar que monta links do WhatsApp (AGENTS.md seção 7).
 * Trocar o número = editar WHATSAPP.number em core/data/site-content.ts.
 */
@Injectable({ providedIn: 'root' })
export class WhatsappService {
  private warned = false;

  message(ctx: WhatsappContext): string {
    const m = WHATSAPP.messages;
    switch (ctx.kind) {
      case 'specialty':
        return m.specialty.replace('{especialidade}', ctx.specialty.toLowerCase());
      case 'professional':
      case 'custom':
        return ctx.message;
      case 'companies':
        return m.companies;
      case 'ultrasound':
        return m.ultrasound;
      case 'nursing':
        return m.nursing;
      case 'therapy':
        return m.therapy;
      default:
        return m.default;
    }
  }

  /** Mensagem certa para cada área: exames (ultrassonografia), sessão (ventosaterapia/massagem) ou consulta. */
  areaContext(area: { id: string; name: string }): WhatsappContext {
    if (area.id === 'ultrassonografia') return { kind: 'ultrasound' };
    if (area.id === 'terapias') return { kind: 'therapy' };
    return { kind: 'specialty', specialty: area.name };
  }

  link(ctx: WhatsappContext = { kind: 'default' }): string {
    const text = encodeURIComponent(this.message(ctx));
    const number = WHATSAPP.number.replace(/\D/g, '');
    if (!number) {
      if (isDevMode() && !this.warned && typeof window !== 'undefined') {
        this.warned = true;
        console.warn('[WhatsApp] WHATSAPP.number está vazio: os links abrem o WhatsApp sem destinatário. Preencha em core/data/site-content.ts.');
      }
      return `https://wa.me/?text=${text}`;
    }
    return `https://wa.me/${number}?text=${text}`;
  }
}
