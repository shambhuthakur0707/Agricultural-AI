// Language Selector component
import { supportedLanguages } from '../data/translations.js';

export function renderLanguageSelector(currentLang, onChange) {
  const container = document.getElementById('language-selector');
  if (!container) return;

  const current = supportedLanguages.find(l => l.code === currentLang) || supportedLanguages[0];

  container.innerHTML = `
    <div class="language-selector-container">
      <button class="lang-btn" id="lang-toggle" aria-label="Select language" aria-expanded="false">
        <span class="lang-flag">${current.flag}</span>
        <span>${current.name}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      <div class="lang-dropdown hidden" id="lang-dropdown">
        ${supportedLanguages.map(lang => `
          <button class="lang-option ${lang.code === currentLang ? 'active' : ''}" data-code="${lang.code}" data-speech="${lang.speechCode}">
            <span class="lang-flag">${lang.flag}</span>
            <span>${lang.name}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;

  const toggle = document.getElementById('lang-toggle');
  const dropdown = document.getElementById('lang-dropdown');

  toggle?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isHidden = dropdown.classList.contains('hidden');
    dropdown.classList.toggle('hidden');
    toggle.setAttribute('aria-expanded', isHidden);
  });

  dropdown?.querySelectorAll('.lang-option').forEach(opt => {
    opt.addEventListener('click', () => {
      const code = opt.dataset.code;
      const speechCode = opt.dataset.speech;
      dropdown.classList.add('hidden');
      toggle.setAttribute('aria-expanded', 'false');
      if (onChange) onChange(code, speechCode);
    });
  });

  // Close dropdown on outside click
  document.addEventListener('click', () => {
    dropdown?.classList.add('hidden');
    toggle?.setAttribute('aria-expanded', 'false');
  });
}
