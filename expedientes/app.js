import { audioEngine } from '/audio-engine.js?v=neon1';
import { getLang, mountLangLever, subscribeLang } from '/lang-lever.js?v=neon1';

const CASES = [
  {
    id: 'teatro',
    num: '01',
    cover: '/covers/teatro.jpg',
    href: '/games/teatro/',
    storageKey: 'teatro-automatas:v3',
    accentRgb: '230, 184, 92',
    live: true,
    i18n: {
      es: {
        title: 'El Teatro de los Autómatas',
        kicker: 'Ópera veneciana · 1887 · 4 salas animadas y selladas',
        desc: 'Baja la araña de cristal con el torno, posiciona los contrapesos para alzar el telón, barre el foco vivo, bombea el órgano y desarma la trampilla hasta llegar al Taller de Relojería.',
        mech: '12 enigmas dinámicos · Hilos rojos · Vector animado',
      },
      en: {
        title: 'The Theater of Automata',
        kicker: 'Venetian opera · 1887 · 4 animated sealed rooms',
        desc: 'Lower the crystal chandelier with the winch, match the counterweights to raise the curtain, sweep the live spotlight, pump the organ, and unlock the trapdoor to the Workshop.',
        mech: '12 dynamic puzzles · Red threads · Animated vector',
      },
    },
  },
  {
    id: 'farero',
    num: '02',
    cover: '/covers/farero.jpg',
    href: '/games/farero/',
    storageKey: 'farero-ciego:v1',
    accentRgb: '110, 186, 224',
    live: true,
    i18n: {
      es: {
        title: 'La Casa del Farero Ciego',
        kicker: 'Islote tormentoso · 1934 · 5 salas y 6 mesas',
        desc: 'Un faro apagado en mitad del temporal, café caliente y tinta fresca en el cuaderno de un farero ciego. Cartas ocultas, señales en la niebla y 3 finales.',
        mech: '26 puzles no lineales · Dificultad alta',
      },
      en: {
        title: "The Blind Keeper's House",
        kicker: 'Storm-lashed islet · 1934 · 5 rooms & 6 workbenches',
        desc: 'A darkened lighthouse in a raging storm, warm coffee, and fresh ink in a blind keeper’s log. Hidden charts, signals in the fog, and 3 endings.',
        mech: '26 non-linear puzzles · High difficulty',
      },
    },
  },
  {
    id: 'cartografo',
    num: '03',
    cover: '/covers/cartografo.jpg',
    href: null,
    storageKey: 'taller-cartografo:v1',
    accentRgb: '214, 152, 86',
    live: false,
    i18n: {
      es: {
        title: 'El Taller del Cartógrafo',
        kicker: 'Monasterio alpino · Renacimiento oscuro',
        desc: 'Mapas imposibles, una esfera armilar de latón y sellos de lacre que solo revelan las fronteras reales al alinear los meridianos.',
        mech: 'En preparación · Astrolabio y tinta invisible',
      },
      en: {
        title: "The Cartographer's Workshop",
        kicker: 'Alpine monastery · Dark Renaissance',
        desc: 'Impossible maps, a brass armillary sphere, and wax seals that reveal the true borders only once the meridians align.',
        mech: 'In preparation · Astrolabe & invisible ink',
      },
    },
  },
  {
    id: 'expreso',
    num: '04',
    cover: '/covers/expreso.jpg',
    href: null,
    storageKey: 'expreso-medianoche:v1',
    accentRgb: '98, 206, 158',
    live: false,
    i18n: {
      es: {
        title: 'El Expreso de Medianoche',
        kicker: 'Vagón art-déco · 1932',
        desc: 'Un tren nocturno detenido en un túnel nevado. Maletas con doble fondo, horarios cifrados y telegramas contradictorios.',
        mech: 'En preparación · Deducción y telegramas',
      },
      en: {
        title: 'The Midnight Express',
        kicker: 'Art-deco carriage · 1932',
        desc: 'A night train stalled inside a snowed-in tunnel. False-bottom suitcases, ciphered timetables, and conflicting telegrams.',
        mech: 'In preparation · Deduction & telegrams',
      },
    },
  },
];

