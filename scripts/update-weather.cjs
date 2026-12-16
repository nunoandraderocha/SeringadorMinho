// Daily IPMA forecast snapshot generator; validated before each publish.\nconst fs = require('node:fs/promises');
const path = require('node:path');

const BASE = 'https://api.ipma.pt/open-data';
const LOCAL_ID = 1160900; // Viana do Castelo, referência disponível mais próxima de Ponte de Lima.

async function getJson(url) {
  const response = await fetch(url, { headers: { 'user-agent': 'Seringador-do-Minho/1.0' } });
  if (!response.ok) throw new Error(`HTTP ${response.status} ao consultar ${url}`);
  return response.json();
}

async function main() {
  const [forecast, types] = await Promise.all([
    getJson(`${BASE}/forecast/meteorology/cities/daily/${LOCAL_ID}.json`),
    getJson(`${BASE}/weather-type-classe.json`)
  ]);
  if (!Array.isArray(forecast.data) || forecast.data.length < 2) throw new Error('Previsão IPMA incompleta.');
  const labels = Object.fromEntries((types.data || []).map(x => [Number(x.idWeatherType), x.descWeatherTypePT]));
  const days = forecast.data.map(day => ({
    date: day.forecastDate,
    weatherType: Number(day.idWeatherType),
    description: labels[Number(day.idWeatherType)] || 'Previsão disponível',
    temperatureMin: Number(day.tMin),
    temperatureMax: Number(day.tMax),
    precipitationProbability: day.precipitaProb == null ? null : Number(day.precipitaProb),
    windDirection: day.predWindDir || null,
    windSpeedClass: day.classWindSpeed == null ? null : Number(day.classWindSpeed)
  }));
  if (days.some(d => !/^\d{4}-\d{2}-\d{2}$/.test(d.date) || !Number.isFinite(d.temperatureMin) || !Number.isFinite(d.temperatureMax))) {
    throw new Error('A previsão IPMA contém registos inválidos.');
  }
  const output = {
    location: 'Viana do Castelo (referência próxima de Ponte de Lima)',
    globalIdLocal: LOCAL_ID,
    source: 'IPMA',
    sourceUpdatedAt: forecast.dataUpdate || null,
    updatedAt: new Date().toISOString(),
    days
  };
  await fs.mkdir(path.join(__dirname, '..', 'data'), { recursive: true });
  await fs.writeFile(path.join(__dirname, '..', 'data', 'meteorologia.json'), JSON.stringify(output, null, 2) + '\n');
  console.log(`Guardadas ${days.length} previsões diárias do IPMA.`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
