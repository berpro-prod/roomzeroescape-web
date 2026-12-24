import { audioEngine } from './audio-engine.js?v=neon1';
import { getLang, mountLangLever, subscribeLang } from './lang-lever.js?v=neon1';

const ROOMS = [
  {
    id: 'kintsugi',
    num: '01',
    accent: '#f2b938',
    accentRgb: '242, 185, 56',
    cover: '/covers/kintsugi.jpg',
    href: '/games/kintsugi/',
    storageKey: 'protocolo-kintsugi:v1',
    i18n: {
      es: {
        title: 'Protocolo Kintsugi',
        kicker: 'Kioto 2145 · 3 salas · 9 puzles',
        caption: '01 · Protocolo Kintsugi — Sombras de Kioto',
        desc: 'Santuario sintoísta digital. Sombras giratorias, malla estructural, espejo de obsidiana y oro líquido en silencio.',
        mech: 'Sombras · Malla & Kintsugi',
      },
      en: {
        title: 'Kintsugi Protocol',
        kicker: 'Kyoto 2145 · 3 rooms · 9 puzzles',
        caption: '01 · Kintsugi Protocol — Shadows of Kyoto',
        desc: 'Digital Shinto shrine. Rotating shadows, structural mesh, obsidian mirror, and liquid gold in quiet stillness.',
        mech: 'Shadows · Mesh & Kintsugi',
      },
    },
  },
  {
    id: 'requiem',
    num: '02',
    accent: '#5c8fa8',
    accentRgb: '92, 143, 168',
    cover: '/covers/requiem.jpg',
    href: '/games/requiem/',
    storageKey: 'requiem-cristal:v1',
    i18n: {
      es: {
        title: 'Réquiem de Cristal',
        kicker: 'Brutalismo 1920 · 3 salas · 9 puzles',
        caption: '02 · Réquiem de Cristal — La Catedral Inundada',
        desc: 'Catedral gótica encapsulada en una presa de hormigón. Agua dinámica, haces del rosetón y un órgano de vapor.',
        mech: 'Agua viva · Rosetón & Órgano',
      },
      en: {
        title: 'Glass Requiem',
        kicker: 'Brutalist 1920 · 3 rooms · 9 puzzles',
        caption: '02 · Glass Requiem — The Sunken Cathedral',
        desc: 'Gothic cathedral entombed inside a concrete dam. Dynamic water level, stained-glass rays, and a steam organ.',
        mech: 'Live Water · Rose Window & Organ',
      },
    },
  },
  {
    id: 'presion',
    num: '03',
    accent: '#00f5d4',
    accentRgb: '0, 245, 212',
    cover: '/covers/presion.jpg',
    href: '/games/presion/',
    storageKey: 'presion-cero:v1',
    i18n: {
      es: {
        title: 'Presión Cero',
        kicker: 'Horror abisal · 3 salas · 9 puzles',
        caption: '03 · Presión Cero — Fosa de las Marianas',
        desc: 'Estación minera Acheron a −11.000 m. Pulsos de sónar acústico, tanques de lastre y bioluminiscencia en el abismo.',
        mech: 'Sónar 3D · Lastre & Bioluminiscencia',
      },
      en: {
        title: 'Zero Pressure',
        kicker: 'Abyssal horror · 3 rooms · 9 puzzles',
        caption: '03 · Zero Pressure — Mariana Trench',
        desc: 'Mining station Acheron at −11,000 m. Acoustic sonar pings, ballast tanks, and bioluminescence in the abyss.',
        mech: '3D Sonar · Ballast & Bio-light',
      },
    },
  },
  {
    id: 'nitrato',
    num: '04',
    accent: '#c8376b',
    accentRgb: '200, 55, 107',
    cover: '/covers/nitrato.jpg',
    href: '/games/nitrato/',
    storageKey: 'nitrato-plata-89:v1',
    i18n: {
      es: {
        title: 'Nitrato de Plata 89',
        kicker: 'Espionaje · 3 salas · 9 puzles',
        caption: '04 · Nitrato de Plata — Berlín Oriental 1989',
        desc: 'Bóveda de microfilms de la Stasi, archivo de negativos y sala de montaje. Filtros ópticos sobre celuloide de 35 mm.',
        mech: 'Filtros ópticos · Archivo 35 mm',
      },
      en: {
        title: 'Silver Nitrate 89',
        kicker: 'Espionage · 3 rooms · 9 puzzles',
        caption: '04 · Silver Nitrate — East Berlin 1989',
        desc: 'Stasi microfilm vault, negative archive, and cutting room. Optical filters over 35 mm celluloid strips.',
        mech: 'Optical Filters · 35 mm Archive',
      },
    },
  },
  {
    id: 'anubis',
    num: '05',
    accent: '#e0ad48',
    accentRgb: '224, 173, 72',
    cover: '/covers/anubis.jpg',
    href: '/games/anubis/',
    storageKey: 'el-juicio-de-anubis:v1',
    i18n: {
      es: {
        title: 'El Juicio de Anubis',
        kicker: 'Antiguo Egipto · 3 salas · 9 puzles',
        caption: '05 · El Juicio de Anubis — Antiguo Egipto',
        desc: 'Antecámara de Nebkaure, Corredor de los Testigos y Cámara del Observador. Piedra antigua, balanza ritual y archivos velados.',
        mech: 'Óptica oculta · Balanza & Espejo',
      },
      en: {
        title: 'The Judgment of Anubis',
        kicker: 'Ancient Egypt · 3 rooms · 9 puzzles',
        caption: '05 · The Judgment of Anubis — Ancient Egypt',
        desc: "Nebkaure's Antechamber, Corridor of Witnesses, and Observer's Chamber. Ancient stone, ritual scales, and veiled records.",
        mech: 'Hidden Optics · Scales & Mirror',
      },
    },
  },
  {
    id: 'sanatorio',
    num: '06',
    accent: '#df4e49',
    accentRgb: '223, 78, 73',
    cover: '/covers/sanatorio.jpg',
    href: '/games/sanatorio/',
    storageKey: 'el-sanatorio-del-silencio:v2',
    legacyStorageKey: 'el-sanatorio-del-silencio:v1',
    i18n: {
      es: {
        title: 'El Sanatorio del Silencio',
        kicker: 'Noir psiquiátrico · 3 salas · 10 puzles',
        caption: '06 · El Sanatorio del Silencio — Noir 1954',
        desc: 'Habitación 09, Galería de Hidroterapia y Quirófano de Observación. Expedientes sellados, válvulas de vapor y osciloscopio.',
        mech: 'Cuarto oscuro · Vapor & EEG',
      },
      en: {
        title: 'The Sanatorium of Silence',
        kicker: 'Psychiatric noir · 3 rooms · 10 puzzles',
        caption: '06 · The Sanatorium of Silence — Noir 1954',
        desc: 'Room 09, Hydrotherapy Gallery, and Observation Theater. Sealed records, steam valves, and oscilloscope traces.',
        mech: 'Darkroom · Steam & EEG',
      },
    },
  },
  {
    id: 'orbita',
    num: '07',
    accent: '#4ed8e8',
    accentRgb: '78, 216, 232',
    cover: '/covers/orbita.jpg',
    href: '/games/orbita/',
    storageKey: 'orbita-muerta:v1',
    i18n: {
      es: {
        title: 'Órbita Muerta',
        kicker: 'Thriller espacial · 3 salas · 10 puzles',
        caption: '07 · Órbita Muerta — Thriller orbital 1986',
        desc: 'Módulo de Mando, Bahía Criogénica y Cúpula de Telemetría. Presión, radio VHF, matriz solar y consola de reentrada.',
        mech: 'Visión térmica · Crio & Reentrada',
      },
      en: {
        title: 'Dead Orbit',
        kicker: 'Space thriller · 3 rooms · 10 puzzles',
        caption: '07 · Dead Orbit — Orbital thriller 1986',
        desc: 'Command Module, Cryo Bay, and Telemetry Dome. Cabin pressure, VHF radio, solar matrix, and reentry console.',
        mech: 'Thermal Vision · Cryo & Reentry',
      },
    },
  },
  {
    id: 'refugio',
    num: '08',
    accent: '#7df264',
    accentRgb: '125, 242, 100',
    cover: '/covers/refugio.jpg',
    href: '/games/refugio/',
    storageKey: 'ultimo-refugio:v1',
    i18n: {
      es: {
        title: 'Último Refugio',
        kicker: 'Cuarentena · 3 salas · 10 puzles',
        caption: '08 · Último Refugio — Sector 04',
        desc: 'Farmacia Tapiada, Pasillo de Triaje y Laboratorio Subterráneo. Acústica ambiental, iluminación química y bio-seguridad.',
        mech: 'Ruido vivo · Triaje & Bio-Lab',
      },
      en: {
        title: 'Last Refuge',
        kicker: 'Quarantine · 3 rooms · 10 puzzles',
        caption: '08 · Last Refuge — Sector 04',
        desc: 'Boarded Pharmacy, Triage Corridor, and Underground Bio-Lab. Live acoustics, chemical light, and biosafe containment.',
        mech: 'Live Noise · Triage & Bio-Lab',
      },
    },
  },
  {
    id: 'indias',
    num: '09',
    accent: '#d8a84a',
    accentRgb: '216, 168, 74',
    cover: '/covers/indias.jpg',
    href: '/games/indias/',
    storageKey: 'boveda-indias:save:v1',
    i18n: {
      es: {
        title: 'La Bóveda de Indias',
        kicker: 'Sevilla 1604 · 3 salas · 16 puzles',
        caption: '09 · La Bóveda de Indias — Sevilla, 1604',
        desc: 'Casa de Contratación, Bóveda de los Quintos y Mirador del Guadalquivir. Astrolabio, balanza real y lente ámbar antes de la pleamar.',
        mech: 'Lente ámbar · Astrolabio & Balanza',
      },
      en: {
        title: 'The Vault of the Indies',
        kicker: 'Seville 1604 · 3 rooms · 16 puzzles',
        caption: '09 · The Vault of the Indies — Seville, 1604',
        desc: 'House of Trade, Vault of the Royal Fifth, and Guadalquivir Gallery. Astrolabe, assay scales, and amber lens before high tide.',
        mech: 'Amber Lens · Astrolabe & Scales',
      },
    },
  },
  {
    id: 'fiordo',
    num: '10',
    accent: '#59e0b8',
    accentRgb: '89, 224, 184',
    cover: '/covers/fiordo.jpg',
    href: '/games/fiordo/',
    storageKey: 'saga-fiordo:save:v1',
    i18n: {
      es: {
        title: 'La Saga del Fiordo Helado',
        kicker: 'Noruega 987 · 3 salas · 16 puzles',
        caption: '10 · La Saga del Fiordo Helado — Noruega, 987',
        desc: 'Salón de hidromiel, forja rúnica y muelle del drakkar bajo la aurora boreal. Brasero vivo, escudos y portón marítimo.',
        mech: 'Aurora boreal · Runas & Forja',
      },
      en: {
        title: 'The Saga of the Frozen Fjord',
        kicker: 'Norway 987 · 3 rooms · 16 puzzles',
        caption: '10 · The Saga of the Frozen Fjord — Norway, 987',
        desc: 'Mead hall, runic forge, and drakkar pier beneath the northern lights. Roaring hearth, shields, and sea gate.',
        mech: 'Aurora · Runes & Forge',
      },
    },
  },
];

