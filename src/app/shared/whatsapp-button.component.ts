import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { WhatsappContext, WhatsappService } from '../core/contact/whatsapp.service';

/** Ícone do WhatsApp em SVG inline (currentColor, tamanho inteiro em px — nítido em DPR 2 e 3). */
@Component({
  selector: 'app-whatsapp-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:contents' },
  template: `
    <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
    </svg>
  `,
})
export class WhatsappIconComponent {
  readonly size = input(20);
}

/**
 * Botão de WhatsApp. O link vem SEMPRE do WhatsappService.
 * `place` vira data-cta="whatsapp-<place>" (para medir conversões depois).
 */
@Component({
  selector: 'app-whatsapp-button',
  imports: [WhatsappIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:contents' },
  template: `
    <a
      class="btn"
      [class.btn--light]="variant() === 'light'"
      [class.btn--ghost]="variant() === 'ghost'"
      [class.btn--lg]="size() === 'lg'"
      [class.btn--sm]="size() === 'sm'"
      [class.btn--block]="block()"
      [href]="href()"
      target="_blank"
      rel="noopener"
      [attr.aria-label]="ariaLabel() || label() + ' pelo WhatsApp (abre em nova aba)'"
      [attr.data-cta]="'whatsapp-' + place()"
    >
      @if (icon()) {
        <app-whatsapp-icon [size]="size() === 'lg' ? 22 : 20" />
      }
      <span>{{ label() }}</span>
    </a>
  `,
})
export class WhatsappButtonComponent {
  private readonly wa = inject(WhatsappService);
  readonly context = input<WhatsappContext>({ kind: 'default' });
  readonly label = input('Agendar consulta');
  readonly ariaLabel = input('');
  readonly place = input.required<string>();
  readonly variant = input<'primary' | 'light' | 'ghost'>('primary');
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly block = input(false);
  readonly icon = input(true);
  protected readonly href = computed(() => this.wa.link(this.context()));
}