const COPY = {
  es: {
    title: 'Expedientes 2D — Room Zero Escape',
    brandTitle: 'Room Zero',
    brandSub: 'Expedientes Ilustrados 2D',
    nav: ['Inicio', 'Cámaras 3D', 'Expedientes 2D'],
    navAria: 'Secciones de Room Zero',
    gridAria: 'Casos ilustrados 2D',
    audioOn: 'Sonando',
    audioOff: 'Silenciado',
    audioTitle: 'Silenciar/activar atmósfera sonora (M)',
    progress: (d, l) => `${d} / ${l} resueltos`,
    kicker: 'Colección Ilustrada · Dificultad Alta',
    heroTitle: 'Expedientes <em>2D</em>',
    lead: 'Escenas 2D animadas de alta definición, mesas de zoom manipulables, inventario combinable y tu propia <strong>pizarra de detective con hilos rojos</strong>. Enigmas más crípticos y simbólicos, con pistas disponibles bajo demanda con penalización de tiempo.',
    statusSoon: 'Próximamente',
    statusAvail: 'Disponible',
    statusProg: 'En curso',
    statusDone: 'Resuelto',
    openCta: 'Abrir caso →',
    contCta: 'Continuar →',
    footerLeft: 'Room Zero Escape · Dos colecciones independientes · roomzeroescape.com',
    footer3d: 'Explorar Cámaras 3D →',
    footerHome: 'Volver al inicio',
  },
  en: {
    title: '2D Cases — Room Zero Escape',
    brandTitle: 'Room Zero',
    brandSub: 'Illustrated 2D Cases',
    nav: ['Home', '3D Chambers', '2D Cases'],
    navAria: 'Room Zero sections',
    gridAria: 'Illustrated 2D cases',
    audioOn: 'Audio on',
    audioOff: 'Muted',
    audioTitle: 'Mute/unmute ambient audio (M)',
    progress: (d, l) => `${d} / ${l} solved`,
    kicker: 'Illustrated Collection · High Difficulty',
    heroTitle: '<em>2D</em> Cases',
    lead: 'High-definition animated 2D scenes, tactile zoom tables, combinable inventory, and your own <strong>red-thread detective board</strong>. More cryptic symbolic puzzles, with on-demand hints carrying a time penalty.',
    statusSoon: 'Coming soon',
    statusAvail: 'Available',
    statusProg: 'In progress',
    statusDone: 'Solved',
    openCta: 'Open case →',
    contCta: 'Continue →',
    footerLeft: 'Room Zero Escape · Two independent collections · roomzeroescape.com',
    footer3d: 'Explore 3D Chambers →',
    footerHome: 'Back to home',
  },
};

let currentLang = getLang();

function getCaseStatus(item, lang) {
  const c = COPY[lang];
  if (!item.live) return { kind: 'soon', label: c.statusSoon };
  try {
    const raw = window.localStorage.getItem(item.storageKey);
    if (!raw) return { kind: 'live', label: c.statusAvail };
    const data = JSON.parse(raw);
    if (data.completed) return { kind: 'done', label: c.statusDone };
    if (data.started || (Number(data.elapsedSeconds) || 0) > 0) {
      return { kind: 'progress', label: c.statusProg };
    }
    return { kind: 'live', label: c.statusAvail };
  } catch {
    return { kind: 'live', label: c.statusAvail };
  }
}

const audioToggleBtn = document.getElementById('audioToggleBtn');
const audioToggleLabel = document.getElementById('audioToggleLabel');
const casesGrid = document.getElementById('casesGrid');
const expProgress = document.getElementById('expProgress');

function syncAudioButton(on, lang = currentLang) {
  if (!audioToggleBtn) return;
  const copy = COPY[lang];
  const stateLabel = on ? copy.audioOn : copy.audioOff;
  audioToggleBtn.classList.toggle('is-on', on);
  audioToggleBtn.setAttribute('aria-pressed', String(on));
  audioToggleBtn.title = copy.audioTitle;
  audioToggleBtn.setAttribute('aria-label', `${stateLabel} — ${copy.audioTitle}`);
  if (audioToggleLabel) audioToggleLabel.textContent = stateLabel;
}

audioEngine.subscribe((on) => {
  syncAudioButton(on, currentLang);
});

