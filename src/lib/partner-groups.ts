import { categories, partners } from './partners.json';

export const partnerFilters = categories.map(({ id, name }) => ({
  id,
  name,
  items: id === 'all' ? partners : partners.filter(partner => partner.categoryId === id),
}));

export const partnerGroups = partnerFilters.filter(group => group.id !== 'all');

export const partnerNote =
  'В подборку входят предприятия, с которыми ПроффХим сотрудничает сейчас или сотрудничал в прошлом.';
