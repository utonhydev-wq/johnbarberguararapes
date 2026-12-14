export const BUSINESS = {
  brandShort: 'John Barber',
  brandFull: 'John Barber | Shopping Guararapes',
  slogan: 'Estilo em cada corte',
  established: 'EST. 2023',
  tagline: 'Estilo em cada corte — EST. 2023',
  serviceModel: 'Sem agendamento, é só chegar!',
  serviceModelDetail: 'Atendimento por ordem de chegada',
  address: {
    street: 'Avenida Barreto de Menezes, 800',
    mall: 'Shopping Guararapes',
    reference: 'Ao lado da Riachuelo',
    neighborhood: 'Piedade',
    cityState: 'Jaboatão dos Guararapes - PE',
    zip: 'CEP 54410-100',
    full: 'Avenida Barreto de Menezes, 800 — Shopping Guararapes (Ao lado da Riachuelo), Piedade, Jaboatão dos Guararapes - PE, CEP 54410-100',
  },
  links: {
    maps: 'https://maps.app.goo.gl/nxXS9UwqxxVhFLNx9',
    whatsappBase: 'https://wa.me/5581930861747',
    instagram: 'https://www.instagram.com/johnbarber_guararapes/',
    googleReview: 'https://search.google.com/local/writereview?placeid=ChIJodg1UoDhqgcRWb1L9GGWETA',
  },
  phoneDisplay: '(81) 93086-1747',
  instagramHandle: '@johnbarber_guararapes',
  logoSrc: '/logo-john-barber.jpg',
  timezone: 'America/Sao_Paulo',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS.links.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export interface ClubPlan {
  id: string;
  name: string;
  priceReais: string;
  priceCents: string;
  period: string;
  scheduleRule: string;
  summary: string;
  benefits: string[];
  featured: boolean;
  beamDelay: string;
  whatsappMessage: string;
}

export const CLUB_PLANS: ClubPlan[] = [
  {
    id: 'clube-corte',
    name: 'Clube Corte',
    priceReais: '99',
    priceCents: ',90',
    period: '/mês',
    scheduleRule: 'Ilimitado de segunda a sexta-feira',
    summary: 'Ideal para manter o corte sempre alinhado durante a semana.',
    benefits: [
      'Cortes ilimitados de segunda a sexta-feira',
      'Atendimento por ordem de chegada, sem agendamento',
      'Mais economia na rotina mensal',
    ],
    featured: false,
    beamDelay: '0s',
    whatsappMessage:
      'Olá, John Barber! Gostaria de saber mais sobre o plano Clube Corte (R$ 99,90/mês).',
  },
  {
    id: 'clube-cabelo-barba',
    name: 'Clube Cabelo e Barba',
    priceReais: '169',
    priceCents: ',90',
    period: '/mês',
    scheduleRule: 'Ilimitado de segunda a sexta-feira',
    summary: 'Nosso plano completo para quem não abre mão do visual sempre em dia.',
    benefits: [
      'Mais economia',
      'Praticidade e conveniência',
      'Cuidado constante com seu estilo',
    ],
    featured: true,
    beamDelay: '-2.7s',
    whatsappMessage:
      'Olá, John Barber! Tenho interesse no plano Clube Cabelo e Barba (R$ 169,90/mês) e gostaria de saber como assinar.',
  },
  {
    id: 'clube-barba',
    name: 'Clube Barba',
    priceReais: '109',
    priceCents: ',90',
    period: '/mês',
    scheduleRule: 'Ilimitado de segunda a sexta-feira',
    summary: 'Para manter a barba bem desenhada e cuidada toda semana.',
    benefits: [
      'Barba ilimitada de segunda a sexta-feira',
      'Atendimento por ordem de chegada, sem agendamento',
      'Praticidade no Shopping Guararapes',
    ],
    featured: false,
    beamDelay: '-5.3s',
    whatsappMessage:
      'Olá, John Barber! Gostaria de saber mais sobre o plano Clube Barba (R$ 109,90/mês).',
  },
];

export type ServiceCategory = 'Todos' | 'Cabelo & Barba' | 'Cuidados' | 'Planos';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Todos',
  'Cabelo & Barba',
  'Cuidados',
  'Planos',
];

export interface BarberService {
  id: string;
  index: string;
  name: string;
  category: Exclude<ServiceCategory, 'Todos'>;
  note?: string;
  whatsappMessage: string;
}

