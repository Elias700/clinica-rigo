import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { ContactPeriod, ContactRequest, ContactService, ContactType, PERIOD_LABEL, TYPE_LABEL } from '../core/contact/contact.service';
import { ACTIVE_TEAM, AreaId, fullName } from '../core/data/team';
import { SPECIALTIES } from '../core/data/specialties';
import { IconComponent } from './icon.component';
import { WhatsappIconComponent } from './whatsapp-button.component';
import { SelectComponent } from './select.component';
import { areaOptions, memberOptions } from './select-options';

/** (71) 99999-9999 ou (71) 3333-3333 enquanto digita. */
export function maskPhone(raw: string): string {
  const d = raw.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  const ddd = d.slice(0, 2);
  const rest = d.slice(2);
  if (d.length <= 6) return `(${ddd}) ${rest}`;
  if (d.length <= 10) return `(${ddd}) ${rest.slice(0, 4)}-${rest.slice(4)}`;
  return `(${ddd}) ${rest.slice(0, 5)}-${rest.slice(5)}`;
}

function phoneValidator(c: AbstractControl<string>): ValidationErrors | null {
  const d = (c.value || '').replace(/\D/g, '');
  if (!d) return null; // "required" cuida do vazio
  if (d.length === 11 && d[2] === '9') return null; // celular
  if (d.length === 10 && /[2-5]/.test(d[2])) return null; // fixo
  return { phone: true };
}

function fullNameValidator(c: AbstractControl<string>): ValidationErrors | null {
  const v = (c.value || '').trim();
  if (!v) return null;
  return v.split(/\s+/).filter((p) => p.length >= 2).length >= 2 ? null : { fullName: true };
}

type StepKey = 'dados' | 'atendimento' | 'confirmacao';
const STEPS: { key: StepKey; label: string }[] = [
  { key: 'dados', label: 'Seus dados' },
  { key: 'atendimento', label: 'Atendimento' },
  { key: 'confirmacao', label: 'Confirmação' },
];

/**
 * Formulário em 3 etapas (dados → atendimento → confirmação).
 * Sem endpoint configurado, o envio abre o WhatsApp com todas as respostas (funciona desde já).
 * Honeypot anti-spam, validação por etapa com foco no primeiro erro e mensagens ligadas por aria-describedby.
 */
