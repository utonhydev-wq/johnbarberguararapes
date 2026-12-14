import { BUSINESS } from '../data/business';

export interface LiveBusinessStatus {
  isOpen: boolean;
  dayIndex: number; // 0 = Sunday, 1 = Monday ... 6 = Saturday
  dayName: string;
  hour: number;
  minute: number;
  closeHour: number;
  todayHoursLabel: string;
  badgeText: string;
  shortBadgeText: string;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const DAY_NAMES_PT: Record<number, string> = {
  0: 'Domingo',
  1: 'Segunda-feira',
  2: 'Terça-feira',
  3: 'Quarta-feira',
  4: 'Quinta-feira',
  5: 'Sexta-feira',
  6: 'Sábado',
};

export function getBusinessStatus(date: Date = new Date()): LiveBusinessStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: BUSINESS.timezone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });

  const parts = formatter.formatToParts(date);
  const weekdayPart = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourPart = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minutePart = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const dayIndex = WEEKDAY_MAP[weekdayPart] ?? 1;
  const isSunday = dayIndex === 0;
  const openHour = 9;
  const closeHour = isSunday ? 21 : 22;

  const currentMinutes = hourPart * 60 + minutePart;
  const openMinutes = openHour * 60;
  const closeMinutes = closeHour * 60;

  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;
  const closeLabel = `${closeHour}h`;
  const todayHoursLabel = isSunday ? '09:00 às 21:00' : '09:00 às 22:00';

  const badgeText = isOpen
    ? `Aberto agora • até ${closeLabel}`
    : 'Fechado agora • abre às 09h';

  const shortBadgeText = isOpen ? `Aberto • até ${closeLabel}` : 'Fechado • 09h';

  return {
    isOpen,
    dayIndex,
    dayName: DAY_NAMES_PT[dayIndex] ?? 'Segunda-feira',
    hour: hourPart,
    minute: minutePart,
    closeHour,
    todayHoursLabel,
    badgeText,
    shortBadgeText,
  };
}
