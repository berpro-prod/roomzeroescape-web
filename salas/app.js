import { audioEngine } from '/audio-engine.js?v=neon1';
import { getLang, mountLangLever, subscribeLang } from '/lang-lever.js?v=neon1';

const ROOMS = [
  {
    id: 'anubis',
    num: '01',
    accent: '#e0ad48',
    accentRgb: '224, 173, 72',
    cover: '/covers/anubis.jpg',
    href: '/games/anubis/',
    storageKey: 'el-juicio-de-anubis:v1',
    difficulty: 4,
    droneHz: 55,
    keywords: 'egipto egypt piramide pyramid momia mummy uv anubis balanza scales nebakure oro gold observador observer espejo mirror',
    i18n: {
      es: {
        title: 'El Juicio de Anubis',
        subtitle: 'Antiguo Egipto · 3 salas',
        kicker: 'SALA 01 · ANTIGUO EGIPTO · 3 CÁMARAS',
        tagline: 'Lo que brilla bajo el oro no siempre pertenece a los muertos.',
        synopsis:
          'Recorre la Antecámara de Nebkaure, el Corredor de los Testigos y la Cámara del Observador. Equilibra la balanza sagrada, usa la luz ultravioleta, sincroniza carretes de memoria y descubre al verdadero juez.',
        specs: ['60 min+', '3 salas · 9 puzles', 'Linterna UV', 'Audio realista 3D'],
        mechanics: [
          'Antecámara: balanza física de Anubis, diales y glifos ultravioleta.',
          'Corredor de los Testigos: iluminación clínica, testigos y caja acorazada.',
          'Cámara del Observador: espejo unidireccional UV y sincronía de carretes.',
          'Consola biométrica final con el giro definitivo y audio reverberante.',
        ],
        controls: [
          'Ratón: apuntar la linterna e interactuar con objetos 3D.',
          'F: encender o apagar la linterna principal.',
          'U / V: activar la luz ultravioleta.',
          'B: alternar iluminación de la cámara.',
        ],
      },
      en: {
        title: 'The Judgment of Anubis',
        subtitle: 'Ancient Egypt · 3 rooms',
        kicker: 'ROOM 01 · ANCIENT EGYPT · 3 CHAMBERS',
        tagline: 'What shines beneath the gold does not always belong to the dead.',
        synopsis:
          "Explore Nebkaure's Antechamber, the Corridor of Witnesses, and the Observer's Chamber. Balance the sacred scales, sweep UV light, sync memory reels, and uncover the true judge.",
        specs: ['60 min+', '3 rooms · 9 puzzles', 'UV Flashlight', 'Realistic 3D Audio'],
        mechanics: [
          'Antechamber: physical scales of Anubis, brass dials, and UV glyphs.',
          'Corridor of Witnesses: clinical lighting, witness cells, and armored safe.',
          "Observer's Chamber: one-way UV mirror and memory-reel synchronization.",
          'Final biometric console with the definitive twist and cavern reverb.',
        ],
        controls: [
          'Mouse: aim the flashlight and interact with 3D objects.',
          'F: toggle the main flashlight.',
          'U / V: toggle ultraviolet light.',
          'B: toggle chamber overhead lighting.',
        ],
      },
    },
  },
  {
    id: 'sanatorio',
    num: '02',
    accent: '#df4e49',
    accentRgb: '223, 78, 73',
    cover: '/covers/sanatorio.jpg',
    href: '/games/sanatorio/',
    storageKey: 'el-sanatorio-del-silencio:v2',
    legacyStorageKey: 'el-sanatorio-del-silencio:v1',
    difficulty: 4,
    droneHz: 48,
    keywords: 'hospital psiquiatrico psychiatric rojo red radiografia xray noir hector valdes silencio silence hidroterapia hydrotherapy quirofano theater eeg',
    i18n: {
      es: {
        title: 'El Sanatorio del Silencio',
        subtitle: 'Noir psiquiátrico · 3 salas',
        kicker: 'SALA 02 · NOIR PSIQUIÁTRICO · 3 CÁMARAS',
        tagline: 'El historial médico no lleva el nombre de quien crees.',
        synopsis:
          'Escapa de la Habitación 09, cruza la Galería de Hidroterapia y Archivo Clínico y entra en el Quirófano de Observación. Revela notas con luz roja, regula válvulas de vapor, alinea diapositivas y sincroniza el EEG.',
        specs: ['60 min+', '3 salas · 10 puzles', 'Luz roja de revelado', 'Audio realista 3D'],
        mechanics: [
          'Hab. 09: magnetotérmicos, luz roja de revelado y radiografía en negatoscopio.',
          'Hidroterapia: archivo bajo luz roja, válvulas de vapor e interfono rotatorio.',
          'Quirófano de Observación: proyector de diapositivas y osciloscopio EEG.',
          'Cerradura del espejo con giro psicológico final y lluvia real.',
        ],
        controls: [
          'Ratón: explorar archivadores, válvulas, proyector y puertas blindadas.',
          'F: linterna de mano.',
          'R / U: activar luz roja de revelado.',
          'B: cortar o restaurar iluminación del techo.',
        ],
      },
      en: {
        title: 'The Sanatorium of Silence',
        subtitle: 'Psychiatric noir · 3 rooms',
        kicker: 'ROOM 02 · PSYCHIATRIC NOIR · 3 CHAMBERS',
        tagline: "The medical file doesn't carry the name you think it does.",
        synopsis:
          'Escape Room 09, cross the Hydrotherapy Gallery & Clinical Archive, and enter the Observation Theater. Reveal files under red safelight, regulate steam valves, align slides, and sync the EEG.',
        specs: ['60 min+', '3 rooms · 10 puzzles', 'Red Safelight', 'Realistic 3D Audio'],
        mechanics: [
          'Room 09: circuit breakers, red darkroom safelight, and X-ray lightbox.',
          'Hydrotherapy: red-light clinical archive, steam valves, and rotary intercom.',
          'Observation Theater: slide projector and EEG oscilloscope.',
          'Mirror exit lock with the final psychological twist and real rain.',
        ],
        controls: [
          'Mouse: inspect cabinets, valves, projector, and steel doors.',
          'F: handheld flashlight.',
          'R / U: toggle red safelight.',
          'B: cut or restore overhead lighting.',
        ],
      },
    },
  },
  {
    id: 'orbita',
    num: '03',
    accent: '#4ed8e8',
    accentRgb: '78, 216, 232',
    cover: '/covers/orbita.jpg',
    href: '/games/orbita/',
    storageKey: 'orbita-muerta:v1',
    difficulty: 4,
    droneHz: 62,
    keywords: 'espacio space capsula capsule orbita orbit radio vhf oxigeno oxygen termico thermal lazaro tierra earth criogenica cryo cupula dome',
    i18n: {
      es: {
        title: 'Órbita Muerta',
        subtitle: 'Thriller espacial · 3 salas',
        kicker: 'SALA 03 · THRILLER ORBITAL · 3 CÁMARAS',
        tagline: 'A cuatrocientos kilómetros de casa, el silencio siempre responde.',
        synopsis:
          'Avanza desde el Módulo de Mando a la Bahía Criogénica y la Cúpula de Telemetría. Usa visor térmico, regula válvulas de O₂, sintoniza 118.4 MHz, enruta relés solares y ejecuta la secuencia de reentrada.',
        specs: ['60 min+', '3 salas · 10 puzles', 'Visor térmico & VHF', 'Audio realista 3D'],
        mechanics: [
          'Módulo de Mando: firmas térmicas EVA, válvulas O₂ y radio VHF 118.4 MHz.',
          'Bahía Criogénica: inspección térmica de cápsulas y matriz solar de relés.',
          'Cúpula de Telemetría: constelación térmica, vector orbital CRT e ignición.',
          'Escotilla de reentrada con el giro final de Proyecto Lázaro.',
        ],
        controls: [
          'Ratón: operar válvulas, relés, consola CRT y escotillas.',
          'F: foco portátil de cabina.',
          'T / U: activar visor térmico infrarrojo.',
          'B: iluminación interior del módulo.',
        ],
      },
      en: {
        title: 'Dead Orbit',
        subtitle: 'Space thriller · 3 rooms',
        kicker: 'ROOM 03 · ORBITAL THRILLER · 3 CHAMBERS',
        tagline: 'Four hundred kilometers from home, the silence always answers back.',
        synopsis:
          'Push from the Command Module to the Cryo Bay and Telemetry Dome. Use the thermal visor, balance O₂ valves, tune 118.4 MHz, route solar relays, and execute the reentry ignition.',
        specs: ['60 min+', '3 rooms · 10 puzzles', 'Thermal Visor & VHF', 'Realistic 3D Audio'],
        mechanics: [
          'Command Module: EVA thermal signatures, O₂ valves, and 118.4 MHz VHF radio.',
          'Cryo Bay: infrared pod inspection and solar relay matrix.',
          'Telemetry Dome: thermal star map, CRT orbital vector, and ignition.',
          'Reentry hatch unveiling the final Project Lazarus twist.',
        ],
        controls: [
          'Mouse: operate valves, relays, CRT console, and hatches.',
          'F: portable cabin lamp.',
          'T / U: toggle infrared thermal visor.',
          'B: cabin overhead lighting.',
        ],
      },
    },
  },
  {
    id: 'refugio',
    num: '04',
    accent: '#7df264',
    accentRgb: '125, 242, 100',
    cover: '/covers/refugio.jpg',
    href: '/games/refugio/',
    storageKey: 'ultimo-refugio:v1',
    difficulty: 5,
    droneHz: 42,
    keywords: 'zombie cuarentena quarantine refugio refuge farmacia pharmacy ruido noise bengala flare verde green suero serum barricada barricade triaje triage laboratorio lab centrifugadora centrifuge',
    i18n: {
      es: {
        title: 'Último Refugio',
        subtitle: 'Cuarentena · 3 salas',
        kicker: 'SALA 04 · CUARENTENA · 3 CÁMARAS',
        tagline: 'Apaga el ruido. No mires demasiado cerca a los cascos blancos.',
        synopsis:
          'Sobrevive desde la Farmacia Tapiada al Pasillo de Triaje y el Laboratorio Subterráneo Sector 04. Controla el medidor de ruido vivo, revela tiza con bengala verde, activa el señuelo acústico y calibra la centrifugadora.',
        specs: ['60 min+', '3 salas · 10 puzles', 'Ruido vivo & Bengala', 'Audio realista 3D'],
        mechanics: [
          'Farmacia Tapiada: ruido dinámico, bengala verde, suero y barricada.',
          'Pasillo de Triaje: cuadro de fusibles, señuelo acústico y persiana blindada.',
          'Laboratorio Sector 04: microscopio fosforescente y centrifugadora bio-segura.',
          'Mamparo final de doble llave con la revelación de Paciente Cero.',
        ],
        controls: [
          'Ratón: mezclar reactivos, operar fusibles, centrifugadora y mamparo.',
          'B / G: encender o apagar el generador diésel (luz vs. ruido).',
          'F: linterna de dinamo silenciosa.',
          'Q / V / U: activar la bengala química verde.',
        ],
      },
      en: {
        title: 'Last Refuge',
        subtitle: 'Quarantine · 3 rooms',
        kicker: 'ROOM 04 · QUARANTINE · 3 CHAMBERS',
        tagline: 'Kill the noise. Do not look too closely at the white helmets.',
        synopsis:
          'Survive from the Boarded Pharmacy through the Triage Corridor into Underground Bio-Lab Sector 04. Manage the live noise meter, reveal chalk with a green flare, trigger the decoy, and calibrate the centrifuge.',
        specs: ['60 min+', '3 rooms · 10 puzzles', 'Live Noise & Flare', 'Realistic 3D Audio'],
        mechanics: [
          'Boarded Pharmacy: dynamic noise, green flare, serum mix, and barricade.',
          'Triage Corridor: fuse box, acoustic decoy, and armored shutter.',
          'Bio-Lab Sector 04: phosphor microscope and biosafe centrifuge.',
          'Dual-key bulkhead unveiling the Patient Zero revelation.',
        ],
        controls: [
          'Mouse: mix reagents, flip fuses, spin centrifuge, and unlock bulkhead.',
          'B / G: toggle diesel generator (light vs. noise).',
          'F: silent dynamo flashlight.',
          'Q / V / U: ignite the green chemical flare.',
        ],
      },
    },
  },
  {
    id: 'nitrato',
    num: '05',
    accent: '#c8376b',
    accentRgb: '200, 55, 107',
    cover: '/covers/nitrato.jpg',
    href: '/games/nitrato/',
    storageKey: 'nitrato-plata-89:v1',
    difficulty: 5,
    droneHz: 43.65,
    keywords: 'berlin 1989 stasi nitrato silver foto photo cmy cian magenta ambar amber celuloide microfilm muro wall espia spy lina werner',
    i18n: {
      es: {
        title: 'Nitrato de Plata: El Revelado Final',
        subtitle: 'Berlín Oriental, 1989 · 3 salas',
        kicker: 'SALA 05 · THRILLER DE ESPIONAJE · 3 CÁMARAS',
        tagline: 'Cada fotograma que revelas incrimina a la única persona que amas.',
        synopsis:
          'Despierta en la bóveda de microfilms de la Stasi mientras cae el Muro. Usa filtros ópticos Cian, Magenta y Ámbar sobre tiras de 35 mm, reconstruye el collage de 1974 y elige entre quemar el carrete o emitirlo.',
        specs: ['60 min+', '3 salas · 9 puzles', 'Filtros CMY 35 mm', '2 finales morales'],
        mechanics: [
          'Sala de Proyección: ampliadora anamórfica, secuencia de contacto y plano dual CMY.',
          'Archivo de Microfilms: mosaico superpuesto, asimetría del café y rejilla perforada.',
          'Guillotina e Incineradora: collage panorámico y báscula de bobinas.',
          'Relé final con giro de 1974 y dos finales jugables (Horno / Antena).',
        ],
        controls: [
          'Ratón: explorar estaciones, proyectores, mesas de luz y relés.',
          '1–4 / C / M / A: alternar filtro óptico (Blanco, Cian, Magenta, Ámbar).',
          'ES / EN: cambiar idioma y narración en vivo.',
        ],
      },
      en: {
        title: 'Silver Nitrate: The Final Exposure',
        subtitle: 'East Berlin, 1989 · 3 rooms',
        kicker: 'ROOM 05 · ESPIONAGE THRILLER · 3 CHAMBERS',
        tagline: 'Every frame you develop incriminates the only person you love.',
        synopsis:
          'Wake inside a secret Stasi microfilm vault as the Wall falls. Shift Cyan, Magenta, and Amber optical filters over 35 mm strips, rebuild the 1974 collage, and choose to burn the reel or broadcast it.',
        specs: ['60 min+', '3 rooms · 9 puzzles', '35 mm CMY Filters', '2 moral endings'],
        mechanics: [
          'Projection Room: anamorphic enlarger, contact strip, and dual-filter lock.',
          'Microfilm Archive: city overlay mosaic, café asymmetry, and stamp stencil.',
          'Guillotine & Incinerator: panoramic collage and canister counterweight scale.',
          'Final relay unveiling the 1974 twist with two endings (Burn / Broadcast).',
        ],
        controls: [
          'Mouse: inspect stations, enlarger, light table, and relays.',
          '1–4 / C / M / A: switch optical filter (Neutral, Cyan, Magenta, Amber).',
          'ES / EN: toggle language and narration live.',
        ],
      },
    },
  },
  {
    id: 'presion',
    num: '06',
    accent: '#00f5d4',
    accentRgb: '0, 245, 212',
    cover: '/covers/presion.jpg',
    href: '/games/presion/',
    storageKey: 'presion-cero:v1',
    difficulty: 5,
    droneHz: 36.71,
    keywords: 'fosa marianas trench submarino abyssal sonar acheron agua water presion pressure bio bioluminiscencia tomas reyes laser lastre',
    i18n: {
      es: {
        title: 'Presión Cero: El Canto de la Fosa',
        subtitle: 'Fosa de las Marianas · 3 salas',
        kicker: 'SALA 06 · HORROR ABISAL · 3 CÁMARAS',
        tagline: 'A 11 kilómetros bajo el mar, cada pulso devuelve una respiración humana.',
        synopsis:
          'Desciende a la estación minera Acheron a −11.000 m. Emite pulsos de sónar acústico (LOW/MID/HIGH), refracta haces láser en tanques de lastre y descubre qué es en realidad el tinnitus que te persigue.',
        specs: ['60 min+', '3 salas · 9 puzles', 'Sónar acústico 3D', '2 finales morales'],
        mechanics: [
          'Observación: armónicos de casco, escotilla de doble cristal y 7.ª silueta bajo sónar.',
          'Lastre y Presión: refracción láser en agua, eco invertido y firmas de traje.',
          'Núcleo Abisal: sinfonía bioluminiscente y anillos de caja negra.',
          'Palancas gemelas finales: Ascenso (borrado) o Presión Cero.',
        ],
        controls: [
          'Espacio / Q: emitir pulso de sónar acústico.',
          '1 / 2 / 3: cambiar frecuencia (LOW / MID / HIGH).',
          'Ratón: válvulas, lastre, retículas y consola abisal.',
        ],
      },
      en: {
        title: 'Zero Pressure: The Hadal Dirge',
        subtitle: 'Mariana Trench · 3 rooms',
        kicker: 'ROOM 06 · ABYSSAL HORROR · 3 CHAMBERS',
        tagline: 'Eleven kilometers down, every sonar echo breathes back like a human lung.',
        synopsis:
          'Descend into mining station Acheron at −11,000 m. Fire acoustic sonar pulses (LOW/MID/HIGH), refract lasers through ballast water, and uncover the truth behind your relentless tinnitus.',
        specs: ['60 min+', '3 rooms · 9 puzzles', '3D Acoustic Sonar', '2 moral endings'],
        mechanics: [
          'Observation: hull harmonics, double-glass parallax, and sonar 7th silhouette.',
          'Ballast & Pressure: water laser refraction, inverted echo, and suit signatures.',
          'Abyssal Core: bioluminescent symphony and black-box memory rings.',
          'Twin floodgate levers: Ascent (memory wipe) or Zero Pressure.',
        ],
        controls: [
          'Space / Q: emit acoustic sonar pulse.',
          '1 / 2 / 3: switch harmonic frequency (LOW / MID / HIGH).',
          'Mouse: valves, ballast tanks, reticles, and core console.',
        ],
      },
    },
  },
  {
    id: 'kintsugi',
    num: '07',
    accent: '#f2b938',
    accentRgb: '242, 185, 56',
    cover: '/covers/kintsugi.jpg',
    href: '/games/kintsugi/',
    storageKey: 'protocolo-kintsugi:v1',
    difficulty: 5,
    droneHz: 55,
    keywords: 'kioto kyoto japon japan kintsugi oro gold sinto shinto zen espejo mirror sombra shadow wireframe aoi kenji shoji cerezo sakura',
    i18n: {
      es: {
        title: 'Protocolo Kintsugi: Sombras de Kioto',
        subtitle: 'Kioto, 2145 · 3 salas',
        kicker: 'SALA 07 · CIBER-ESPIRITUALISMO · 3 CÁMARAS',
        tagline: 'Cada cicatriz que reparas en oro revela que quien sobra en esta familia no es él.',
        synopsis:
          'Entra en el santuario digital de tu abuelo Kenji antes de que el Estado lo recicle. Gira el farol para fusionar sombras rotas, alterna entre luz de vela y malla wireframe, y enfrenta a tu «yo» real.',
        specs: ['60 min+', '3 salas · 9 puzles', 'Sombras & Wireframe', '2 finales morales'],
        mechanics: [
          'Jardín Seco: rastrillado anamórfico, grullas proyectadas y paneles shoji invertidos.',
          'Casa de Té: vapor térmico sobre espejo de obsidiana y rollos sintéticos.',
          'Altar del Oro Líquido: vasija kintsugi y sello en espacio negativo de sakura.',
          'Consola final: Iteración #04 — Entregar la clave o Sellar en Oro.',
        ],
        controls: [
          'W / L: alternar Luz de Vela / Malla Wireframe.',
          'Ratón: girar farol, mover piedras, calentar cuencos y unir cerámica.',
          'ES / EN: cambiar idioma y narración en vivo.',
        ],
      },
      en: {
        title: 'Kintsugi Protocol: Shadows of Kyoto',
        subtitle: 'Kyoto, 2145 · 3 rooms',
        kicker: 'ROOM 07 · CYBER-SPIRITUALISM · 3 CHAMBERS',
        tagline: 'Every scar you mend in gold proves the intruder in this family is not him.',
        synopsis:
          'Step inside your grandfather Kenji’s digital shrine before the State recycles it. Rotate the floor lantern to fuse broken shadows, toggle candle light against server wireframe, and confront your real self.',
        specs: ['60 min+', '3 rooms · 9 puzzles', 'Shadows & Wireframe', '2 moral endings'],
        mechanics: [
          'Dry Garden: anamorphic raking, projected crane, and mirrored shoji panels.',
          'Tea House: heated bowls in an obsidian mirror and synthetic injected scrolls.',
          'Altar of Liquid Gold: kintsugi vessel and sakura negative-space seal.',
          'Final console: Iteration #04 — Surrender the Key or Seal in Gold.',
        ],
        controls: [
          'W / L: toggle Candlelight / Wireframe mesh.',
          'Mouse: rotate lantern, align stones, steam bowls, and mend ceramic.',
          'ES / EN: toggle language and narration live.',
        ],
      },
    },
  },
  {
    id: 'requiem',
    num: '08',
    accent: '#5c8fa8',
    accentRgb: '92, 143, 168',
    cover: '/covers/requiem.jpg',
    href: '/games/requiem/',
    storageKey: 'requiem-cristal:v1',
    difficulty: 5,
    droneHz: 49,
    keywords: 'catedral cathedral presa dam agua water organo organ roseton rose glass valemont henrik cristal vapor steam gótico gothic',
    i18n: {
      es: {
        title: 'Réquiem de Cristal: La Catedral Inundada',
        subtitle: 'Presa Valemont, 1920 · 3 salas',
        kicker: 'SALA 08 · MISTERIO BRUTALISTA · 3 CÁMARAS',
        tagline: 'Diseñaste la presa que sepultó una ciudad. Ahora el rosetón exige su juicio.',
        synopsis:
          'Explora una catedral gótica atrapada dentro de una colosal presa de hormigón. Sube o baja el agua dinámica, refracta haces de vitral sobre el altar y toca el órgano de vapor para elegir si exponer tu crimen.',
        specs: ['60 min+', '3 salas · 9 puzles', 'Agua viva & Órgano', '2 finales morales'],
        mechanics: [
          'Baptisterio: columnas de nivel, desvío de tuberías y esclusa de marea baja.',
          'Nave Cáustica: refracción del rosetón, coro de sombras y vitrales gemelos.',
          'Gran Órgano: mangueras de vapor y acordes hidráulicos reales.',
          'Compuerta de Valemont: Drenar y Emerger o Sobrecargar la Presa.',
        ],
        controls: [
          'Ratón: regular válvulas, agua (LOW/MID/HIGH), prismas y teclas del órgano.',
          'Compuerta del rosetón: alternar seco / refractado.',
          'ES / EN: cambiar idioma y narración en vivo.',
        ],
      },
      en: {
        title: 'Glass Requiem: The Sunken Cathedral',
        subtitle: 'Valemont Dam, 1920 · 3 rooms',
        kicker: 'ROOM 08 · BRUTALIST MYSTERY · 3 CHAMBERS',
        tagline: 'You designed the dam that drowned a city. Now the rose window demands its trial.',
        synopsis:
          'Explore a gothic cathedral entombed inside a massive concrete dam. Raise or drain live water, refract stained-glass sunlight onto the altar, and play the steam organ to decide whether to expose your crime.',
        specs: ['60 min+', '3 rooms · 9 puzzles', 'Live Water & Organ', '2 moral endings'],
        mechanics: [
          'Baptistery: level columns, diversion pipes, and low-tide bronze sluice.',
          'Caustic Nave: refracted rose beam, choir silhouettes, and twin windows.',
          'Grand Organ: steam hose coupling and live hydraulic pipe chords.',
          'Valemont Gate: Drain and Surface or Overload the Dam.',
        ],
        controls: [
          'Mouse: operate valves, water level (LOW/MID/HIGH), prisms, and organ stops.',
          'Rose gate: toggle dry / refracted sunlight.',
          'ES / EN: toggle language and narration live.',
        ],
      },
    },
  },
];