@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule, RouterLink, IconComponent, WhatsappIconComponent, SelectComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss',
})
export class ContactFormComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly contact = inject(ContactService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly stepHeading = viewChild<ElementRef<HTMLElement>>('stepHeading');

  protected readonly steps = STEPS;
  protected readonly areaOpts = [
    ...areaOptions(),
    { value: 'orientacao', label: 'Ainda não sei', hint: 'A equipe ajuda a escolher o atendimento', icon: 'stethoscope' as const },
  ];
  protected readonly typeOptions: { value: ContactType; label: string; hint: string }[] = [
    { value: 'consulta', label: 'Consulta', hint: 'Atendimento com um profissional' },
    { value: 'exame', label: 'Exame', hint: 'Ultrassonografia e ecocardiografia' },
    { value: 'empresa', label: 'Empresa', hint: 'Medicina do trabalho' },
  ];
  protected readonly periodOptions: { value: ContactPeriod; label: string }[] = [
    { value: 'manha', label: 'Manhã' },
    { value: 'tarde', label: 'Tarde' },
  ];

  protected readonly form = this.fb.group({
    dados: this.fb.group({
      name: ['', [Validators.required, fullNameValidator, Validators.maxLength(80)]],
      phone: ['', [Validators.required, phoneValidator]],
    }),
    atendimento: this.fb.group({
      type: this.fb.control<ContactType>('consulta', Validators.required),
      area: this.fb.control<AreaId | 'orientacao' | ''>('', Validators.required),
      professional: [''],
      period: this.fb.control<ContactPeriod>(''),
      insurance: ['', Validators.maxLength(80)],
    }),
    confirmacao: this.fb.group({
      message: ['', Validators.maxLength(500)],
      consent: [false, Validators.requiredTrue],
    }),
    /** Honeypot: humanos não veem nem preenchem. */
    website: [''],
  });

  protected readonly step = signal(0);
  protected readonly tried = signal<boolean[]>([false, false, false]);
  protected readonly status = signal<'idle' | 'sending' | 'success' | 'error'>('idle');
  protected readonly via = signal<'whatsapp' | 'endpoint'>('whatsapp');
  protected readonly waUrl = signal('');

  private readonly areaValue = toSignal(this.form.controls.atendimento.controls.area.valueChanges, { initialValue: '' as AreaId | 'orientacao' | '' });
  protected readonly professionals = computed(() =>
    memberOptions(this.areaValue() ?? '', { value: '', label: 'Qualquer profissional', hint: 'A equipe indica o melhor horário' }),
  );

  constructor() {
    const at = this.form.controls.atendimento.controls;
    at.area.valueChanges.subscribe((a) => {
      const p = ACTIVE_TEAM.find((m) => m.id === at.professional.value);
      if (p && a && a !== 'orientacao' && !p.areas.includes(a)) at.professional.setValue('');
    });
    at.type.valueChanges.subscribe((t) => {
      if (t === 'empresa' && !at.area.value) at.area.setValue('medicina-do-trabalho');
      if (t === 'exame' && !at.area.value) at.area.setValue('ultrassonografia');
    });
  }

  // ---------- Campos ----------
  protected onPhone(ev: Event): void {
    const input = ev.target as HTMLInputElement;
    const masked = maskPhone(input.value);
    input.value = masked;
    this.form.controls.dados.controls.phone.setValue(masked, { emitEvent: false });
  }

  protected bad(path: string): boolean {
    const c = this.form.get(path);
    if (!c || c.valid) return false;
    const stepIndex = STEPS.findIndex((s) => path.startsWith(s.key));
    return c.touched || this.tried()[stepIndex];
  }

  protected error(path: string): string {
    const e = this.form.get(path)?.errors;
    if (!e) return '';
    const messages: Record<string, Record<string, string>> = {
      'dados.name': { required: 'Informe o seu nome.', fullName: 'Informe nome e sobrenome.', maxlength: 'Use até 80 caracteres.' },
      'dados.phone': { required: 'Informe um WhatsApp ou telefone para retorno.', phone: 'Confira o número: use DDD + número, ex.: (71) 99999-9999.' },
      'atendimento.area': { required: 'Escolha uma especialidade (ou "Ainda não sei").' },
      'atendimento.type': { required: 'Escolha o tipo de atendimento.' },
      'atendimento.insurance': { maxlength: 'Use até 80 caracteres.' },
      'confirmacao.message': { maxlength: 'Use até 500 caracteres.' },
      'confirmacao.consent': { required: 'Para enviar, autorize o uso dos dados para retorno do contato.' },
    };
    const key = Object.keys(e)[0];
    return messages[path]?.[key] ?? 'Confira este campo.';
  }

  protected describedBy(path: string, hint?: string): string | null {
    const ids = [hint, this.bad(path) ? this.errId(path) : null].filter(Boolean);
    return ids.length ? ids.join(' ') : null;
  }

  protected errId(path: string): string {
    return 'cf-err-' + path.replace('.', '-');
  }

  // ---------- Resumo ----------
  protected readonly summary = () => {
    const r = this.request();
    return [
      { label: 'Nome', value: r.name, step: 0 },
      { label: 'WhatsApp/telefone', value: r.phone, step: 0 },
      { label: 'Tipo', value: TYPE_LABEL[r.type], step: 1 },
      { label: 'Especialidade', value: r.area, step: 1 },
      { label: 'Profissional', value: r.professional || 'Qualquer profissional', step: 1 },
      { label: 'Melhor período', value: PERIOD_LABEL[r.period] || 'Qualquer período', step: 1 },
      { label: 'Convênio ou particular', value: r.insurance || 'Não informado', step: 1 },
    ];
  };

  private request(): ContactRequest {
    const v = this.form.getRawValue();
    const area = v.atendimento.area === 'orientacao'
      ? 'Ainda não sei (quero orientação)'
      : SPECIALTIES.find((s) => s.id === v.atendimento.area)?.name ?? '';
    const prof = ACTIVE_TEAM.find((m) => m.id === v.atendimento.professional);
    return {
      name: v.dados.name.trim(),
      phone: v.dados.phone,
      type: v.atendimento.type,
      area,
      professional: prof ? fullName(prof) : '',
      period: v.atendimento.period,
      insurance: v.atendimento.insurance.trim(),
      message: v.confirmacao.message.trim(),
    };
  }

  // ---------- Navegação ----------
  protected goTo(i: number): void {
    this.step.set(i);
    this.cdr.detectChanges();
    this.stepHeading()?.nativeElement.focus();
  }

  protected back(): void {
    if (this.step() > 0) this.goTo(this.step() - 1);
  }

  protected next(): void {
    const i = this.step();
    const group = this.form.get(STEPS[i].key)!;
    if (group.invalid) {
      this.tried.update((t) => t.map((x, j) => (j === i ? true : x)));
      group.markAllAsTouched();
      this.cdr.detectChanges();
      this.host.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    if (i < STEPS.length - 1) this.goTo(i + 1);
    else this.submit();
  }

  private submit(): void {
    if (this.form.controls.website.value) {
      // honeypot preenchido: robô. Finge sucesso e não envia nada.
      this.status.set('success');
      return;
    }
    const req = this.request();
    if (!this.contact.hasEndpoint) {
      const url = this.contact.whatsappLink(req);
      this.waUrl.set(url);
      this.via.set('whatsapp');
      window.open(url, '_blank', 'noopener'); // síncrono, dentro do clique: não é bloqueado como pop-up
      this.status.set('success');
      this.focusStatus();
      return;
    }
    this.via.set('endpoint');
    this.waUrl.set(this.contact.whatsappLink(req));
    this.status.set('sending');
    this.contact.send(req).then((res) => {
      this.status.set(res.ok ? 'success' : 'error');
      this.focusStatus();
    });
  }

  protected retry(): void {
    this.submit();
  }

  protected restart(): void {
    this.form.reset();
    this.tried.set([false, false, false]);
    this.status.set('idle');
    this.goTo(0);
  }

  private focusStatus(): void {
    this.cdr.detectChanges();
    this.host.querySelector<HTMLElement>('.cf__status')?.focus();
  }
}