const COPY = {
  es: {
    title: 'Room Zero Escape — Escape Rooms Psicológicos 3D',
    brandTitle: 'Room Zero',
    brandSub: 'Escape Rooms 3D',
    nav: ['La experiencia', 'Cámaras 3D', 'Cómo se juega'],
    navAria: 'Navegación principal',
    mobileNavAria: 'Menú móvil',
    menuOpenAria: 'Abrir menú de navegación',
    menuCloseAria: 'Cerrar menú de navegación',
    slideDotsAria: 'Cambiar escena de fondo',
    audioOn: 'Sonando',
    audioOff: 'Silenciado',
    audioTitle: 'Silenciar/activar atmósfera sonora (M)',
    audioAriaOn: 'Sonido activado — Silenciar atmósfera sonora (M)',
    audioAriaOff: 'Sonido silenciado — Activar atmósfera sonora (M)',
    progressTitle: 'Progreso guardado en este navegador',
    progress: (d, t) => `${d} / ${t} resueltas`,
    headerCta: 'Entrar al catálogo',
    eyebrow: 'Colección Interactiva · 3D en Navegador · ES / EN',
    heroTitle: 'Diez habitaciones.<br /><em>Diez mentiras.</em>',
    heroLead:
      '<strong>Room Zero Escape</strong> es una colección independiente de escape rooms psicológicos en 3D. Sin descargas, sin registros ni distracciones: solo tu ingenio, la luz adecuada y la verdad esperando tras cada puerta sellada.',
    heroCta1: 'Explorar Cámaras 3D',
    heroCta2: 'Cómo se juega',
    telemetry: ['Escape rooms completos', 'Cámaras 3D conectadas', 'Puzles interconectados', 'Reto flexible por historia'],
    philKicker: 'La filosofía de Room Zero',
    philTitle: 'No es solo escapar.<br />Es entender por qué entraste.',
    philDesc:
      'Cada sala está construida como un pequeño thriller interactivo donde la atmósfera, el sonido y la iluminación son parte real de los enigmas.',
    pillars: [
      {
        kicker: 'Óptica interactiva',
        h3: 'La luz revela el enigma',
        p: 'Apagar los focos no es estética: es mecánica. Cada sala incorpora su propia herramienta —<strong>ultravioleta</strong>, <strong>filtros CMY</strong>, <strong>sónar acústico</strong>, <strong>sombras kintsugi</strong> o <strong>agua refractiva</strong>— para desvelar pistas invisibles.',
      },
      {
        kicker: 'Ritmo flexible',
        h3: '60 minutos sin bloqueo',
        p: 'El cronómetro marca una hora de desafío, pero si lo superas pasa a tiempo extra sin expulsarte. Además, cuentas con <strong>niveles progresivos de pistas</strong> para avanzar a tu ritmo.',
      },
      {
        kicker: 'Narrativa oculta',
        h3: 'Giros psicológicos',
        p: 'Ninguna sala termina como empieza. Las notas, informes y grabaciones te empujan en una dirección… hasta que el último descubrimiento reescribe toda la historia desde dentro.',
      },
      {
        kicker: 'Acústica física',
        h3: 'Audio físico y realista',
        p: 'Sin pitidos artificiales: el motor de sonido sintetiza en tiempo real <strong>lluvia sobre tablones</strong>, fuego en braseros, sónar abisal, órgano de catedral, koto eléctrico y reverberación arquitectónica.',
      },
    ],
    sec2Kicker: 'Cámaras 3D · Archivo Completo',
    sec2Title: 'Diez mundos totalmente distintos',
    sec2Cta: 'Abrir selector interactivo',
    sec3Kicker: 'Guía rápida',
    sec3Title: 'Así se juega en tres pasos',
    steps: [
      {
        idx: 'Paso 01',
        h3: 'Elige tu atmósfera',
        p: 'Entra al selector visual, compara dificultad y mecánicas en cada expediente y abre la sala que más te atraiga. Tu progreso se guarda automáticamente en el navegador.',
      },
      {
        idx: 'Paso 02',
        h3: 'Observa, oscurece y prueba',
        p: 'Muévete entre estaciones, recoge objetos clave y juega con las fuentes de luz. Muchas notas dicen una cosa bajo luz blanca y revelan la verdad bajo su herramienta especial.',
      },
      {
        idx: 'Paso 03',
        h3: 'Desbloquea la revelación',
        p: 'Cada sala culmina en una puerta sellada que abre un giro narrativo distinto. Completa las diez para alcanzar el <strong>10 / 10</strong> en tu registro personal del catálogo.',
      },
    ],
    controlsTitle: 'Controles universales',
    controls: [
      '<kbd>Ratón</kbd> Apuntar linterna e interactuar',
      '<kbd>F</kbd> Linterna principal',
      '<kbd>B</kbd> Luz de sala / Generador',
      '<kbd>U</kbd> Herramienta especial',
    ],
    ctaKicker: 'Listo cuando tú lo estés',
    ctaTitle: '¿Preparado para descubrir qué hay al otro lado de la puerta?',
    ctaDesc: 'Desde Egipto, Berlín 1989 y la Fosa de las Marianas hasta Kioto 2145 y una catedral inundada.',
    ctaBtn: 'Ir al selector de salas',
    footerCopy: 'Experiencia web independiente · Cámaras 3D · roomzeroescape.com',
    footerLinks: [
      'Inicio',
      'Selector de salas',
      'Kintsugi',
      'Réquiem',
      'Presión Cero',
      'Nitrato 89',
      'Anubis',
      'Sanatorio',
      'Órbita Muerta',
      'Último Refugio',
    ],
    statusNew: 'Sin iniciar',
    statusDone: 'Completada',
    statusProg: (s) => `En curso${s}`,
    roomWord: 'Sala',
    play: 'Jugar',
    cont: 'Continuar',
    viewBg: (t) => `Ver fondo de ${t}`,
  },
  en: {
    title: 'Room Zero Escape — 3D Psychological Escape Rooms',
    brandTitle: 'Room Zero',
    brandSub: '3D Escape Rooms',
    nav: ['Experience', '3D Chambers', 'How to play'],
    navAria: 'Main navigation',
    mobileNavAria: 'Mobile menu',
    menuOpenAria: 'Open navigation menu',
    menuCloseAria: 'Close navigation menu',
    slideDotsAria: 'Change background scene',
    audioOn: 'Audio on',
    audioOff: 'Muted',
    audioTitle: 'Mute/unmute ambient audio (M)',
    audioAriaOn: 'Audio on — Mute ambient audio (M)',
    audioAriaOff: 'Audio muted — Unmute ambient audio (M)',
    progressTitle: 'Progress saved in this browser',
    progress: (d, t) => `${d} / ${t} solved`,
    headerCta: 'Enter catalog',
    eyebrow: 'Interactive Collection · Browser 3D · ES / EN',
    heroTitle: 'Ten rooms.<br /><em>Ten lies.</em>',
    heroLead:
      '<strong>Room Zero Escape</strong> is an independent collection of psychological 3D escape rooms. No downloads, no sign-ups, no clutter: just your wits, the right light, and the truth behind every sealed door.',
    heroCta1: 'Explore 3D Chambers',
    heroCta2: 'How to play',
    telemetry: ['Complete escape rooms', 'Connected 3D chambers', 'Interlinked puzzles', 'Flexible pacing per story'],
    philKicker: 'The Room Zero philosophy',
    philTitle: 'Not just escaping.<br />Understanding why you came in.',
    philDesc:
      'Every room is crafted as an interactive thriller where atmosphere, sound, and lighting are real puzzle mechanics.',
    pillars: [
      {
        kicker: 'Interactive optics',
        h3: 'Light reveals the clue',
        p: 'Turning off the lights is a mechanic, not just mood. Each room carries its own tool —<strong>ultraviolet</strong>, <strong>CMY filters</strong>, <strong>acoustic sonar</strong>, <strong>kintsugi shadows</strong>, or <strong>refracting water</strong>— to uncover invisible clues.',
      },
      {
        kicker: 'Flexible pace',
        h3: '60 minutes, no lockout',
        p: 'The clock sets a one-hour challenge, then seamlessly shifts to overtime without kicking you out. <strong>Progressive hint tiers</strong> are available whenever you need a nudge.',
      },
      {
        kicker: 'Hidden narrative',
        h3: 'Psychological twists',
        p: 'No room ends the way it begins. Notes, reports, and recordings pull you in one direction… until the final discovery rewrites the entire story from within.',
      },
      {
        kicker: 'Physical acoustics',
        h3: 'Realistic foley & sound',
        p: 'Zero harsh beeps: the real-time sound engine synthesizes <strong>rain on floorboards</strong>, brazier fire, abyssal sonar, cathedral organ, electric koto, and architectural reverb.',
      },
    ],
    sec2Kicker: '3D Chambers · Full Archive',
    sec2Title: 'Ten completely different worlds',
    sec2Cta: 'Open interactive selector',
    sec3Kicker: 'Quick guide',
    sec3Title: 'Three steps to play',
    steps: [
      {
        idx: 'Step 01',
        h3: 'Choose your atmosphere',
        p: 'Enter the visual selector, compare difficulty and mechanics on each dossier, and open the room that draws you in. Progress saves automatically in your browser.',
      },
      {
        idx: 'Step 02',
        h3: 'Observe, dim, and test',
        p: 'Move between stations, collect key items, and play with light sources. Many notes say one thing under white light and reveal the truth beneath a special lamp.',
      },
      {
        idx: 'Step 03',
        h3: 'Unlock the revelation',
        p: 'Every room culminates at a sealed door that flips the story on its head. Finish all ten to reach <strong>10 / 10</strong> on your personal catalog log.',
      },
    ],
    controlsTitle: 'Universal controls',
    controls: [
      '<kbd>Mouse</kbd> Aim light & interact',
      '<kbd>F</kbd> Main flashlight',
      '<kbd>B</kbd> Room light / Generator',
      '<kbd>U</kbd> Special optic tool',
    ],
    ctaKicker: 'Ready whenever you are',
    ctaTitle: 'Ready to see what waits behind the door?',
    ctaDesc: 'From Egypt, Berlin 1989, and the Mariana Trench to Kyoto 2145 and a sunken cathedral.',
    ctaBtn: 'Go to room selector',
    footerCopy: 'Independent web experience · 3D Chambers · roomzeroescape.com',
    footerLinks: [
      'Home',
      'Room selector',
      'Kintsugi',
      'Glass Requiem',
      'Zero Pressure',
      'Silver Nitrate 89',
      'Anubis',
      'Sanatorium',
      'Dead Orbit',
      'Last Refuge',
    ],
    statusNew: 'Not started',
    statusDone: 'Completed',
    statusProg: (s) => `In progress${s}`,
    roomWord: 'Room',
    play: 'Play',
    cont: 'Continue',
    viewBg: (t) => `View ${t} backdrop`,
  },
};