const COPY = {
  es: {
    title: 'Cámaras 3D — Room Zero Escape',
    brandTitle: 'Room Zero',
    brandSub: '8 salas 3D online · ES / EN',
    backHome: '‹ Inicio',
    to2d: 'Expedientes 2D →',
    filters: ['Todas', 'En curso', 'Completadas'],
    cmdBtn: 'Salas',
    resetBtn: 'Reiniciar',
    diffLabel: 'Dificultad',
    playNew: 'Entrar en la sala',
    playCont: 'Continuar partida',
    playDone: 'Volver a jugar',
    dossierBtn: 'Expediente',
    dockLabel: 'Selecciona tu experiencia',
    dockKbd: '← / → explorar · 1–8 saltar · Enter entrar · ⌘K buscar · M audio',
    emptyFilter: 'No hay salas en esta categoría todavía. Cambia a «Todas» para explorar las 8 experiencias.',
    mechTitle: 'Mecánicas y herramientas',
    ctrlTitle: 'Controles clave',
    cmdPlaceholder: 'Buscar sala, temática o acción...',
    cmdEmpty: 'Sin resultados. Prueba con otra sala o palabra clave.',
    resetKicker: 'Confirmar acción',
    resetTitle: '¿Reiniciar las 8 salas?',
    resetDesc: 'Se borrarán las partidas guardadas, tiempos y pistas desbloqueadas de las 8 salas 3D de Room Zero.',
    resetCancel: 'Cancelar',
    resetConfirm: 'Borrar progreso',
    openingRoom: (n) => `Abriendo Sala ${n}`,
    statusNew: 'Sin iniciar',
    statusDone: 'Completada',
    statusProg: (s) => `En curso · ${s}`,
    detailNew: '3 salas · Objetivo: 60 min',
    detailDone: (t, h) => `Completada en ${t} · ${h} pistas`,
    detailProg: (s, t, h) => `${s} (${t}) · ${h} pistas`,
    roomWord: 'Sala',
    cmdHome: 'Volver a la página de inicio',
    cmdHomeSub: 'Presentación de Room Zero',
    cmdHomeTag: 'Inicio',
    cmdDossier: 'Ver expediente de la sala actual',
    cmdDossierTag: 'Info',
    cmdAudioOff: 'Silenciar atmósfera sonora',
    cmdAudioOn: 'Activar atmósfera sonora',
    cmdAudioSub: 'Atajo: M',
    cmdAudioTag: 'Audio',
    cmdReset: 'Reiniciar progreso guardado',
    cmdResetSub: 'Borra partidas de las 8 salas',
    cmdResetTag: 'Sistema',
    ariaSideRail: 'Salto rápido a salas',
    titleBrand: 'Volver a la página de inicio',
    titleBackHome: 'Volver a la página de presentación',
    titleTo2d: 'Explorar la colección de Expedientes 2D',
    ariaFilters: 'Filtrar salas',
    titleCmdBtn: 'Buscador rápido (Ctrl+K o /)',
    ariaCmdBtn: 'Buscador rápido de salas',
    titleAudioBtn: 'Silenciar/activar atmósfera sonora (M)',
    ariaAudioOn: 'Silenciar atmósfera sonora',
    ariaAudioOff: 'Activar atmósfera sonora',
    titleGlobalProgress: 'Progreso total del catálogo',
    titleResetBtn: 'Reiniciar el progreso guardado de las 8 salas',
    titleDiff: 'Nivel de dificultad',
    ariaStepNav: 'Cambiar sala',
    ariaPrevRoom: 'Sala anterior',
    ariaNextRoom: 'Siguiente sala',
    ariaSelectorDock: 'Seleccionar escape room',
    ariaCloseDossier: 'Cerrar expediente',
    ariaCmdDialog: 'Buscador rápido de salas',
  },
  en: {
    title: '3D Chambers — Room Zero Escape',
    brandTitle: 'Room Zero',
    brandSub: '8 3D rooms online · ES / EN',
    backHome: '‹ Home',
    to2d: '2D Cases →',
    filters: ['All', 'In progress', 'Completed'],
    cmdBtn: 'Rooms',
    resetBtn: 'Reset',
    diffLabel: 'Difficulty',
    playNew: 'Enter room',
    playCont: 'Resume game',
    playDone: 'Play again',
    dossierBtn: 'Dossier',
    dockLabel: 'Choose your experience',
    dockKbd: '← / → browse · 1–8 jump · Enter launch · ⌘K search · M audio',
    emptyFilter: 'No rooms match this filter yet. Switch to “All” to explore all 8 experiences.',
    mechTitle: 'Mechanics & tools',
    ctrlTitle: 'Key controls',
    cmdPlaceholder: 'Search room, theme, or action...',
    cmdEmpty: 'No matching rooms or actions. Try another keyword.',
    resetKicker: 'Confirm action',
    resetTitle: 'Reset all 8 rooms?',
    resetDesc: 'Saved games, timers, and unlocked hints for all 8 Room Zero 3D rooms will be cleared.',
    resetCancel: 'Cancel',
    resetConfirm: 'Erase progress',
    openingRoom: (n) => `Opening Room ${n}`,
    statusNew: 'Not started',
    statusDone: 'Completed',
    statusProg: (s) => `In progress · ${s}`,
    detailNew: '3 rooms · Target: 60 min',
    detailDone: (t, h) => `Completed in ${t} · ${h} hints`,
    detailProg: (s, t, h) => `${s} (${t}) · ${h} hints`,
    roomWord: 'Room',
    cmdHome: 'Back to landing page',
    cmdHomeSub: 'Room Zero overview',
    cmdHomeTag: 'Home',
    cmdDossier: 'View current room dossier',
    cmdDossierTag: 'Info',
    cmdAudioOff: 'Mute ambient audio',
    cmdAudioOn: 'Enable ambient audio',
    cmdAudioSub: 'Shortcut: M',
    cmdAudioTag: 'Audio',
    cmdReset: 'Reset saved progress',
    cmdResetSub: 'Clears saves for all 8 rooms',
    cmdResetTag: 'System',
    ariaSideRail: 'Quick jump to rooms',
    titleBrand: 'Return to landing page',
    titleBackHome: 'Return to overview page',
    titleTo2d: 'Explore the 2D Cases collection',
    ariaFilters: 'Filter rooms',
    titleCmdBtn: 'Quick search (Ctrl+K or /)',
    ariaCmdBtn: 'Quick room search',
    titleAudioBtn: 'Mute/unmute ambient audio (M)',
    ariaAudioOn: 'Mute ambient audio',
    ariaAudioOff: 'Enable ambient audio',
    titleGlobalProgress: 'Overall catalog progress',
    titleResetBtn: 'Reset saved progress for all 8 rooms',
    titleDiff: 'Difficulty level',
    ariaStepNav: 'Switch room',
    ariaPrevRoom: 'Previous room',
    ariaNextRoom: 'Next room',
    ariaSelectorDock: 'Select escape room',
    ariaCloseDossier: 'Close dossier',
    ariaCmdDialog: 'Quick room search',
  },
};