audioToggleBtn?.addEventListener('click', () => audioEngine.toggle('anubis'));
window.addEventListener('keydown', (e) => {
  if (
    e.metaKey ||
    e.ctrlKey ||
    e.altKey ||
    e.repeat ||
    /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName) ||
    e.target?.isContentEditable
  ) {
    return;
  }
  if (e.key.toLowerCase() === 'm') audioEngine.toggle('anubis');
});

mountLangLever(document.getElementById('langLeverSlot'), {
  onSwitch: () => audioEngine.playOpen?.(),
});

function render(lang = currentLang) {
  currentLang = lang;
  const copy = COPY[lang];
  document.documentElement.lang = lang;
  document.title = copy.title;

  const set = (sel, txt) => {
    const el = document.querySelector(sel);
    if (el) el.textContent = txt;
  };
  set('.exp-brand-title', copy.brandTitle);
  set('.exp-brand-sub', copy.brandSub);
  const navEl = document.querySelector('.exp-nav');
  if (navEl) navEl.setAttribute('aria-label', copy.navAria);
  document.querySelectorAll('.exp-nav a').forEach((a, i) => {
    if (copy.nav[i]) a.textContent = copy.nav[i];
  });
  syncAudioButton(audioEngine.enabled, lang);

  set('.exp-kicker', copy.kicker);
  const titleEl = document.querySelector('.exp-title');
  if (titleEl) titleEl.innerHTML = copy.heroTitle;
  const leadEl = document.querySelector('.exp-lead');
  if (leadEl) leadEl.innerHTML = copy.lead;

  set('.exp-footer > span', copy.footerLeft);
  const fLinks = document.querySelectorAll('.exp-footer-links a');
  if (fLinks[0]) fLinks[0].textContent = copy.footer3d;
  if (fLinks[1]) fLinks[1].textContent = copy.footerHome;

  if (casesGrid) casesGrid.setAttribute('aria-label', copy.gridAria);
  casesGrid.innerHTML = '';
  let done = 0;
  let liveCount = 0;

  for (const c of CASES) {
    if (c.live) liveCount += 1;
    const t = c.i18n[lang];
    const st = getCaseStatus(c, lang);
    if (st.kind === 'done') done += 1;

    const el = document.createElement(c.live ? 'a' : 'article');
    el.className = `case-card ${c.live ? 'is-live' : 'is-soon'}`;
    el.style.setProperty('--card-rgb', c.accentRgb);
    if (c.live && c.href) el.href = c.href;

    const badgeCls = st.kind === 'done' ? ' is-done' : st.kind === 'live' || st.kind === 'progress' ? ' is-live' : '';
    el.innerHTML = `
      <img class="case-bg" src="${c.cover}" alt="" />
      <div class="case-scrim"></div>
      <div class="case-top">
        <span class="case-num">${c.num}</span>
        <span class="case-badge${badgeCls}">${st.label}</span>
      </div>
      <div class="case-body">
        <span class="case-kicker">${t.kicker}</span>
        <h2 class="case-title">${t.title}</h2>
        <p class="case-desc">${t.desc}</p>
        <div class="case-foot">
          <span class="case-mech">${t.mech}</span>
          <span class="case-cta">${c.live ? (st.kind === 'progress' ? copy.contCta : copy.openCta) : copy.statusSoon}</span>
        </div>
      </div>
    `;
    if (c.live && c.href) {
      el.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (audioEngine.enabled) {
          e.preventDefault();
          audioEngine.playLaunch();
          window.setTimeout(() => {
            window.location.href = c.href;
          }, 160);
        }
      });
    }
    casesGrid.appendChild(el);
  }

  expProgress.textContent = copy.progress(done, liveCount);
}

subscribeLang((lang) => render(lang));
window.addEventListener('pageshow', (e) => {
  if (e.persisted) render(getLang());
});

// === LIVING AMBIENT DUST, CURSOR GLOW & RETICLE PARALLAX ===
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const cursorGlow = document.getElementById('expCursorGlow');
const reticle = document.getElementById('expReticle');