let currentLang = getLang();
let slideIdx = 0;
let frontIsA = true;
let slideTimer = null;
let cachedAccentRgb = ROOMS[0].accentRgb;
const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function getStatus(room, lang) {
  const c = COPY[lang];
  try {
    const raw =
      window.localStorage.getItem(room.storageKey) ||
      (room.legacyStorageKey ? window.localStorage.getItem(room.legacyStorageKey) : null);
    if (!raw) return { kind: 'new', label: c.statusNew };
    const data = JSON.parse(raw);
    if (data.room3Completed) return { kind: 'done', label: c.statusDone };
    if (data.started || (Number(data.elapsedSeconds) || 0) > 0) {
      const stage = data.room === 'room3' ? ` · ${c.roomWord} 3` : data.room === 'room2' ? ` · ${c.roomWord} 2` : '';
      return { kind: 'progress', label: c.statusProg(stage) };
    }
    return { kind: 'new', label: c.statusNew };
  } catch {
    return { kind: 'new', label: c.statusNew };
  }
}

const siteHeader = document.getElementById('siteHeader');
const siteNav = document.querySelector('.site-nav');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNavDrawer = document.getElementById('mobileNavDrawer');
const headerProgress = document.getElementById('headerProgress');
const headerProgressText = document.getElementById('headerProgressText');
const headerCatalogCta = document.getElementById('headerCatalogCta');
const audioToggleBtn = document.getElementById('audioToggleBtn');
const audioToggleLabel = document.getElementById('audioToggleLabel');
const heroBgA = document.getElementById('heroBgA');
const heroBgB = document.getElementById('heroBgB');
const slideDots = document.getElementById('slideDots');
const slideCaption = document.getElementById('slideCaption');
const showcaseGrid = document.getElementById('showcaseGrid');

