import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TeamMember, fullName, initials } from '../core/data/team';

/**
 * Fileira de mini-avatares sobrepostos (rostos padronizados da equipe).
 * Quem não tem foto aparece com as iniciais sobre sálvia, no mesmo tamanho.
 */
@Component({
  selector: 'app-avatar-stack',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="stack" role="img" [attr.aria-label]="label()" [style.--av]="size() + 'px'">
      @for (m of shown(); track m.id) {
        <span class="av" aria-hidden="true">
          @if (m.photo) {
            <img [src]="face(m)" alt="" [width]="size()" [height]="size()" loading="lazy" decoding="async" />
          } @else {
            <span class="av__ini">{{ ini(m) }}</span>
          }
        </span>
      }
      @if (rest() > 0) {
        <span class="av av--more" aria-hidden="true">+{{ rest() }}</span>
      }
    </span>
  `,
  styles: `
    :host { display: inline-flex; }
    .stack { display: inline-flex; align-items: center; padding-left: calc(var(--av) * 0.28); }
    .av {
      position: relative;
      display: grid;
      place-items: center;
      width: var(--av);
      height: var(--av);
      margin-left: calc(var(--av) * -0.28);
      border-radius: 50%;
      overflow: hidden;
      background: radial-gradient(120% 100% at 50% 100%, var(--color-sage) 0%, var(--color-sage-soft) 80%);
      box-shadow: 0 0 0 2px var(--ring, var(--color-white));
    }
    img { width: 100%; height: 100%; object-fit: cover; }
    .av__ini { font-family: var(--font-display); font-size: calc(var(--av) * 0.38); color: var(--color-bg); line-height: 1; }
    .av--more { background: var(--color-ink); color: var(--color-bg); font-size: calc(var(--av) * 0.32); font-weight: 700; }
  `,
})
export class AvatarStackComponent {
  readonly members = input.required<TeamMember[]>();
  readonly size = input(40);
  readonly max = input(12);

  protected readonly shown = computed(() => this.members().slice(0, this.max()));
  protected readonly rest = computed(() => Math.max(0, this.members().length - this.max()));
  protected readonly label = computed(() => this.members().map(fullName).join(', '));

  protected face(m: TeamMember): string {
    return (m.photo as string).replace(/\.webp$/, '-face.webp');
  }

  protected ini(m: TeamMember): string {
    return initials(m);
  }
}
