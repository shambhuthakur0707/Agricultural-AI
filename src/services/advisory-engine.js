// Advisory Engine - orchestrates NLP + data sources to generate responses
import { parseQuery } from './nlp-engine.js';
import { cropDatabase } from '../data/crop-data.js';
import { marketPrices, getPriceTrend, getPriceChange } from '../data/market-data.js';
import { t } from '../data/translations.js';
import { getWeather, getWeatherSummary } from './weather-service.js';

export class AdvisoryEngine {
  constructor() {
    this.cachedWeather = null;
  }

  async processQuery(text, lang = 'en') {
    const { intent, crop } = parseQuery(text, lang);

    switch (intent) {
      case 'greeting':
        return { type: 'greeting', text: t('greeting', lang) };
      case 'help':
        return { type: 'help', text: t('helpMsg', lang) };
      case 'weather':
        return await this._handleWeather(lang);
      case 'market_price':
        return this._handleMarketPrice(crop, lang);
      case 'pest_control':
        return this._handleCropDetail(crop, 'pests', lang);
      case 'fertilizer':
        return this._handleCropDetail(crop, 'fertilizer', lang);
      case 'irrigation':
        return this._handleCropDetail(crop, 'water', lang);
      case 'harvest':
        return this._handleCropDetail(crop, 'harvest', lang);
      case 'crop_info':
        return this._handleCropInfo(crop, lang);
      default:
        if (crop) return this._handleCropInfo(crop, lang);
        return { type: 'unknown', text: t('notUnderstood', lang) };
    }
  }

  async _handleWeather(lang) {
    try {
      const weather = await getWeather(lang);
      this.cachedWeather = weather;
      const summary = getWeatherSummary(weather, lang);
      const farmAdvice = this._getWeatherFarmAdvice(weather, lang);
      return { type: 'weather', text: `${summary}\n\n${farmAdvice}`, data: weather };
    } catch {
      return { type: 'weather', text: t('weatherError', lang) };
    }
  }

  _getWeatherFarmAdvice(weather, lang) {
    const advice = { en: [], hi: [], ne: [], es: [] };
    if (weather.temp > 35) {
      advice.en.push('🌡️ High temperature alert! Increase irrigation frequency and mulch around plants.');
      advice.hi.push('🌡️ उच्च तापमान! सिंचाई बढ़ाएं और पौधों के चारों ओर मल्चिंग करें।');
      advice.ne.push('🌡️ उच्च तापक्रम! सिंचाई बढाउनुहोस् र बिरुवा वरिपरि मल्चिंग गर्नुहोस्।');
      advice.es.push('🌡️ ¡Alerta de alta temperatura! Aumente el riego y acolche las plantas.');
    }
    if (weather.humidity > 80) {
      advice.en.push('💧 High humidity — watch for fungal diseases. Apply preventive fungicide.');
      advice.hi.push('💧 उच्च नमी — फफूंद रोगों से सावधान। निवारक फफूंदनाशक लगाएं।');
      advice.ne.push('💧 उच्च आर्द्रता — ढुसी रोगबाट सावधान। निवारक ढुसीनाशक लगाउनुहोस्।');
      advice.es.push('💧 Alta humedad — cuidado con enfermedades fúngicas.');
    }
    if (weather.wind_speed > 30) {
      advice.en.push('💨 Strong winds expected. Stake tall crops and protect young seedlings.');
      advice.hi.push('💨 तेज हवा! ऊंची फसलों को सहारा दें और नई पौधों को बचाएं।');
      advice.ne.push('💨 तीव्र हावा! अग्लो बालीलाई सहारा दिनुहोस्।');
      advice.es.push('💨 Vientos fuertes. Apoye cultivos altos y proteja plántulas.');
    }
    if (advice[lang].length === 0) {
      advice.en.push('✅ Good weather conditions for farming activities.');
      advice.hi.push('✅ खेती की गतिविधियों के लिए अच्छा मौसम।');
      advice.ne.push('✅ कृषि गतिविधिहरूको लागि राम्रो मौसम।');
      advice.es.push('✅ Buenas condiciones climáticas para actividades agrícolas.');
    }
    return (advice[lang] || advice['en']).join('\n');
  }

  _handleMarketPrice(cropId, lang) {
    if (cropId && marketPrices[cropId]) {
      const crop = marketPrices[cropId];
      const name = crop.name[lang] || crop.name['en'];
      const trend = getPriceTrend(cropId);
      const change = getPriceChange(cropId);
      const arrow = trend === 'up' ? '📈' : trend === 'down' ? '📉' : '➡️';
      const mspInfo = crop.msp ? `\n${t('msp', lang)}: ₹${crop.msp}/quintal` : '';
      return {
        type: 'market',
        text: `${crop.emoji} ${name}\n${t('price', lang)}: ₹${crop.currentPrice}/quintal\n${t('trend', lang)}: ${arrow} ${change}% ${trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'}${mspInfo}`
      };
    }
    // Show all prices
    let text = '';
    const entries = Object.entries(marketPrices).slice(0, 8);
    for (const [id, crop] of entries) {
      const name = crop.name[lang] || crop.name['en'];
      const trend = getPriceTrend(id);
      const arrow = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→';
      text += `${crop.emoji} ${name}: ₹${crop.currentPrice} ${arrow}\n`;
    }
    return { type: 'market', text: text.trim() };
  }

  _handleCropDetail(cropId, field, lang) {
    if (!cropId || !cropDatabase[cropId]) {
      return { type: 'crop', text: t('unknownCrop', lang) };
    }
    const crop = cropDatabase[cropId];
    const name = crop.name[lang] || crop.name['en'];
    const info = crop[field]?.[lang] || crop[field]?.['en'] || '';
    const label = t(field, lang);
    return {
      type: 'crop',
      text: `${crop.emoji} ${name} — ${label}:\n\n${info}`
    };
  }

  _handleCropInfo(cropId, lang) {
    if (!cropId || !cropDatabase[cropId]) {
      return { type: 'crop', text: t('unknownCrop', lang) };
    }
    const crop = cropDatabase[cropId];
    const name = crop.name[lang] || crop.name['en'];
    const fields = ['season', 'soil', 'water', 'fertilizer', 'pests', 'harvest', 'tips'];
    let text = `${crop.emoji} ${name}\n\n`;
    for (const f of fields) {
      const label = t(f, lang);
      const value = crop[f]?.[lang] || crop[f]?.['en'] || '';
      if (value) text += `📌 ${label}: ${value}\n\n`;
    }
    return { type: 'crop', text: text.trim() };
  }
}