function setText(el, val) {
  if (el) el.textContent = val;
}
function setHTML(el, val) {
  if (el) el.innerHTML = val;
}

function updateAudioButton(on, lang = currentLang) {
  if (!audioToggleBtn) return;
  const c = COPY[lang];
  audioToggleBtn.classList.toggle('is-on', on);
  audioToggleBtn.setAttribute('aria-pressed', String(on));
  audioToggleBtn.title = c.audioTitle;
  audioToggleBtn.setAttribute('aria-label', on ? c.audioAriaOn : c.audioAriaOff);
  setText(audioToggleLabel, on ? c.audioOn : c.audioOff);
}

function updateMobileMenuAria(open, lang = currentLang) {
  if (!mobileMenuBtn) return;
  const c = COPY[lang];
  mobileMenuBtn.setAttribute('aria-label', open ? c.menuCloseAria : c.menuOpenAria);
}

function updateProgress(lang = currentLang) {
  let done = 0;
  for (const r of ROOMS) {
    if (getStatus(r, lang).kind === 'done') done += 1;
  }
  setText(headerProgressText, COPY[lang].progress(done, ROOMS.length));
}

function applyLangToDom(lang) {
  currentLang = lang;
  const c = COPY[lang];
  document.documentElement.lang = lang;
  document.title = c.title;

  setText(document.querySelector('.site-header .brand-title'), c.brandTitle);
  setText(document.querySelector('.site-header .brand-sub'), c.brandSub);
  if (siteNav) siteNav.setAttribute('aria-label', c.navAria);
  if (mobileNavDrawer) mobileNavDrawer.setAttribute('aria-label', c.mobileNavAria);
  updateMobileMenuAria(mobileMenuBtn?.getAttribute('aria-expanded') === 'true', lang);
  document.querySelectorAll('.site-nav a, .mobile-nav-drawer a').forEach((a, i) => {
    const label = c.nav[i % c.nav.length];
    if (label) a.textContent = label;
  });
  updateAudioButton(audioEngine.enabled, lang);
  if (headerProgress) headerProgress.title = c.progressTitle;
  setText(headerCatalogCta, c.headerCta);

  setText(document.querySelector('.eyebrow > span:last-child'), c.eyebrow);
  setHTML(document.querySelector('.hero-title'), c.heroTitle);
  setHTML(document.querySelector('.hero-lead'), c.heroLead);
  setText(document.querySelector('.hero-cta-row .btn-gold span'), c.heroCta1);
  setText(document.querySelector('.hero-cta-row .btn-ghost span'), c.heroCta2);

  document.querySelectorAll('.telemetry-lbl').forEach((el, i) => {
    if (c.telemetry[i]) el.textContent = c.telemetry[i];
  });

  setText(document.querySelector('#filosofia .section-kicker'), c.philKicker);
  setHTML(document.querySelector('#filosofia .section-title'), c.philTitle);
  setText(document.querySelector('#filosofia .section-desc'), c.philDesc);

  document.querySelectorAll('.pillar-card').forEach((card, i) => {
    const p = c.pillars[i];
    if (!p) return;
    const kicker = card.querySelector('.pillar-kicker');
    if (kicker) {
      const svg = kicker.querySelector('svg');
      kicker.textContent = '';
      if (svg) kicker.appendChild(svg);
      kicker.appendChild(document.createTextNode(` ${p.kicker}`));
    }
    setText(card.querySelector('h3'), p.h3);
    setHTML(card.querySelector('p'), p.p);
  });

  setText(document.querySelector('#salas .section-kicker'), c.sec2Kicker);
  setText(document.querySelector('#salas .section-title'), c.sec2Title);
  setText(document.querySelector('#salas .btn-ghost span'), c.sec2Cta);

  setText(document.querySelector('#como-funciona .section-kicker'), c.sec3Kicker);
  setText(document.querySelector('#como-funciona .section-title'), c.sec3Title);
  document.querySelectorAll('.step-card').forEach((card, i) => {
    const s = c.steps[i];
    if (!s) return;
    setText(card.querySelector('.step-index'), s.idx);
    setText(card.querySelector('h3'), s.h3);
    setHTML(card.querySelector('p'), s.p);
  });

  setText(document.querySelector('.controls-title'), c.controlsTitle);
  document.querySelectorAll('.keycap-list > span').forEach((el, i) => {
    if (c.controls[i]) el.innerHTML = c.controls[i];
  });

  setText(document.querySelector('.cta-banner .section-kicker'), c.ctaKicker);
  setText(document.querySelector('.cta-banner-title'), c.ctaTitle);
  setText(document.querySelector('.cta-banner-desc'), c.ctaDesc);
  setText(document.querySelector('.cta-banner .btn-gold span'), c.ctaBtn);

  setText(document.querySelector('.site-footer .brand-title'), 'Room Zero Escape');
  setText(document.querySelector('.footer-copy'), c.footerCopy);
  document.querySelectorAll('.footer-links a').forEach((a, i) => {
    if (c.footerLinks[i]) a.textContent = c.footerLinks[i];
  });

  if (slideDots) slideDots.setAttribute('aria-label', c.slideDotsAria);
  if (slideCaption) slideCaption.textContent = ROOMS[slideIdx].i18n[lang].caption;
  slideDots?.querySelectorAll('.slide-dot').forEach((d, i) => {
    d.setAttribute('aria-label', c.viewBg(ROOMS[i].i18n[lang].title));
  });

  updateProgress(lang);
  renderShowcase(true);
}

