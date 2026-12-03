/* ============================================================================
   Portal Digital Integrado — PNML II (JavaScript Modular)
   Abas acessíveis, Chart.js (v7–v9 auditados), WebGL Lazy, Pannellum 360° e PDFs
   ============================================================================ */

'use strict';

const PNML_DATA = {
  zoning: [
    { zone: 'Zona de Intangibilidade (ZI)', area: 86.43, pct: 49.03, color: '#1B4332' },
    { zone: 'Zona de Preservação Entremarés e Conservação Ecossistêmica (ZPE)', area: 81.44, pct: 46.20, color: '#005F73' },
    { zone: 'Zona de Uso Especial / Conflitante – Infraestrutura (ZUE)', area: 4.50, pct: 2.55, color: '#64748B' },
    { zone: 'Zona de Recuperação Ambiental (ZRA – Pedreira)', area: 1.85, pct: 1.05, color: '#D97706' },
    { zone: 'Zona Transitória de Ocupação Consolidada e Adequação Fundiária (ZOCF)', area: 1.20, pct: 0.68, color: '#9333EA' },
    { zone: 'Zona de Salvaguarda Cultural e Arqueológica (ZSCA – Sambaqui 33830)', area: 0.85, pct: 0.48, color: '#DC2626' },
  ],
  evolution: {
    labels: ['1957 (Aerofoto DSG)', '1978 (Aerofoto SPU)', '2012 (ALS SDS/SC)', '2023 (RPAS-LiDAR)'],
    restingaArborea: [58.61, 60.55, 76.26, 77.49],
    restingaHerbacea: [68.29, 73.48, 67.81, 62.81],
    apicum: [30.66, 27.39, 17.38, 21.89],
    manguezal: [19.38, 14.85, 14.83, 14.08],
  },
  blueCarbon: {
    labels: [
      'Manguezal Franja (MP-B)',
      'Manguezal Bacia',
      'Restinga Clímax (MP-A)',
      'Restinga Borda',
      'Restinga Herbácea (MP-D)',
      'Apicum (MP-C)',
    ],
    agbC: [19.98, 16.25, 66.98, 46.06, 6.02, 0.00],
    socC: [245.00, 190.00, 75.00, 60.00, 60.00, 48.00],
  },
};

