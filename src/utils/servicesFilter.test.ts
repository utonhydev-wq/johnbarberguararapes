import test from 'node:test';
import assert from 'node:assert/strict';
import { filterServices, normalizeText } from './servicesFilter';

test('normalizeText strips diacritics and lowercases cleanly', () => {
  assert.equal(normalizeText('Finalização'), 'finalizacao');
  assert.equal(normalizeText('  Depilação  '), 'depilacao');
});

test('filterServices returns all 10 official services when category is Todos and query is empty', () => {
  const result = filterServices('', 'Todos');
  assert.equal(result.length, 10);
});

test('filterServices finds accented services using unaccented queries', () => {
  const finalizacao = filterServices('finalizacao', 'Todos');
  assert.equal(finalizacao.length, 1);
  assert.equal(finalizacao[0].name, 'Finalização');

  const pomada = filterServices('laque', 'Todos');
  assert.equal(pomada.length, 1);
  assert.equal(pomada[0].name, 'Finalização');

  const depilacao = filterServices('depilacao', 'Cuidados');
  assert.equal(depilacao.length, 1);
  assert.equal(depilacao[0].name, 'Depilação');
});

test('filterServices filters accurately by each category', () => {
  assert.equal(filterServices('', 'Cabelo & Barba').length, 6);
  assert.equal(filterServices('', 'Cuidados').length, 3);
  assert.equal(filterServices('', 'Planos').length, 1);
  assert.equal(filterServices('', 'Planos')[0].name, 'Mensalista');
});

test('filterServices returns empty array for non-matching query', () => {
  assert.equal(filterServices('pintura automotiva', 'Todos').length, 0);
});