audioEngine.subscribe((on) => {
  updateAudioButton(on, currentLang);
});

audioToggleBtn?.addEventListener('click', () => {
  audioEngine.toggle(ROOMS[slideIdx].id);
});

mountLangLever(document.getElementById('langLeverSlot'), {
  onSwitch: () => audioEngine.playOpen?.(),
});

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
  if (e.key.toLowerCase() === 'm') audioEngine.toggle(ROOMS[slideIdx].id);
});

window.addEventListener(
  'scroll',
  () => siteHeader.classList.toggle('is-scrolled', window.scrollY > 36),
  { passive: true }
);

function setSlide(idx, withFoley = false) {
  slideIdx = (idx + ROOMS.length) % ROOMS.length;
  const r = ROOMS[slideIdx];
  const incoming = frontIsA ? heroBgB : heroBgA;
  const outgoing = frontIsA ? heroBgA : heroBgB;
  incoming.style.backgroundImage = `url('${r.cover}')`;
  incoming.classList.add('is-active');
  outgoing.classList.remove('is-active');
  frontIsA = !frontIsA;

  cachedAccentRgb = r.accentRgb;
  document.documentElement.style.setProperty('--accent', r.accent);
  document.documentElement.style.setProperty('--accent-rgb', r.accentRgb);
  if (slideCaption) slideCaption.textContent = r.i18n[currentLang].caption;
  audioEngine.setRoom(r.id);
  if (withFoley) audioEngine.playRoomSelect(r.id);

  slideDots.querySelectorAll('.slide-dot').forEach((d, i) => {
    d.classList.toggle('is-active', i === slideIdx);
    d.setAttribute('aria-pressed', String(i === slideIdx));
  });

  if (prefersReduced && canvas && ctx) drawDust();
}

