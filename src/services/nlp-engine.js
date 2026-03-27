// NLP Intent Parser - works fully offline with multilingual keyword matching
const intentKeywords = {
  crop_info: {
    en: ['grow', 'cultivate', 'plant', 'farming', 'crop', 'about', 'information', 'tell me', 'how to'],
    hi: ['उगाना', 'खेती', 'फसल', 'बताओ', 'कैसे', 'जानकारी', 'बारे'],
    ne: ['उमार्ने', 'खेती', 'बाली', 'बताउनुहोस', 'कसरी', 'जानकारी', 'बारेमा'],
    es: ['cultivar', 'plantar', 'cultivo', 'cómo', 'información', 'sobre']
  },
  weather: {
    en: ['weather', 'rain', 'temperature', 'forecast', 'climate', 'storm', 'sunny', 'cold', 'hot'],
    hi: ['मौसम', 'बारिश', 'तापमान', 'बरसात', 'धूप', 'ठंड', 'गर्मी'],
    ne: ['मौसम', 'वर्षा', 'तापक्रम', 'पानी पर्ने', 'घाम', 'जाडो', 'गर्मी'],
    es: ['clima', 'lluvia', 'temperatura', 'pronóstico', 'tormenta', 'soleado']
  },
  market_price: {
    en: ['price', 'market', 'cost', 'rate', 'mandi', 'sell', 'buying', 'msp', 'value'],
    hi: ['भाव', 'बाजार', 'दाम', 'कीमत', 'मंडी', 'बेचना', 'खरीदना', 'रेट'],
    ne: ['मूल्य', 'बजार', 'दाम', 'किन्ने', 'बेच्ने', 'रेट', 'मण्डी'],
    es: ['precio', 'mercado', 'costo', 'vender', 'comprar', 'valor']
  },
  pest_control: {
    en: ['pest', 'disease', 'insect', 'bug', 'fungus', 'blight', 'worm', 'spray', 'pesticide', 'control'],
    hi: ['कीट', 'रोग', 'कीड़ा', 'फफूंद', 'दवाई', 'छिड़काव', 'कीटनाशक'],
    ne: ['कीरा', 'रोग', 'किरा', 'ढुसी', 'औषधि', 'छर्काव', 'कीटनाशक'],
    es: ['plaga', 'enfermedad', 'insecto', 'hongo', 'pesticida', 'control']
  },
  fertilizer: {
    en: ['fertilizer', 'nutrient', 'npk', 'urea', 'compost', 'manure', 'organic', 'feed'],
    hi: ['उर्वरक', 'खाद', 'यूरिया', 'कम्पोस्ट', 'जैविक', 'पोषक'],
    ne: ['मल', 'खाद', 'यूरिया', 'कम्पोस्ट', 'जैविक', 'पोषक'],
    es: ['fertilizante', 'nutriente', 'urea', 'compost', 'abono', 'orgánico']
  },
  irrigation: {
    en: ['water', 'irrigation', 'irrigate', 'drip', 'sprinkler', 'flood', 'moisture', 'dry'],
    hi: ['पानी', 'सिंचाई', 'ड्रिप', 'नमी', 'सूखा', 'बाढ़'],
    ne: ['पानी', 'सिंचाई', 'ड्रिप', 'सिमसिमे', 'सुख्खा'],
    es: ['agua', 'riego', 'goteo', 'humedad', 'seco', 'inundación']
  },
  greeting: {
    en: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'namaste'],
    hi: ['नमस्ते', 'नमस्कार', 'हैलो', 'हाय'],
    ne: ['नमस्कार', 'नमस्ते', 'हेलो', 'हाय'],
    es: ['hola', 'buenos días', 'buenas tardes', 'buenas noches', 'saludos']
  },
  help: {
    en: ['help', 'what can you do', 'options', 'menu', 'guide'],
    hi: ['मदद', 'सहायता', 'क्या कर सकते', 'विकल्प'],
    ne: ['मद्दत', 'सहायता', 'के गर्न सक्नुहुन्छ'],
    es: ['ayuda', 'qué puedes hacer', 'opciones', 'menú']
  },
  harvest: {
    en: ['harvest', 'harvesting', 'picking', 'reap', 'cut', 'when to harvest'],
    hi: ['कटाई', 'काटना', 'तोड़ना', 'कब काटें'],
    ne: ['कटनी', 'काट्ने', 'टिप्ने', 'कहिले काट्ने'],
    es: ['cosecha', 'cosechar', 'recoger', 'cuándo cosechar']
  }
};

