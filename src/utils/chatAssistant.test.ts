import test from 'node:test';
import assert from 'node:assert/strict';
import { generateAssistantReply } from './chatAssistant';

test('answers Clube plans accurately with exact prices and WhatsApp action', () => {
  const reply = generateAssistantReply('Quais são os planos do Clube?');
  assert.match(reply.text, /99,90/);
  assert.match(reply.text, /109,90/);
  assert.match(reply.text, /169,90/);
  assert.match(reply.text, /segunda a sexta/i);
  assert.ok(reply.actions?.[0].href.startsWith('https://wa.me/5581993086174?text='));
});

test('answers walk-in policy without inventing booking links', () => {
  const reply = generateAssistantReply('Precisa agendar horario?');
  assert.match(reply.text, /ordem de chegada/i);
  assert.match(reply.text, /Riachuelo/);
});

test('answers live opening hours for Sunday correctly', () => {
  // Sunday 14:00 BRT = 17:00Z
  const reply = generateAssistantReply('Qual o horario de funcionamento hoje?', new Date('2026-06-14T17:00:00Z'));
  assert.match(reply.text, /Domingo/);
  assert.match(reply.text, /09:00 às 21:00/);
  assert.match(reply.text, /Aberto agora • até 21h/);
});

test('answers location with Riachuelo reference and Google Maps link', () => {
  const reply = generateAssistantReply('Onde fica no shopping?');
  assert.match(reply.text, /Ao lado da Riachuelo/i);
  assert.match(reply.text, /54410-100/);
  assert.equal(reply.actions?.[0].href, 'https://maps.app.goo.gl/nxXS9UwqxxVhFLNx9');
});

test('answers specific service without inventing prices and generates encoded WhatsApp link', () => {
  const reply = generateAssistantReply('quanto custa finalizacao?');
  assert.match(reply.text, /Finalização/);
  assert.match(reply.text, /laquê ou pomada/i);
  assert.doesNotMatch(reply.text, /R\$\s*\d+/);
  assert.ok(reply.actions?.[0].href.includes('wa.me/5581993086174'));
});

test('answers Mensalista rule accurately', () => {
  const reply = generateAssistantReply('Como funciona o mensalista?');
  assert.match(reply.text, /6 serviços ou 30 dias/);
});

test('answers Google review, Instagram, and WhatsApp contact with official links and updated phone', () => {
  const review = generateAssistantReply('quero avaliar no google');
  assert.equal(
    review.actions?.[0].href,
    'https://search.google.com/local/writereview?placeid=ChIJodg1UoDhqgcRWb1L9GGWETA',
  );

  const insta = generateAssistantReply('qual o instagram?');
  assert.equal(insta.actions?.[0].href, 'https://www.instagram.com/johnbarber_guararapes/');

  const whatsapp = generateAssistantReply('qual o whatsapp?');
  assert.match(whatsapp.text, /\(81\) 99308-6174/);
  assert.ok(whatsapp.actions?.[0].href.startsWith('https://wa.me/5581993086174?text='));
});
