const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');
const scriptMatch = html.match(/<script>([\\s\\S]*?)<\\/script>/i);
assert.ok(scriptMatch, 'A página deve conter o script principal');

test('JavaScript da página compila sem erros de sintaxe', () => {
  assert.doesNotThrow(() => new vm.Script(scriptMatch[1], { filename: 'index.html' }));
});

test('CSS não contém escapes de newline inseridos literalmente', () => {
  const styles = [...html.matchAll(/<style>([\\s\\S]*?)<\\/style>/gi)].map(match => match[1]).join('\\n');
  assert.doesNotMatch(styles, /\\\\n\\s*[.#@]/, 'Foi encontrado um \\n literal antes de uma regra CSS');
});

test('Todos os separadores principais têm uma secção correspondente', () => {
  const tabs = [...html.matchAll(/data-tab="([^"]+)"/g)].map(match => match[1]);
  for (const id of tabs) {
    assert.match(html, new RegExp('<section[^>]*id="' + id + '"'), 'Falta a secção ' + id);
  }
  assert.ok(tabs.includes('hoje'));
  assert.ok(tabs.includes('almanaque'));
  assert.ok(tabs.includes('meteorologia'));
});

test('Elementos essenciais do painel diário, calendário e marés existem', () => {
  for (const id of [
    'hero-date', 'hero-weather', 'hero-moon', 'todaydate', 'todaytasks',
    'calendar', 'monthtitle', 'prev', 'next', 'weatherForecast',
    'weatherUpdated', 'tideTable', 'trees', 'birthdays'
  ]) {
    assert.ok(html.includes('id="' + id + '"'), 'Falta o elemento #' + id);
  }
});

test('A meteorologia e as marés mantêm os respetivos carregamentos dinâmicos', () => {
  assert.match(scriptMatch[1], /api\.ipma\.pt\\/open-data/);
  assert.match(scriptMatch[1], /async function updateHeroWeather/);
  assert.match(scriptMatch[1], /async function updateTides/);
  assert.match(scriptMatch[1], /fetch\\(/);
});

test('O aniversário da Diana está definido para 23 de junho', () => {
  assert.match(scriptMatch[1], /\['23 jun',\s*'Diana'\]/);
});