// Crop name mappings for all languages
const cropNames = {
  en: { rice: 'rice', wheat: 'wheat', maize: ['maize', 'corn'], potato: 'potato', tomato: 'tomato', onion: 'onion', sugarcane: 'sugarcane', cotton: 'cotton', soybean: ['soybean', 'soy'], banana: 'banana', mango: 'mango', lentil: ['lentil', 'masoor', 'dal'] },
  hi: { rice: ['चावल', 'धान'], wheat: 'गेहूँ', maize: 'मक्का', potato: 'आलू', tomato: 'टमाटर', onion: 'प्याज', sugarcane: 'गन्ना', cotton: 'कपास', soybean: 'सोयाबीन', banana: 'केला', mango: 'आम', lentil: ['मसूर', 'दाल'] },
  ne: { rice: 'धान', wheat: 'गहुँ', maize: 'मकै', potato: 'आलु', tomato: 'गोलभेडा', onion: 'प्याज', sugarcane: 'उखु', cotton: 'कपास', soybean: 'भटमास', banana: 'केरा', mango: 'आँप', lentil: ['मसुरो', 'दाल'] },
  es: { rice: 'arroz', wheat: 'trigo', maize: 'maíz', potato: 'papa', tomato: 'tomate', onion: 'cebolla', sugarcane: 'caña', cotton: 'algodón', soybean: 'soja', banana: 'plátano', mango: 'mango', lentil: 'lenteja' }
};

function normalizeText(text) {
  return text.toLowerCase().trim();
}

function matchesAny(text, keywords) {
  if (!keywords) return false;
  return keywords.some(kw => {
    if (Array.isArray(kw)) return kw.some(k => text.includes(normalizeText(k)));
    return text.includes(normalizeText(kw));
  });
}

export function detectIntent(text, lang = 'en') {
  const normalized = normalizeText(text);
  const scores = {};

  for (const [intent, langKeywords] of Object.entries(intentKeywords)) {
    scores[intent] = 0;
    const keywords = langKeywords[lang] || langKeywords['en'];
    for (const kw of keywords) {
      if (normalized.includes(normalizeText(kw))) scores[intent] += 1;
    }
  }

  let bestIntent = 'unknown';
  let bestScore = 0;
  for (const [intent, score] of Object.entries(scores)) {
    if (score > bestScore) { bestScore = score; bestIntent = intent; }
  }

  return bestScore > 0 ? bestIntent : 'unknown';
}

export function detectCrop(text, lang = 'en') {
  const normalized = normalizeText(text);
  const names = cropNames[lang] || cropNames['en'];
  // Also check English names as fallback
  const enNames = cropNames['en'];

  for (const [cropId, nameVariants] of Object.entries(names)) {
    const variants = Array.isArray(nameVariants) ? nameVariants : [nameVariants];
    for (const v of variants) {
      if (normalized.includes(normalizeText(v))) return cropId;
    }
  }

  if (lang !== 'en') {
    for (const [cropId, nameVariants] of Object.entries(enNames)) {
      const variants = Array.isArray(nameVariants) ? nameVariants : [nameVariants];
      for (const v of variants) {
        if (normalized.includes(normalizeText(v))) return cropId;
      }
    }
  }

  return null;
}

export function parseQuery(text, lang = 'en') {
  const intent = detectIntent(text, lang);
  const crop = detectCrop(text, lang);
  return { intent, crop, originalText: text };
}