ROOMS.forEach((r, i) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = `slide-dot${i === 0 ? ' is-active' : ''}`;
  dot.setAttribute('aria-label', COPY[currentLang].viewBg(r.i18n[currentLang].title));
  dot.setAttribute('aria-pressed', String(i === 0));
  dot.addEventListener('click', () => {
    setSlide(i, true);
    restartSlideTimer();
  });
  slideDots.appendChild(dot);
  const img = new Image();
  img.src = r.cover;
});

function restartSlideTimer() {
  if (slideTimer) {
    window.clearInterval(slideTimer);
    slideTimer = null;
  }
  if (prefersReduced) return;
  slideTimer = window.setInterval(() => setSlide(slideIdx + 1, false), 6200);
}

heroBgA.style.backgroundImage = `url('${ROOMS[0].cover}')`;
if (!prefersReduced) restartSlideTimer();

function renderShowcase(forceVisible = false) {
  showcaseGrid.innerHTML = '';
  const c = COPY[currentLang];
  for (const r of ROOMS) {
    const t = r.i18n[currentLang];
    const st = getStatus(r, currentLang);
    const badgeCls = st.kind === 'done' ? ' is-done' : st.kind === 'progress' ? ' is-progress' : '';
    const card = document.createElement('a');
    card.className = `show-card reveal${forceVisible ? ' is-visible' : ''}`;
    card.href = r.href;
    card.style.setProperty('--card-rgb', r.accentRgb);
    card.innerHTML = `
      <div class="show-thumb">
        <img src="${r.cover}" alt="${t.title}" loading="lazy" />
        <span class="show-num">${r.num}</span>
        <span class="show-status${badgeCls}">${st.label}</span>
      </div>
      <div class="show-body">
        <span class="show-kicker">${t.kicker}</span>
        <h3 class="show-title">${t.title}</h3>
        <p class="show-desc">${t.desc}</p>
        <div class="show-foot">
          <span class="show-mech">${t.mech}</span>
          <span class="show-link">${st.kind === 'progress' ? c.cont : c.play} →</span>
        </div>
      </div>
    `;
    card.addEventListener('mouseenter', () => audioEngine.playRoomSelect(r.id));
    card.addEventListener('click', () => audioEngine.playLaunch());
    showcaseGrid.appendChild(card);
  }
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

subscribeLang((lang) => applyLangToDom(lang));
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const cursorGlow = document.getElementById('cursorGlow');
window.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') return;
  cursorGlow.style.setProperty('--px', `${e.clientX}px`);
  cursorGlow.style.setProperty('--py', `${e.clientY}px`);
});

