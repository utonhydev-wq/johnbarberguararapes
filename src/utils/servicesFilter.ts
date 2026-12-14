import { BARBER_SERVICES, type BarberService, type ServiceCategory } from '../data/business';

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function filterServices(
  query: string,
  category: ServiceCategory,
  services: BarberService[] = BARBER_SERVICES,
): BarberService[] {
  const normalizedQuery = normalizeText(query);

  return services.filter((service) => {
    const matchesCategory = category === 'Todos' || service.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const searchable = normalizeText(
      `${service.name} ${service.category} ${service.note ?? ''}`,
    );
    return searchable.includes(normalizedQuery);
  });
}
