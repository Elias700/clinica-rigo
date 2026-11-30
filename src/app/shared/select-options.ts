import { ACTIVE_TEAM, AreaId, fullName, initials } from '../core/data/team';
import { SPECIALTIES } from '../core/data/specialties';
import { SelectOption } from './select.component';

/** Áreas de atendimento como opções (com o ícone de cada área). */
export function areaOptions(first?: SelectOption): SelectOption[] {
  const list = SPECIALTIES.map((s) => ({ value: s.id, label: s.name, icon: s.icon }));
  return first ? [first, ...list] : list;
}

/** Profissionais como opções (rosto + área), filtrados pela área quando houver. */
export function memberOptions(area: string, first?: SelectOption): SelectOption[] {
  const list = ACTIVE_TEAM.filter((m) => !area || area === 'orientacao' || m.areas.includes(area as AreaId)).map((m) => ({
    value: m.id,
    label: fullName(m),
    hint: m.area,
    avatar: m.face,
    initials: m.face ? undefined : initials(m),
  }));
  return first ? [first, ...list] : list;
}
