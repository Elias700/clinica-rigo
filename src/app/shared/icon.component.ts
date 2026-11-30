import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type UiIcon =
  | 'pin' | 'clock' | 'phone' | 'arrow-right' | 'arrow-left' | 'check' | 'users' | 'building'
  | 'route' | 'calendar' | 'close' | 'instagram' | 'facebook' | 'shield' | 'user' | 'grid'
  | 'clipboard' | 'message' | 'navigation' | 'map' | 'sparkle' | 'lock' | 'alert';

/** Ícones de interface: linha fina 1.5px, mesmo estilo dos ícones das especialidades. */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:contents' },
  template: `
    <svg class="ui-icon icon-line" viewBox="0 0 24 24" [attr.width]="size()" [attr.height]="size()" aria-hidden="true" focusable="false">
      @switch (name()) {
        @case ('pin') { <path pathLength="1" d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle pathLength="1" cx="12" cy="9.5" r="2.5" /> }
        @case ('clock') { <circle pathLength="1" cx="12" cy="12" r="9" /><path pathLength="1" d="M12 7v5l3 2" /> }
        @case ('phone') { <path pathLength="1" d="M5 4h3.5l1.5 4.5-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4.5 1.5V19a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z" /> }
        @case ('arrow-right') { <path pathLength="1" d="M5 12h14M13 6l6 6-6 6" /> }
        @case ('arrow-left') { <path pathLength="1" d="M19 12H5M11 6l-6 6 6 6" /> }
        @case ('check') { <path pathLength="1" d="m5 12.5 4.5 4.5L19 7.5" /> }
        @case ('users') { <circle pathLength="1" cx="9" cy="8" r="3.5" /><path pathLength="1" d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14c1.8.9 3 2.9 3 6" /> }
        @case ('building') { <path pathLength="1" d="M4 21V6l8-3 8 3v15M2 21h20M9 21v-4h6v4M8 9h2M14 9h2M8 13h2M14 13h2" /> }
        @case ('route') { <circle pathLength="1" cx="6" cy="18" r="2.5" /><circle pathLength="1" cx="18" cy="6" r="2.5" /><path pathLength="1" d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5" /> }
        @case ('calendar') { <rect pathLength="1" x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path pathLength="1" d="M3.5 10h17M8 3v4M16 3v4" /> }
        @case ('close') { <path pathLength="1" d="M6 6l12 12M18 6 6 18" /> }
        @case ('instagram') { <rect pathLength="1" x="3.5" y="3.5" width="17" height="17" rx="5" /><circle pathLength="1" cx="12" cy="12" r="4" /><path pathLength="1" d="M17 7h.01" /> }
        @case ('facebook') { <path pathLength="1" d="M14 21v-8h3l.5-3.5H14V7.8c0-1 .4-1.8 1.9-1.8H18V3a22 22 0 0 0-3-.2c-3 0-4.5 1.8-4.5 4.7v2H7.5V13h3v8" /> }
        @case ('shield') { <path pathLength="1" d="M12 3 5 6v5.5c0 4.6 3 8 7 9.5 4-1.5 7-4.9 7-9.5V6l-7-3Z" /><path pathLength="1" d="m9 12 2 2 4-4" /> }
        @case ('user') { <circle pathLength="1" cx="12" cy="8" r="4" /><path pathLength="1" d="M4.5 21c0-4.1 3.4-7.5 7.5-7.5s7.5 3.4 7.5 7.5" /> }
        @case ('grid') { <rect pathLength="1" x="4" y="4" width="6.5" height="6.5" rx="1.5" /><rect pathLength="1" x="13.5" y="4" width="6.5" height="6.5" rx="1.5" /><rect pathLength="1" x="4" y="13.5" width="6.5" height="6.5" rx="1.5" /><rect pathLength="1" x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" /> }
        @case ('clipboard') { <rect pathLength="1" x="5" y="4.5" width="14" height="17" rx="2.5" /><path pathLength="1" d="M9 4.5V3h6v1.5M8.5 11h7M8.5 15h5" /> }
        @case ('message') { <path pathLength="1" d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-5 4v-4.3A2.5 2.5 0 0 1 4 13.5v-8Z" /> }
        @case ('navigation') { <path pathLength="1" d="m3.5 11 17-7.5-7.5 17-2-7.5-7.5-2Z" /> }
        @case ('map') { <path pathLength="1" d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4ZM9 4v14M15 6v14" /> }
        @case ('sparkle') { <path pathLength="1" d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z" /> }
        @case ('lock') { <rect pathLength="1" x="5" y="10.5" width="14" height="10" rx="2.5" /><path pathLength="1" d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /> }
        @case ('alert') { <circle pathLength="1" cx="12" cy="12" r="9" /><path pathLength="1" d="M12 7.5v5.5M12 16.5h.01" /> }
      }
    </svg>
  `,
})
export class IconComponent {
  readonly name = input.required<UiIcon>();
  readonly size = input(20);
}
