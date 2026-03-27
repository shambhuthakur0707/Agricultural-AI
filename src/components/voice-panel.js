// Voice Panel component - mic button, transcription, conversation history
import { t } from '../data/translations.js';

export function addMessage(type, text, lang = 'en') {
  const history = document.getElementById('conversation-history');
  if (!history) return;
  const senderLabels = {
    user: { en: 'You', hi: 'आप', ne: 'तपाईं', es: 'Tú' },
    assistant: { en: 'KrishiVaani', hi: 'कृषिवाणी', ne: 'कृषिवाणी', es: 'KrishiVaani' }
  };
  const div = document.createElement('div');
  div.className = `message ${type}`;
  const sender = senderLabels[type]?.[lang] || senderLabels[type]?.['en'] || '';
  div.innerHTML = `
    ${sender ? `<div class="message-sender">${sender}</div>` : ''}
    <div class="message-content">${formatMessage(text)}</div>
  `;
  history.appendChild(div);
  const responseArea = document.getElementById('response-area');
  if (responseArea) responseArea.scrollTop = responseArea.scrollHeight;
}

export function addWelcomeMessage(lang = 'en') {
  const history = document.getElementById('conversation-history');
  if (!history) return;
  history.innerHTML = '';
  const div = document.createElement('div');
  div.className = 'message welcome';
  div.innerHTML = `<div class="message-content">${formatMessage(t('welcome', lang))}</div>`;
  history.appendChild(div);
}

function formatMessage(text) {
  return text
    .replace(/\n/g, '<br>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
}

export function setTranscription(text, isFinal = false) {
  const label = document.getElementById('transcription-label');
  const textEl = document.getElementById('transcription-text');
  if (label && textEl) {
    if (text) {
      label.classList.add('hidden');
      textEl.textContent = text;
      textEl.style.opacity = isFinal ? '1' : '0.6';
    } else {
      label.classList.remove('hidden');
      textEl.textContent = '';
    }
  }
}

export function setMicState(isListening) {
  const btn = document.getElementById('mic-button');
  const micIcon = btn?.querySelector('.mic-icon');
  const stopIcon = btn?.querySelector('.stop-icon');
  const ripple = document.getElementById('mic-ripple');

  if (isListening) {
    btn?.classList.add('listening');
    micIcon?.classList.add('hidden');
    stopIcon?.classList.remove('hidden');
    ripple?.classList.add('active');
  } else {
    btn?.classList.remove('listening');
    micIcon?.classList.remove('hidden');
    stopIcon?.classList.add('hidden');
    ripple?.classList.remove('active');
  }
}