// 4 cenas principais com hotspots ecológicos clicáveis + acervo completo 27 pontos
const FEATURED_360_SCENES = {
  '337': {
    id: '337',
    title: 'Cena 1 — Vista Canal do Linguado & Orla Noroeste',
    badge: 'Canal & ZPE (MDT ≤ 0,80 m)',
    category: 'Canal',
    panorama: '360/panos/IMG_20260523_085747_00_337.jpg',
    pitch: -2,
    yaw: 15,
    hfov: 105,
    summary: 'Desembarque no braço estuarino norte-noroeste: evidência direta do ambiente lêntico de baixa energia resultante do fechamento hidroviário de 1935.',
    hotspots: [
      {
        pitch: -6,
        yaw: 12,
        title: 'Canal do Linguado — Linha de Base Zero',
        text: 'Corpo hídrico de circulação restrita. Qualquer eventual reabertura demanda modelagem acoplada hgeoHNOR2020 (+0,34 m), campanha AVS/SEM (FeS₂, Zn, Pb, Cu) e neutralidade de Carbono Azul.',
      },
      {
        pitch: 4,
        yaw: -85,
        title: 'Faixa Entremarés (ZPE — 81,44 ha)',
        text: 'Cordão halofítico protegido na cota crítica MDT ≤ 0,80 m (hgeoHNOR2020), estabilizado contra erosão de maré desde 1978.',
      },
    ],
  },
  '354': {
    id: '354',
    title: 'Cena 2 — Cordão Perimetral de Manguezal & Apicum',
    badge: 'Carbono Azul: 264,98 Mg C/ha',
    category: 'Manguezal',
    panorama: '360/panos/IMG_20260523_100233_00_354.jpg',
    pitch: -3,
    yaw: 0,
    hfov: 105,
    summary: 'Interior do bosque estuarino de franja (MP-B): H_méd = 2,26 m, LAI = 3,83 m²/m² e 92,46% do carbono total retido nos Gleissolos Tiomórficos anóxicos.',
    hotspots: [
      {
        pitch: -12,
        yaw: 18,
        title: 'Gleissolo Tiomórfico Anóxico (245,00 Mg C/ha)',
        text: 'Substrato lamoso estuarino saturado onde se concentram 92,46% dos 264,98 Mg C/ha (971,58 t CO₂e/ha) auditados na Macro-Parcela MP-B.',
      },
      {
        pitch: 8,
        yaw: -45,
        title: 'Dossel Compacto de Manguezal (LAD = 1,69 m²/m³)',
        text: 'Estrato lenhoso de porte baixo (H_méd = 2,26 m) omitido em mapas ópticos globais, mas mapeado em 100% pelo protocolo RPAS-LiDAR + MDT.',
      },
    ],
  },
  '344': {
    id: '344',
    title: 'Cena 3 — Dossel Clímax de Restinga Arbórea & Morro Sul',
    badge: 'CONAMA 417 Avançado / Primário (86,40%)',
    category: 'Restinga',
    panorama: '360/panos/IMG_20260523_092802_00_344.jpg',
    pitch: 10,
    yaw: 10,
    hfov: 105,
    summary: 'Núcleo interior preservado da Restinga Arbórea (ZI — 86,43 ha): H_máx até 17,46 m na MP-A e 21,40 m na nuvem bruta, coalescido de 134 para 14 manchas.',
    hotspots: [
      {
        pitch: 22,
        yaw: 15,
        title: 'Estrato Emergente e Clímax (CONAMA 417/2009)',
        text: '86,40% (66,95 ha) da Restinga Arbórea atingiram Estágio Avançado ou Vegetação Primária, com LAI = 5,84 m²/m² e 142,50 Mg/ha de biomassa aérea.',
      },
      {
        pitch: -8,
        yaw: 110,
        title: 'Sub-bosque e Solo Arenoso Drenado (MDT > 1,35 m)',
        text: 'Espodossolo Ferrocárbico livre de hipersalinidade, permitindo sucessão secundária contínua (+32,21% desde 1957).',
      },
    ],
  },
  '361': {
    id: '361',
    title: 'Cena 4 — Interface BR-280 / Vila Antenor / Sambaqui',
    badge: 'Zonas ZUE, ZOCF & ZSCA (SNUC)',
    category: 'Canal',
    panorama: '360/panos/IMG_20260523_115545_00_361.jpg',
    pitch: 0,
    yaw: -30,
    hfov: 105,
    summary: 'Borda estuarina e interface com o setor noroeste do PNML II, articulando preservação estrita (95,23%) com infraestrutura (ZUE 4,50 ha), Vila Antenor (ZOCF 1,20 ha) e Sambaqui (ZSCA 0,85 ha).',
    hotspots: [
      {
        pitch: -4,
        yaw: -35,
        title: 'Setor Noroeste — ZUE, ZOCF & ZSCA',
        text: 'Zoneamento 1:1.000 com fechamento exato (Δ = 0,000000 m²): isola BR-280 + LT 138 kV (ZUE: 4,50 ha), Vila Antenor (ZOCF: 1,20 ha) e Sambaqui Linguado II IPHAN 33830 (ZSCA: 0,85 ha).',
      },
      {
        pitch: 5,
        yaw: 70,
        title: 'Blindagem Ecotonal e Zona de Amortecimento',
        text: 'Mata de vento periférica amortece cisalhamento eólico e aerossol salino, protegendo o núcleo florestal interior.',
      },
    ],
  },
};

