import { VILLAGE_INFO } from '../../data/village';

export async function fetchNejWeather() {
  const { lat, lng } = VILLAGE_INFO.coordinates;
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}` +
    '&current=temperature_2m,relative_humidity_2m,wind_speed_10m' +
    '&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=Asia%2FKolkata';

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error('Weather unavailable');
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}
