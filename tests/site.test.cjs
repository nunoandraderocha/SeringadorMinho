const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');
const tideScript = fs.readFileSync('scripts/update-tides.cjs', 'utf8');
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
  assert.ok(script.includes("strip.querySelectorAll('[data-year]').forEach"));
  assert.ok(!script.includes("document.querySelectorAll('.monthbtn').forEach"));
});

test('O seletor de anos é gerado dinamicamente e inclui o ano seguinte', () => {
  assert.ok(html.includes('id="yearstrip"'));
  assert.ok(script.includes('function renderYearStrip()'));
  assert.ok(script.includes('const lastYear=Math.max(2027,yearNow+1)'));
  assert.ok(script.includes('calendarYear=Number(b.dataset.year)'));
});

test('O calendário assinala São Brás, Nossa Senhora das Dores e a Batalha de São Mamede', () => {
  assert.ok(script.includes("['3 fev','São Brás']"));
  assert.ok(script.includes("add(date(8,20),'Nossa Senhora das Dores','Ponte de Lima'"));
  assert.ok(script.includes("add(date(5,24),'Batalha de São Mamede · feriado municipal','Guimarães'"));
});

test('O carregamento anual de marés prefere o ficheiro específico do ano', () => {
  assert.ok(script.includes("fetch('data/mares-'+year+'.json'"));
  assert.ok(tideScript.includes("const archive = process.argv.includes('--archive')"));
});

test('A página inclui um calendário de pesca com espécies, fotografias e fontes oficiais', () => {
  assert.ok(html.includes('data-tab="pesca"'));
  assert.ok(html.includes('id="pesca"'));
  assert.ok(html.includes('id="fishingCalendar"'));
  for (const species of ['Truta-de-rio','Barbo-comum','Boga-comum','Escalo-do-norte']) {
    assert.ok(html.includes(species), 'Falta a espécie ' + species);
  }
  assert.ok(html.includes('f9bdc28c05033f8a'), 'Falta o edital ICNF do Rio Estorãos');
  assert.ok(html.includes('icnf.pt/pesca/pescaludicaedesportiva/calendarios'));
  assert.ok(script.includes('function renderFishingCalendar()'));
});

test('O guia de pesca inclui espécies adicionais e espécies autorizadas todo o ano', () => {
  for (const name of ['Panjorca','Esgana-gata','Sável','Savelha','Lampreia-marinha','Salmão-do-Atlântico','Enguia-europeia','Carpa','Tenca','Truta-arco-íris']) {
    assert.ok(html.includes(name), 'Falta a espécie ' + name);
  }
  assert.ok(script.includes("cell('Aberta todo o ano',true)"));
});

test('O guia distingue bivalves do estuário do calendário de pesca interior', () => {
  for (const name of ['Mexilhão','Berbigão','Amêijoa-boa','Amêijoa-macha','Ostra-portuguesa','Ostra-japonesa']) {
    assert.ok(html.includes(name), 'Falta o bivalve ' + name);
  }
  assert.ok(html.includes('class="shellfish-grid"'));
  assert.ok(html.includes('classificação oficial'));
  assert.ok(html.includes('DGAV'));
});

test('A secção de cogumelos inclui espécies regionais, guia municipal e avisos de segurança', () => {
  for (const name of ['Lactarius deliciosus','Boletus edulis','Macrolepiota procera','Cantharellus cibarius','Hydnum repandum','Craterellus cornucopioides','Morchella esculenta','Lepista nuda']) {
    assert.ok(html.includes(name), 'Falta a espécie ' + name);
  }
  assert.ok(html.includes('mushroom-grid'));
  assert.ok(html.includes('Tricholoma equestre'));
  assert.ok(html.includes('rabdomiólise'));
  assert.ok(html.includes('guia_colector_cogumelos.pdf'));
  assert.ok(html.includes('consumo-de-cogumelos-silvestres'));
});

test('O guia de cogumelos inclui caracteres de identificação e alertas de confusão por espécie', () => {
  for (const clue of ['látex alaranjado','retículo','escamas castanhas','pregas grossas','dentes/agulhões','forma de funil','alvéolos e cristas','tonalidade violeta']) {
    assert.ok(html.toLowerCase().includes(clue.toLowerCase()), 'Falta a característica: ' + clue);
  }
  for (const warning of ['Gyromitra','Cortinarius','volva','não são um teste universal','fotografia, numa aplicação','CIAV','rabdomiólise']) {
    assert.ok(html.includes(warning), 'Falta o alerta: ' + warning);
  }
  assert.ok(html.includes('mushroom-guide-note'));
  assert.ok(html.includes('mushroom-risk'));
});

test('Todas as áreas de micologia estão reunidas numa única aba Cogumelos', () => {
  assert.ok(html.includes('data-tab="cogumelos">Cogumelos</button>'));
  assert.ok(html.includes('<section id="cogumelos" class="section">'));
  assert.ok(!html.includes('data-tab="cogumelos-alertas"'));
  assert.ok(!html.includes('data-tab="colheita-segura"'));
  assert.ok(!html.includes('data-tab="intoxicacao"'));
  const mushroomStart = html.indexOf('<section id="cogumelos"');
  const mushroomEnd = html.indexOf('<section id="pomar"', mushroomStart);
  const mushroomSection = html.slice(mushroomStart, mushroomEnd);
  for (const content of [
    'Cogumelos silvestres e míscaros do Minho',
    'Sinais de alerta na identificação',
    'Regras para uma colheita segura',
    'Suspeita de intoxicação por cogumelos',
    'CIAV do INEM',
    'Tricholoma equestre'
  ]) {
    assert.ok(mushroomSection.includes(content), 'Falta na aba Cogumelos: ' + content);
  }
  const fishingStart = html.indexOf('<section id="pesca"');
  const mushroomTabStart = html.indexOf('<section id="cogumelos"');
  assert.ok(!html.slice(fishingStart, mushroomTabStart).includes('Cogumelos silvestres e míscaros'),
    'As fichas de cogumelos não devem permanecer na aba Pesca');
  assert.equal((html.match(/<section id="pesca"/g)||[]).length,1,'A secção de pesca não deve ficar duplicada');
});

