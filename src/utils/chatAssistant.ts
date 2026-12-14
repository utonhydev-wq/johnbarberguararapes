import { BARBER_SERVICES, BUSINESS, CLUB_PLANS, buildWhatsAppUrl } from '../data/business';
import { getBusinessStatus } from './businessHours';
import { normalizeText } from './servicesFilter';

export interface AssistantAction {
  label: string;
  href: string;
  kind: 'whatsapp' | 'maps' | 'external';
}

export interface AssistantReply {
  text: string;
  actions?: AssistantAction[];
}

export const QUICK_REPLIES = [
  { id: 'clube', label: 'Planos do Clube', prompt: 'Quais são os planos do Clube?' },
  { id: 'servicos', label: 'Serviços', prompt: 'Quais serviços vocês oferecem?' },
  { id: 'horario', label: 'Horário hoje', prompt: 'Qual o horário de funcionamento hoje?' },
  { id: 'localizacao', label: 'Onde fica', prompt: 'Onde fica a barbearia no shopping?' },
] as const;

export function getInitialAssistantMessage(): AssistantReply {
  return {
    text: 'Olá! Bem-vindo à John Barber do Shopping Guararapes. Por aqui o atendimento é sem agendamento — é só chegar! Como posso ajudar você hoje?',
  };
}

