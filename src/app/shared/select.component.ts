import {
  ChangeDetectionStrategy, Component, DOCUMENT, DestroyRef, ElementRef, computed, forwardRef, inject, input, model, signal,
  viewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { IconName } from '../core/data/specialties';
import { SpecialtyIconComponent } from './specialty-icon.component';
import { IconComponent, UiIcon } from './icon.component';

export interface SelectOption {
  value: string;
  label: string;
  /** Linha de apoio (ex.: a área do profissional). */
  hint?: string;
  /** Ícone da área (traço fino). */
  icon?: IconName;
  /** Rosto (avatar) do profissional. */
  avatar?: string | null;
  /** Iniciais quando não há avatar. */
  initials?: string;
  disabled?: boolean;
}

let nextId = 0;

/**
 * Select personalizado (padrão WAI-ARIA "select-only combobox").
 * Teclado: ↑ ↓ Home End navegam; Enter/Espaço abrem e escolhem; Esc fecha; Tab escolhe e sai;
 * digitar letras pula para a opção. Funciona com Reactive Forms (formControlName) ou com [(value)].
 */
@Component({
  selector: 'app-select',
  imports: [SpecialtyIconComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SelectComponent), multi: true }],
  host: { '[class.is-open]': 'open()', '[class.is-disabled]': 'disabled()' },
  templateUrl: './select.component.html',
  styleUrl: './select.component.scss',
})
export class SelectComponent implements ControlValueAccessor {
  private readonly doc = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly trigger = viewChild.required<ElementRef<HTMLElement>>('trigger');
  private readonly list = viewChild<ElementRef<HTMLElement>>('list');

  readonly options = input.required<SelectOption[]>();
  readonly placeholder = input('Selecione');
  /** id do elemento que rotula o campo (o <span> do label). */
  readonly labelledBy = input<string | null>(null);
  readonly describedBy = input<string | null>(null);
  readonly invalid = input(false);
  readonly leadingIcon = input<UiIcon | null>(null);
  readonly inputId = input(`sel-${++nextId}`);
  readonly value = model('');

  protected readonly disabled = signal(false);
  protected readonly open = signal(false);
  protected readonly up = signal(false);
  protected readonly active = signal(-1);
  protected readonly listId = computed(() => `${this.inputId()}-list`);
  protected readonly selected = computed(() => this.options().find((o) => o.value === this.value()) ?? null);
  protected readonly activeId = computed(() => (this.open() && this.active() >= 0 ? `${this.inputId()}-opt-${this.active()}` : null));

  private onChange: (v: string) => void = () => {};
  private onTouched: () => void = () => {};
  private typed = '';
  private typedTimer = 0;

  constructor() {
    const onDocPointer = (e: PointerEvent) => {
      if (this.open() && !this.host.contains(e.target as Node)) this.close(false);
    };
    this.doc.addEventListener('pointerdown', onDocPointer, true);
    inject(DestroyRef).onDestroy(() => this.doc.removeEventListener('pointerdown', onDocPointer, true));
  }

  // ---------- ControlValueAccessor ----------
  writeValue(v: string | null): void {
    this.value.set(v ?? '');
  }
  registerOnChange(fn: (v: string) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(d: boolean): void {
    this.disabled.set(d);
  }

  // ---------- Abrir / fechar ----------
  protected toggle(): void {
    if (this.open()) this.close(true);
    else this.show();
  }

  private show(): void {
    if (this.disabled()) return;
    const r = this.trigger().nativeElement.getBoundingClientRect();
    const below = window.innerHeight - r.bottom;
    this.up.set(below < 320 && r.top > below);
    const i = this.options().findIndex((o) => o.value === this.value());
    this.active.set(i >= 0 ? i : this.firstEnabled(0, 1));
    this.open.set(true);
    requestAnimationFrame(() => this.scrollActive());
  }

  private close(refocus: boolean): void {
    this.open.set(false);
    this.onTouched();
    if (refocus) this.trigger().nativeElement.focus();
  }

  protected choose(i: number, refocus = true): void {
    const o = this.options()[i];
    if (!o || o.disabled) return;
    if (o.value !== this.value()) {
      this.value.set(o.value);
      this.onChange(o.value);
    }
    this.close(refocus);
  }

  // ---------- Teclado ----------
  protected onKey(e: KeyboardEvent): void {
    const n = this.options().length;
    if (!n) return;
    const isOpen = this.open();
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        e.preventDefault();
        if (!isOpen) return this.show();
        const dir = e.key === 'ArrowDown' ? 1 : -1;
        this.move(this.firstEnabled(this.active() + dir, dir));
        return;
      }
      case 'Home':
      case 'End':
        if (!isOpen) return;
        e.preventDefault();
        this.move(e.key === 'Home' ? this.firstEnabled(0, 1) : this.firstEnabled(n - 1, -1));
        return;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (isOpen && this.active() >= 0) this.choose(this.active());
        else this.show();
        return;
      case 'Escape':
        if (isOpen) {
          e.preventDefault();
          this.close(true);
        }
        return;
      case 'Tab':
        if (isOpen) {
          if (this.active() >= 0) this.choose(this.active(), false);
          else this.close(false);
        }
        return;
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) this.typeahead(e.key);
    }
  }

  private typeahead(ch: string): void {
    clearTimeout(this.typedTimer);
    this.typed += ch.toLowerCase();
    this.typedTimer = window.setTimeout(() => (this.typed = ''), 600);
    const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/^(dra?\.\s*)/, '');
    const opts = this.options();
    const start = Math.max(0, this.active());
    const order = [...opts.keys()].map((k) => (k + start + (this.typed.length === 1 ? 1 : 0)) % opts.length);
    const hit = order.find((k) => !opts[k].disabled && norm(opts[k].label).startsWith(norm(this.typed)));
    if (hit === undefined) return;
    if (this.open()) this.move(hit);
    else this.choose(hit, true);
  }

  private firstEnabled(from: number, dir: 1 | -1): number {
    const opts = this.options();
    for (let i = from; i >= 0 && i < opts.length; i += dir) if (!opts[i].disabled) return i;
    return this.active();
  }

  private move(i: number): void {
    this.active.set(i);
    this.scrollActive();
  }

  private scrollActive(): void {
    const el = this.list()?.nativeElement.querySelector<HTMLElement>(`#${this.inputId()}-opt-${this.active()}`);
    el?.scrollIntoView({ block: 'nearest' });
  }
}