test('O guia descreve os rios Lima, Coura, Estorãos, Vez, Cabreiro e Ázere', () => {
  for (const name of ['Rio Lima','Rio Coura','Rio Estorãos','Rio Vez','Rio Cabreiro','Rio Ázere']) {
    assert.ok(html.includes('<h4>' + name + '</h4>'), 'Falta o rio ' + name);
  }
  assert.ok(html.includes('Trancoura'));
  assert.ok(html.includes('Trancoso'));
});

test('As romarias regionais assinalam dias próprios no calendário principal', () => {
  assert.ok(script.includes('function regionalFestivalEvents(year,month,day)'));
  for (const name of ['Festa das Cruzes','Senhor do Socorro','São João d’Arga','Nossa Senhora das Neves','Nossa Senhora dos Remédios','Senhor do Cruzeiro e das Necessidades','Nossa Senhora da Encarnação','Feiras Novas']) {
    assert.ok(script.includes(name), 'Falta a romaria ' + name);
  }
  assert.ok(script.includes("isRomaria?'romaria '"));
  assert.ok(html.includes('Agenda do Município de Ponte de Lima'));
  assert.ok(html.includes('altominho.pt/pt/viver/santuarios-e-romarias/'));
});


test('As imagens declaradas diretamente no HTML têm origem e texto alternativo', () => {
  const staticHtml = html.slice(0, scriptStart);
  const imageTags = [...staticHtml.matchAll(/<img\b[^>]*>/gi)].map(match => match[0]);
  for (const tag of imageTags) {
    const src = tag.match(/\bsrc=["']([^"']+)["']/i);
    const alt = tag.match(/\balt=["']([^"']*)["']/i);
    assert.ok(src && src[1].trim(), 'Cada imagem HTML deve ter src não vazio: ' + tag);
    assert.ok(alt && alt[1].trim(), 'Cada imagem HTML deve ter alt descritivo: ' + tag);
    assert.ok(src[1].startsWith('https://'), 'As imagens HTML devem usar HTTPS: ' + src[1]);
  }
});

test('As fotografias do pomar são geradas com URL HTTPS, alt, lazy loading e atribuição', () => {
  assert.ok(script.includes("https://commons.wikimedia.org/wiki/Special:FilePath/"));
  assert.ok(script.includes('loading="lazy"'));
  assert.ok(script.includes('alt="\'+v[1]+\' — fotografia de referência"'));
  assert.ok(script.includes('Wikimedia Commons · autor e licença'));
  const visualBlock = script.slice(script.indexOf('const treeVisuals={'), script.indexOf("document.getElementById('trees').innerHTML"));
  assert.ok(visualBlock.length > 0, 'Deve existir um catálogo de imagens do pomar');
  const entries = [...visualBlock.matchAll(/'([^']+)':\['([^']+)',\s*'([^']+)',\s*'([^']+)'\]/g)];
  assert.ok(entries.length >= 10, 'O catálogo deve conter imagens para as árvores do pomar');
  for (const entry of entries) {
    assert.ok(entry[2].trim(), 'Cada árvore deve ter um ficheiro de imagem');
    assert.match(entry[4], /^https:\/\//, 'Cada árvore deve ter ligação de referência HTTPS');
  }
});

test('Os cartões de cogumelos não apresentam imagens sem validação e remetem para fichas técnicas', () => {
  const start = html.indexOf('<section id="cogumelos"');
  const end = html.indexOf('<section id="pomar"', start);
  const section = html.slice(start, end);
  const cards = [...section.matchAll(/<article class="mushroom-card">([\s\S]*?)<\/article>/g)].map(match => match[1]);
  assert.equal(cards.length, 8, 'Devem existir oito fichas de cogumelos');
  for (const card of cards) {
    assert.ok(!/<img\b/i.test(card), 'Não devem ser usadas fotografias sem identificação/validação micológica');
    assert.match(card, /href="https:\/\/lagoas\.cm-pontedelima\.pt\/[^"]+guia_colector_cogumelos\.pdf#page=\d+"/,
      'Cada ficha deve ligar à página correspondente do guia municipal');
  }
});


test('Os números de telefone são ligações de chamada tel:', () => {
  const phoneNumbers = [...html.matchAll(/(?:800\s?250\s?250|112)/g)].map(match => match[0].replace(/\s/g, ''));
  assert.ok(phoneNumbers.includes('800250250'), 'Deve existir o contacto do CIAV');
  assert.ok(phoneNumbers.includes('112'), 'Deve existir o contacto de emergência');
  const phoneLinks = [...html.matchAll(/<a\b[^>]*href=["']tel:(800250250|112)["'][^>]*>\s*(800\s*250\s*250|112)\s*<\/a>/gi)];
  assert.ok(phoneLinks.some(match => match[1] === '800250250'), 'O CIAV deve estar dentro de uma âncora tel:');
  assert.ok(phoneLinks.some(match => match[1] === '112'), 'O 112 deve estar dentro de uma âncora tel:');
});
