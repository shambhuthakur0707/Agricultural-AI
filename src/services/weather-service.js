// Weather Service - fetches from OpenWeatherMap, caches for offline

const API_KEY = ''; // User can add their OpenWeatherMap API key
const CACHE_KEY = 'krishivaani_weather_cache';
const CACHE_EXPIRY = 30 * 60 * 1000; // 30 minutes

// Default/demo weather data for when API key is not set or offline
const defaultWeather = {
  temp: 28,
  feels_like: 31,
  humidity: 65,
  wind_speed: 12,
  description: 'Partly cloudy',
  icon: '⛅',
  city: 'Demo Location',
  forecast: [
    { day: 'Mon', icon: '☀️', temp: 32 },
    { day: 'Tue', icon: '⛅', temp: 29 },
    { day: 'Wed', icon: '🌧️', temp: 25 },
    { day: 'Thu', icon: '🌤️', temp: 28 },
    { day: 'Fri', icon: '☀️', temp: 31 }
  ]
};

const weatherIcons = {
  '01d': '☀️', '01n': '🌙', '02d': '⛅', '02n': '☁️',
  '03d': '☁️', '03n': '☁️', '04d': '☁️', '04n': '☁️',
  '09d': '🌧️', '09n': '🌧️', '10d': '🌦️', '10n': '🌧️',
  '11d': '⛈️', '11n': '⛈️', '13d': '❄️', '13n': '❄️',
  '50d': '🌫️', '50n': '🌫️'
};

const dayNames = {
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  hi: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
  ne: ['आइत', 'सोम', 'मंगल', 'बुध', 'बिहि', 'शुक्र', 'शनि'],
  es: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
};

function getCached() {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    const data = JSON.parse(cached);
    if (Date.now() - data.timestamp < CACHE_EXPIRY) return data.weather;
    return data.weather; // Return stale cache as fallback
  } catch { return null; }
}

function setCache(weather) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ weather, timestamp: Date.now() }));
  } catch { /* ignore */ }
}

export async function getWeather(lang = 'en') {
  // Try API first if key is set
  if (API_KEY && navigator.onLine) {
    try {
      const pos = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
      });
      const { latitude, longitude } = pos.coords;
      const resp = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`
      );
      const data = await resp.json();
      const weather = {
        temp: Math.round(data.main.temp),
        feels_like: Math.round(data.main.feels_like),
        humidity: data.main.humidity,
        wind_speed: Math.round(data.wind.speed * 3.6),
        description: data.weather[0].description,
        icon: weatherIcons[data.weather[0].icon] || '🌤️',
        city: data.name,
        forecast: generateForecast(data.main.temp, lang)
      };
      setCache(weather);
      return weather;
    } catch (e) {
      console.warn('Weather API failed, using cache/default:', e);
    }
  }

  // Try cache
  const cached = getCached();
  if (cached) return cached;

  // Return default
  const dw = { ...defaultWeather };
  dw.forecast = dw.forecast.map((f, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const names = dayNames[lang] || dayNames['en'];
    return { ...f, day: names[d.getDay()] };
  });
  return dw;
}

function generateForecast(currentTemp, lang) {
  const icons = ['☀️', '⛅', '🌧️', '🌤️', '☀️', '⛈️', '🌦️'];
  const forecast = [];
  for (let i = 0; i < 5; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const names = dayNames[lang] || dayNames['en'];
    forecast.push({
      day: names[d.getDay()],
      icon: icons[Math.floor(Math.random() * icons.length)],
      temp: Math.round(currentTemp + (Math.random() * 6 - 3))
    });
  }
  return forecast;
}

export function getWeatherSummary(weather, lang = 'en') {
  const summaries = {
    en: `Current weather: ${weather.temp}°C, ${weather.description}. Humidity ${weather.humidity}%, wind ${weather.wind_speed} km/h.`,
    hi: `वर्तमान मौसम: ${weather.temp}°C, ${weather.description}। नमी ${weather.humidity}%, हवा ${weather.wind_speed} किमी/घं।`,
    ne: `हालको मौसम: ${weather.temp}°C, ${weather.description}। आर्द्रता ${weather.humidity}%, हावा ${weather.wind_speed} किमी/घं।`,
    es: `Clima actual: ${weather.temp}°C, ${weather.description}. Humedad ${weather.humidity}%, viento ${weather.wind_speed} km/h.`
  };
  return summaries[lang] || summaries['en'];
}