const ambientReticle = document.getElementById('ambientReticle');
let scrollYCurrent = window.scrollY || 0;
let scrollYTarget = scrollYCurrent;

window.addEventListener('scroll', () => {
  scrollYTarget = window.scrollY || 0;
}, { passive: true });

const canvas = document.getElementById('dustCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let tPhase = 0;
let lastWidth = 0;
let dustRafId = null;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  if (!particles.length || Math.abs(window.innerWidth - lastWidth) > 20) {
    lastWidth = window.innerWidth;
    const count = Math.min(130, Math.max(82, Math.round(window.innerWidth / 12)));
    particles = Array.from({ length: count }, (_, i) => {
      const tier = i % 10 === 0 ? 'bokeh' : i % 3 === 0 ? 'near' : 'far';
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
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
        a:
          tier === 'bokeh'
            ? 0.24 + Math.random() * 0.16
            : tier === 'near'
              ? 0.42 + Math.random() * 0.28
              : 0.24 + Math.random() * 0.2,
        depth: tier === 'bokeh' ? 0.28 : tier === 'near' ? 0.18 : 0.08,
        swayAmp: tier === 'bokeh' ? 0.24 : tier === 'near' ? 0.18 : 0.09,
        twinkleSpeed: 0.018 + Math.random() * 0.022,
        phase: Math.random() * Math.PI * 2,
        bright: i % 4 === 0,
      };
    });
  }
  if (prefersReduced) drawDust();
}