// Todos os 27 panoramas reais disponíveis em 360/panos/ e 360/thumbs/
const ALL_27_PANOS = [
  ['337', 'Canal', 'Ponto #337 — Desembarque & Canal', '08:57'],
  ['339', 'Restinga', 'Ponto #339 — Restinga Arbórea', '09:16'],
  ['341', 'Restinga', 'Ponto #341 — Restinga Arbórea', '09:19'],
  ['342', 'Restinga', 'Ponto #342 — Restinga Arbórea', '09:20'],
  ['343', 'Restinga', 'Ponto #343 — Restinga Arbórea', '09:21'],
  ['344', 'Restinga', 'Ponto #344 — Dossel Clímax (Destaque)', '09:28'],
  ['345', 'Restinga', 'Ponto #345 — Restinga Arbórea', '09:29'],
  ['346', 'Restinga', 'Ponto #346 — Restinga Arbórea', '09:36'],
  ['347', 'Restinga', 'Ponto #347 — Restinga Arbórea', '09:36'],
  ['348', 'Restinga', 'Ponto #348 — Restinga Arbórea', '09:40'],
  ['349', 'Restinga', 'Ponto #349 — Restinga Arbórea', '09:41'],
  ['350', 'Restinga', 'Ponto #350 — Restinga Arbórea', '09:43'],
  ['351', 'Restinga', 'Ponto #351 — Restinga Arbórea', '09:44'],
  ['352', 'Restinga', 'Ponto #352 — Restinga Arbórea', '09:44'],
  ['353', 'Restinga', 'Ponto #353 — Restinga Arbórea', '09:51'],
  ['354', 'Manguezal', 'Ponto #354 — Manguezal Franja (Destaque)', '10:02'],
  ['355', 'Manguezal', 'Ponto #355 — Bosque de Manguezal', '11:12'],
  ['356', 'Manguezal', 'Ponto #356 — Bosque de Manguezal', '11:12'],
  ['357', 'Manguezal', 'Ponto #357 — Bosque de Manguezal', '11:14'],
  ['358', 'Manguezal', 'Ponto #358 — Bosque de Manguezal', '11:21'],
  ['360', 'Manguezal', 'Ponto #360 — Bosque de Manguezal', '11:24'],
  ['361', 'Canal', 'Ponto #361 — Orla & Interface NW (Destaque)', '11:55'],
  ['362', 'Canal', 'Ponto #362 — Orla & Canal', '11:56'],
  ['363', 'Canal', 'Ponto #363 — Orla & Canal', '12:30'],
  ['364', 'Canal', 'Ponto #364 — Orla & Canal', '12:43'],
  ['365', 'Canal', 'Ponto #365 — Orla & Canal', '12:44'],
  ['366', 'Canal', 'Ponto #366 — Orla & Canal', '12:44'],
];

const PANO_FILES = {
  '337': 'IMG_20260523_085747_00_337.jpg',
  '339': 'IMG_20260523_091651_00_339.jpg',
  '341': 'IMG_20260523_091947_00_341.jpg',
  '342': 'IMG_20260523_092008_00_342.jpg',
  '343': 'IMG_20260523_092138_00_343.jpg',
  '344': 'IMG_20260523_092802_00_344.jpg',
  '345': 'IMG_20260523_092943_00_345.jpg',
  '346': 'IMG_20260523_093611_00_346.jpg',
  '347': 'IMG_20260523_093630_00_347.jpg',
  '348': 'IMG_20260523_094024_00_348.jpg',
  '349': 'IMG_20260523_094102_00_349.jpg',
  '350': 'IMG_20260523_094336_00_350.jpg',
  '351': 'IMG_20260523_094408_00_351.jpg',
  '352': 'IMG_20260523_094425_00_352.jpg',
  '353': 'IMG_20260523_095147_00_353.jpg',
  '354': 'IMG_20260523_100233_00_354.jpg',
  '355': 'IMG_20260523_111211_00_355.jpg',
  '356': 'IMG_20260523_111228_00_356.jpg',
  '357': 'IMG_20260523_111405_00_357.jpg',
  '358': 'IMG_20260523_112152_00_358.jpg',
  '360': 'IMG_20260523_112434_00_360.jpg',
  '361': 'IMG_20260523_115545_00_361.jpg',
  '362': 'IMG_20260523_115618_00_362.jpg',
  '363': 'IMG_20260523_123027_00_363.jpg',
  '364': 'IMG_20260523_124301_00_364.jpg',
  '365': 'IMG_20260523_124416_00_365.jpg',
  '366': 'IMG_20260523_124441_00_366.jpg',
};

