import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconName } from '../core/data/specialties';

/** Ícones de linha fina (desenhados para o projeto). O traço se desenha no hover do card. */
@Component({
  selector: 'app-specialty-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:contents' },
  template: `
    <svg class="sp-icon" viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor"
      stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      @switch (name()) {
        @case ('ultrasound') {
          <path pathLength="1" d="M14 30c0-7 4.5-12 10-12s10 5 10 12" />
          <path pathLength="1" d="M18 30c0-4.4 2.7-8 6-8s6 3.6 6 8" />
          <path pathLength="1" d="M10 30h28M24 30v8M18 38h12" />
          <path pathLength="1" d="M22 26c.6-.6 1.3-1 2-1s1.4.4 2 1" />
        }
        @case ('stethoscope') {
          <path pathLength="1" d="M14 8v10a8 8 0 0 0 16 0V8" />
          <path pathLength="1" d="M22 26v6a8 8 0 0 0 16 0v-4" />
          <circle pathLength="1" cx="38" cy="24" r="4" />
          <path pathLength="1" d="M12 8h4M28 8h4" />
        }
        @case ('briefcase') {
          <rect pathLength="1" x="8" y="15" width="32" height="23" rx="4" />
          <path pathLength="1" d="M18 15v-3a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3" />
          <path pathLength="1" d="M8 25h32M24 22v6" />
        }
        @case ('skin') {
          <path pathLength="1" d="M24 8s-11 12-11 20a11 11 0 0 0 22 0C35 20 24 8 24 8Z" />
          <path pathLength="1" d="M19 30a5 5 0 0 0 5 5" />
        }
        @case ('child') {
          <circle pathLength="1" cx="24" cy="14" r="6" />
          <path pathLength="1" d="M14 40c0-7 4.5-13 10-13s10 6 10 13" />
          <path pathLength="1" d="M21 13.5h.01M27 13.5h.01M21.5 17c1.5 1.2 3.5 1.2 5 0" />
        }
        @case ('thyroid') {
          <path pathLength="1" d="M24 18c-3-6-12-6-12 2 0 7 5 12 9 12 2 0 3-2 3-4" />
          <path pathLength="1" d="M24 18c3-6 12-6 12 2 0 7-5 12-9 12-2 0-3-2-3-4" />
          <path pathLength="1" d="M24 8v10M24 28v12" />
        }
        @case ('heart') {
          <path pathLength="1" d="M24 39S8 30 8 18.5A8.5 8.5 0 0 1 24 14a8.5 8.5 0 0 1 16 4.5C40 30 24 39 24 39Z" />
          <path pathLength="1" d="M13 24h6l2-4 4 8 2-4h8" />
        }
        @case ('flower') {
          <circle pathLength="1" cx="24" cy="20" r="4" />
          <path pathLength="1" d="M24 16c-2-5 2-9 0-9s2 4 0 9M28 20c5-2 9 2 9 0s-4 2-9 0M24 24c2 5-2 9 0 9s-2-4 0-9M20 20c-5 2-9-2-9 0s4-2 9 0" />
          <path pathLength="1" d="M24 33v8M24 37c-3 0-5-2-6-4M24 37c3 0 5-2 6-4" />
        }
        @case ('leaf') {
          <path pathLength="1" d="M38 10C22 10 10 18 10 30c0 4 2 8 4 8 12 0 24-10 24-28Z" />
          <path pathLength="1" d="M14 38c4-10 10-16 18-21" />
        }
        @case ('ear') {
          <path pathLength="1" d="M16 20a8 8 0 0 1 16 0c0 6-6 7-6 13a5 5 0 0 1-10 0" />
          <path pathLength="1" d="M20 20a4 4 0 0 1 8 0" />
        }
        @case ('nurse') {
          <path pathLength="1" d="M24 8 11 13v10c0 9 5.6 14.6 13 17.5C31.4 37.6 37 32 37 23V13L24 8Z" />
          <path pathLength="1" d="M24 18v12M18 24h12" />
        }
        @case ('cupping') {
          <path pathLength="1" d="M9 24c0-5.5 3.6-9 8-9s8 3.5 8 9" />
          <path pathLength="1" d="M8 24h18M17 15v-3M14.5 12h5" />
          <path pathLength="1" d="M23 34c0-5 3.1-8 7-8s7 3 7 8" />
          <path pathLength="1" d="M22 34h16M30 26v-3M27.8 23h4.4" />
          <path pathLength="1" d="M6 40c8-3 14-3 20 0s12 3 18 0" />
        }
        @default {
          <path pathLength="1" d="M20 40V12a4 4 0 0 1 8 0" />
          <path pathLength="1" d="M14 40h12" />
        }
      }
    </svg>
  `,
})
export class SpecialtyIconComponent {
  readonly name = input.required<IconName>();
}
