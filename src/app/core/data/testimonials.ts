/**
 * Depoimentos: SOMENTE textos reais, fornecidos pela clínica, com autorização do paciente.
 * A seção só aparece com TESTIMONIALS_ENABLED = true e ao menos um item `enabled`.
 */
export interface Testimonial {
  id: string;
  text: string;
  author: string; // como o paciente autorizou (ex.: "M. S., paciente")
  enabled: boolean;
}

export const TESTIMONIALS_ENABLED = false;

export const TESTIMONIALS: Testimonial[] = [
  // TODO: depoimentos reais
];