const state = {
  chartsInited: false,
  webglLoaded: false,
  tourInited: false,
  panoViewer: null,
  fotolivroLoaded: false,
  activeTab: 'visao-geral',
};

// ============================================================================
// 1. NAVEGAÇÃO POR ABAS (WAI-ARIA + HASH DE URL + LAZY LOADING)
// ============================================================================
function switchTab(tabId, updateHash = true) {
  const validTabs = ['visao-geral', 'modelo-3d', 'tour-360', 'fotolivro-acervo'];
  if (!validTabs.includes(tabId)) tabId = 'visao-geral';
  state.activeTab = tabId;

  document.querySelectorAll('[role="tab"]').forEach((btn) => {
    const selected = btn.dataset.tab === tabId;
    btn.setAttribute('aria-selected', selected ? 'true' : 'false');
    btn.tabIndex = selected ? 0 : -1;
  });

  document.querySelectorAll('[role="tabpanel"]').forEach((panel) => {
    const match = panel.id === 'panel-' + tabId;
    panel.hidden = !match;
  });

  if (updateHash && window.history && window.history.replaceState) {
    window.history.replaceState(null, '', '#' + tabId);
  }

  // Carregamento sob demanda por aba
  if (tabId === 'visao-geral' && !state.chartsInited) {
    initCharts();
  } else if (tabId === 'modelo-3d') {
    ensureWebGLLoaded();
  } else if (tabId === 'tour-360') {
    ensureTour360Inited();
  } else if (tabId === 'fotolivro-acervo') {
    ensureFotolivroLoaded();
  }
}

function initTabs() {
  const tabBtns = Array.from(document.querySelectorAll('[role="tab"]'));
  tabBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab, true));
    btn.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabBtns.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabBtns.length) % tabBtns.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabBtns.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        tabBtns[nextIdx].focus();
        switchTab(tabBtns[nextIdx].dataset.tab, true);
      }
    });
  });

  const initialHash = window.location.hash.replace('#', '');
  switchTab(initialHash || 'visao-geral', false);
  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '');
    if (h) switchTab(h, false);
  });
}

