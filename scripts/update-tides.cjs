const fs = require('node:fs/promises');
const path = require('node:path');

const MONTHS = {
  JAN:0,JANUARY:0,JANEIRO:0,FEB:1,FEBRUARY:1,FEV:1,FEVEREIRO:1,MAR:2,MARCH:2,MARCO:2,'MARÇO':2,
  APR:3,APRIL:3,ABR:3,ABRIL:3,MAY:4,MAI:4,MAIO:4,JUN:5,JUNE:5,JUNHO:5,JUL:6,JULY:6,JULHO:6,
  AUG:7,AUGUST:7,AGO:7,AGOSTO:7,SEP:8,SEPTEMBER:8,SET:8,SETEMBRO:8,OCT:9,OCTOBER:9,OUT:9,OUTUBRO:9,
  NOV:10,NOVEMBER:10,NOVEMBRO:10,DEC:11,DECEMBER:11,DEZ:11,DEZEMBRO:11
};
const MONTH_PATTERN = 'JANUARY|JAN|JANEIRO|FEBRUARY|FEB|FEVEREIRO|MARCH|MAR|MARÇO|MARCO|APRIL|APR|ABRIL|MAY|MAI|MAIO|JUNE|JUN|JUNHO|JULY|JUL|JULHO|AUGUST|AUG|AGOSTO|SEPTEMBER|SEP|SETEMBRO|OCTOBER|OCT|OUTUBRO|NOVEMBER|NOV|NOVEMBRO|DECEMBER|DEC|DEZEMBRO';

function parseTides(raw, year) {
  const events = [];
  let currentMonth = -1;
  for (const line of raw.replace(/\r/g, '').split('\n')) {
    const upper = line.toUpperCase();
    const monthMatch = upper.match(new RegExp('\\b(' + MONTH_PATTERN + ')\\b'));
    if (monthMatch && MONTHS[monthMatch[1]] !== undefined) currentMonth = MONTHS[monthMatch[1]];
    const times = [...line.matchAll(/\b([01]?\d|2[0-3]):([0-5]\d)\b/g)];
    if (!times.length) continue;
    let day = null, month = currentMonth;
    const fullDate = line.match(/\b(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})\b|\b(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})\b/);
    if (fullDate) {
      if (fullDate[1]) { month = Number(fullDate[2]) - 1; day = Number(fullDate[3]); }
      else { day = Number(fullDate[4]); month = Number(fullDate[5]) - 1; }
    } else {
      const leading = line.match(/^\s*(\d{1,2})(?:\s|\.|$)/);
      if (leading) day = Number(leading[1]);
    }
    if (day === null || month < 0 || day < 1 || day > 31) continue;
    const heights = [...line.matchAll(/\b\d{1,2}:\d{2}\s*\(?\s*(\d{1,2}(?:[.,]\d+)?)\s*\)?/g)]
      .map(m => Number(m[1].replace(',', '.')));
    if (heights.length !== times.length) continue;
    times.forEach((match, index) => {
      const date = new Date(Date.UTC(year, month, day, Number(match[1]), Number(match[2])));
      if (date.getUTCFullYear() === year && date.getUTCMonth() === month && date.getUTCDate() === day) {
        events.push({ instant: date, height: heights[index] });
      }
    });
  }
  events.sort((a,b) => a.instant - b.instant);
  if (events.length < 4) throw new Error('Formato da tabela FCUL não reconhecido: menos de quatro eventos.');
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone:'Europe/Lisbon',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'
  });
  const enriched = events.map((event, index) => {
    const previous = events[index - 1], next = events[index + 1];
    const type = previous && next && event.height >= previous.height && event.height >= next.height ? 'high'
      : previous && next && event.height <= previous.height && event.height <= next.height ? 'low' : null;
    const parts = Object.fromEntries(fmt.formatToParts(event.instant).map(p => [p.type,p.value]));
    return type ? {
      date: parts.year + '-' + parts.month + '-' + parts.day,
      time: parts.hour + ':' + parts.minute,
      type,
      height: Math.round(event.height * 100) / 100
    } : null;
  }).filter(Boolean);
  if (enriched.length < 4) throw new Error('Não foi possível identificar preia-mares e baixa-mares na tabela FCUL.');
  return enriched;
}

async function main() {
  const year = Number(process.argv[2] || new Date().getUTCFullYear());
  const url = `https://webpages.ciencias.ulisboa.pt/~cmantunes/hidrografia/VianaFCUL${year}.TXT`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`FCUL respondeu HTTP ${response.status}.`);
  const raw = await response.text();
  if (raw.length < 100) throw new Error('Ficheiro anual FCUL vazio ou incompleto.');
  const events = parseTides(raw, year);
  const output = {
    location: 'Viana do Castelo',
    source: 'FCUL',
    sourceUrl: url,
    year,
    timezone: 'Europe/Lisbon',
    sourceTimeStandard: 'UTC',
    updatedAt: new Date().toISOString(),
    events
  };
  const archive = process.argv.includes('--archive');
  const targetName = archive ? `mares-${year}.json` : 'mares.json';
  const target = path.join(__dirname, '..', 'data', targetName);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, JSON.stringify(output, null, 2) + '\n');
  console.log(`Guardados ${events.length} eventos de maré para ${year} em ${targetName}.`);
}

module.exports = { parseTides };
if (require.main === module) main().catch(error => { console.error(error); process.exitCode = 1; });
