const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');
const scriptStart = html.indexOf('<script>');
const scriptEnd = html.lastIndexOf('</script>');
assert.ok(scriptStart >= 0 && scriptEnd > scriptStart, 'A página deve conter o script principal');
const script = html.slice(scriptStart + 8, scriptEnd);

test('JavaScript da página compila sem erros de sintaxe', () => {
  assert.doesNotThrow(() => new vm.Script(script, { filename: 'index.html' }));
});

test('CSS não contém escapes de newline inseridos literalmente', () => {
  const styles = html.slice(0, scriptStart);
  assert.equal(styles.includes('\\n.'), false, 'Foi encontrado um \\n literal antes de uma regra CSS');
});

test('Todos os separadores principais têm uma secção correspondente', () => {
  const tabs = [...html.matchAll(/data-tab="([^"]+)"/g)].map(match => match[1]);
  for (const id of tabs) {
    assert.ok(html.includes('id="' + id + '"'), 'Falta a secção ' + id);
  }
  assert.ok(tabs.includes('hoje'));
  assert.ok(tabs.includes('almanaque'));
  assert.ok(tabs.includes('meteorologia'));
});

test('Elementos essenciais do painel diário, calendário e marés existem', () => {
  for (const id of [
    'hero-date', 'hero-weather', 'hero-moon', 'todaydate', 'todaytasks',
    'calendar', 'monthtitle', 'prev', 'next', 'weatherForecast',
    'weatherUpdated', 'tideTableContainer', 'footerDataUpdated', 'trees', 'birthdays'
  ]) {
    assert.ok(html.includes('id="' + id + '"'), 'Falta o elemento #' + id);
  }
});

test('A meteorologia e as marés são carregadas dos JSON publicados no repositório', () => {
  assert.ok(script.includes("fetch('data/meteorologia.json'"));
  assert.ok(script.includes('async function updateHeroWeather'));
  assert.ok(script.includes('async function updateTides'));
  assert.ok(script.includes("fetch('data/mares.json'"));
  assert.ok(script.includes('async function updateFooterDataTimestamp'));
  assert.ok(script.includes('footerDataUpdated'));
  assert.ok(script.includes('updateTides();'));
  assert.ok(script.includes('fetch('));
});

test('O aniversário da Diana está definido para 23 de junho', () => {
  assert.ok(script.includes("['23 jun','Diana']"));
});

test('O cabeçalho diário apresenta tarefas concretas de semear, plantar e cuidar', () => {
  for (const id of ['hero-sow', 'hero-plant', 'hero-care']) assert.ok(html.includes('id="' + id + '"'));
  assert.ok(script.includes('function getDailyWork(month,day)'));
  assert.ok(script.includes('renderDailyWork(m,d)'));
  assert.ok(script.includes("document.getElementById('hero-sow').innerHTML"));
  assert.ok(script.includes("document.getElementById('hero-plant').innerHTML"));
  assert.ok(script.includes("document.getElementById('hero-care').innerHTML"));
});

test('A meteorologia resolve o JSON a partir da localização da página e usa data ISO de Lisboa', () => {
  assert.ok(script.includes("new URL('./data/meteorologia.json',document.baseURI)"));
  assert.ok(script.includes("new Intl.DateTimeFormat('sv-SE'"));
  assert.ok(script.includes('forecast.days.find(x=>x.date===today)'));
});

test('Todos os dias assinalados no calendário têm um apontamento na agenda', () => {
  assert.ok(script.includes('function calendarEventsFor(m,d)'));
  assert.ok(script.includes("'Fase da Lua'"), 'As fases lunares devem ter descrição');
  assert.ok(script.includes('calendarEventsFor(m,i+1).length?i+1:null'));
  assert.ok(script.includes('const ev=calendarEventsFor(current,d)'));
  assert.ok(script.includes('calendarEventsFor(current,i+1)).flat()'));
  assert.ok(!script.includes("|| e[0]==='Feiras Novas'"), 'Um evento sem dia definido não deve marcar todos os dias do mês');
});

test('A navegação mensal atravessa corretamente a mudança de ano', () => {
  assert.ok(script.includes('function shiftCalendarMonth(delta)'));
  assert.ok(script.includes('new Date(calendarYear,current+delta,1)'));
  assert.ok(script.includes("onclick=()=>shiftCalendarMonth(-1)"));
  assert.ok(script.includes("onclick=()=>shiftCalendarMonth(1)"));
  assert.ok(!script.includes('current=(current+1)%12'));
  assert.ok(!script.includes('current=(current+11)%12'));
});

test('Os botões dos meses não substituem os controlos de seleção do ano', () => {
  assert.ok(script.includes("document.querySelectorAll('#monthstrip .monthbtn')"));
  assert.ok(script.includes("document.querySelectorAll('#yearstrip [data-year]').forEach(b=>b.onclick"));
  assert.ok(!script.includes("document.querySelectorAll('.monthbtn').forEach"));
});

test('Os botões de ano têm valores numéricos válidos e o seletor só aceita 2026 e 2027', () => {
  assert.match(html, /id="yearstrip"[\\s\\S]*data-year="2026"[\\s\\S]*data-year="2027"/);
  assert.ok(script.includes("const year=Number(b.dataset.year)"));
  assert.ok(script.includes("if(year===2026||year===2027)"));
});
