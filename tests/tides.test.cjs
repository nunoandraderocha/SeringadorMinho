const test = require('node:test');
const assert = require('node:assert/strict');
const { parseTides } = require('../scripts/update-tides.cjs');

test('Parser de marés converte eventos da tabela anual para hora local e identifica extremos', () => {
  const sample = [
    'JAN',
    '1 00:00 (1.0) 06:00 (3.0) 12:00 (1.2) 18:00 (3.2)',
    '2 00:30 (1.1) 06:30 (3.1) 12:30 (1.0) 18:30 (3.3)',
    '3 01:00 (1.2) 07:00 (3.2) 13:00 (0.9) 19:00 (3.4)'
  ].join('\n');
  const events = parseTides(sample, 2027);
  assert.ok(events.length >= 4);
  assert.ok(events.every(event => /^2027-01-0[1-3]$/.test(event.date)));
  assert.ok(events.every(event => /^(high|low)$/.test(event.type)));
  assert.ok(events.every(event => /^\d{2}:\d{2}$/.test(event.time)));
  assert.ok(events.every(event => Number.isFinite(event.height)));
});

test('Parser rejeita ficheiros anuais sem eventos suficientes', () => {
  assert.throws(() => parseTides('Ficheiro sem dados de marés', 2027), /menos de quatro eventos/);
});