// ============================================================================
// 2. GRÁFICOS INTERATIVOS (CHART.JS) — ABA 1
// ============================================================================
function brFmt(num, dec = 2) {
  return Number(num).toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function initCharts() {
  if (state.chartsInited || typeof Chart === 'undefined') return;
  state.chartsInited = true;

  Chart.defaults.font.family = "'Inter', system-ui, sans-serif";
  Chart.defaults.color = '#334155';

  // Gráfico 1: Evolução de 66 anos (1957–2023)
  const ctxEv = document.getElementById('chart-evolucao');
  if (ctxEv) {
    new Chart(ctxEv, {
      type: 'bar',
      data: {
        labels: PNML_DATA.evolution.labels,
        datasets: [
          {
            label: 'Restinga Arbórea (ha)',
            data: PNML_DATA.evolution.restingaArborea,
            backgroundColor: '#1B4332',
            borderRadius: 4,
          },
          {
            label: 'Restinga Herbácea (ha)',
            data: PNML_DATA.evolution.restingaHerbacea,
            backgroundColor: '#84CC16',
            borderRadius: 4,
          },
          {
            label: 'Apicum / Solo Exposto (ha)',
            data: PNML_DATA.evolution.apicum,
            backgroundColor: '#E9D8A6',
            borderColor: '#B45309',
            borderWidth: 1,
            borderRadius: 4,
          },
          {
            label: 'Manguezal Estuarino (ha)',
            data: PNML_DATA.evolution.manguezal,
            backgroundColor: '#005F73',
            borderRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: ${brFmt(ctx.parsed.y)} ha`,
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            title: { display: true, text: 'Área (ha)', font: { size: 11, weight: '600' } },
          },
        },
      },
    });
  }

  // Gráfico 2: Zoneamento em 6 Zonas SNUC
  const ctxZ = document.getElementById('chart-zoneamento');
  if (ctxZ) {
    new Chart(ctxZ, {
      type: 'doughnut',
      data: {
        labels: PNML_DATA.zoning.map((z) => z.zone.split(' (')[0]),
        datasets: [
          {
            data: PNML_DATA.zoning.map((z) => z.area),
            backgroundColor: PNML_DATA.zoning.map((z) => z.color),
            borderWidth: 2,
            borderColor: '#FFFFFF',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '58%',
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 11, font: { size: 10.5 } } },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const item = PNML_DATA.zoning[ctx.dataIndex];
                return `${item.zone}: ${brFmt(item.area)} ha (${brFmt(item.pct)}%)`;
              },
            },
          },
        },
      },
    });
  }

  // Gráfico 3: Carbono Azul (Tier 3 Aéreo + Tier 2 Solo)
  const ctxC = document.getElementById('chart-carbono');
  if (ctxC) {
    new Chart(ctxC, {
      type: 'bar',
      data: {
        labels: PNML_DATA.blueCarbon.labels,
        datasets: [
          {
            label: 'Carbono Vegetal Aéreo (Tier 3 — Mg C/ha)',
            data: PNML_DATA.blueCarbon.agbC,
            backgroundColor: '#2D6A4F',
            borderRadius: 3,
          },
          {
            label: 'Carbono Orgânico do Solo até 100 cm (Tier 2 — Mg C/ha)',
            data: PNML_DATA.blueCarbon.socC,
            backgroundColor: '#005F73',
            borderRadius: 3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: ${brFmt(ctx.parsed.y)} Mg C/ha`,
            },
          },
        },
        scales: {
          x: { stacked: true, ticks: { font: { size: 10 } } },
          y: {
            stacked: true,
            beginAtZero: true,
            title: { display: true, text: 'Estoque (Mg C/ha)', font: { size: 11, weight: '600' } },
          },
        },
      },
    });
  }
}

// ============================================================================
// 3. MODELO 3D INTERATIVO (WEBGL LAZY LOADING + FULLSCREEN) — ABA 2
// ============================================================================
function ensureWebGLLoaded() {
  const iframe = document.getElementById('webgl-iframe');
  const overlay = document.getElementById('webgl-placeholder');
  if (!iframe) return;
  if (!state.webglLoaded) {
    const src = iframe.dataset.src;
    iframe.src = src;
    state.webglLoaded = true;
    iframe.addEventListener('load', () => {
      if (overlay) overlay.classList.add('hidden');
    }, { once: true });
    setTimeout(() => {
      if (overlay) overlay.classList.add('hidden');
    }, 2500);
  }
}

function toggleWebGLFullscreen() {
  const stage = document.getElementById('webgl-stage');
  const btn = document.getElementById('btn-webgl-fullscreen');
  if (!stage) return;

  const isCssFs = stage.classList.contains('css-fullscreen');
  const isNativeFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);

  if (isNativeFs) {
    if (document.exitFullscreen) document.exitFullscreen();
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    if (btn) btn.textContent = '⛶ Tela Cheia';
  } else if (isCssFs) {
    stage.classList.remove('css-fullscreen');
    if (btn) btn.textContent = '⛶ Tela Cheia';
  } else if (stage.requestFullscreen) {
    stage.requestFullscreen().then(() => {
      if (btn) btn.textContent = '✕ Sair da Tela Cheia';
    }).catch(() => {
      stage.classList.add('css-fullscreen');
      if (btn) btn.textContent = '✕ Sair da Tela Cheia';
    });
  } else {
    stage.classList.add('css-fullscreen');
    if (btn) btn.textContent = '✕ Sair da Tela Cheia';
  }
}