function formatDuration(seconds) {
  const s = Math.max(0, Math.floor(seconds || 0));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

let currentLang = getLang();

function readRoomStatus(room, lang = currentLang) {
  const c = COPY[lang];
  try {
    const raw =
      window.localStorage.getItem(room.storageKey) ||
      (room.legacyStorageKey ? window.localStorage.getItem(room.legacyStorageKey) : null);
    if (!raw) return { kind: 'new', label: c.statusNew, detail: c.detailNew, elapsed: 0, hints: 0 };
    const data = JSON.parse(raw);
    const elapsed = Number(data.elapsedSeconds) || 0;
    const hints = data.unlockedHints
      ? Object.values(data.unlockedHints).reduce((a, b) => a + (Number(b) || 0), 0)
      : 0;
    if (data.room3Completed) {
      return {
        kind: 'done',
        label: c.statusDone,
        detail: c.detailDone(formatDuration(elapsed), hints),
        elapsed,
        hints,
      };
    }
    if (data.started || elapsed > 0) {
      const stage = data.room === 'room3' ? `${c.roomWord} 3` : data.room === 'room2' ? `${c.roomWord} 2` : `${c.roomWord} 1`;
      return {
        kind: 'progress',
        label: c.statusProg(stage),
        detail: c.detailProg(stage, formatDuration(elapsed), hints),
        elapsed,
        hints,
      };
    }
    return { kind: 'new', label: c.statusNew, detail: c.detailNew, elapsed: 0, hints: 0 };
  } catch {
    return { kind: 'new', label: c.statusNew, detail: c.detailNew, elapsed: 0, hints: 0 };
  }
}

let activeIdx = 0;
let activeFilter = 'all';
let frontBgIsA = true;
let lastCover = '';
let cachedAccentRgb = ROOMS[0].accentRgb;
let cmdFocusIdx = -1;

const stageBgA = document.getElementById('stageBgA');
const stageBgB = document.getElementById('stageBgB');
const cursorGlow = document.getElementById('cursorGlow');
const sideRail = document.getElementById('sideRail');
const heroContent = document.getElementById('heroContent');
const heroKicker = document.getElementById('heroKicker');
const heroStatus = document.getElementById('heroStatus');
const heroTitle = document.getElementById('heroTitle');
const heroTagline = document.getElementById('heroTagline');
const heroSynopsis = document.getElementById('heroSynopsis');
const heroSpecs = document.getElementById('heroSpecs');
const heroDiff = document.getElementById('heroDiff');
const diffBars = document.getElementById('diffBars');
const heroPlayBtn = document.getElementById('heroPlayBtn');
const heroPlayLabel = document.getElementById('heroPlayLabel');
const heroDossierBtn = document.getElementById('heroDossierBtn');
const prevRoomBtn = document.getElementById('prevRoomBtn');
const nextRoomBtn = document.getElementById('nextRoomBtn');
const stepReadout = document.getElementById('stepReadout');
const cardsGrid = document.getElementById('cardsGrid');
const emptyFilterMsg = document.getElementById('emptyFilterMsg');
const globalProgress = document.getElementById('globalProgress');
const progressRingFg = document.getElementById('progressRingFg');
const progressCount = document.getElementById('progressCount');
const cntAll = document.getElementById('cntAll');
const cntProg = document.getElementById('cntProg');
const cntDone = document.getElementById('cntDone');
const audioToggleBtn = document.getElementById('audioToggleBtn');
const audioIconOff = document.getElementById('audioIconOff');
const audioIconOn = document.getElementById('audioIconOn');
const cmdBtn = document.getElementById('cmdBtn');
const cmdModal = document.getElementById('cmdModal');
const cmdInput = document.getElementById('cmdInput');
const cmdList = document.getElementById('cmdList');
const resetAllBtn = document.getElementById('resetAllBtn');
const resetModal = document.getElementById('resetModal');
const resetCancelBtn = document.getElementById('resetCancelBtn');
const resetConfirmBtn = document.getElementById('resetConfirmBtn');
const dossierModal = document.getElementById('dossierModal');
const dossierImg = document.getElementById('dossierImg');
const dossierKicker = document.getElementById('dossierKicker');
const dossierStatus = document.getElementById('dossierStatus');
const dossierTitle = document.getElementById('dossierTitle');
const dossierDesc = document.getElementById('dossierDesc');
const dossierMechanics = document.getElementById('dossierMechanics');
const dossierControls = document.getElementById('dossierControls');
const dossierStats = document.getElementById('dossierStats');
const dossierPlayBtn = document.getElementById('dossierPlayBtn');
const dossierCloseBtn = document.getElementById('dossierCloseBtn');
const launchCurtain = document.getElementById('launchCurtain');
const curtainKicker = document.getElementById('curtainKicker');
const curtainTitle = document.getElementById('curtainTitle');

/* === FOCUS TRAP HELPER === */
const FOCUSABLE_SEL =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
const modalReturnFocus = new WeakMap();
let activeModalEl = null;

function getFocusable(container) {
  return Array.from(container.querySelectorAll(FOCUSABLE_SEL)).filter(
    (el) => !el.hidden && el.offsetParent !== null
  );
}

function openModalWithTrap(modal, initialFocusEl) {
  if (!modalReturnFocus.has(modal)) {
    modalReturnFocus.set(modal, document.activeElement);
  }
  modal.hidden = false;
  activeModalEl = modal;
  window.requestAnimationFrame(() => {
    const target = initialFocusEl || getFocusable(modal)[0];
    if (target && typeof target.focus === 'function') target.focus();
  });
}

function closeModalWithTrap(modal, { restoreFocus = true } = {}) {
  const prev = modalReturnFocus.get(modal);
  modalReturnFocus.delete(modal);
  modal.hidden = true;
  if (activeModalEl === modal) activeModalEl = null;
  if (restoreFocus && prev && typeof prev.focus === 'function' && document.contains(prev)) {
    prev.focus();
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab' || !activeModalEl || activeModalEl.hidden) return;
  const focusables = getFocusable(activeModalEl);
  if (focusables.length === 0) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey) {
    if (document.activeElement === first || !activeModalEl.contains(document.activeElement)) {
      e.preventDefault();
      last.focus();
    }
  } else if (document.activeElement === last || !activeModalEl.contains(document.activeElement)) {
    e.preventDefault();
    first.focus();
  }
});