export const BARBER_SERVICES: BarberService[] = [
  {
    id: 'corte',
    index: '01',
    name: 'Corte',
    category: 'Cabelo & Barba',
    whatsappMessage: 'Olá, John Barber! Gostaria de consultar o valor do serviço de Corte.',
  },
  {
    id: 'barba',
    index: '02',
    name: 'Barba',
    category: 'Cabelo & Barba',
    whatsappMessage: 'Olá, John Barber! Gostaria de consultar o valor do serviço de Barba.',
  },
  {
    id: 'barboterapia',
    index: '03',
    name: 'Barboterapia',
    category: 'Cabelo & Barba',
    whatsappMessage: 'Olá, John Barber! Gostaria de consultar o valor da Barboterapia.',
  },
  {
    id: 'corte-infantil',
    index: '04',
    name: 'Corte infantil',
    category: 'Cabelo & Barba',
    whatsappMessage: 'Olá, John Barber! Gostaria de consultar o valor do Corte infantil.',
  },
  {
    id: 'limpeza-de-pele',
    index: '05',
    name: 'Limpeza de pele',
    category: 'Cuidados',
    whatsappMessage: 'Olá, John Barber! Gostaria de consultar o valor da Limpeza de pele.',
  },
  {
    id: 'sobrancelha',
    index: '06',
    name: 'Sobrancelha',
    category: 'Cuidados',
    whatsappMessage: 'Olá, John Barber! Gostaria de consultar o valor de Sobrancelha.',
  },
  {
    id: 'acabamento',
    index: '07',
    name: 'Acabamento',
    category: 'Cabelo & Barba',
    whatsappMessage: 'Olá, John Barber! Gostaria de consultar o valor do Acabamento.',
  },
  {
    id: 'depilacao',
    index: '08',
    name: 'Depilação',
    category: 'Cuidados',
    whatsappMessage: 'Olá, John Barber! Gostaria de consultar o valor do serviço de Depilação.',
  },
  {
    id: 'finalizacao',
    index: '09',
    name: 'Finalização',
    category: 'Cabelo & Barba',
    note: 'Em casos de penteado com laquê ou pomada.',
    whatsappMessage:
      'Olá, John Barber! Gostaria de consultar o valor da Finalização (penteado com laquê ou pomada).',
  },
  {
    id: 'mensalista',
    index: '10',
    name: 'Mensalista',
    category: 'Planos',
    note: '6 serviços ou 30 dias, o que atingir primeiro.',
    whatsappMessage:
      'Olá, John Barber! Gostaria de consultar os valores e detalhes do plano Mensalista.',
  },
];

export interface ScheduleDay {
  dayIndex: number; // 0 = Domingo ... 6 = Sábado
  label: string;
  shortLabel: string;
  hours: string;
  openHour: number;
  closeHour: number;
}

export const WEEKLY_SCHEDULE: ScheduleDay[] = [
  { dayIndex: 1, label: 'Segunda-feira', shortLabel: 'Seg', hours: '09:00 às 22:00', openHour: 9, closeHour: 22 },
  { dayIndex: 2, label: 'Terça-feira', shortLabel: 'Ter', hours: '09:00 às 22:00', openHour: 9, closeHour: 22 },
  { dayIndex: 3, label: 'Quarta-feira', shortLabel: 'Qua', hours: '09:00 às 22:00', openHour: 9, closeHour: 22 },
  { dayIndex: 4, label: 'Quinta-feira', shortLabel: 'Qui', hours: '09:00 às 22:00', openHour: 9, closeHour: 22 },
  { dayIndex: 5, label: 'Sexta-feira', shortLabel: 'Sex', hours: '09:00 às 22:00', openHour: 9, closeHour: 22 },
  { dayIndex: 6, label: 'Sábado', shortLabel: 'Sáb', hours: '09:00 às 22:00', openHour: 9, closeHour: 22 },
  { dayIndex: 0, label: 'Domingo', shortLabel: 'Dom', hours: '09:00 às 21:00', openHour: 9, closeHour: 21 },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Precisa agendar horário para ser atendido?',
    answer:
      'Não precisa agendar! Na John Barber do Shopping Guararapes o atendimento é por ordem de chegada — é só chegar dentro do nosso horário de funcionamento.',
  },
  {
    question: 'Como funciona o Clube John Barber de segunda a sexta-feira?',
    answer:
      'Os planos do Clube oferecem uso ilimitado de segunda a sexta-feira com mensalidade fixa: Clube Corte por R$ 99,90/mês, Clube Barba por R$ 109,90/mês e Clube Cabelo e Barba por R$ 169,90/mês. É mais economia, praticidade e cuidado constante com seu estilo.',
  },
  {
    question: 'Como funciona a modalidade Mensalista?',
    answer:
      'No Mensalista você tem direito a 6 serviços ou 30 dias de validade — o que atingir primeiro. Para consultar os valores atualizados, basta chamar a nossa equipe no WhatsApp.',
  },
  {
    question: 'Onde fica a John Barber dentro do Shopping Guararapes?',
    answer:
      'Estamos localizados no Shopping Guararapes, bem ao lado da Riachuelo — Avenida Barreto de Menezes, 800, Piedade, Jaboatão dos Guararapes - PE (CEP 54410-100).',
  },
  {
    question: 'A barbearia abre aos domingos? Qual é o horário de funcionamento?',
    answer:
      'Sim, abrimos todos os dias! De segunda a sábado funcionamos das 09:00 às 22:00, e aos domingos das 09:00 às 21:00 (horário de Brasília).',
  },
];