// ============================================================================
// 4. TOUR VIRTUAL 360° (PANNELLUM LOCAL + HOTSPOTS + FALLBACK) — ABA 3
// ============================================================================
function createHotspotEl(hotSpotDiv, args) {
  hotSpotDiv.classList.add('pnml-hotspot', 'pnml-hotspot-tooltip');
  hotSpotDiv.setAttribute('tabindex', '0');
  hotSpotDiv.setAttribute('aria-label', args.title);
  hotSpotDiv.textContent = 'i';

  const span = document.createElement('span');
  const strong = document.createElement('strong');
  strong.textContent = args.title;
  strong.style.display = 'block';
  strong.style.color = '#E9D8A6';
  strong.style.marginBottom = '3px';
  const desc = document.createTextNode(args.text);
  span.appendChild(strong);
  span.appendChild(desc);
  hotSpotDiv.appendChild(span);

  hotSpotDiv.addEventListener('click', (e) => {
    e.stopPropagation();
    document.querySelectorAll('.pnml-hotspot.active').forEach((el) => {
      if (el !== hotSpotDiv) el.classList.remove('active');
    });
    hotSpotDiv.classList.toggle('active');
  });
}

function buildPannellumScenes() {
  const scenesConfig = {};
  Object.values(FEATURED_360_SCENES).forEach((sc) => {
    scenesConfig[sc.id] = {
      title: sc.title,
      type: 'equirectangular',
      panorama: sc.panorama,
      pitch: sc.pitch,
      yaw: sc.yaw,
      hfov: sc.hfov,
      autoLoad: true,
      hotSpots: sc.hotspots.map((hs) => ({
        pitch: hs.pitch,
        yaw: hs.yaw,
        type: 'info',
        createTooltipFunc: createHotspotEl,
        createTooltipArgs: { title: hs.title, text: hs.text },
      })),
    };
  });

  // Registra também os demais pontos reais para troca instantânea na galeria
  ALL_27_PANOS.forEach(([id, cat, title]) => {
    if (!scenesConfig[id]) {
      scenesConfig[id] = {
        title: title,
        type: 'equirectangular',
        panorama: '360/panos/' + PANO_FILES[id],
        autoLoad: true,
      };
    }
  });
  return scenesConfig;
}

function ensureTour360Inited() {
  if (state.tourInited) return;
  renderAll27Grid('all');

  if (typeof pannellum === 'undefined') {
    showTourFallback('Biblioteca Pannellum não encontrada localmente.');
    return;
  }

  state.tourInited = true;
  try {
    state.panoViewer = pannellum.viewer('pnml-panorama', {
      default: {
        firstScene: '344',
        author: 'Matheus Andrade Holowka / PPGTA-IFC',
        sceneFadeDuration: 550,
        autoRotate: -0.7,
        compass: false,
      },
      scenes: buildPannellumScenes(),
    });

    state.panoViewer.on('error', (errMsg) => {
      showTourFallback(`Não foi possível carregar a imagem panorâmica (${errMsg || 'verifique os arquivos em /tour360/ ou /360/panos/'}).`);
    });

    updateFeaturedSceneBanner('344');
  } catch (err) {
    showTourFallback('Erro ao inicializar o visualizador 360°.');
  }
}

function showTourFallback(reason) {
  const fb = document.getElementById('tour360-fallback');
  const txt = document.getElementById('tour360-fallback-msg');
  if (txt && reason) txt.textContent = reason;
  if (fb) fb.classList.remove('hidden');
}