function applyStaticCopy(lang) {
  currentLang = lang;
  const c = COPY[lang];
  document.documentElement.lang = lang;
  document.title = c.title;

  if (sideRail) sideRail.setAttribute('aria-label', c.ariaSideRail);
  const brandEl = document.querySelector('.brand');
  if (brandEl) brandEl.setAttribute('title', c.titleBrand);

  const bt = document.querySelector('.brand-title');
  if (bt) bt.textContent = c.brandTitle;
  const bs = document.querySelector('.brand-sub');
  if (bs) bs.innerHTML = `<span class="live-dot"></span> ${c.brandSub}`;

  const topLinks = document.querySelectorAll('.topbar-links a.ghost-btn');
  if (topLinks[0]) {
    topLinks[0].textContent = c.backHome;
    topLinks[0].setAttribute('title', c.titleBackHome);
  }
  if (topLinks[1]) {
    topLinks[1].textContent = c.to2d;
    topLinks[1].setAttribute('title', c.titleTo2d);
  }

  const topCenter = document.querySelector('.topbar-center');
  if (topCenter) topCenter.setAttribute('aria-label', c.ariaFilters);

  document.querySelectorAll('.nav-pill[data-filter]').forEach((pill, i) => {
    const cnt = pill.querySelector('.pill-count');
    if (c.filters[i]) {
      pill.textContent = `${c.filters[i]} `;
      if (cnt) pill.appendChild(cnt);
    }
  });

  const cmdSpan = cmdBtn?.querySelector('.hide-sm');
  if (cmdSpan) cmdSpan.textContent = c.cmdBtn;
  if (cmdBtn) {
    cmdBtn.setAttribute('title', c.titleCmdBtn);
    cmdBtn.setAttribute('aria-label', c.ariaCmdBtn);
  }
  if (audioToggleBtn) {
    audioToggleBtn.setAttribute('title', c.titleAudioBtn);
  }
  if (globalProgress) globalProgress.setAttribute('title', c.titleGlobalProgress);
  if (resetAllBtn) {
    resetAllBtn.textContent = c.resetBtn;
    resetAllBtn.setAttribute('title', c.titleResetBtn);
  }
  if (heroDiff) heroDiff.setAttribute('title', c.titleDiff);
  const diffLbl = document.querySelector('.diff-label');
  if (diffLbl) diffLbl.textContent = c.diffLabel;
  const dosSpan = heroDossierBtn?.querySelector('span');
  if (dosSpan) dosSpan.textContent = c.dossierBtn;

  const stepNav = document.querySelector('.hero-step-nav');
  if (stepNav) stepNav.setAttribute('aria-label', c.ariaStepNav);
  if (prevRoomBtn) prevRoomBtn.setAttribute('aria-label', c.ariaPrevRoom);
  if (nextRoomBtn) nextRoomBtn.setAttribute('aria-label', c.ariaNextRoom);

  const selectorDock = document.querySelector('.selector-dock');
  if (selectorDock) selectorDock.setAttribute('aria-label', c.ariaSelectorDock);

  const dockLbl = document.getElementById('dockLabel');
  if (dockLbl) dockLbl.textContent = c.dockLabel;
  const dockKbd = document.querySelector('.dock-kbd');
  if (dockKbd) dockKbd.textContent = c.dockKbd;
  if (emptyFilterMsg) emptyFilterMsg.textContent = c.emptyFilter;

  if (dossierCloseBtn) dossierCloseBtn.setAttribute('aria-label', c.ariaCloseDossier);
  const cmdCard = document.querySelector('.cmd-card');
  if (cmdCard) cmdCard.setAttribute('aria-label', c.ariaCmdDialog);

  const modalHeads = document.querySelectorAll('.modal-box h3');
  if (modalHeads[0]) modalHeads[0].textContent = c.mechTitle;
  if (modalHeads[1]) modalHeads[1].textContent = c.ctrlTitle;
  if (cmdInput) cmdInput.placeholder = c.cmdPlaceholder;

  const rk = resetModal?.querySelector('.hero-kicker');
  if (rk) rk.textContent = c.resetKicker;
  const rt = document.getElementById('resetTitle');
  if (rt) rt.textContent = c.resetTitle;
  const rd = resetModal?.querySelector('.confirm-desc');
  if (rd) rd.textContent = c.resetDesc;
  if (resetCancelBtn) resetCancelBtn.textContent = c.resetCancel;
  if (resetConfirmBtn) resetConfirmBtn.textContent = c.resetConfirm;

  syncAudioUi(audioEngine.enabled);
  updateGlobalProgress();
  renderSideRail();
  renderCards();
  selectRoom(activeIdx, false);
  if (!dossierModal.hidden) openDossier(ROOMS[activeIdx], false);
  if (!cmdModal.hidden) renderCmdList(cmdInput.value);
}

