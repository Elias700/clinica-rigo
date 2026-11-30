import { CLINIC } from './site-content';
import { VISIBLE_SPECIALTIES } from './specialties';

/** TODO: revisão da clínica — conferir todas as respostas antes do lançamento. */
export interface FaqItem {
  q: string;
  a: string;
}

function listPt(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} e ${items[items.length - 1]}`;
}

function location(): string {
  const parts = [CLINIC.streetAddress, `${CLINIC.neighborhood}, ${CLINIC.city} – ${CLINIC.state}`, CLINIC.postalCode && `CEP ${CLINIC.postalCode}`];
  return parts.filter(Boolean).join(', ');
}

export function buildFaq(): FaqItem[] {
  const items: FaqItem[] = [
    {
      q: 'Como agendar uma consulta?',
      a: 'Pelo WhatsApp: toque em qualquer botão “Agendar” deste site e envie a mensagem que já vem pronta. A nossa equipe retorna com as opções de horário.',
    },
    {
      q: 'Quais especialidades a clínica atende?',
      a: `Hoje, a clínica oferece atendimento em ${listPt(VISIBLE_SPECIALTIES.map((s) => s.name.toLowerCase()))}. Se tiver dúvida sobre qual profissional procurar, fale com a nossa equipe pelo WhatsApp.`,
    },
    {
      q: 'A clínica atende crianças e idosos?',
      a: 'Sim. A clínica recebe pacientes de todas as idades. A nossa equipe indica o atendimento mais adequado para cada pessoa.',
    },
    {
      q: 'Vocês fazem exames de ultrassonografia?',
      a: 'Sim, a ultrassonografia é um dos serviços da clínica. Consulte pelo WhatsApp os exames disponíveis e as orientações de preparo.',
    },
    {
      q: 'A clínica atende empresas (medicina do trabalho)?',
      a: 'Sim. A clínica oferece medicina do trabalho. Use o botão “Atendimento para empresas” para falar com a equipe e conhecer os serviços.',
    },
  ];
  if (CLINIC.insurances.length) {
    items.push({ q: 'Quais convênios são aceitos?', a: `A clínica atende ${listPt(CLINIC.insurances)}. Confirme a cobertura do seu plano pelo WhatsApp.` });
  }
  items.push(
    { q: 'Onde fica a clínica?', a: `Em ${location()}. Peça a localização exata pelo WhatsApp, se precisar.` },
    {
      q: 'O que levar no dia da consulta?',
      a: 'Um documento com foto e, se tiver, exames, receitas e relatórios anteriores. Para exames de imagem, siga as orientações de preparo enviadas pela equipe.',
    },
  );
  return items;
}
