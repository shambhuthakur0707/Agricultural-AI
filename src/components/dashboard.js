// Dashboard component - renders weather, crop cards, market prices
import { cropList, getSeasonalCrops } from '../data/crop-data.js';
import { marketPrices, getPriceTrend, getPriceChange } from '../data/market-data.js';
import { t } from '../data/translations.js';
import { getWeather } from '../services/weather-service.js';

export function renderCropGrid(lang = 'en', onCropClick) {
  const grid = document.getElementById('crop-grid');
  if (!grid) return;
  const month = new Date().getMonth();
  const seasonal = getSeasonalCrops(month);
  const crops = cropList.filter(c => seasonal.includes(c.id));

  grid.innerHTML = crops.map(crop => `
    <div class="crop-card" data-crop="${crop.id}" tabindex="0" role="button" aria-label="${crop.name[lang] || crop.name['en']}">
      <span class="crop-emoji">${crop.emoji}</span>
      <span class="crop-name">${crop.name[lang] || crop.name['en']}</span>
    </div>
  `).join('');

  grid.querySelectorAll('.crop-card').forEach(card => {
    card.addEventListener('click', () => {
      const cropId = card.dataset.crop;
      if (onCropClick) onCropClick(cropId);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') card.click();
    });
  });
}

export function renderMarketPrices(lang = 'en') {
  const container = document.getElementById('market-content');
  if (!container) return;
  const entries = Object.entries(marketPrices).slice(0, 8);

  container.innerHTML = entries.map(([id, crop]) => {
    const name = crop.name[lang] || crop.name['en'];
    const trend = getPriceTrend(id);
    const change = getPriceChange(id);
    const arrow = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→';
    return `
      <div class="market-item">
        <div class="market-item-left">
          <span class="item-emoji">${crop.emoji}</span>
          <span class="item-name">${name}</span>
        </div>
        <div class="market-item-right">
          <span class="item-price">₹${crop.currentPrice}</span>
          <span class="item-trend ${trend}">${arrow} ${Math.abs(change)}%</span>
        </div>
      </div>
    `;
  }).join('');
}

export async function renderWeather(lang = 'en') {
  const content = document.getElementById('weather-content');
  if (!content) return;
  try {
    const w = await getWeather(lang);
    content.innerHTML = `
      <div class="weather-main">
        <span class="weather-icon-large">${w.icon}</span>
        <div class="weather-temp-group">
          <div class="weather-temp">${w.temp}°C</div>
          <div class="weather-desc">${w.description}</div>
        </div>
      </div>
      <div class="weather-details">
        <div class="weather-detail-item">
          <span class="label">${t('humidity', lang)}</span>
          <span class="value">${w.humidity}%</span>
        </div>
        <div class="weather-detail-item">
          <span class="label">${t('wind', lang)}</span>
          <span class="value">${w.wind_speed} km/h</span>
        </div>
        <div class="weather-detail-item">
          <span class="label">${t('feelsLike', lang)}</span>
          <span class="value">${w.feels_like}°C</span>
        </div>
      </div>
      <div class="weather-forecast-row">
        ${w.forecast.map(f => `
          <div class="forecast-day">
            <span class="day-name">${f.day}</span>
            <span class="day-icon">${f.icon}</span>
            <span class="day-temp">${f.temp}°</span>
          </div>
        `).join('')}
      </div>
      <div class="weather-location">📍 ${w.city}</div>
    `;
  } catch {
    content.innerHTML = `<p style="color:var(--text-muted);text-align:center;">${t('weatherError', lang)}</p>`;
  }
}