function updateGlobalProgress() {
  let completed = 0;
  let inProgress = 0;
  for (const r of ROOMS) {
    const kind = readRoomStatus(r).kind;
    if (kind === 'done') completed += 1;
    else if (kind === 'progress') inProgress += 1;
  }
  const circ = 69.115;
  progressRingFg.style.strokeDashoffset = String(circ * (1 - completed / ROOMS.length));
  progressCount.textContent = `${completed}/${ROOMS.length}`;
  cntAll.textContent = String(ROOMS.length);
  cntProg.textContent = String(inProgress);
  cntDone.textContent = String(completed);
}

function applyAccent(room) {
  cachedAccentRgb = room.accentRgb;
  document.documentElement.style.setProperty('--accent', room.accent);
  document.documentElement.style.setProperty('--accent-rgb', room.accentRgb);
}

function crossfadeBackdrop(coverUrl) {
  if (lastCover === coverUrl) return;
  lastCover = coverUrl;
  const incoming = frontBgIsA ? stageBgB : stageBgA;
  const outgoing = frontBgIsA ? stageBgA : stageBgB;
  incoming.style.backgroundImage = `url('${coverUrl}')`;
  incoming.classList.add('is-active');
  outgoing.classList.remove('is-active');
  frontBgIsA = !frontBgIsA;
}

