// Comprehensive crop knowledge base - works fully offline
export const cropDatabase = {
  rice: {
    name: { en: 'Rice', hi: 'चावल', ne: 'धान', es: 'Arroz' },
    emoji: '🌾',
    season: { en: 'Kharif (June-November)', hi: 'खरीफ (जून-नवंबर)', ne: 'खरिफ (जुन-नोभेम्बर)', es: 'Kharif (Jun-Nov)' },
    soil: { en: 'Clay or clay loam with good water retention', hi: 'चिकनी मिट्टी जो पानी रोक सके', ne: 'चिक्लो माटो जसले पानी राख्छ', es: 'Arcilla con buena retención de agua' },
    water: { en: '1200-1400mm rainfall. Maintain 5cm standing water during tillering.', hi: '1200-1400mm वर्षा। कल्ले फूटते समय 5cm पानी रखें।', ne: '1200-1400mm वर्षा। बिरुवा फुट्दा 5cm पानी राख्नुहोस्।', es: '1200-1400mm lluvia. Mantener 5cm de agua durante macollamiento.' },
    fertilizer: { en: 'NPK 120:60:40 kg/ha. Apply urea in 3 splits. Use DAP as basal dose.', hi: 'NPK 120:60:40 किलो/हेक्टेयर। यूरिया 3 बार में डालें। DAP बेसल खुराक।', ne: 'NPK 120:60:40 किलो/हे। यूरिया ३ पटक हाल्नुहोस्। DAP आधार मात्रा।', es: 'NPK 120:60:40 kg/ha. Aplicar urea en 3 partes.' },
    pests: { en: 'Brown planthopper, stem borer, blast disease. Use neem-based pesticides or Trichoderma.', hi: 'भूरा फुदका, तना छेदक, ब्लास्ट रोग। नीम आधारित कीटनाशक या ट्राइकोडर्मा उपयोग करें।', ne: 'खैरो फड्के, गाँडे पोका, ब्लास्ट रोग। नीम आधारित विष वा ट्राइकोडर्मा प्रयोग गर्नुहोस्।', es: 'Saltahojas, barrenador de tallo, piriculariosis. Usar pesticidas a base de neem.' },
    harvest: { en: 'Harvest when 80% grains turn golden. Dry to 14% moisture.', hi: 'जब 80% दाने सुनहरे हों तब काटें। 14% नमी तक सुखाएं।', ne: '80% दाना सुनौलो हुँदा काट्नुहोस्। 14% सिमसिमेपन सम्म सुकाउनुहोस्।', es: 'Cosechar cuando 80% granos dorados. Secar a 14% humedad.' },
    tips: { en: 'Use System of Rice Intensification (SRI) for 30-50% higher yield with less water.', hi: 'SRI तकनीक से 30-50% अधिक उपज कम पानी में संभव।', ne: 'SRI प्रविधिले कम पानीमा 30-50% बढी उत्पादन दिन्छ।', es: 'El sistema SRI aumenta rendimiento 30-50% con menos agua.' }
  },
  wheat: {
    name: { en: 'Wheat', hi: 'गेहूँ', ne: 'गहुँ', es: 'Trigo' },
    emoji: '🌾',
    season: { en: 'Rabi (November-April)', hi: 'रबी (नवंबर-अप्रैल)', ne: 'रबी (नोभेम्बर-अप्रिल)', es: 'Rabi (Nov-Abr)' },
    soil: { en: 'Well-drained loamy soil with pH 6.0-7.5', hi: 'अच्छी जल निकासी वाली दोमट मिट्टी, pH 6.0-7.5', ne: 'राम्रो निकास भएको दोमट माटो, pH 6.0-7.5', es: 'Suelo franco bien drenado pH 6.0-7.5' },
    water: { en: '4-6 irrigations. Critical at CRI, tillering, flowering, and grain filling.', hi: '4-6 सिंचाई। CRI, कल्ले फूटना, फूल और दाना भरने पर जरूरी।', ne: '4-6 सिंचाई। CRI, बिरुवा फुट्ने, फूल र दाना भर्ने बेलामा महत्वपूर्ण।', es: '4-6 riegos. Crítico en CRI, macollamiento, floración y llenado.' },
    fertilizer: { en: 'NPK 150:60:40 kg/ha. Basal dose + top dressing at tillering.', hi: 'NPK 150:60:40 किलो/हेक्टेयर। बेसल खुराक + कल्ले फूटने पर टॉप ड्रेसिंग।', ne: 'NPK 150:60:40 किलो/हे। आधार मात्रा + बिरुवा फुट्दा टप ड्रेसिङ।', es: 'NPK 150:60:40 kg/ha. Dosis basal + cobertura en macollamiento.' },
    pests: { en: 'Aphids, rust, loose smut. Treat seeds with fungicide. Spray dimethoate for aphids.', hi: 'माहू, रतुआ, करनाल बंट। बीज उपचार करें। माहू के लिए डाइमेथोएट।', ne: 'माहू, रस्ट, स्मट। बीउ उपचार गर्नुहोस्। माहूको लागि डाइमेथोएट।', es: 'Pulgones, roya, carbón. Tratar semillas con fungicida.' },
    harvest: { en: 'Harvest at hard dough stage when moisture is 20-25%. Thresh promptly.', hi: 'कड़ी आटा अवस्था में काटें जब नमी 20-25% हो।', ne: 'कडा आटा अवस्थामा काट्नुहोस् जब सिमसिमेपन 20-25% होस्।', es: 'Cosechar en etapa de masa dura, 20-25% humedad.' },
    tips: { en: 'Sow before November 25 for best yield. Delay reduces yield by 35 kg/day.', hi: '25 नवंबर से पहले बुवाई करें। देरी से 35 किलो/दिन उपज घटती है।', ne: 'नोभेम्बर 25 अघि बिउ गर्नुहोस्। ढिलाइले 35 किलो/दिन उत्पादन घटाउँछ।', es: 'Sembrar antes del 25 nov. Retraso reduce 35 kg/día.' }
  },
  maize: {
    name: { en: 'Maize / Corn', hi: 'मक्का', ne: 'मकै', es: 'Maíz' },
    emoji: '🌽',
    season: { en: 'Kharif (June-Sep) or Rabi (Oct-Feb)', hi: 'खरीफ या रबी दोनों मौसम', ne: 'खरिफ वा रबी दुवै मौसम', es: 'Kharif o Rabi' },
    soil: { en: 'Well-drained sandy loam, pH 5.5-7.5', hi: 'अच्छी जल निकासी वाली बलुई दोमट, pH 5.5-7.5', ne: 'राम्रो निकास भएको बालुवा दोमट, pH 5.5-7.5', es: 'Franco arenoso bien drenado, pH 5.5-7.5' },
    water: { en: '500-600mm. Critical at tasseling and silking stage.', hi: '500-600mm। नर मंजरी और भुट्टा निकलने पर जरूरी।', ne: '500-600mm। फूल र भुट्टा लाग्ने बेलामा महत्वपूर्ण।', es: '500-600mm. Crítico en floración y formación de mazorca.' },
    fertilizer: { en: 'NPK 120:60:40 kg/ha. Apply nitrogen in 3 splits.', hi: 'NPK 120:60:40 किलो/हे। नाइट्रोजन 3 बार में।', ne: 'NPK 120:60:40 किलो/हे। नाइट्रोजन ३ पटक।', es: 'NPK 120:60:40 kg/ha. Nitrógeno en 3 partes.' },
    pests: { en: 'Fall armyworm, stem borer, downy mildew. Use Bt spray or pheromone traps.', hi: 'फॉल आर्मीवर्म, तना छेदक। Bt स्प्रे या फेरोमोन ट्रैप।', ne: 'फल आर्मीवर्म, गाँडे पोका। Bt स्प्रे वा फेरोमोन ट्र्याप।', es: 'Gusano cogollero, barrenador. Spray Bt o trampas de feromonas.' },
    harvest: { en: 'Harvest when husks turn brown and kernels are hard. Dry to 12% moisture.', hi: 'जब छिलका भूरा और दाने कड़े हों तब काटें। 12% नमी तक सुखाएं।', ne: 'बोक्रा खैरो र दाना कडा हुँदा काट्नुहोस्। 12% सम्म सुकाउनुहोस्।', es: 'Cosechar cuando hojas marrones y granos duros. Secar a 12%.' },
    tips: { en: 'Intercrop with legumes for nitrogen fixation and better soil health.', hi: 'दलहन के साथ अंतरफसल करें - मिट्टी में नाइट्रोजन बढ़ेगा।', ne: 'दलहनसँग अन्तरबाली गर्नुहोस् - नाइट्रोजन बढ्छ।', es: 'Intercalar con leguminosas para fijar nitrógeno.' }
  },
  potato: {
    name: { en: 'Potato', hi: 'आलू', ne: 'आलु', es: 'Papa' },
    emoji: '🥔',
    season: { en: 'Rabi (October-March)', hi: 'रबी (अक्टूबर-मार्च)', ne: 'रबी (अक्टोबर-मार्च)', es: 'Rabi (Oct-Mar)' },
    soil: { en: 'Sandy loam with good drainage, pH 5.0-6.5', hi: 'अच्छी जल निकासी वाली बलुई दोमट, pH 5.0-6.5', ne: 'राम्रो निकास भएको बालुवा दोमट, pH 5.0-6.5', es: 'Franco arenoso bien drenado, pH 5.0-6.5' },
    water: { en: '500-700mm. Irrigate every 7-10 days. Avoid waterlogging.', hi: '500-700mm। हर 7-10 दिन सिंचाई। जलभराव से बचें।', ne: '500-700mm। 7-10 दिनमा सिंचाई। पानी जम्न नदिनुहोस्।', es: '500-700mm. Regar cada 7-10 días. Evitar encharcamiento.' },
    fertilizer: { en: 'NPK 150:80:100 kg/ha. High potassium for tuber development.', hi: 'NPK 150:80:100 किलो/हे। कंद विकास के लिए ज्यादा पोटैशियम।', ne: 'NPK 150:80:100 किलो/हे। गाँठो विकासको लागि बढी पोटाशियम।', es: 'NPK 150:80:100 kg/ha. Alto potasio para desarrollo de tubérculos.' },
    pests: { en: 'Late blight, early blight, aphids. Use copper-based fungicide. Rotate crops.', hi: 'लेट ब्लाइट, अर्ली ब्लाइट, माहू। कॉपर आधारित फफूंदनाशक। फसल चक्र अपनाएं।', ne: 'लेट ब्लाइट, अर्ली ब्लाइट, माहू। कपर आधारित ढुसीनाशक। बाली चक्र अपनाउनुहोस्।', es: 'Tizón tardío, tizón temprano, pulgones. Fungicida a base de cobre.' },
    harvest: { en: 'Harvest 15-20 days after haulm cutting. Cure in shade for 7-10 days.', hi: 'डंठल काटने के 15-20 दिन बाद खुदाई। छाया में 7-10 दिन सुखाएं।', ne: 'डाँठ काटेको 15-20 दिनपछि उखेल्नुहोस्। छायामा 7-10 दिन सुकाउनुहोस्।', es: 'Cosechar 15-20 días después de cortar tallos. Curar 7-10 días.' },
    tips: { en: 'Use certified disease-free seed tubers. Earth up twice for better yield.', hi: 'प्रमाणित रोग-मुक्त बीज कंद उपयोग करें। दो बार मिट्टी चढ़ाएं।', ne: 'प्रमाणित रोगमुक्त बीउ गाँठो प्रयोग गर्नुहोस्। दुई पटक माटो चढाउनुहोस्।', es: 'Usar tubérculos certificados libres de enfermedad.' }
  },
  tomato: {
    name: { en: 'Tomato', hi: 'टमाटर', ne: 'गोलभेडा', es: 'Tomate' },
    emoji: '🍅',
    season: { en: 'Year-round (protected cultivation)', hi: 'साल भर (संरक्षित खेती)', ne: 'वर्षभरी (संरक्षित खेती)', es: 'Todo el año (cultivo protegido)' },
    soil: { en: 'Well-drained loamy soil, pH 6.0-7.0, rich in organic matter', hi: 'जैविक पदार्थ युक्त दोमट मिट्टी, pH 6.0-7.0', ne: 'जैविक पदार्थ भएको दोमट माटो, pH 6.0-7.0', es: 'Suelo franco bien drenado pH 6.0-7.0' },
    water: { en: 'Drip irrigation preferred. 600-800mm. Consistent moisture critical.', hi: 'ड्रिप सिंचाई उत्तम। 600-800mm। समान नमी जरूरी।', ne: 'ड्रिप सिंचाई उत्तम। 600-800mm। समान सिमसिमेपन आवश्यक।', es: 'Riego por goteo preferido. 600-800mm. Humedad constante.' },
    fertilizer: { en: 'NPK 120:60:80 kg/ha. Add calcium for blossom end rot prevention.', hi: 'NPK 120:60:80 किलो/हे। फूल सड़ने से बचाव के लिए कैल्शियम।', ne: 'NPK 120:60:80 किलो/हे। फूल कुहिने रोक्न क्याल्सियम।', es: 'NPK 120:60:80 kg/ha. Calcio para prevenir podredumbre apical.' },
    pests: { en: 'Whitefly, fruit borer, leaf curl virus. Use yellow sticky traps. Spray neem oil.', hi: 'सफेद मक्खी, फल छेदक, पत्ती मोड़ विषाणु। पीला चिपचिपा ट्रैप। नीम तेल।', ne: 'सेतो झिँगा, फलको पोका, पात मोड्ने भाइरस। पहेँलो चिप्लो ट्र्याप। नीम तेल।', es: 'Mosca blanca, barrenador de fruto, virus del enrollamiento.' },
    harvest: { en: 'Harvest at color-break stage for distant markets. Full red for local.', hi: 'दूर के बाजार के लिए रंग बदलते समय, स्थानीय के लिए पूरा लाल।', ne: 'टाढाको बजारको लागि रंग बदल्दा, स्थानीयको लागि पूरा रातो।', es: 'Cosechar en cambio de color para mercados lejanos.' },
    tips: { en: 'Stake or trellis plants for better air circulation and disease prevention.', hi: 'पौधों को सहारा दें - हवा संचार और रोग रोकथाम के लिए।', ne: 'बिरुवालाई सहारा दिनुहोस् - हावा र रोग रोकथामको लागि।', es: 'Usar tutores para mejor circulación de aire.' }
  },
  onion: {
    name: { en: 'Onion', hi: 'प्याज', ne: 'प्याज', es: 'Cebolla' },
    emoji: '🧅',
    season: { en: 'Rabi (Nov-May) or Kharif (Jun-Oct)', hi: 'रबी (नवं-मई) या खरीफ (जून-अक्टू)', ne: 'रबी (नोभें-मे) वा खरिफ (जुन-अक्टो)', es: 'Rabi (Nov-May) o Kharif (Jun-Oct)' },
    soil: { en: 'Well-drained sandy loam, pH 6.0-7.0', hi: 'अच्छी जल निकासी वाली बलुई दोमट, pH 6.0-7.0', ne: 'राम्रो निकास भएको बालुवा दोमट, pH 6.0-7.0', es: 'Franco arenoso bien drenado, pH 6.0-7.0' },
    water: { en: 'Light frequent irrigation. Stop 10 days before harvest.', hi: 'हल्की बार-बार सिंचाई। कटाई से 10 दिन पहले रोकें।', ne: 'हल्का बारम्बार सिंचाई। उठाउने 10 दिन अघि बन्द गर्नुहोस्।', es: 'Riego ligero frecuente. Detener 10 días antes de cosecha.' },
    fertilizer: { en: 'NPK 100:50:50 kg/ha. Sulphur 25 kg/ha for pungency.', hi: 'NPK 100:50:50 किलो/हे। तीखापन के लिए सल्फर 25 किलो/हे।', ne: 'NPK 100:50:50 किलो/हे। तीखोपनको लागि सल्फर 25 किलो/हे।', es: 'NPK 100:50:50 kg/ha. Azufre 25 kg/ha para pungencia.' },
    pests: { en: 'Thrips, purple blotch, basal rot. Spray profenofos. Treat bulbs before storage.', hi: 'थ्रिप्स, बैंगनी धब्बा, आधार सड़न। प्रोफेनोफॉस स्प्रे। भंडारण से पहले बल्ब उपचार।', ne: 'थ्रिप्स, बैजनी धब्बा, जरा कुहिने। प्रोफेनोफस स्प्रे।', es: 'Trips, mancha púrpura. Rociar profenofos.' },
    harvest: { en: 'Harvest when 50% tops fall over. Cure in sun for 3-5 days.', hi: 'जब 50% पत्ते गिरें तब खुदाई। धूप में 3-5 दिन सुखाएं।', ne: '50% पात ढल्दा उखेल्नुहोस्। घाममा 3-5 दिन सुकाउनुहोस्।', es: 'Cosechar cuando 50% hojas caen. Curar al sol 3-5 días.' },
    tips: { en: 'Raise seedlings in nursery bed. Transplant 45-day old seedlings.', hi: 'नर्सरी में पौध तैयार करें। 45 दिन के पौधे रोपें।', ne: 'नर्सरीमा बिरुवा तयार गर्नुहोस्। 45 दिनको बिरुवा रोप्नुहोस्।', es: 'Preparar plántulas en vivero. Trasplantar a los 45 días.' }
  },
  sugarcane: {
    name: { en: 'Sugarcane', hi: 'गन्ना', ne: 'उखु', es: 'Caña de azúcar' },
    emoji: '🎋',
    season: { en: 'Spring (Feb-Mar) or Autumn (Oct)', hi: 'वसंत (फरवरी-मार्च) या शरद (अक्टूबर)', ne: 'वसन्त (फेब्रु-मार्च) वा शरद (अक्टोबर)', es: 'Primavera (Feb-Mar) u Otoño (Oct)' },
    soil: { en: 'Deep rich loamy soil, pH 6.5-7.5', hi: 'गहरी उपजाऊ दोमट मिट्टी, pH 6.5-7.5', ne: 'गहिरो उपजाउ दोमट माटो, pH 6.5-7.5', es: 'Suelo franco profundo y rico, pH 6.5-7.5' },
    water: { en: '1500-2500mm. Furrow irrigation every 15-20 days.', hi: '1500-2500mm। हर 15-20 दिन नाली सिंचाई।', ne: '1500-2500mm। हरेक 15-20 दिनमा नाली सिंचाई।', es: '1500-2500mm. Riego por surcos cada 15-20 días.' },
    fertilizer: { en: 'NPK 250:60:60 kg/ha. Heavy nitrogen feeder.', hi: 'NPK 250:60:60 किलो/हे। भारी नाइट्रोजन की जरूरत।', ne: 'NPK 250:60:60 किलो/हे। धेरै नाइट्रोजन चाहिन्छ।', es: 'NPK 250:60:60 kg/ha. Gran demanda de nitrógeno.' },
    pests: { en: 'Top borer, red rot, smut. Use Trichogramma for bio-control.', hi: 'शीर्ष छेदक, लाल सड़न, कंडुआ। ट्राइकोग्रामा जैव नियंत्रण।', ne: 'शीर्ष छेदक, रातो कुहिने, कन्डुआ। ट्राइकोग्रामा जैव नियन्त्रण।', es: 'Barrenador apical, podredumbre roja. Trichogramma para control biológico.' },
    harvest: { en: 'Harvest at 10-12 months when brix reaches 18-20%.', hi: '10-12 महीने में काटें जब ब्रिक्स 18-20% हो।', ne: '10-12 महिनामा काट्नुहोस् जब ब्रिक्स 18-20% होस्।', es: 'Cosechar a 10-12 meses cuando brix 18-20%.' },
    tips: { en: 'Treat setts with Bavistine before planting. Use trash mulching to conserve moisture.', hi: 'रोपण से पहले सेट्स को बावस्टीन से उपचारित करें।', ne: 'रोप्नु अघि सेट्सलाई बाविस्टीनले उपचार गर्नुहोस्।', es: 'Tratar esquejes con Bavistina antes de plantar.' }
  },
  cotton: {
    name: { en: 'Cotton', hi: 'कपास', ne: 'कपास', es: 'Algodón' },
    emoji: '☁️',
    season: { en: 'Kharif (April-November)', hi: 'खरीफ (अप्रैल-नवंबर)', ne: 'खरिफ (अप्रिल-नोभेम्बर)', es: 'Kharif (Abr-Nov)' },
    soil: { en: 'Black cotton soil or deep loamy soil, pH 7.0-8.0', hi: 'काली कपास मिट्टी या गहरी दोमट, pH 7.0-8.0', ne: 'कालो कपास माटो वा गहिरो दोमट, pH 7.0-8.0', es: 'Suelo negro algodón o franco profundo, pH 7.0-8.0' },
    water: { en: '700-1200mm. Critical at flowering and boll development.', hi: '700-1200mm। फूल और बॉल विकास पर जरूरी।', ne: '700-1200mm। फूल र बोल विकासमा महत्वपूर्ण।', es: '700-1200mm. Crítico en floración y desarrollo de cápsulas.' },
    fertilizer: { en: 'NPK 120:60:60 kg/ha. Foliar spray of 2% DAP at flowering.', hi: 'NPK 120:60:60 किलो/हे। फूल पर 2% DAP का पत्ती छिड़काव।', ne: 'NPK 120:60:60 किलो/हे। फूलमा 2% DAP पातमा छर्काव।', es: 'NPK 120:60:60 kg/ha. Spray foliar 2% DAP en floración.' },
    pests: { en: 'Bollworm, whitefly, jassid. Use Bt cotton varieties. IPM approach.', hi: 'बोलवर्म, सफेद मक्खी, जैसिड। Bt कपास किस्में। IPM दृष्टिकोण।', ne: 'बोलवर्म, सेतो झिँगा, जैसिड। Bt कपास जात। IPM दृष्टिकोण।', es: 'Gusano de la cápsula, mosca blanca. Variedades Bt.' },
    harvest: { en: 'Pick when 60% bolls open. Multiple pickings every 15 days.', hi: '60% बॉल खुलने पर चुनाई। हर 15 दिन चुनाई।', ne: '60% बोल खुल्दा टिप्नुहोस्। हरेक 15 दिन टिप्ने।', es: 'Recoger cuando 60% cápsulas abiertas. Cada 15 días.' },
    tips: { en: 'Maintain proper plant spacing 90x60cm. Use refuge rows for Bt cotton.', hi: 'उचित पौध दूरी 90x60cm। Bt कपास के लिए रिफ्यूज पंक्तियां।', ne: 'उचित बिरुवा दूरी 90x60cm। Bt कपासको लागि रिफ्यूज पंक्ति।', es: 'Mantener espaciado 90x60cm. Usar filas refugio para Bt.' }
  },
  soybean: {
    name: { en: 'Soybean', hi: 'सोयाबीन', ne: 'भटमास', es: 'Soja' },
    emoji: '🫘',
    season: { en: 'Kharif (June-October)', hi: 'खरीफ (जून-अक्टूबर)', ne: 'खरिफ (जुन-अक्टोबर)', es: 'Kharif (Jun-Oct)' },
    soil: { en: 'Well-drained loamy soil, pH 6.0-7.5', hi: 'अच्छी जल निकासी वाली दोमट, pH 6.0-7.5', ne: 'राम्रो निकास भएको दोमट, pH 6.0-7.5', es: 'Franco bien drenado, pH 6.0-7.5' },
    water: { en: '500-700mm. Critical at pod filling. Avoid waterlogging.', hi: '500-700mm। फली भरते समय जरूरी। जलभराव से बचें।', ne: '500-700mm। कोसा भर्दा महत्वपूर्ण। पानी जम्न नदिनुहोस्।', es: '500-700mm. Crítico en llenado de vainas.' },
    fertilizer: { en: 'NPK 30:60:40 kg/ha. Low nitrogen due to nitrogen fixation.', hi: 'NPK 30:60:40 किलो/हे। नाइट्रोजन स्थिरीकरण के कारण कम N।', ne: 'NPK 30:60:40 किलो/हे। नाइट्रोजन स्थिरीकरणले कारण कम N।', es: 'NPK 30:60:40 kg/ha. Bajo N por fijación de nitrógeno.' },
    pests: { en: 'Girdle beetle, stem fly, YMV. Seed treatment with Thiram. Neem-based sprays.', hi: 'गर्डल बीटल, तना मक्खी, YMV। थीरम से बीज उपचार।', ne: 'गर्डल बीटल, डाँठ झिँगा, YMV। थीरमले बीउ उपचार।', es: 'Gorgojo, mosca del tallo, YMV. Tratamiento de semillas con Thiram.' },
    harvest: { en: 'Harvest when 95% pods turn brown and leaves fall. Thresh at 12% moisture.', hi: '95% फलियां भूरी होने और पत्ते गिरने पर काटें।', ne: '95% कोसा खैरो हुँदा र पात झर्दा काट्नुहोस्।', es: 'Cosechar cuando 95% vainas marrones y hojas caen.' },
    tips: { en: 'Inoculate seeds with Rhizobium for better nitrogen fixation.', hi: 'बेहतर नाइट्रोजन के लिए राइजोबियम से बीज उपचार।', ne: 'राम्रो नाइट्रोजनको लागि राइजोबियमले बीउ उपचार।', es: 'Inocular semillas con Rhizobium.' }
  },
  banana: {
    name: { en: 'Banana', hi: 'केला', ne: 'केरा', es: 'Plátano' },
    emoji: '🍌',
    season: { en: 'Year-round planting possible', hi: 'साल भर रोपण संभव', ne: 'वर्षभरी रोप्न सकिन्छ', es: 'Plantación posible todo el año' },
    soil: { en: 'Deep, well-drained loamy soil rich in organic matter', hi: 'गहरी, जैविक पदार्थ युक्त दोमट मिट्टी', ne: 'गहिरो, जैविक पदार्थ भएको दोमट माटो', es: 'Suelo franco profundo y bien drenado rico en materia orgánica' },
    water: { en: '1800-2500mm. Weekly irrigation. Drip irrigation ideal.', hi: '1800-2500mm। साप्ताहिक सिंचाई। ड्रिप सिंचाई उत्तम।', ne: '1800-2500mm। साप्ताहिक सिंचाई। ड्रिप सिंचाई उत्तम।', es: '1800-2500mm. Riego semanal. Riego por goteo ideal.' },
    fertilizer: { en: 'NPK 200:60:300 g/plant/year. High potassium requirement.', hi: 'NPK 200:60:300 ग्राम/पौधा/वर्ष। ज्यादा पोटैशियम जरूरी।', ne: 'NPK 200:60:300 ग्राम/बिरुवा/वर्ष। धेरै पोटाशियम चाहिन्छ।', es: 'NPK 200:60:300 g/planta/año. Alta demanda de potasio.' },
    pests: { en: 'Panama wilt, Sigatoka leaf spot, rhizome weevil. Use disease-free suckers.', hi: 'पनामा विल्ट, सिगाटोका, प्रकंद भृंग। रोग-मुक्त पुत्ती उपयोग करें।', ne: 'पनामा विल्ट, सिगाटोका, प्रकन्द भुँडी। रोगमुक्त चोया प्रयोग गर्नुहोस्।', es: 'Mal de Panamá, Sigatoka, gorgojo. Usar hijuelos libres de enfermedad.' },
    harvest: { en: 'Harvest when fingers are 75% round. Ripen with ethylene or CaC2.', hi: 'जब उंगलियां 75% गोल हों तब काटें।', ne: 'औंलाहरू 75% गोलो हुँदा काट्नुहोस्।', es: 'Cosechar cuando dedos 75% redondeados.' },
    tips: { en: 'Apply desuckering and denavelling for better bunch weight.', hi: 'बेहतर गुच्छा वजन के लिए अतिरिक्त पुत्ती हटाएं।', ne: 'राम्रो बुँगाको तौलको लागि अतिरिक्त चोया हटाउनुहोस्।', es: 'Eliminar hijuelos para mejor peso del racimo.' }
  },
  mango: {
    name: { en: 'Mango', hi: 'आम', ne: 'आँप', es: 'Mango' },
    emoji: '🥭',
    season: { en: 'Fruit: April-July. Plant: July-August (rainy season)', hi: 'फल: अप्रैल-जुलाई। रोपण: जुलाई-अगस्त', ne: 'फल: अप्रिल-जुलाई। रोपण: जुलाई-अगस्ट', es: 'Fruta: Abr-Jul. Plantar: Jul-Ago' },
    soil: { en: 'Deep alluvial loamy soil, pH 5.5-7.5', hi: 'गहरी जलोढ़ दोमट मिट्टी, pH 5.5-7.5', ne: 'गहिरो जलोढ दोमट माटो, pH 5.5-7.5', es: 'Suelo aluvial franco profundo, pH 5.5-7.5' },
    water: { en: 'Young trees: weekly. Bearing trees: avoid irrigation during flowering.', hi: 'छोटे पेड़: साप्ताहिक। फल देते पेड़: फूल के दौरान सिंचाई न करें।', ne: 'सानो रुख: साप्ताहिक। फलदिने रुख: फूल फुल्दा सिंचाई नगर्नुहोस्।', es: 'Árboles jóvenes: semanal. Árboles frutales: evitar riego en floración.' },
    fertilizer: { en: '1 kg NPK per year of age up to 10 years. Foliar spray of micronutrients.', hi: 'उम्र के हर साल 1 किलो NPK (10 साल तक)। सूक्ष्म पोषक तत्वों का पत्ती छिड़काव।', ne: 'उमेरको हरेक वर्ष 1 किलो NPK (10 वर्षसम्म)। सूक्ष्म पोषक तत्वको पातमा छर्काव।', es: '1 kg NPK por año de edad hasta 10 años.' },
    pests: { en: 'Mango hopper, fruit fly, anthracnose, powdery mildew. Spray carbaryl + mancozeb.', hi: 'आम का फुदका, फल मक्खी, एन्थ्रेक्नोज। कार्बेरिल + मैंकोजेब।', ne: 'आँपको फड्के, फल झिँगा, एन्थ्रेक्नोज। कार्बेरिल + म्यानकोजेब।', es: 'Saltahojas, mosca de fruta, antracnosis.' },
    harvest: { en: 'Harvest at mature green stage. Ripen at 20-25°C. Handle carefully.', hi: 'परिपक्व हरी अवस्था में तोड़ें। 20-25°C पर पकाएं।', ne: 'परिपक्व हरियो अवस्थामा टिप्नुहोस्। 20-25°C मा पकाउनुहोस्।', es: 'Cosechar en etapa verde madura. Madurar a 20-25°C.' },
    tips: { en: 'Prune after harvest for better next-year flowering. Smear cut ends with Bordeaux paste.', hi: 'अगले साल बेहतर फूल के लिए कटाई के बाद छंटाई करें।', ne: 'अर्को वर्ष राम्रो फूलको लागि काटेपछि छटनी गर्नुहोस्।', es: 'Podar después de cosecha para mejor floración siguiente.' }
  },
  lentil: {
    name: { en: 'Lentil', hi: 'मसूर', ne: 'मसुरो', es: 'Lenteja' },
    emoji: '🫘',
    season: { en: 'Rabi (October-March)', hi: 'रबी (अक्टूबर-मार्च)', ne: 'रबी (अक्टोबर-मार्च)', es: 'Rabi (Oct-Mar)' },
    soil: { en: 'Sandy loam to clay loam, pH 6.0-7.0', hi: 'बलुई दोमट से चिकनी दोमट, pH 6.0-7.0', ne: 'बालुवा दोमट देखि चिक्लो दोमट, pH 6.0-7.0', es: 'Franco arenoso a arcilloso, pH 6.0-7.0' },
    water: { en: 'Mostly rainfed. 1-2 irrigations if needed at flowering.', hi: 'ज्यादातर वर्षा आधारित। फूल पर 1-2 सिंचाई।', ne: 'प्रायः वर्षामा निर्भर। फूलमा 1-2 सिंचाई।', es: 'Mayormente de secano. 1-2 riegos en floración.' },
    fertilizer: { en: 'NPK 20:40:20 kg/ha. Rhizobium inoculation recommended.', hi: 'NPK 20:40:20 किलो/हे। राइजोबियम उपचार उत्तम।', ne: 'NPK 20:40:20 किलो/हे। राइजोबियम उपचार उत्तम।', es: 'NPK 20:40:20 kg/ha. Inoculación con Rhizobium.' },
    pests: { en: 'Wilt, rust, pod borer. Treat seeds with Trichoderma.', hi: 'उकठा, रतुआ, फली छेदक। ट्राइकोडर्मा से बीज उपचार।', ne: 'ओइलाउने, रस्ट, कोसा छेदक। ट्राइकोडर्माले बीउ उपचार।', es: 'Marchitez, roya, barrenador de vaina. Tratar con Trichoderma.' },
    harvest: { en: 'Harvest when 80% pods turn brown. Sun dry for 3-4 days.', hi: '80% फलियां भूरी होने पर काटें। 3-4 दिन धूप में सुखाएं।', ne: '80% कोसा खैरो हुँदा काट्नुहोस्। 3-4 दिन घाममा सुकाउनुहोस्।', es: 'Cosechar cuando 80% vainas marrones. Secar 3-4 días.' },
    tips: { en: 'Grows well as relay crop with rice. Minimal tillage preferred.', hi: 'धान के बाद रिले फसल के रूप में अच्छी उगती है।', ne: 'धानपछि रिले बालीको रूपमा राम्रो उम्रिन्छ।', es: 'Crece bien como cultivo relay después de arroz.' }
  }
};

// Quick crop list for dashboard grid
export const cropList = Object.keys(cropDatabase).map(key => ({
  id: key,
  name: cropDatabase[key].name,
  emoji: cropDatabase[key].emoji
}));

// Seasonal recommendations based on current month
export function getSeasonalCrops(month) {
  const kharif = ['rice', 'maize', 'cotton', 'soybean'];
  const rabi = ['wheat', 'potato', 'onion', 'lentil'];
  const yearRound = ['tomato', 'banana', 'sugarcane'];

  if (month >= 5 && month <= 9) {
    return [...kharif, ...yearRound];
  } else if (month >= 10 || month <= 3) {
    return [...rabi, ...yearRound];
  }
  return [...yearRound, ...kharif.slice(0, 2), ...rabi.slice(0, 2)];
}
