import test from 'node:test';
import assert from 'node:assert/strict';
import { getBusinessStatus } from './businessHours';

test('Monday 08:59 in Sao Paulo is closed and announces opening at 09h', () => {
  // 2026-06-08 is Monday. Sao Paulo is UTC-3 -> 08:59 BRT = 11:59Z
  const status = getBusinessStatus(new Date('2026-06-08T11:59:00Z'));
  assert.equal(status.dayIndex, 1);
  assert.equal(status.isOpen, false);
  assert.equal(status.badgeText, 'Fechado agora • abre às 09h');
});

test('Monday 09:00 in Sao Paulo is open until 22h', () => {
  const status = getBusinessStatus(new Date('2026-06-08T12:00:00Z'));
  assert.equal(status.dayIndex, 1);
  assert.equal(status.isOpen, true);
  assert.equal(status.closeHour, 22);
  assert.equal(status.badgeText, 'Aberto agora • até 22h');
});

test('Saturday 21:59 in Sao Paulo is open until 22h, and 22:00 is closed', () => {
  // 2026-06-13 is Saturday. 21:59 BRT = 2026-06-14T00:59:00Z
  const openStatus = getBusinessStatus(new Date('2026-06-14T00:59:00Z'));
  assert.equal(openStatus.dayIndex, 6);
  assert.equal(openStatus.isOpen, true);
  assert.equal(openStatus.badgeText, 'Aberto agora • até 22h');

  const closedStatus = getBusinessStatus(new Date('2026-06-14T01:00:00Z'));
  assert.equal(closedStatus.dayIndex, 6);
  assert.equal(closedStatus.isOpen, false);
  assert.equal(closedStatus.badgeText, 'Fechado agora • abre às 09h');
});

test('Sunday 15:30 in Sao Paulo is open until 21h, and 21:00 is closed', () => {
  // 2026-06-14 is Sunday. 15:30 BRT = 18:30Z; 21:00 BRT = 2026-06-15T00:00:00Z
  const openSunday = getBusinessStatus(new Date('2026-06-14T18:30:00Z'));
  assert.equal(openSunday.dayIndex, 0);
  assert.equal(openSunday.dayName, 'Domingo');
  assert.equal(openSunday.isOpen, true);
  assert.equal(openSunday.closeHour, 21);
  assert.equal(openSunday.badgeText, 'Aberto agora • até 21h');

  const closedSunday = getBusinessStatus(new Date('2026-06-15T00:00:00Z'));
  assert.equal(closedSunday.dayIndex, 0);
  assert.equal(closedSunday.isOpen, false);
  assert.equal(closedSunday.badgeText, 'Fechado agora • abre às 09h');
});