function renderSideRail() {
  sideRail.innerHTML = '';
  ROOMS.forEach((room, idx) => {
    const t = room.i18n[currentLang];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `rail-dot${idx === activeIdx ? ' is-active' : ''}`;
    btn.style.setProperty('--dot-rgb', room.accentRgb);
    btn.setAttribute('aria-label', `${t.title}`);
    btn.innerHTML = `<span>${room.num}</span><span class="rail-bar"></span>`;
    btn.addEventListener('click', () => selectRoom(idx));
    sideRail.appendChild(btn);
  });
}

function renderCards() {
  cardsGrid.innerHTML = '';
  let matches = 0;
  let firstVisibleIdx = -1;
  let activeIsVisible = false;

  ROOMS.forEach((room, idx) => {
    const t = room.i18n[currentLang];
    const st = readRoomStatus(room);
    const visible =
      activeFilter === 'all' ||
      (activeFilter === 'progress' && st.kind === 'progress') ||
      (activeFilter === 'done' && st.kind === 'done');
    if (!visible) return;

    matches += 1;
    if (firstVisibleIdx === -1) firstVisibleIdx = idx;
    if (idx === activeIdx) activeIsVisible = true;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.roomIdx = String(idx);
    btn.className = `room-card${idx === activeIdx ? ' is-active' : ''}`;
    btn.style.setProperty('--card-rgb', room.accentRgb);
    btn.setAttribute('aria-pressed', String(idx === activeIdx));

    const badgeClass = st.kind === 'done' ? ' is-done' : st.kind === 'progress' ? ' is-progress' : '';
    btn.innerHTML = `
      <div class="card-thumb">
        <img src="${room.cover}" alt="${t.title}" loading="eager" />
        <span class="card-num">${room.num}</span>
        <span class="card-badge${badgeClass}">${st.label}</span>
      </div>
      <div class="card-info">
        <span class="card-title">${t.title}</span>
        <span class="card-sub">${t.subtitle}</span>
      </div>
      <div class="card-accent-bar"></div>
    `;

    btn.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = btn.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 7;
      const ry = (px - 0.5) * 9;
      btn.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      btn.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      btn.style.transform = `translateY(-4px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });

    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });

    btn.addEventListener('pointercancel', () => {
      btn.style.transform = '';
    });

    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && activeIdx !== idx) selectRoom(idx);
    });

    btn.addEventListener('click', () => {
      if (activeIdx === idx) launchRoom(room);
      else selectRoom(idx);
    });

    cardsGrid.appendChild(btn);
  });

  cardsGrid.hidden = matches === 0;
  emptyFilterMsg.hidden = matches > 0;

  if (matches > 0 && !activeIsVisible && firstVisibleIdx !== -1) {
    selectRoom(firstVisibleIdx, false);
  }
}

function selectRoom(idx, animate = true) {
  const prev = activeIdx;
  activeIdx = (idx + ROOMS.length) % ROOMS.length;
  const room = ROOMS[activeIdx];
  const t = room.i18n[currentLang];
  const c = COPY[currentLang];
  const st = readRoomStatus(room);

  if (prev !== activeIdx) audioEngine.playRoomSelect(room.id);
  else audioEngine.setRoom(room.id);

  applyAccent(room);
  crossfadeBackdrop(room.cover);

  heroKicker.textContent = t.kicker;
  heroTitle.textContent = t.title;
  heroTagline.textContent = t.tagline;
  heroSynopsis.textContent = t.synopsis;
  stepReadout.textContent = `${room.num} / ${String(ROOMS.length).padStart(2, '0')}`;

  heroStatus.textContent = st.label;
  heroStatus.className = `status-pill${st.kind === 'done' ? ' is-done' : st.kind === 'progress' ? ' is-progress' : ''}`;

  heroSpecs.innerHTML = t.specs.map((s) => `<span class="spec-chip">${s}</span>`).join('');
  diffBars.innerHTML = Array.from({ length: 5 }, (_, i) =>
    `<span class="diff-bar${i < room.difficulty ? ' is-on' : ''}"></span>`
  ).join('');

  heroPlayBtn.href = room.href;
  heroPlayLabel.textContent = st.kind === 'progress' ? c.playCont : st.kind === 'done' ? c.playDone : c.playNew;

  if (animate) {
    heroContent.style.animation = 'none';
    void heroContent.offsetWidth;
    heroContent.style.animation = '';
  }

  cardsGrid.querySelectorAll('.room-card').forEach((el) => {
    const isAct = Number(el.dataset.roomIdx) === activeIdx;
    el.classList.toggle('is-active', isAct);
    el.setAttribute('aria-pressed', String(isAct));
  });
  sideRail.querySelectorAll('.rail-dot').forEach((el, i) => {
    el.classList.toggle('is-active', i === activeIdx);
  });
}

function openDossier(room, playSound = true) {
  if (playSound) audioEngine.playOpen();
  const t = room.i18n[currentLang];
  const c = COPY[currentLang];
  const st = readRoomStatus(room);
  dossierImg.style.backgroundImage = `url('${room.cover}')`;
  dossierKicker.textContent = t.kicker;
  dossierTitle.textContent = t.title;
  dossierDesc.textContent = t.synopsis;
  dossierStatus.textContent = st.label;
  dossierStatus.className = `status-pill${st.kind === 'done' ? ' is-done' : st.kind === 'progress' ? ' is-progress' : ''}`;
  dossierMechanics.innerHTML = t.mechanics.map((m) => `<li>${m}</li>`).join('');
  dossierControls.innerHTML = t.controls.map((ctrl) => `<li>${ctrl}</li>`).join('');
  dossierStats.textContent = st.detail;
  dossierPlayBtn.href = room.href;
  const dosPlaySpan = dossierPlayBtn.querySelector('span');
  if (dosPlaySpan) {
    dosPlaySpan.textContent = st.kind === 'progress' ? c.playCont : st.kind === 'done' ? c.playDone : c.playNew;
  }
  if (dossierModal.hidden) {
    openModalWithTrap(dossierModal, dossierCloseBtn);
  }
}

function closeDossier() {
  closeModalWithTrap(dossierModal);
}

function openCmd() {
  audioEngine.playOpen();
  cmdInput.value = '';
  renderCmdList('');
  openModalWithTrap(cmdModal, cmdInput);
}

function closeCmd(opts) {
  closeModalWithTrap(cmdModal, opts);
}

function openResetModal() {
  openModalWithTrap(resetModal, resetCancelBtn);
}

function closeResetModal() {
  closeModalWithTrap(resetModal);
}

function updateCmdFocus(nextIdx) {
  const items = Array.from(cmdList.querySelectorAll('.cmd-item'));
  if (items.length === 0) {
    cmdFocusIdx = -1;
    return;
  }
  cmdFocusIdx = ((nextIdx % items.length) + items.length) % items.length;
  items.forEach((el, i) => {
    const on = i === cmdFocusIdx;
    el.classList.toggle('is-focused', on);
    if (on) el.scrollIntoView({ block: 'nearest' });
  });
}

function renderCmdList(query) {
  const q = query.trim().toLowerCase();
  const c = COPY[currentLang];
  cmdList.innerHTML = '';

  const roomMatches = ROOMS.filter((r) => {
    const t = r.i18n[currentLang];
    return !q || `${t.title} ${t.subtitle} ${r.keywords}`.toLowerCase().includes(q);
  });

  const actions = [
    { label: c.cmdHome, sub: c.cmdHomeSub, tag: c.cmdHomeTag, run: () => { window.location.href = '/'; } },
    { label: c.cmdDossier, sub: ROOMS[activeIdx].i18n[currentLang].title, tag: c.cmdDossierTag, run: () => openDossier(ROOMS[activeIdx]), opensModal: true },
    { label: audioEngine.enabled ? c.cmdAudioOff : c.cmdAudioOn, sub: c.cmdAudioSub, tag: c.cmdAudioTag, run: toggleAudio },
    { label: c.cmdReset, sub: c.cmdResetSub, tag: c.cmdResetTag, run: () => openResetModal(), opensModal: true },
  ].filter((a) => !q || `${a.label} ${a.sub}`.toLowerCase().includes(q));

  if (roomMatches.length === 0 && actions.length === 0) {
    cmdFocusIdx = -1;
    const emptyEl = document.createElement('div');
    emptyEl.className = 'cmd-empty';
    emptyEl.textContent = c.cmdEmpty;
    cmdList.appendChild(emptyEl);
    return;
  }

  let itemIndex = 0;

  for (const room of roomMatches) {
    const t = room.i18n[currentLang];
    const st = readRoomStatus(room);
    const thisIdx = itemIndex;
    itemIndex += 1;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cmd-item';
    btn.innerHTML = `
      <div class="cmd-item-main">
        <span class="cmd-item-title">${room.num} · ${t.title}</span>
        <span class="cmd-item-sub">${t.subtitle}</span>
      </div>
      <span class="cmd-tag">${st.label}</span>
    `;
    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') updateCmdFocus(thisIdx);
    });
    btn.addEventListener('click', () => {
      closeCmd({ restoreFocus: false });
      launchRoom(room);
    });
    cmdList.appendChild(btn);
  }

  for (const act of actions) {
    const thisIdx = itemIndex;
    itemIndex += 1;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cmd-item';
    btn.innerHTML = `
      <div class="cmd-item-main">
        <span class="cmd-item-title">${act.label}</span>
        <span class="cmd-item-sub">${act.sub}</span>
      </div>
      <span class="cmd-tag">${act.tag}</span>
    `;
    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') updateCmdFocus(thisIdx);
    });
    btn.addEventListener('click', () => {
      closeCmd({ restoreFocus: !act.opensModal });
      act.run();
    });
    cmdList.appendChild(btn);
  }

  updateCmdFocus(0);
}

function syncAudioUi(on) {
  const c = COPY[currentLang];
  audioToggleBtn.setAttribute('aria-pressed', String(on));
  audioToggleBtn.setAttribute('aria-label', on ? c.ariaAudioOn : c.ariaAudioOff);
  audioToggleBtn.classList.toggle('is-active', on);
  audioIconOff.hidden = on;
  audioIconOn.hidden = !on;
}

audioEngine.subscribe(syncAudioUi);

function toggleAudio() {
  const on = audioEngine.toggle(ROOMS[activeIdx].id);
  syncAudioUi(on);
}

mountLangLever(document.getElementById('langLeverSlot'), {
  onSwitch: () => audioEngine.playOpen?.(),
});

function launchRoom(room) {
  audioEngine.playLaunch();
  curtainKicker.textContent = COPY[currentLang].openingRoom(room.num);
  curtainTitle.textContent = room.i18n[currentLang].title;
  launchCurtain.classList.add('is-visible');
  window.setTimeout(() => {
    window.location.href = room.href;
  }, 280);
}

heroPlayBtn.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  launchRoom(ROOMS[activeIdx]);
});
dossierPlayBtn.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  launchRoom(ROOMS[activeIdx]);
});
heroDossierBtn.addEventListener('click', () => openDossier(ROOMS[activeIdx]));
prevRoomBtn.addEventListener('click', () => selectRoom(activeIdx - 1));
nextRoomBtn.addEventListener('click', () => selectRoom(activeIdx + 1));
dossierCloseBtn.addEventListener('click', closeDossier);
dossierModal.addEventListener('click', (e) => { if (e.target === dossierModal) closeDossier(); });
audioToggleBtn.addEventListener('click', toggleAudio);
cmdBtn.addEventListener('click', openCmd);
cmdModal.addEventListener('click', (e) => { if (e.target === cmdModal) closeCmd(); });
cmdInput.addEventListener('input', () => renderCmdList(cmdInput.value));
cmdInput.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    updateCmdFocus(cmdFocusIdx + 1);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    updateCmdFocus(cmdFocusIdx - 1);
  } else if (e.key === 'Enter') {
    const items = cmdList.querySelectorAll('.cmd-item');
    if (cmdFocusIdx >= 0 && items[cmdFocusIdx]) {
      e.preventDefault();
      items[cmdFocusIdx].click();
    }
  }
});

resetAllBtn.addEventListener('click', () => {
  audioEngine.playOpen();
  openResetModal();
});
resetCancelBtn.addEventListener('click', () => { audioEngine.playClose(); closeResetModal(); });
resetModal.addEventListener('click', (e) => { if (e.target === resetModal) { audioEngine.playClose(); closeResetModal(); } });
resetConfirmBtn.addEventListener('click', () => {
  for (const r of ROOMS) {
    try {
      window.localStorage.removeItem(r.storageKey);
      if (r.legacyStorageKey) window.localStorage.removeItem(r.legacyStorageKey);
    } catch { /* ignore */ }
  }
  audioEngine.playClose();
  closeResetModal();
  updateGlobalProgress();
  renderCards();
  selectRoom(activeIdx, false);
});

document.querySelectorAll('.nav-pill[data-filter]').forEach((pill) => {
  pill.addEventListener('click', () => {
    activeFilter = pill.dataset.filter || 'all';
    document.querySelectorAll('.nav-pill[data-filter]').forEach((p) => {
      const on = p === pill;
      p.classList.toggle('is-active', on);
      p.setAttribute('aria-pressed', String(on));
    });
    audioEngine.playClose();
    renderCards();
  });
});

window.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (cmdModal.hidden) openCmd();
    else closeCmd();
    return;
  }

  if (e.key === 'Escape') {
    if (!cmdModal.hidden) closeCmd();
    else if (!dossierModal.hidden) closeDossier();
    else if (!resetModal.hidden) closeResetModal();
    return;
  }

  const activeEl = document.activeElement;
  const typing =
    activeEl?.tagName === 'INPUT' ||
    activeEl?.tagName === 'TEXTAREA' ||
    activeEl?.tagName === 'SELECT' ||
    Boolean(activeEl?.isContentEditable);
  if (typing || !cmdModal.hidden || !dossierModal.hidden || !resetModal.hidden) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;

  if (e.key === '/') {
    e.preventDefault();
    openCmd();
  } else if (e.key === 'ArrowRight') {
    selectRoom(activeIdx + 1);
  } else if (e.key === 'ArrowLeft') {
    selectRoom(activeIdx - 1);
  } else if (['1', '2', '3', '4', '5', '6', '7', '8'].includes(e.key)) {
    selectRoom(Number(e.key) - 1);
  } else if (e.key.toLowerCase() === 'm') {
    toggleAudio();
  } else if (e.key === 'Enter' && document.activeElement === document.body) {
    launchRoom(ROOMS[activeIdx]);
  }
});

window.addEventListener('pointermove', (e) => {
  cursorGlow.style.setProperty('--px', `${e.clientX}px`);
  cursorGlow.style.setProperty('--py', `${e.clientY}px`);
});

for (const r of ROOMS) {
  const img = new Image();
  img.src = r.cover;
}

window.addEventListener('pageshow', (e) => {
  if (e.persisted) {
    launchCurtain.classList.remove('is-visible');
    applyStaticCopy(getLang());
  }
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const canvas = document.getElementById('dustCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let dustRafId = 0;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  particles = Array.from({ length: 48 }, (_, i) => ({
    x: ((i * 97.3) % 100) * (canvas.width / 100),
    y: ((i * 61.7) % 100) * (canvas.height / 100),
    r: 0.7 + (i % 4) * 0.45,
    vx: (i % 2 === 0 ? 1 : -1) * (0.07 + (i % 5) * 0.03),
    vy: -0.05 - (i % 3) * 0.05,
    a: 0.14 + (i % 5) * 0.05,
  }));
}

function tickDust() {
  if (document.hidden || prefersReducedMotion.matches) {
    dustRafId = 0;
    return;
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const rgb = cachedAccentRgb || '224, 173, 72';
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    if (p.y < -10) p.y = canvas.height + 10;
    if (p.x < -10) p.x = canvas.width + 10;
    if (p.x > canvas.width + 10) p.x = -10;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${rgb}, ${p.a})`;
    ctx.fill();
  }
  dustRafId = window.requestAnimationFrame(tickDust);
}

function startDust() {
  if (prefersReducedMotion.matches || document.hidden || dustRafId) return;
  dustRafId = window.requestAnimationFrame(tickDust);
}

function stopDust() {
  if (dustRafId) {
    window.cancelAnimationFrame(dustRafId);
    dustRafId = 0;
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopDust();
  else startDust();
});

prefersReducedMotion.addEventListener?.('change', () => {
  if (prefersReducedMotion.matches) {
    stopDust();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  } else {
    startDust();
  }
});

resizeCanvas();
window.addEventListener('resize', resizeCanvas);
startDust();

stageBgA.style.backgroundImage = `url('${ROOMS[0].cover}')`;
lastCover = ROOMS[0].cover;
subscribeLang((lang) => applyStaticCopy(lang));