export function generateAssistantReply(
  rawInput: string,
  now: Date = new Date(),
): AssistantReply {
  const q = normalizeText(rawInput);

  if (!q) {
    return {
      text: 'Pode perguntar sobre os planos do Clube, serviços, horário de hoje ou localização no Shopping Guararapes.',
    };
  }

  // 1. Greeting
  if (/^(oi|ola|bom dia|boa tarde|boa noite|e ai|salve|fala)\b/.test(q) && q.length <= 20) {
    return {
      text: 'Olá! Tudo bem? Posso te passar os planos do Clube John Barber, nossa lista de serviços, horários de hoje ou como chegar ao lado da Riachuelo.',
      actions: [
        {
          label: 'Falar no WhatsApp',
          href: buildWhatsAppUrl('Olá, John Barber! Gostaria de falar com a equipe.'),
          kind: 'whatsapp',
        },
      ],
    };
  }

  // 2. Mensalista (check before general Clube)
  if (/(mensalist|6 servicos|seis servicos|30 dias|trinta dias)/.test(q)) {
    return {
      text: 'Na modalidade Mensalista você tem direito a 6 serviços ou 30 dias — o que atingir primeiro. Para conferir o valor atualizado do Mensalista, fale direto com a nossa equipe no WhatsApp.',
      actions: [
        {
          label: 'Consultar Mensalista',
          href: buildWhatsAppUrl(
            'Olá, John Barber! Gostaria de consultar o valor e detalhes do plano Mensalista.',
          ),
          kind: 'whatsapp',
        },
      ],
    };
  }

  // 3. Clube plans
  if (/(clube|plano|assinatura|ilimitad|99|109|169|assin|segunda a sexta)/.test(q)) {
    const lines = CLUB_PLANS.map(
      (p) => `• ${p.name}: R$ ${p.priceReais}${p.priceCents}/mês`,
    ).join('\n');

    return {
      text: `No Clube John Barber você utiliza de forma ilimitada de segunda a sexta-feira:\n${lines}\n\nMais economia, praticidade e cuidado constante com seu estilo.`,
      actions: [
        {
          label: 'Assinar Clube no WhatsApp',
          href: buildWhatsAppUrl(
            'Olá, John Barber! Quero saber como funciona a assinatura do Clube John Barber.',
          ),
          kind: 'whatsapp',
        },
      ],
    };
  }

  // 4. Appointment / walk-in
  if (/(agend|marcar|marcacao|reserva|hora marcada|fila|ordem de chegada|precisa marcar)/.test(q)) {
    const status = getBusinessStatus(now);
    return {
      text: `Não precisa agendar! Nosso atendimento é 100% por ordem de chegada — é só chegar na unidade do Shopping Guararapes (ao lado da Riachuelo). Status agora: ${status.badgeText}.`,
      actions: [
        {
          label: 'Tirar dúvida no WhatsApp',
          href: buildWhatsAppUrl('Olá, John Barber! Gostaria de tirar uma dúvida sobre o atendimento.'),
          kind: 'whatsapp',
        },
      ],
    };
  }

  // 5. Opening hours / live status
  if (/(horario|hora|abre|fecha|aberto|fechado|domingo|sabado|funcionamento|hoje)/.test(q)) {
    const status = getBusinessStatus(now);
    return {
      text: `Hoje (${status.dayName}) funcionamos das ${status.todayHoursLabel}. Agora estamos: ${status.badgeText}.\n\nHorário geral:\n• Segunda a Sábado: 09:00 às 22:00\n• Domingo: 09:00 às 21:00`,
      actions: [
        {
          label: 'Como chegar no Maps',
          href: BUSINESS.links.maps,
          kind: 'maps',
        },
      ],
    };
  }

  // 6. Location / address
  if (/(onde|fica|local|ender|mapa|maps|shopping|riachuelo|chegar|piedade|jaboatao|cep)/.test(q)) {
    return {
      text: `Estamos no ${BUSINESS.address.mall}, ${BUSINESS.address.reference}.\n\nEndereço: ${BUSINESS.address.street}, ${BUSINESS.address.neighborhood}, ${BUSINESS.address.cityState}, ${BUSINESS.address.zip}.`,
      actions: [
        {
          label: 'Abrir no Google Maps',
          href: BUSINESS.links.maps,
          kind: 'maps',
        },
        {
          label: 'Falar no WhatsApp',
          href: buildWhatsAppUrl('Olá, John Barber! Estou indo para a unidade do Shopping Guararapes.'),
          kind: 'whatsapp',
        },
      ],
    };
  }

  // 7. Google review
  if (/(avali|google|nota|estrel|comentario|feedback|review)/.test(q)) {
    return {
      text: 'Sua opinião é muito importante para a John Barber! Você pode deixar sua avaliação oficial diretamente na nossa página do Google.',
      actions: [
        {
          label: 'Avaliar no Google',
          href: BUSINESS.links.googleReview,
          kind: 'external',
        },
      ],
    };
  }

  // 8. Instagram / social
  if (/(insta|rede|foto|perfil|social|seguir)/.test(q)) {
    return {
      text: `Acompanhe nosso trabalho e novidades no Instagram oficial ${BUSINESS.instagramHandle}.`,
      actions: [
        {
          label: 'Abrir Instagram',
          href: BUSINESS.links.instagram,
          kind: 'external',
        },
      ],
    };
  }

  // 9. Specific service inquiry or general price/services list
  const matchedService = BARBER_SERVICES.find((service) =>
    q.includes(normalizeText(service.name)),
  );

  if (matchedService) {
    const noteText = matchedService.note ? ` (${matchedService.note})` : '';
    return {
      text: `Realizamos o serviço de ${matchedService.name}${noteText} por ordem de chegada, sem agendamento. Consulte o valor atualizado diretamente com nossa equipe no WhatsApp.`,
      actions: [
        {
          label: `Consultar ${matchedService.name}`,
          href: buildWhatsAppUrl(matchedService.whatsappMessage),
          kind: 'whatsapp',
        },
      ],
    };
  }

  if (/(servic|preco|valor|quanto|custa|tabela|cabelo|barba|barboterapia|infantil|limpeza|sobrancelha|acabamento|depilacao|finalizacao|pomada|laque)/.test(q)) {
    const serviceNames = BARBER_SERVICES.map((s) => s.name).join(', ');
    return {
      text: `Oferecemos: ${serviceNames}.\n\nPara consultar os valores dos serviços avulsos, chame nossa equipe no WhatsApp — ou aproveite os planos do Clube a partir de R$ 99,90/mês.`,
      actions: [
        {
          label: 'Consultar valores no WhatsApp',
          href: buildWhatsAppUrl('Olá, John Barber! Gostaria de consultar os valores dos serviços.'),
          kind: 'whatsapp',
        },
      ],
    };
  }

  // 10. WhatsApp / contact
  if (/(whats|zap|telefone|contato|numero|ligar|atendente|humano)/.test(q)) {
    return {
      text: `Nosso WhatsApp oficial é ${BUSINESS.phoneDisplay}. Clique abaixo para falar diretamente com a equipe da John Barber.`,
      actions: [
        {
          label: 'Chamar no WhatsApp',
          href: buildWhatsAppUrl('Olá, John Barber! Gostaria de atendimento pelo WhatsApp.'),
          kind: 'whatsapp',
        },
      ],
    };
  }

  // Fallback strictly grounded in real facts
  return {
    text: 'Posso ajudar com informações sobre o Clube John Barber (a partir de R$ 99,90/mês), nossos 10 serviços, horário de funcionamento ou localização ao lado da Riachuelo. Se preferir, fale direto com a equipe no WhatsApp.',
    actions: [
      {
        label: 'Falar no WhatsApp',
        href: buildWhatsAppUrl(`Olá, John Barber! Tenho uma dúvida: ${rawInput}`),
        kind: 'whatsapp',
      },
    ],
  };
}
