// KrishiVaani - Main Application Entry Point
import './index.css';
import { VoiceService } from './services/voice-service.js';
import { AdvisoryEngine } from './services/advisory-engine.js';
import { t, supportedLanguages } from './data/translations.js';
import { renderCropGrid, renderMarketPrices, renderWeather } from './components/dashboard.js';
import { addMessage, addWelcomeMessage, setTranscription, setMicState } from './components/voice-panel.js';
import { renderLanguageSelector } from './components/language-selector.js';
import { cropDatabase } from './data/crop-data.js';

// ── App State ──
const state = {
  lang: 'en',
  speechCode: 'en-US',
  isOnline: navigator.onLine
};

// ── Services ──
const voice = new VoiceService();
const advisor = new AdvisoryEngine();

// ── Initialize ──
function init() {
  setupOfflineDetection();
  setupLanguageSelector();
  setupVoiceControls();
  setupTextInput();
  renderDashboard();
  addWelcomeMessage(state.lang);
  updateUILabels();
  registerServiceWorker();
}

// ── Offline Detection ──
function setupOfflineDetection() {
  const updateStatus = () => {
    state.isOnline = navigator.onLine;
    const banner = document.getElementById('offline-banner');
    const dot = document.querySelector('.status-dot');
    const statusText = document.getElementById('status-text');
    const offlineText = document.getElementById('offline-text');

    if (state.isOnline) {
      banner?.classList.add('hidden');
      dot?.classList.remove('offline');
      dot?.classList.add('online');
      if (statusText) statusText.textContent = t('online', state.lang);
    } else {
      banner?.classList.remove('hidden');
      dot?.classList.remove('online');
      dot?.classList.add('offline');
      if (statusText) statusText.textContent = t('offline', state.lang);
      if (offlineText) offlineText.textContent = t('offlineBanner', state.lang);
    }
  };
  window.addEventListener('online', updateStatus);
  window.addEventListener('offline', updateStatus);
  updateStatus();
}

// ── Language Selector ──
function setupLanguageSelector() {
  renderLanguageSelector(state.lang, (code, speechCode) => {
    state.lang = code;
    state.speechCode = speechCode;
    voice.setLanguage(speechCode);
    updateUILabels();
    renderDashboard();
    addWelcomeMessage(code);
    renderLanguageSelector(code, arguments.callee);
    // Re-setup language selector with new state
    setupLanguageSelector();
  });
}

// ── Update all UI labels ──
function updateUILabels() {
  const lang = state.lang;
  const setText = (id, key) => {
    const el = document.getElementById(id);
    if (el) el.textContent = t(key, lang);
  };
  setText('tagline', 'tagline');
  setText('weather-title', 'weatherTitle');
  setText('crops-title', 'cropsTitle');
  setText('market-title', 'marketTitle');
  setText('voice-title', 'voiceTitle');
  setText('voice-subtitle', 'voiceSubtitle');
  setText('transcription-label', 'transcriptionLabel');
  setText('footer-text', 'footer');
  setText('loading-weather-text', 'loadingWeather');

  const input = document.getElementById('text-input');
  if (input) input.placeholder = t('textPlaceholder', lang);

  // Update connection status
  const statusText = document.getElementById('status-text');
  if (statusText) statusText.textContent = t(state.isOnline ? 'online' : 'offline', lang);
}

// ── Dashboard ──
function renderDashboard() {
  const lang = state.lang;
  renderCropGrid(lang, handleCropClick);
  renderMarketPrices(lang);
  renderWeather(lang);
}

// ── Voice Controls ──
function setupVoiceControls() {
  const micBtn = document.getElementById('mic-button');

  if (!voice.supported) {
    micBtn?.addEventListener('click', () => {
      addMessage('assistant', t('noSpeech', state.lang), state.lang);
    });
    return;
  }

  voice.onStart = () => {
    setMicState(true);
    setTranscription(t('listening', state.lang), false);
  };

  voice.onResult = (text, isFinal) => {
    setTranscription(text, isFinal);
    if (isFinal) {
      handleUserQuery(text);
    }
  };

  voice.onEnd = () => {
    setMicState(false);
  };

  voice.onError = (error) => {
    setMicState(false);
    if (error !== 'no-speech' && error !== 'aborted') {
      console.warn('Speech error:', error);
    }
    setTranscription('', false);
  };

  micBtn?.addEventListener('click', () => {
    if (voice.isListening) {
      voice.stopListening();
    } else {
      voice.stopSpeaking();
      voice.startListening();
    }
  });
}

// ── Text Input ──
function setupTextInput() {
  const input = document.getElementById('text-input');
  const sendBtn = document.getElementById('send-button');

  const submitText = () => {
    const text = input?.value?.trim();
    if (!text) return;
    input.value = '';
    handleUserQuery(text);
  };

  sendBtn?.addEventListener('click', submitText);
  input?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submitText();
  });
}

// ── Handle User Query ──
async function handleUserQuery(text) {
  addMessage('user', text, state.lang);
  setTranscription('', false);

  const response = await advisor.processQuery(text, state.lang);
  addMessage('assistant', response.text, state.lang);

  // Speak the response
  voice.speak(response.text.replace(/<[^>]*>/g, '').replace(/[\n📌📈📉➡️🌡️💧💨✅🌾🌽🥔🍅🧅🎋☁️🫘🍌🥭]/g, ''), state.speechCode);
}

// ── Handle Crop Click from Dashboard ──
async function handleCropClick(cropId) {
  const crop = cropDatabase[cropId];
  if (!crop) return;
  const name = crop.name[state.lang] || crop.name['en'];
  const queryLabels = { en: `Tell me about ${name}`, hi: `${name} के बारे में बताओ`, ne: `${name} बारेमा बताउनुहोस्`, es: `Cuéntame sobre ${name}` };
  const query = queryLabels[state.lang] || queryLabels['en'];
  handleUserQuery(query);
}

// ── Service Worker Registration ──
async function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    try {
      await navigator.serviceWorker.register('/sw.js');
    } catch (e) {
      console.warn('SW registration failed:', e);
    }
  }
}

// ── Boot ──
document.addEventListener('DOMContentLoaded', init);