function drawDust() {
  dustRafId = null;
  tPhase += 1;
  scrollYCurrent += (scrollYTarget - scrollYCurrent) * 0.07;

  if (ambientReticle && !prefersReduced) {
    const deg = (scrollYCurrent * 0.03 + tPhase * 0.025) % 360;
    const shiftY = -Math.min(150, scrollYCurrent * 0.07);
    ambientReticle.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) rotate(${deg.toFixed(2)}deg)`;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const rgb = cachedAccentRgb || '224, 173, 72';
  const h = canvas.height + 40;

  for (const p of particles) {
    if (!prefersReduced) {
      p.x += p.vx + Math.sin(tPhase * 0.011 + p.phase) * p.swayAmp;
      p.y += p.vy;
    }
    if (p.y < -24) {
      p.y = canvas.height + 24;
      p.x = Math.random() * canvas.width;
    }
    if (p.x < -24) p.x = canvas.width + 24;
    if (p.x > canvas.width + 24) p.x = -24;

    const py = (((p.y - scrollYCurrent * p.depth) % h) + h) % h - 20;
    const twinkle = 0.62 + 0.38 * Math.sin(tPhase * p.twinkleSpeed + p.phase);
    const alpha = Math.min(0.9, p.a * twinkle);
    const colorRgb = p.bright ? '255, 240, 200' : rgb;

    if (p.tier === 'bokeh' || p.tier === 'near') {
      const haloR = p.tier === 'bokeh' ? p.r * 3.0 : p.r * 2.4;
      const g = ctx.createRadialGradient(p.x, py, 0, p.x, py, haloR);
      g.addColorStop(0, `rgba(${colorRgb}, ${alpha.toFixed(3)})`);
      g.addColorStop(0.35, `rgba(${rgb}, ${(alpha * 0.45).toFixed(3)})`);
      g.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.beginPath();
      ctx.arc(p.x, py, haloR, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(p.x, py, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${colorRgb}, ${alpha.toFixed(3)})`;
      ctx.fill();
    }
  }

  if (!prefersReduced && !document.hidden) {
    dustRafId = window.requestAnimationFrame(drawDust);
  }
}

function startDustLoop() {
  if (prefersReduced || document.hidden || dustRafId !== null) return;
  dustRafId = window.requestAnimationFrame(drawDust);
}

function stopDustLoop() {
  if (dustRafId !== null) {
    window.cancelAnimationFrame(dustRafId);
    dustRafId = null;
  }
}

resize();
window.addEventListener('resize', resize);
if (prefersReduced) {
  drawDust();
} else {
  startDustLoop();
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopDustLoop();
  } else if (!prefersReduced) {
    startDustLoop();
  }
});

window.addEventListener('pageshow', (e) => {
  if (e.persisted) applyLangToDom(getLang());
});

// Mobile navigation drawer
function setMobileMenu(open) {
  if (!mobileMenuBtn || !mobileNavDrawer) return;
  mobileMenuBtn.setAttribute('aria-expanded', String(open));
  mobileMenuBtn.classList.toggle('is-open', open);
  updateMobileMenuAria(open, currentLang);
  mobileNavDrawer.hidden = !open;
  siteHeader?.classList.toggle('is-menu-open', open);
}

mobileMenuBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
  setMobileMenu(!isOpen);
});

mobileNavDrawer?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMobileMenu(false));
});

document.addEventListener('click', (e) => {
  if (!mobileNavDrawer || mobileNavDrawer.hidden) return;
  if (!siteHeader?.contains(e.target)) setMobileMenu(false);
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMobileMenu(false);
});