function updateFeaturedSceneBanner(sceneId) {
  const sc = FEATURED_360_SCENES[sceneId];
  const titleEl = document.getElementById('tour-scene-title');
  const descEl = document.getElementById('tour-scene-desc');
  const badgeEl = document.getElementById('tour-scene-badge');

  document.querySelectorAll('.scene-chip').forEach((c) => {
    c.classList.toggle('active', c.dataset.scene === sceneId);
  });

  if (sc) {
    if (titleEl) titleEl.textContent = sc.title;
    if (descEl) descEl.textContent = sc.summary;
    if (badgeEl) badgeEl.textContent = sc.badge;
  } else {
    const match = ALL_27_PANOS.find(([id]) => id === sceneId);
    if (titleEl) titleEl.textContent = match ? match[2] : `Ponto #${sceneId}`;
    if (descEl) descEl.textContent = 'Registro equiretangular em campo (expedição científica 23/05/2026 no Parque Natural Municipal do Linguado II).';
    if (badgeEl) badgeEl.textContent = match ? match[1] : '360° Campo';
  }
}

function loadFeaturedScene(sceneId) {
  const fb = document.getElementById('tour360-fallback');
  if (fb) fb.classList.add('hidden');
  ensureTour360Inited();
  if (state.panoViewer) {
    state.panoViewer.loadScene(sceneId);
  }
  updateFeaturedSceneBanner(sceneId);
  const stage = document.getElementById('pnml-panorama');
  if (stage && window.innerWidth < 768) {
    stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function renderAll27Grid(filterCat) {
  const grid = document.getElementById('tour-all27-grid');
  if (!grid) return;

  document.querySelectorAll('[data-pano-filter]').forEach((b) => {
    const active = b.dataset.panoFilter === filterCat;
    b.classList.toggle('bg-[#005F73]', active);
    b.classList.toggle('text-white', active);
    b.classList.toggle('bg-white', !active);
    b.classList.toggle('text-slate-700', !active);
  });

  const items = ALL_27_PANOS.filter(([, cat]) => filterCat === 'all' || cat === filterCat);
  grid.innerHTML = items.map(([id, cat, title, hora]) => `
    <button type="button" onclick="loadFeaturedScene('${id}')"
      class="group text-left bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-[#005F73] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600">
      <div class="relative h-28 bg-slate-900 overflow-hidden">
        <img src="360/thumbs/${PANO_FILES[id]}" alt="${title}" loading="lazy"
          class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
        <span class="absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900/80 text-[#E9D8A6]">${cat}</span>
        <span class="absolute bottom-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#005F73]/90 text-white">360°</span>
      </div>
      <div class="p-2.5">
        <div class="text-xs font-bold text-slate-900 truncate">${title}</div>
        <div class="text-[11px] text-slate-500 mt-0.5">Registro: ${hora}</div>
      </div>
    </button>
  `).join('');
}

// ============================================================================
// 5. FOTOLIVRO DIGITAL & MODAL DA DISSERTAÇÃO — ABA 4
// ============================================================================
function ensureFotolivroLoaded() {
  if (state.fotolivroLoaded) return;
  const frame = document.getElementById('fotolivro-pdf-frame');
  if (frame && frame.dataset.src) {
    frame.src = frame.dataset.src;
    state.fotolivroLoaded = true;
  }
}

function openDissertacaoModal() {
  const dlg = document.getElementById('dissertacao-dialog');
  const frame = document.getElementById('dissertacao-modal-frame');
  if (!dlg) return;
  if (frame && !frame.src && frame.dataset.src) {
    frame.src = frame.dataset.src;
  }
  if (typeof dlg.showModal === 'function') {
    dlg.showModal();
  } else {
    window.open('docs/Dissertacao_Mestrado_PNML_II_1957_2023_v9_final.pdf', '_blank', 'noopener');
  }
}

function closeDissertacaoModal() {
  const dlg = document.getElementById('dissertacao-dialog');
  if (dlg && typeof dlg.close === 'function') {
    dlg.close();
  }
}

// ============================================================================
// INICIALIZAÇÃO
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  initTabs();

  const dlg = document.getElementById('dissertacao-dialog');
  if (dlg) {
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) closeDissertacaoModal();
    });
  }
});
