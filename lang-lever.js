const STORAGE_KEY = 'camara-oculta:lang';
const listeners = new Set();

export function getLang() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'es';
  } catch {
    return 'es';
  }
}

export function setLang(next) {
  const val = next === 'en' ? 'en' : 'es';
  try {
    window.localStorage.setItem(STORAGE_KEY, val);
  } catch {
    // ignore storage quota / privacy errors
  }
  document.documentElement.lang = val;
  for (const fn of listeners) fn(val);
  return val;
}

export function toggleLang() {
  return setLang(getLang() === 'es' ? 'en' : 'es');
}

export function subscribeLang(fn) {
  listeners.add(fn);
  try {
    fn(getLang());
  } catch {
    // ignore initial subscriber error
  }
  return () => listeners.delete(fn);
}

window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY) {
    const val = getLang();
    document.documentElement.lang = val;
    for (const fn of listeners) fn(val);
  }
});

function ensureLeverStyles() {
  if (document.getElementById('lang-lever-shared-style')) return;
  const style = document.createElement('style');
  style.id = 'lang-lever-shared-style';
  style.textContent = `
    .lang-lever {
      position: relative;
      height: 32px;
      min-width: 90px;
      padding: 0 8px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 3px;
      border-radius: 10px;
      background: linear-gradient(180deg, rgba(46, 26, 18, 0.94) 0%, rgba(20, 12, 10, 0.96) 100%);
      border: 1.5px solid rgba(230, 184, 92, 0.56);
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 232, 168, 0.24);
      backdrop-filter: blur(10px);
      color: #f4efe4;
      cursor: pointer;
      flex-shrink: 0;
      transition: border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease;
    }
    .lang-lever:hover {
      border-color: #f6d586;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.65), 0 0 12px rgba(230, 184, 92, 0.28);
      transform: translateY(-1px);
    }
    .lang-lever-svg {
      width: 30px;
      height: 22px;
      display: block;
      overflow: visible;
    }
    .lang-arm {
      transform-box: view-box;
      transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .lang-code {
      font-family: 'IBM Plex Mono', ui-monospace, monospace;
      font-size: 0.62rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: rgba(244, 239, 228, 0.42);
      transition: color 180ms ease, text-shadow 180ms ease;
    }
    .lang-code.is-active {
      color: #f8dfa0;
      text-shadow: 0 0 8px rgba(230, 184, 92, 0.55);
    }
    .lang-rivet {
      position: absolute;
      top: 3.5px;
      width: 3px;
      height: 3px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 35%, #fff0be, #8c5f1d);
    }
    .lang-rivet.is-left { left: 3.5px; }
    .lang-rivet.is-right { right: 3.5px; }
  `;
  document.head.appendChild(style);
}

export function mountLangLever(container, { onSwitch } = {}) {
  if (!container) return null;
  ensureLeverStyles();
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute('role', 'switch');
  btn.className = 'lang-lever';
  btn.innerHTML = `
    <span class="lang-rivet is-left" aria-hidden="true"></span>
    <span class="lang-code" data-code="es">ES</span>
    <svg class="lang-lever-svg" viewBox="0 0 36 28" aria-hidden="true">
      <defs>
        <linearGradient id="portal-ll-brass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fff0be" />
          <stop offset="50%" stop-color="#c48e35" />
          <stop offset="100%" stop-color="#5c3b0e" />
        </linearGradient>
      </defs>
      <rect x="6" y="19" width="24" height="5" rx="2.5" fill="#0c0705" stroke="rgba(230,184,92,0.5)" stroke-width="1" />
      <g class="lang-arm" style="transform-origin: 18px 21px;">
        <rect x="16.2" y="6" width="3.6" height="16" rx="1.8" fill="url(#portal-ll-brass)" stroke="#291804" stroke-width="0.8" />
        <circle cx="18" cy="6" r="4.6" fill="#c9333f" stroke="url(#portal-ll-brass)" stroke-width="1.4" />
        <circle cx="16.8" cy="4.8" r="1.2" fill="rgba(255,235,235,0.65)" />
      </g>
      <circle cx="18" cy="21" r="3" fill="url(#portal-ll-brass)" stroke="#241504" stroke-width="0.8" />
    </svg>
    <span class="lang-code" data-code="en">EN</span>
    <span class="lang-rivet is-right" aria-hidden="true"></span>
  `;

  const arm = btn.querySelector('.lang-arm');
  const esSpan = btn.querySelector('[data-code="es"]');
  const enSpan = btn.querySelector('[data-code="en"]');

  function sync(lang) {
    const isEn = lang === 'en';
    const title = isEn ? 'Switch language to Spanish (ES)' : 'Cambiar idioma a inglés (EN)';
    btn.setAttribute('aria-checked', String(isEn));
    btn.setAttribute('aria-label', title);
    btn.title = title;
    btn.dataset.lang = lang;
    if (arm) arm.style.transform = `rotate(${isEn ? 26 : -26}deg)`;
    if (esSpan) esSpan.classList.toggle('is-active', !isEn);
    if (enSpan) enSpan.classList.toggle('is-active', isEn);
  }

  btn.addEventListener('click', () => {
    const next = toggleLang();
    if (typeof onSwitch === 'function') onSwitch(next);
  });

  subscribeLang(sync);
  container.appendChild(btn);
  return btn;
}