if (!reducedMotion) {
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch' || !cursorGlow) return;
      cursorGlow.style.setProperty('--px', `${e.clientX}px`);
      cursorGlow.style.setProperty('--py', `${e.clientY}px`);
    },
    { passive: true },
  );

  let scrollY = window.scrollY || 0;
  let smoothScroll = scrollY;
  window.addEventListener(
    'scroll',
    () => {
      scrollY = window.scrollY || 0;
    },
    { passive: true },
  );

  const canvas = document.getElementById('expDustCanvas');
  const ctx = canvas?.getContext('2d');
  if (canvas && ctx) {
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener(
      'resize',
      () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      },
      { passive: true },
    );

    const count = Math.min(118, Math.max(74, Math.round(w / 13)));
    const motes = Array.from({ length: count }, (_, i) => {
      const tier = i % 10 === 0 ? 'bokeh' : i % 3 === 0 ? 'near' : 'far';
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        tier,
        r:
          tier === 'bokeh'
            ? 3.8 + Math.random() * 2.8
            : tier === 'near'
              ? 1.7 + Math.random() * 1.4
              : 0.9 + Math.random() * 1.0,
        vx: (Math.random() - 0.5) * (tier === 'bokeh' ? 0.42 : tier === 'near' ? 0.34 : 0.18),
        vy: -(
          tier === 'bokeh'
            ? 0.28 + Math.random() * 0.28
            : tier === 'near'
              ? 0.22 + Math.random() * 0.24
              : 0.12 + Math.random() * 0.16
        ),
        baseA:
          tier === 'bokeh'
            ? 0.24 + Math.random() * 0.16
            : tier === 'near'
              ? 0.42 + Math.random() * 0.28
              : 0.24 + Math.random() * 0.2,
        phase: Math.random() * Math.PI * 2,
        twinkle: 0.018 + Math.random() * 0.022,
        swayAmp: tier === 'bokeh' ? 0.24 : tier === 'near' ? 0.18 : 0.09,
        depth: tier === 'bokeh' ? 0.24 : tier === 'near' ? 0.16 : 0.07,
        warm: i % 5 === 0,
        bright: i % 4 === 0,
      };
    });

    let t = 0;
    let rafId = 0;

    function startLoop() {
      if (!rafId && !document.hidden) {
        rafId = requestAnimationFrame(frame);
      }
    }

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function frame() {
      rafId = 0;
      if (document.hidden) return;
      t += 1;
      smoothScroll += (scrollY - smoothScroll) * 0.08;
      if (reticle) {
        const rot = smoothScroll * 0.035 + t * 0.016;
        const py = Math.sin(t * 0.005) * 16 - smoothScroll * 0.045;
        reticle.style.transform = `translate3d(0, ${py.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      }

      ctx.clearRect(0, 0, w, h);
      const wrapH = h + 40;
      for (const m of motes) {
        m.x += m.vx + Math.sin(t * 0.011 + m.phase) * m.swayAmp;
        m.y += m.vy;
        if (m.y < -24) {
          m.y = h + 24;
          m.x = Math.random() * w;
        }
        if (m.x < -24) m.x = w + 24;
        if (m.x > w + 24) m.x = -24;

        const alpha = Math.min(0.9, m.baseA * (0.62 + 0.38 * Math.sin(t * m.twinkle + m.phase)));
        const drawY = (((m.y - smoothScroll * m.depth) % wrapH) + wrapH) % wrapH - 20;
        const coreRgb = m.bright ? '255, 240, 200' : m.warm ? '228, 128, 114' : '234, 194, 114';
        const haloRgb = m.warm ? '218, 108, 98' : '230, 184, 92';

        if (m.tier === 'bokeh' || m.tier === 'near') {
          const haloR = m.tier === 'bokeh' ? m.r * 3.0 : m.r * 2.4;
          const g = ctx.createRadialGradient(m.x, drawY, 0, m.x, drawY, haloR);
          g.addColorStop(0, `rgba(${coreRgb}, ${alpha.toFixed(3)})`);
          g.addColorStop(0.35, `rgba(${haloRgb}, ${(alpha * 0.45).toFixed(3)})`);
          g.addColorStop(1, `rgba(${haloRgb}, 0)`);
          ctx.beginPath();
          ctx.arc(m.x, drawY, haloR, 0, Math.PI * 2);
          ctx.fillStyle = g;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(m.x, drawY, m.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${coreRgb}, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(frame);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    startLoop();
  }
}
