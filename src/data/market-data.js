// Market price data - works offline
export const marketPrices = {
  rice: { name: { en: 'Rice', hi: 'धान', ne: 'धान', es: 'Arroz' }, emoji: '🌾', currentPrice: 2183, previousPrice: 2120, msp: 2183 },
  wheat: { name: { en: 'Wheat', hi: 'गेहूँ', ne: 'गहुँ', es: 'Trigo' }, emoji: '🌾', currentPrice: 2275, previousPrice: 2200, msp: 2275 },
  maize: { name: { en: 'Maize', hi: 'मक्का', ne: 'मकै', es: 'Maíz' }, emoji: '🌽', currentPrice: 2090, previousPrice: 2050, msp: 2090 },
  potato: { name: { en: 'Potato', hi: 'आलू', ne: 'आलु', es: 'Papa' }, emoji: '🥔', currentPrice: 1200, previousPrice: 1350, msp: null },
  tomato: { name: { en: 'Tomato', hi: 'टमाटर', ne: 'गोलभेडा', es: 'Tomate' }, emoji: '🍅', currentPrice: 2800, previousPrice: 3200, msp: null },
  onion: { name: { en: 'Onion', hi: 'प्याज', ne: 'प्याज', es: 'Cebolla' }, emoji: '🧅', currentPrice: 1800, previousPrice: 1650, msp: null },
  sugarcane: { name: { en: 'Sugarcane', hi: 'गन्ना', ne: 'उखु', es: 'Caña' }, emoji: '🎋', currentPrice: 315, previousPrice: 305, msp: 315 },
  cotton: { name: { en: 'Cotton', hi: 'कपास', ne: 'कपास', es: 'Algodón' }, emoji: '☁️', currentPrice: 6620, previousPrice: 6500, msp: 6620 },
  soybean: { name: { en: 'Soybean', hi: 'सोयाबीन', ne: 'भटमास', es: 'Soja' }, emoji: '🫘', currentPrice: 4600, previousPrice: 4450, msp: 4600 },
  banana: { name: { en: 'Banana', hi: 'केला', ne: 'केरा', es: 'Plátano' }, emoji: '🍌', currentPrice: 1500, previousPrice: 1400, msp: null },
  mango: { name: { en: 'Mango', hi: 'आम', ne: 'आँप', es: 'Mango' }, emoji: '🥭', currentPrice: 5500, previousPrice: 5200, msp: null },
  lentil: { name: { en: 'Lentil', hi: 'मसूर', ne: 'मसुरो', es: 'Lenteja' }, emoji: '🫘', currentPrice: 6425, previousPrice: 6300, msp: 6425 }
};

export function getPriceTrend(cropId) {
  const c = marketPrices[cropId];
  if (!c) return 'stable';
  return c.currentPrice > c.previousPrice ? 'up' : c.currentPrice < c.previousPrice ? 'down' : 'stable';
}

export function getPriceChange(cropId) {
  const c = marketPrices[cropId];
  if (!c) return 0;
  return (((c.currentPrice - c.previousPrice) / c.previousPrice) * 100).toFixed(1);
}
