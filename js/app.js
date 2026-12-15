/* ============================================================================
   Portal Digital Integrado — PNML II (JavaScript Modular • v13 Final)
   6 Abas WAI-ARIA, Comparador 1957↔2023, 4 Gráficos Chart.js (v13), WebGL sob
   demanda, Pannellum 360°, Glossário Acessível & 25 Quadros/Tabelas CSV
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
  conama417: {
    labels: [
      'Primário c/ Emergentes (H ≥ 14 m)',
      'Estágio Avançado (6–14 m)',
      'Estágio Médio / Borda (3–6 m)',
      'Estágio Inicial / Clareiras (< 3 m)',
    ],
    areas: [29.42, 37.53, 6.52, 4.02],
    pcts: [37.97, 48.43, 8.41, 5.19],
    colors: ['#1B4332', '#2D6A4F', '#65A30D', '#E9D8A6'],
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
  chartInstances: [],
  webglLoaded: false,
  tourInited: false,
  panoViewer: null,
  currentSceneId: '344',
  panoFilter: 'all',
  fotolivroLoaded: false,
  albumData: null,
  albumFilter: 'all',
  albumLoaded: false,
  figurasData: null,
  figFilter: 'all',
  tabelasData: null,
  tabelasPromise: null,
  tblFilter: 'all',
  preferredOpenTableId: null,
  acervoLoaded: false,
  lightboxItems: [],
  lightboxIndex: 0,
  activeTab: 'visao-geral',
};

function tr(str) {
  return window.PNML_I18N ? window.PNML_I18N.t(str) : str;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ============================================================================
// 1. NAVEGAÇÃO POR ABAS (WAI-ARIA + HASH DE URL + LAZY LOADING)
// ============================================================================
function switchTab(tabId, updateHash = true) {
  const validTabs = [
    'visao-geral',
    'modelo-3d',
    'tour-360',
    'album-fotos',
    'acervo-cientifico',
    'fotolivro-acervo',
  ];
  if (!validTabs.includes(tabId)) tabId = 'visao-geral';
  state.activeTab = tabId;

  document.querySelectorAll('[role="tab"]').forEach((btn) => {
    const selected = btn.dataset.tab === tabId;
    btn.setAttribute('aria-selected', selected ? 'true' : 'false');
    btn.tabIndex = selected ? 0 : -1;
  });

  document.querySelectorAll('[role="tabpanel"]').forEach((panel) => {
    panel.hidden = panel.id !== 'panel-' + tabId;
  });

  if (updateHash && window.history && window.history.replaceState) {
    window.history.replaceState(null, '', '#' + tabId);
  }

  if (tabId === 'visao-geral' && !state.chartsInited) {
    initCharts();
  } else if (tabId === 'tour-360') {
    ensureTour360Inited();
  } else if (tabId === 'album-fotos') {
    ensureAlbumLoaded();
  } else if (tabId === 'acervo-cientifico') {
    ensureAcervoCientificoLoaded();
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

function copyPortalLink(btn) {
  const isEn = window.PNML_I18N && window.PNML_I18N.lang === 'en';
  const url = isEn ? 'https://pnml2.github.io/?lang=en' : 'https://pnml2.github.io/';
  const origLabel = tr('🔗 Copiar Link do Portal');
  const done = () => {
    btn.textContent = tr('✓ Link Copiado!');
    setTimeout(() => { btn.textContent = tr('🔗 Copiar Link do Portal') || origLabel; }, 2200);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(done).catch(done);
  } else {
    done();
  }
}

// ============================================================================
// 2. GRÁFICOS INTERATIVOS (4 GRÁFICOS CHART.JS AUDITADOS v13) — ABA 1
// ============================================================================
function brFmt(num, dec = 2) {
  const loc = (window.PNML_I18N && window.PNML_I18N.locale) ? window.PNML_I18N.locale : 'pt-BR';
  return Number(num).toLocaleString(loc, { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function initCharts(forceRebuild = false) {
  if (typeof Chart === 'undefined') return;
  if (state.chartsInited && !forceRebuild) return;
  if (state.chartInstances.length) {
    state.chartInstances.forEach((c) => { try { c.destroy(); } catch (e) {} });
    state.chartInstances = [];
  }
  state.chartsInited = true;

  Chart.defaults.font.family = "'Inter', system-ui, sans-serif";
  Chart.defaults.color = '#334155';

  // Gráfico 1: Evolução de 66 anos (1957–2023)
  const ctxEv = document.getElementById('chart-evolucao');
  if (ctxEv) {
    state.chartInstances.push(new Chart(ctxEv, {
      type: 'bar',
      data: {
        labels: PNML_DATA.evolution.labels.map(tr),
        datasets: [
          { label: tr('Restinga Arbórea (ha)'), data: PNML_DATA.evolution.restingaArborea, backgroundColor: '#1B4332', borderRadius: 4 },
          { label: tr('Restinga Herbácea (ha)'), data: PNML_DATA.evolution.restingaHerbacea, backgroundColor: '#84CC16', borderRadius: 4 },
          { label: tr('Apicum / Solo Exposto (ha)'), data: PNML_DATA.evolution.apicum, backgroundColor: '#E9D8A6', borderColor: '#B45309', borderWidth: 1, borderRadius: 4 },
          { label: tr('Manguezal Estuarino (ha)'), data: PNML_DATA.evolution.manguezal, backgroundColor: '#005F73', borderRadius: 4 },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } },
          tooltip: { callbacks: { label: (ctx) => `${ctx.dataset.label}: ${brFmt(ctx.parsed.y)} ha` } },
        },
        scales: { y: { beginAtZero: true, title: { display: true, text: tr('Área (ha)'), font: { size: 11, weight: '600' } } } },
      },
    }));
  }

  // Gráfico 4 (Novo): Estágios Sucessionais CONAMA 417/2009 + IFFSC
  const ctxCon = document.getElementById('chart-conama417');
  if (ctxCon) {
    state.chartInstances.push(new Chart(ctxCon, {
      type: 'doughnut',
      data: {
        labels: PNML_DATA.conama417.labels.map(tr),
        datasets: [{
          data: PNML_DATA.conama417.areas,
          backgroundColor: PNML_DATA.conama417.colors,
          borderColor: '#FFFFFF',
          borderWidth: 2,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '56%',
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 11, font: { size: 10.5 } } },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const i = ctx.dataIndex;
                return `${tr(PNML_DATA.conama417.labels[i])}: ${brFmt(PNML_DATA.conama417.areas[i])} ha (${brFmt(PNML_DATA.conama417.pcts[i])}%)`;
              },
            },
          },
        },
      },
    }));
  }

  // Gráfico 2: Zoneamento em 6 Zonas SNUC
  const ctxZ = document.getElementById('chart-zoneamento');
  if (ctxZ) {
    state.chartInstances.push(new Chart(ctxZ, {
      type: 'doughnut',
      data: {
        labels: PNML_DATA.zoning.map((z) => tr(z.zone.split(' (')[0])),
        datasets: [{
          data: PNML_DATA.zoning.map((z) => z.area),
          backgroundColor: PNML_DATA.zoning.map((z) => z.color),
          borderWidth: 2,
          borderColor: '#FFFFFF',
        }],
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
                return `${tr(item.zone)}: ${brFmt(item.area)} ha (${brFmt(item.pct)}%)`;
              },
            },
          },
        },
      },
    }));
  }

  // Gráfico 3: Carbono Azul (Híbrido Tier 2–3 Aéreo + Tier 2 Solo)
  const ctxC = document.getElementById('chart-carbono');
  if (ctxC) {
    state.chartInstances.push(new Chart(ctxC, {
      type: 'bar',
      data: {
        labels: PNML_DATA.blueCarbon.labels.map(tr),
        datasets: [
          { label: tr('Carbono Vegetal Aéreo (Híbrido Tier 2–3 — Mg C/ha)'), data: PNML_DATA.blueCarbon.agbC, backgroundColor: '#2D6A4F', borderRadius: 3 },
          { label: tr('Carbono Orgânico do Solo 0–100 cm (Tier 2 — Mg C/ha)'), data: PNML_DATA.blueCarbon.socC, backgroundColor: '#005F73', borderRadius: 3 },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } },
          tooltip: { callbacks: { label: (ctx) => `${ctx.dataset.label}: ${brFmt(ctx.parsed.y)} Mg C/ha` } },
        },
        scales: {
          x: { stacked: true, ticks: { font: { size: 10 } } },
          y: { stacked: true, beginAtZero: true, title: { display: true, text: tr('Estoque (Mg C/ha)'), font: { size: 11, weight: '600' } } },
        },
      },
    }));
  }
}

// ============================================================================
// 3. MODELO 3D INTERATIVO (CAPA LEVE SOB DEMANDA + FULLSCREEN) — ABA 2
// ============================================================================
function loadWebGLNow() {
  const iframe = document.getElementById('webgl-iframe');
  const cover = document.getElementById('webgl-cover');
  const loading = document.getElementById('webgl-loading');
  if (!iframe || state.webglLoaded) return;

  if (cover) cover.classList.add('hidden');
  if (loading) loading.classList.remove('hidden');

  iframe.src = iframe.dataset.src;
  state.webglLoaded = true;
  iframe.addEventListener('load', () => {
    if (loading) loading.classList.add('hidden');
  }, { once: true });
  setTimeout(() => {
    if (loading) loading.classList.add('hidden');
  }, 4000);
}

function toggleWebGLFullscreen() {
  if (!state.webglLoaded) {
    loadWebGLNow();
  }
  const stage = document.getElementById('webgl-stage');
  const btn = document.getElementById('btn-webgl-fullscreen');
  if (!stage) return;

  const isCssFs = stage.classList.contains('css-fullscreen');
  const isNativeFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);

  if (isNativeFs) {
    if (document.exitFullscreen) document.exitFullscreen();
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    if (btn) btn.textContent = tr('⛶ Tela Cheia');
  } else if (isCssFs) {
    stage.classList.remove('css-fullscreen');
    if (btn) btn.textContent = tr('⛶ Tela Cheia');
  } else if (stage.requestFullscreen) {
    stage.requestFullscreen().then(() => {
      if (btn) btn.textContent = tr('✕ Sair da Tela Cheia');
    }).catch(() => {
      stage.classList.add('css-fullscreen');
      if (btn) btn.textContent = tr('✕ Sair da Tela Cheia');
    });
  } else {
    stage.classList.add('css-fullscreen');
    if (btn) btn.textContent = tr('✕ Sair da Tela Cheia');
  }
}

// ============================================================================
// 4. TOUR VIRTUAL 360° (PANNELLUM LOCAL + HOTSPOTS) — ABA 3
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
  span.appendChild(strong);
  span.appendChild(document.createTextNode(args.text));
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
      title: tr(sc.title),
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
        createTooltipArgs: { title: tr(hs.title), text: tr(hs.text) },
      })),
    };
  });

  ALL_27_PANOS.forEach(([id, , title]) => {
    if (!scenesConfig[id]) {
      scenesConfig[id] = {
        title: tr(title),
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
    state.panoViewer.on('error', () => {
      showTourFallback('Não foi possível carregar esta cena panorâmica no momento. Utilize o botão abaixo para abrir o álbum 360° em tela cheia.');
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
  state.currentSceneId = sceneId || state.currentSceneId || '344';
  const sc = FEATURED_360_SCENES[state.currentSceneId];
  const titleEl = document.getElementById('tour-scene-title');
  const descEl = document.getElementById('tour-scene-desc');
  const badgeEl = document.getElementById('tour-scene-badge');

  document.querySelectorAll('.scene-chip').forEach((c) => {
    c.classList.toggle('active', c.dataset.scene === state.currentSceneId);
  });

  if (sc) {
    if (titleEl) titleEl.textContent = tr(sc.title);
    if (descEl) descEl.textContent = tr(sc.summary);
    if (badgeEl) badgeEl.textContent = tr(sc.badge);
  } else {
    const match = ALL_27_PANOS.find(([id]) => id === state.currentSceneId);
    if (titleEl) titleEl.textContent = tr(match ? match[2] : `Ponto #${state.currentSceneId}`);
    if (descEl) descEl.textContent = tr('Registro equiretangular em campo (expedição científica no Parque Natural Municipal do Linguado II).');
    if (badgeEl) badgeEl.textContent = tr(match ? match[1] : '360° Campo');
  }
}

function loadFeaturedScene(sceneId) {
  const fb = document.getElementById('tour360-fallback');
  if (fb) fb.classList.add('hidden');
  ensureTour360Inited();
  if (state.panoViewer) state.panoViewer.loadScene(sceneId);
  updateFeaturedSceneBanner(sceneId);
  const stage = document.getElementById('pnml-panorama');
  if (stage && window.innerWidth < 768) stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function renderAll27Grid(filterCat) {
  state.panoFilter = filterCat || state.panoFilter || 'all';
  filterCat = state.panoFilter;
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
      class="group text-left bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-[#005F73] transition">
      <div class="relative h-28 bg-slate-900 overflow-hidden">
        <img src="360/thumbs/${PANO_FILES[id]}" alt="${escapeHtml(title)}" loading="lazy"
          class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
        <span class="absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900/80 text-[#E9D8A6]">${escapeHtml(cat)}</span>
        <span class="absolute bottom-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#005F73]/90 text-white">360°</span>
      </div>
      <div class="p-2.5">
        <div class="text-xs font-bold text-slate-900 truncate">${escapeHtml(title)}</div>
        <div class="text-[11px] text-slate-500 mt-0.5">Registro: ${escapeHtml(hora)}</div>
      </div>
    </button>
  `).join('');
}

// ============================================================================
// 5. ÁLBUM PÚBLICO DE FOTOS & DRONE + LIGHTBOX <dialog> — ABA 4
// ============================================================================
const ALBUM_BADGES = {
  drone: { label: 'Drone / Aérea', cls: 'bg-emerald-900/85 text-[#E9D8A6]' },
  fauna: { label: 'Fauna Ameaçada', cls: 'bg-amber-900/90 text-amber-100' },
  ecossistemas: { label: 'Ecossistema & Campo', cls: 'bg-[#005F73]/90 text-white' },
  arte360: { label: 'Projeção 360°', cls: 'bg-slate-900/85 text-cyan-200' },
};

function ensureAlbumLoaded() {
  if (state.albumLoaded) return;
  state.albumLoaded = true;
  fetch('data/album_fotos.json')
    .then((r) => r.json())
    .then((data) => {
      state.albumData = data;
      renderAlbumGrid('all');
    })
    .catch(() => {
      const grid = document.getElementById('album-grid');
      if (grid) grid.innerHTML = '<div class="col-span-full text-center py-8 text-xs text-red-600">Não foi possível carregar o catálogo de fotos.</div>';
    });
}

function renderAlbumGrid(filterCat) {
  state.albumFilter = filterCat || 'all';
  document.querySelectorAll('[data-album-filter]').forEach((b) => {
    b.classList.toggle('active', b.dataset.albumFilter === state.albumFilter);
  });
  const grid = document.getElementById('album-grid');
  if (!grid || !state.albumData) return;

  const list = state.albumData.filter((item) => state.albumFilter === 'all' || item.category === state.albumFilter);
  grid.innerHTML = list.map((item, idx) => {
    const b = ALBUM_BADGES[item.category] || { label: item.category, cls: 'bg-slate-800 text-white' };
    return `
      <button type="button" onclick="openLightbox('album', ${idx})"
        class="group text-left bg-slate-50 border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:border-[#005F73] transition flex flex-col cursor-pointer">
        <div class="relative aspect-[4/3] w-full bg-slate-200 overflow-hidden">
          <img src="${escapeHtml(item.thumb)}" alt="${escapeHtml(item.title)}" loading="lazy"
            class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
          <span class="absolute top-2.5 left-2.5 text-[10px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full ${b.cls}">
            ${escapeHtml(b.label)}
          </span>
        </div>
        <div class="p-3.5 flex-1 flex flex-col justify-between">
          <div>
            <h3 class="text-xs sm:text-sm font-bold text-slate-900 leading-snug">${escapeHtml(item.title)}</h3>
            <p class="mt-1 text-[11.5px] text-slate-600 line-clamp-2">${escapeHtml(item.caption)}</p>
          </div>
          <div class="mt-2 pt-2 border-t border-slate-200/70 text-[10.5px] font-semibold text-[#005F73]">
            📷 ${escapeHtml(item.credit)}
          </div>
        </div>
      </button>
    `;
  }).join('');
}

function openLightbox(sourceType, indexInFilteredList) {
  let list = [];
  if (sourceType === 'album' && state.albumData) {
    list = state.albumData.filter((i) => state.albumFilter === 'all' || i.category === state.albumFilter);
  } else if (sourceType === 'figuras' && state.figurasData) {
    list = state.figurasData.filter((i) => state.figFilter === 'all' || i.category === state.figFilter);
  }
  if (!list.length) return;
  state.lightboxItems = list;
  state.lightboxIndex = Math.max(0, Math.min(indexInFilteredList, list.length - 1));
  updateLightboxView();

  const dlg = document.getElementById('media-lightbox');
  if (dlg && typeof dlg.showModal === 'function') {
    dlg.showModal();
  }
}

function updateLightboxView() {
  const item = state.lightboxItems[state.lightboxIndex];
  if (!item) return;
  document.getElementById('lightbox-counter').textContent = `${state.lightboxIndex + 1} / ${state.lightboxItems.length}`;
  document.getElementById('lightbox-title').textContent = item.title;
  const imgEl = document.getElementById('lightbox-img');
  imgEl.src = item.src;
  imgEl.alt = item.title;
  document.getElementById('lightbox-caption').textContent = item.caption || '';
  document.getElementById('lightbox-credit').textContent = item.credit ? `Crédito: ${item.credit}` : 'Observatório PNML II (2023)';
  document.getElementById('lightbox-download').href = item.src;
}

function stepLightbox(delta) {
  if (!state.lightboxItems.length) return;
  state.lightboxIndex = (state.lightboxIndex + delta + state.lightboxItems.length) % state.lightboxItems.length;
  updateLightboxView();
}

function closeLightbox() {
  const dlg = document.getElementById('media-lightbox');
  if (dlg && typeof dlg.close === 'function') dlg.close();
}

// ============================================================================
// 6. ACERVO CIENTÍFICO: 18 PRANCHAS (2023) & 23 TABELAS AUDITADAS — ABA 5
// ============================================================================
const FIG_BADGES = {
  mapas: { label: 'Mapa Cartográfico', cls: 'bg-[#1B4332] text-[#E9D8A6]' },
  nuvens3d: { label: 'Nuvem LiDAR 3D', cls: 'bg-[#005F73] text-white' },
  graficos: { label: 'Gráfico / Perfil', cls: 'bg-amber-700 text-white' },
};

function loadTabelasCatalogOnce() {
  if (state.tabelasPromise) return state.tabelasPromise;
  state.tabelasPromise = fetch('data/dissertacao_tabelas.json')
    .then((r) => r.json())
    .then((data) => {
      state.tabelasData = data;
      const q1 = data.find((t) => t.id === 'quadro-1-flora');
      const countEl = document.getElementById('quadro1-taxon-count');
      if (q1 && countEl) {
        countEl.textContent = String(q1.rows.length);
      }
      return data;
    });
  return state.tabelasPromise;
}

function ensureAcervoCientificoLoaded() {
  if (!state.acervoLoaded) {
    state.acervoLoaded = true;
    fetch('data/figuras_dissertacao.json')
      .then((r) => r.json())
      .then((data) => {
        state.figurasData = data;
        renderFigurasGrid('all');
      })
      .catch(() => {
        const g = document.getElementById('figuras-grid');
        if (g) g.innerHTML = '<div class="col-span-full text-center py-8 text-xs text-red-600">Erro ao carregar pranchas da dissertação.</div>';
      });
  }

  loadTabelasCatalogOnce()
    .then(() => {
      renderDissertacaoTables();
    })
    .catch(() => {
      const tl = document.getElementById('tabelas-list');
      if (tl) tl.innerHTML = '<div class="text-center py-8 text-xs text-red-600">Erro ao carregar tabelas científicas.</div>';
    });
}

function renderFigurasGrid(catFilter) {
  state.figFilter = catFilter || 'all';
  document.querySelectorAll('[data-fig-filter]').forEach((b) => {
    b.classList.toggle('active', b.dataset.figFilter === state.figFilter);
  });
  const grid = document.getElementById('figuras-grid');
  if (!grid || !state.figurasData) return;

  const list = state.figurasData.filter((f) => state.figFilter === 'all' || f.category === state.figFilter);
  grid.innerHTML = list.map((fig, idx) => {
    const b = FIG_BADGES[fig.category] || { label: fig.category, cls: 'bg-slate-800 text-white' };
    return `
      <button type="button" onclick="openLightbox('figuras', ${idx})"
        class="group text-left bg-slate-50 border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:border-[#1B4332] transition flex flex-col cursor-pointer">
        <div class="relative aspect-[16/10] w-full bg-white overflow-hidden border-b border-slate-200">
          <img src="${escapeHtml(fig.thumb)}" alt="${escapeHtml(fig.title)}" loading="lazy"
            class="w-full h-full object-contain p-1 group-hover:scale-105 transition duration-300" />
          <span class="absolute top-2 left-2 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${b.cls}">
            ${escapeHtml(b.label)}
          </span>
        </div>
        <div class="p-3.5">
          <h3 class="text-xs sm:text-sm font-bold text-[#1B4332] leading-snug">${escapeHtml(fig.title)}</h3>
          <p class="mt-1 text-[11.5px] text-slate-600 line-clamp-2">${escapeHtml(fig.caption)}</p>
        </div>
      </button>
    `;
  }).join('');
}

function setTableFilter(cat) {
  state.tblFilter = cat || 'all';
  state.floraThreatFilter = 'all';
  state.preferredOpenTableId = null;
  document.querySelectorAll('[data-tbl-filter]').forEach((b) => {
    b.classList.toggle('active', b.dataset.tblFilter === state.tblFilter);
  });
  document.querySelectorAll('[data-flora-threat]').forEach((b) => {
    b.classList.toggle('active', b.dataset.floraThreat === 'all');
  });
  renderDissertacaoTables();
}

function openFloraTable(preferredId = 'quadro-1-flora') {
  state.tblFilter = 'flora';
  state.preferredOpenTableId = preferredId;
  document.querySelectorAll('[data-tbl-filter]').forEach((b) => {
    b.classList.toggle('active', b.dataset.tblFilter === 'flora');
  });
  switchTab('acervo-cientifico', true);
  renderDissertacaoTables();
  setTimeout(() => {
    const targetEl = document.getElementById('details-' + preferredId) || document.getElementById('tabelas-cientificas-box');
    if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 140);
}

function renderDissertacaoTables() {
  const container = document.getElementById('tabelas-list');
  if (!container || !state.tabelasData) return;

  const q = (document.getElementById('table-search-input')?.value || '').trim().toLowerCase();
  const threatFilter = state.floraThreatFilter || 'all';
  const matchesFloraThreat = (row) => {
    if (threatFilter === 'all') return true;
    const statusTxt = String(row[3] || '').toLowerCase();
    const srcTxt = String(row[4] || '').toLowerCase();
    if (threatFilter === 'cren') return /\b(cr|en)\b|criticamente em perigo|em perigo/.test(statusTxt);
    if (threatFilter === 'vu') return /\bvu\b|vulnerável|vulneravel/.test(statusTxt);
    if (threatFilter === 'endemica') return statusTxt.includes('endêmica') || statusTxt.includes('endemica');
    if (threatFilter === 'campo') return srcTxt.includes('parcelas') || srcTxt.includes('campo');
    return true;
  };
  const formatFloraCell = (tableId, colIdx, cellVal) => {
    const safe = escapeHtml(cellVal);
    if (tableId !== 'quadro-1-flora' || colIdx !== 3) return safe;
    const badges = [];
    if (/\bCR\b|Criticamente em Perigo/i.test(cellVal)) badges.push('<span class="threat-badge threat-cr">CR</span>');
    if (/\bEN\b|Em Perigo(?!\s*\(CR)/i.test(cellVal) && !/Criticamente em Perigo/i.test(cellVal)) badges.push('<span class="threat-badge threat-en">EN</span>');
    if (/\bVU\b|Vulnerável/i.test(cellVal)) badges.push('<span class="threat-badge threat-vu">VU</span>');
    if (/Endêmica/i.test(cellVal)) badges.push('<span class="threat-badge threat-end">Endêmica</span>');
    return badges.length ? `${badges.join('')}${safe}` : safe;
  };

  const filtered = state.tabelasData.filter((t) => {
    if (state.tblFilter !== 'all' && t.category !== state.tblFilter) return false;
    if (threatFilter !== 'all' && t.id !== 'quadro-1-flora') return false;
    if (!q) return true;
    if (t.title.toLowerCase().includes(q) || t.categoryLabel.toLowerCase().includes(q)) return true;
    return t.headers.some((h) => h.toLowerCase().includes(q)) ||
      t.rows.some((r) => r.some((cell) => cell.toLowerCase().includes(q)));
  });

  if (!filtered.length) {
    container.innerHTML = '<div class="text-center py-8 text-xs text-slate-500">Nenhuma tabela encontrada para este filtro.</div>';
    return;
  }

  container.innerHTML = filtered.map((t, idx) => {
    const visibleRows = t.id === 'quadro-1-flora'
      ? t.rows.filter((r) => matchesFloraThreat(r) && (!q || r.some((c) => String(c).toLowerCase().includes(q)) || t.title.toLowerCase().includes(q)))
      : t.rows;
    const shouldOpen = (threatFilter !== 'all' && t.id === 'quadro-1-flora') || (state.preferredOpenTableId ? (t.id === state.preferredOpenTableId) : (idx === 0));
    return `
    <details id="details-${escapeHtml(t.id)}" class="table-card border border-slate-200 rounded-xl bg-slate-50/60 overflow-hidden" ${shouldOpen ? 'open' : ''}>
      <summary class="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-white hover:bg-slate-50 transition">
        <div class="flex items-start sm:items-center gap-2.5 min-w-0 flex-1">
          <span class="shrink-0 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#E9D8A6]/60 text-[#1B4332]">${escapeHtml(t.code)}</span>
          <div class="min-w-0">
            <div class="text-xs sm:text-sm font-bold text-slate-900 leading-snug">${escapeHtml(t.shortTitle)}</div>
            <div class="text-[11px] text-[#005F73] font-medium">${escapeHtml(t.categoryLabel)} • ${visibleRows.length} linhas</div>
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <span class="text-[10.5px] font-semibold px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-[#1B4332]">CSV</span>
          <span class="chevron-icon text-slate-400 transition-transform text-sm" aria-hidden="true">▾</span>
        </div>
      </summary>
      <div class="p-3 sm:p-4 border-t border-slate-200 bg-white">
        <div class="flex items-center justify-between gap-2 mb-2.5">
          <span class="text-[11px] text-slate-500">Dados auditados — Dissertação v13 Final</span>
          <button type="button" onclick="exportTableCsv('${escapeHtml(t.id)}')"
            class="text-[11px] font-semibold px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-[#1B4332] hover:bg-emerald-100 cursor-pointer">
            ⬇ Exportar CSV (${escapeHtml(t.code)})
          </button>
        </div>
        <div class="pnml-table-wrap" data-i18n-skip lang="pt-BR">
          <table class="pnml-table">
            <caption class="sr-only">${escapeHtml(t.title)}</caption>
            <thead>
              <tr>${t.headers.map((h) => `<th scope="col">${escapeHtml(h)}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${visibleRows.map((r) => `<tr>${r.map((c, ci) => `<td>${formatFloraCell(t.id, ci, c)}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </details>
  `;
  }).join('');
}

function exportTableCsv(tableId) {
  if (!state.tabelasData) return;
  const tbl = state.tabelasData.find((t) => t.id === tableId);
  if (!tbl) return;
  const csvEsc = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
  const lines = [
    tbl.headers.map(csvEsc).join(';'),
    ...tbl.rows.map((r) => r.map(csvEsc).join(';')),
  ];
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${tbl.id}_PNMLII.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ============================================================================
// 7. FOTOLIVRO DIGITAL & MODAL DA DISSERTAÇÃO — ABA 6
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
    window.open('docs/Dissertacao_Mestrado_PNML_II_1957_2023_v13_final.pdf', '_blank', 'noopener');
  }
}

function closeDissertacaoModal() {
  const dlg = document.getElementById('dissertacao-dialog');
  if (dlg && typeof dlg.close === 'function') {
    dlg.close();
  }
}

// ============================================================================
// 8. COMPARADOR INTERATIVO ANTES × DEPOIS (1957 ↔ 2023) & GLOSSÁRIO ACESSÍVEL
// ============================================================================
function setComparePosition(pct) {
  const val = Math.max(0, Math.min(100, Number(pct)));
  const stage = document.getElementById('compare-1957-2023');
  const ov = document.getElementById('compare-slider-overlay');
  const bar = document.getElementById('compare-slider-bar');
  const readout = document.getElementById('compare-readout');
  const valueText = `${val}% 1957 e ${100 - val}% 2023`;

  if (stage) stage.style.setProperty('--compare-pos', `${val}%`);
  [ov, bar].forEach((input) => {
    if (!input) return;
    input.value = String(val);
    input.setAttribute('aria-valuetext', valueText);
    input.style.setProperty('--attr-min', input.min || '0');
    input.style.setProperty('--attr-max', input.max || '100');
    input.style.setProperty('--control-value', String(val));
  });
  if (readout) {
    readout.textContent = `${val}% 1957 • ${100 - val}% 2023`;
  }
}

function initCompareSlider() {
  const ov = document.getElementById('compare-slider-overlay');
  const bar = document.getElementById('compare-slider-bar');
  if (!ov && !bar) return;
  setComparePosition(50);
  if (ov) ov.addEventListener('input', () => setComparePosition(ov.value));
  if (bar) bar.addEventListener('input', () => setComparePosition(bar.value));
}

function initGlossaryTooltips() {
  const wraps = Array.from(document.querySelectorAll('.glossary-wrap'));
  if (!wraps.length) return;

  wraps.forEach((wrap) => {
    const btn = wrap.querySelector('.glossary-term');
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !wrap.classList.contains('tip-open');
      wraps.forEach((w) => {
        w.classList.remove('tip-open');
        w.classList.remove('tip-dismissed');
      });
      if (willOpen) wrap.classList.add('tip-open');
    });
    wrap.addEventListener('mouseleave', () => wrap.classList.remove('tip-dismissed'));
    wrap.addEventListener('focusout', () => {
      wrap.classList.remove('tip-dismissed');
      wrap.classList.remove('tip-open');
    });
  });

  document.addEventListener('click', () => {
    wraps.forEach((w) => w.classList.remove('tip-open'));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      wraps.forEach((w) => {
        w.classList.remove('tip-open');
        if (w.matches(':hover, :focus-within')) {
          w.classList.add('tip-dismissed');
        }
      });
    }
  });
}

function initDialogLightDismissFallback() {
  if ('closedBy' in HTMLDialogElement.prototype) return;
  document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isDialogContent = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (!isDialogContent) {
        dialog.close();
      }
    });
  });
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top-btn');
  const sentinel = document.getElementById('top-sentinel');
  const heading = document.getElementById('topo-heading');
  if (!btn) return;

  // Fallback IntersectionObserver quando container scroll-state queries não forem suportadas
  if (sentinel && typeof IntersectionObserver !== 'undefined' && (!window.CSS || !CSS.supports('container-type', 'scroll-state'))) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        document.documentElement.classList.toggle('scrolled', !entry.isIntersecting);
      });
    });
    observer.observe(sentinel);
  }

  // Preserva foco acessível caso o botão desapareça no topo (ex: tecla Home/PageUp)
  btn.addEventListener('focusout', (e) => {
    if (e.relatedTarget === null && window.scrollY < 40 && heading) {
      heading.focus({ preventScroll: true });
    }
  });

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (heading) {
      heading.focus({ preventScroll: true });
    }
  });
}

// ============================================================================
// INICIALIZAÇÃO
// ============================================================================
// 10. FILTRO FLORA (QUADRO 1), BUSCA GLOBAL, COMO CITAR & COPY BUTTON (MWG)
// ============================================================================
function setFloraThreatFilter(threat) {
  state.floraThreatFilter = threat || 'all';
  if (state.floraThreatFilter !== 'all') {
    state.tblFilter = 'flora';
    state.preferredOpenTableId = 'quadro-1-flora';
    document.querySelectorAll('[data-tbl-filter]').forEach((b) => {
      b.classList.toggle('active', b.dataset.tblFilter === 'flora');
    });
  }
  document.querySelectorAll('[data-flora-threat]').forEach((b) => {
    b.classList.toggle('active', b.dataset.floraThreat === state.floraThreatFilter);
  });
  renderDissertacaoTables();
}

const CITATIONS = {
  abnt: 'HOLOWKA, M. A. Análise espaço-temporal da dinâmica da paisagem e modelagem tridimensional por RPAS-LiDAR no Parque Natural Municipal do Linguado II (1957–2023): subsídios ao Plano de Manejo e valoração do Carbono Azul. 2026. 194 f. Dissertação (Mestrado Profissional em Ciências Ambientais) – Instituto Federal Catarinense, Campus Araquari, Araquari, 2026. Observatório Digital disponível em: https://pnml2.github.io/.',
  apa: 'Holowka, M. A. (2026). Análise espaço-temporal da dinâmica da paisagem e modelagem tridimensional por RPAS-LiDAR no Parque Natural Municipal do Linguado II (1957–2023): subsídios ao Plano de Manejo e valoração do Carbono Azul [Master\'s thesis, Instituto Federal Catarinense – Campus Araquari]. PNML II Digital Observatory. https://pnml2.github.io/',
  bibtex: `@mastersthesis{holowka2026pnml2,
  author  = {Holowka, Matheus Andrade},
  title   = {Análise espaço-temporal da dinâmica da paisagem e modelagem tridimensional por RPAS-LiDAR no Parque Natural Municipal do Linguado II (1957--2023): subsídios ao Plano de Manejo e valoração do Carbono Azul},
  school  = {Instituto Federal Catarinense -- Campus Araquari (PPGTA)},
  year    = {2026},
  address = {Araquari, SC, Brasil},
  pages   = {194},
  url     = {https://pnml2.github.io/}
}`,
};

function setCitationFormat(fmt) {
  const box = document.getElementById('citation-box');
  if (!box || !CITATIONS[fmt]) return;
  box.textContent = CITATIONS[fmt];
  document.querySelectorAll('[data-cite-fmt]').forEach((b) => {
    b.classList.toggle('active', b.dataset.citeFmt === fmt);
  });
}

function initCopyButtons() {
  const timers = new WeakMap();
  let lastMessage = '';

  function legacyCopy(text) {
    const previousFocus = document.activeElement;
    const field = Object.assign(document.createElement('textarea'), { value: text });
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
    document.body.append(field);
    field.select();
    try {
      return document.execCommand('copy');
    } finally {
      field.remove();
      previousFocus?.focus({ preventScroll: true });
    }
  }

  function report(button, ok) {
    const tip = button.nextElementSibling;
    if (!tip) return;
    clearTimeout(timers.get(button));
    button.removeAttribute('data-copied');
    button.removeAttribute('data-failed');
    const isEn = document.documentElement.lang === 'en-US';
    let message = ok ? (isEn ? 'Copied' : 'Copiado') : (isEn ? 'Copy failed' : 'Falha ao copiar');
    if (message === lastMessage) message += '\u00A0';
    lastMessage = message;
    tip.textContent = '';
    void button.offsetWidth;
    button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
    requestAnimationFrame(() => { tip.textContent = message; });
    timers.set(button, setTimeout(() => {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      tip.textContent = '';
    }, 2200));
  }

  async function copy(button, target) {
    const text = target.matches('input, textarea') ? target.value : target.innerText.trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      report(button, true);
    } catch {
      if (legacyCopy(text)) report(button, true);
      else report(button, false);
    }
  }

  if ('CommandEvent' in window) {
    document.addEventListener('command', (event) => {
      if (event.command === '--copy') copy(event.source, event.target);
    }, true);
  } else {
    document.addEventListener('click', (event) => {
      if (event.defaultPrevented) return;
      const button = event.target.closest('button[command="--copy"]');
      if (!button) return;
      const target = document.getElementById(button.getAttribute('commandfor'));
      if (target) copy(button, target);
    });
  }
}

const STATIC_SEARCH_ITEMS = [
  { title: 'Dinâmica Multitemporal 1957–2023 (4 Macroclasses)', cat: 'Visão Geral', kw: '1957 1978 2012 2023 restinga manguezal apicum evolucao grafico', tab: 'visao-geral', anchor: 'sec-graficos' },
  { title: 'Linha do Tempo Histórica (1907–2024)', cat: 'Visão Geral', kw: 'timeline historico canal linguado 1907 1935 decreto 2015', tab: 'visao-geral', anchor: 'sec-timeline' },
  { title: 'Comparador Antes × Depois (1957 ↔ 2023)', cat: 'Visão Geral', kw: 'comparador cortina antes depois 1957 2023 mapa', tab: 'visao-geral', anchor: 'sec-comparador' },
  { title: 'Zoneamento Ambiental (6 Zonas SNUC)', cat: 'Visão Geral', kw: 'zoneamento snuc zi zpe zra zocf zsca zue vila antenor sambaqui pedreira br-280', tab: 'visao-geral', anchor: 'sec-zoneamento' },
  { title: 'Valoração Híbrida de Carbono Azul (18.816,45 Mg C)', cat: 'Visão Geral', kw: 'carbono azul co2e ipcc tier solo gleissolo biomassa agb incerteza', tab: 'visao-geral', anchor: 'sec-carbono' },
  { title: 'Flora Ameaçada & Parcelas de Campo (n = 2)', cat: 'Visão Geral', kw: 'flora ameacada parcelas campo calophyllum euterpe ocotea bromelia mma consema', tab: 'visao-geral', anchor: 'sec-flora' },
  { title: 'Linha de Base Zero (Baseline Zero) — Canal do Linguado', cat: 'Visão Geral', kw: 'baseline zero dragagem reabertura avs sem sulfetos metais hgeohnor2020', tab: 'visao-geral', anchor: 'sec-baseline' },
  { title: 'Educação Ambiental, Escolas & Ficha Metodológica', cat: 'Visão Geral', kw: 'educacao escolas professores metodologia florestasc iffsc monitorasc', tab: 'visao-geral', anchor: 'sec-educacao' },
  { title: 'Modelo 3D Interativo RPAS-LiDAR 4K & Vídeos', cat: 'Modelo 3D', kw: 'modelo 3d webgl lidar nuvem pontos mdt mds video sobrevoo', tab: 'modelo-3d' },
  { title: 'Tour Virtual 360° (27 Pontos Geotagados)', cat: 'Tour 360°', kw: 'tour 360 panoramica pannellum manguezal restinga canal orla', tab: 'tour-360' },
  { title: 'Galeria de Fotos Aéreas, Drone & Fauna Ameaçada (24 fotos)', cat: 'Galeria', kw: 'fotos drone guara guaiamum fauna album little planet', tab: 'album-fotos' },
  { title: 'Dissertação de Mestrado PDF (v13 Final • 194 f.)', cat: 'Downloads', kw: 'dissertacao pdf download tese mestrado v13 abnt', tab: 'fotolivro-acervo' },
  { title: 'Fotolivro Digital Gratuito (32 páginas)', cat: 'Downloads', kw: 'fotolivro livro pdf historia 32 paginas', tab: 'fotolivro-acervo' },
  { title: 'GeoPackages SIG (.gpkg) — 6 Zonas SNUC & CONAMA 417', cat: 'Dados Abertos', kw: 'geopackage gpkg qgis sig vetorial conama 417 zonas', tab: 'fotolivro-acervo' },
  { title: 'Como Citar (ABNT, APA, BibTeX) & Licença CC BY 4.0', cat: 'Referência', kw: 'como citar referencia abnt apa bibtex licenca cc by 4.0', tab: 'fotolivro-acervo', anchor: 'sec-como-citar' },
];

let globalSearchMatches = [];

function runGlobalSearch(raw) {
  const box = document.getElementById('global-search-results');
  if (!box) return;
  const q = String(raw || '').trim().toLowerCase();
  if (q.length < 2) {
    box.classList.add('hidden');
    box.innerHTML = '';
    globalSearchMatches = [];
    return;
  }

  const hits = [];
  STATIC_SEARCH_ITEMS.forEach((item) => {
    if (item.title.toLowerCase().includes(q) || item.kw.includes(q)) {
      hits.push(item);
    }
  });

  if (state.tabelasData) {
    state.tabelasData.forEach((t) => {
      if (t.title.toLowerCase().includes(q) || t.code.toLowerCase().includes(q)) {
        hits.push({ title: `${t.code}: ${t.shortTitle}`, cat: 'Tabelas CSV', tab: 'acervo-cientifico', tableId: t.id });
      }
      if (t.id === 'quadro-1-flora') {
        t.rows.forEach((r) => {
          const joined = r.join(' ').toLowerCase();
          if (joined.includes(q)) {
            hits.push({ title: `${r[1]} (${r[2]})`, cat: 'Flora • Quadro 1', tab: 'acervo-cientifico', tableId: 'quadro-1-flora', tableQuery: r[1] });
          }
        });
      }
    });
  }

  globalSearchMatches = hits.slice(0, 10);
  if (!globalSearchMatches.length) {
    box.innerHTML = '<div class="p-3 text-xs text-slate-500">Nenhum resultado encontrado no portal.</div>';
    box.classList.remove('hidden');
    return;
  }

  box.innerHTML = globalSearchMatches.map((m, idx) => `
    <button type="button" class="global-search-item" onclick="selectGlobalSearch(${idx})">
      <span class="text-xs font-semibold text-slate-800 truncate">${escapeHtml(m.title)}</span>
      <span class="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-[#1B4332] border border-emerald-200">${escapeHtml(m.cat)}</span>
    </button>
  `).join('');
  box.classList.remove('hidden');
}

function selectGlobalSearch(idx) {
  const item = globalSearchMatches[idx];
  const box = document.getElementById('global-search-results');
  if (box) box.classList.add('hidden');
  if (!item) return;

  if (item.tableId) {
    state.tblFilter = item.tableId === 'quadro-1-flora' ? 'flora' : 'all';
    state.floraThreatFilter = 'all';
    state.preferredOpenTableId = item.tableId;
    document.querySelectorAll('[data-tbl-filter]').forEach((b) => b.classList.toggle('active', b.dataset.tblFilter === state.tblFilter));
    document.querySelectorAll('[data-flora-threat]').forEach((b) => b.classList.toggle('active', b.dataset.floraThreat === 'all'));
    const tblInput = document.getElementById('table-search-input');
    if (tblInput) tblInput.value = item.tableQuery || '';
    switchTab('acervo-cientifico', true);
    renderDissertacaoTables();
    setTimeout(() => {
      document.getElementById('details-' + item.tableId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
    return;
  }

  switchTab(item.tab || 'visao-geral', true);
  if (item.anchor) {
    setTimeout(() => {
      document.getElementById(item.anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  }
}

document.addEventListener('click', (e) => {
  const box = document.getElementById('global-search-results');
  const inp = document.getElementById('global-portal-search');
  if (box && !box.classList.contains('hidden') && !box.contains(e.target) && e.target !== inp) {
    box.classList.add('hidden');
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const box = document.getElementById('global-search-results');
    if (box) box.classList.add('hidden');
  }
});

// ============================================================================
// 11. INICIALIZAÇÃO DO PORTAL
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initCompareSlider();
  initGlossaryTooltips();
  initDialogLightDismissFallback();
  initBackToTop();
  initCopyButtons();

  document.addEventListener('pnml:langchange', () => {
    if (state.chartsInited) {
      initCharts(true);
    }
    if (state.tourInited) {
      updateFeaturedSceneBanner(state.currentSceneId || '344');
      renderAll27Grid(state.panoFilter || 'all');
      if (state.panoViewer && typeof pannellum !== 'undefined') {
        try {
          const curScene = state.panoViewer.getScene ? state.panoViewer.getScene() : (state.currentSceneId || '344');
          state.panoViewer.destroy();
          state.panoViewer = pannellum.viewer('pnml-panorama', {
            default: {
              firstScene: curScene || '344',
              author: 'Matheus Andrade Holowka / PPGTA-IFC',
              sceneFadeDuration: 350,
              autoRotate: -0.7,
              compass: false,
            },
            scenes: buildPannellumScenes(),
          });
        } catch (e) {}
      }
    }
    if (state.albumLoaded && state.albumData) {
      renderAlbumGrid(state.albumFilter);
    }
    if (state.acervoLoaded && state.figurasData) {
      renderFigurasGrid(state.figFilter);
    }
    if (state.tabelasData && state.activeTab === 'acervo-cientifico') {
      renderDissertacaoTables();
    }
    if (state.lightboxItems.length && document.getElementById('media-lightbox')?.open) {
      updateLightboxView();
    }
    const bar = document.getElementById('compare-slider-bar');
    if (bar) setComparePosition(bar.value);
  });

  // Sincroniza dinamicamente o contador de táxons do Quadro 1 a partir do JSON oficial
  loadTabelasCatalogOnce().catch(() => {});

  const heroVid = document.getElementById('hero-video-3d');
  if (heroVid) {
    heroVid.muted = true;
    heroVid.loop = true;
    heroVid.play().catch(() => {});
  }

  initHeroAmbientVideo();

  const lb = document.getElementById('media-lightbox');
  if (lb) {
    document.addEventListener('keydown', (e) => {
      if (!lb.open) return;
      if (e.key === 'ArrowRight') stepLightbox(1);
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
    });
  }
});

/* ============================================================================
 * VÍDEO AMBIENTE NO HERO (GUARÁS / DOSSEL / DRONE) + REDUCED MOTION (WCAG 2.2.2)
 * ============================================================================ */
const HERO_SCENES = {
  guaras: {
    type: 'video',
    src: 'media/videos/PNML_II_Guaras_Manguezal_web.mp4',
    poster: 'media/videos/poster_guaras_manguezal.jpg',
    badgePt: 'Fauna Estuarina em Movimento • PNML II (176,27 ha)',
    badgeEn: 'Living Estuarine Wildlife • PNML II (176.27 ha)',
  },
  mangue: {
    type: 'video',
    src: 'media/videos/PNML_II_Raizes_Manguezal_web.mp4',
    poster: 'media/videos/poster_raizes_manguezal.jpg',
    badgePt: 'Rizóforos & Fluxo de Maré • Carbono Azul (264,98 Mg C/ha)',
    badgeEn: 'Prop Roots & Tidal Flow • Blue Carbon (264.98 Mg C/ha)',
  },
  dossel: {
    type: 'video',
    src: 'media/videos/PNML_II_Cenario_Costeiro_web.mp4',
    poster: 'media/videos/poster_cenario_costeiro.jpg',
    badgePt: 'Dossel Clímax da Restinga Arbórea • PNML II (176,27 ha)',
    badgeEn: 'Climax Arboreal Restinga Canopy • PNML II (176.27 ha)',
  },
  drone: {
    type: 'image',
    badgePt: 'Vista Aérea Oficial • PNML II (176,27 ha)',
    badgeEn: 'Official Aerial View • PNML II (176.27 ha)',
  },
};

let currentHeroScene = 'guaras';
let heroReducedMotion = false;

function updateHeroToggleLabel() {
  const btn = document.getElementById('hero-ambient-toggle');
  const vid = document.getElementById('hero-ambient-video');
  if (!btn || !vid) return;
  const isEn = document.documentElement.lang === 'en-US';
  if (currentHeroScene === 'drone') {
    btn.hidden = true;
    return;
  }
  btn.hidden = false;
  btn.textContent = vid.paused
    ? (isEn ? 'Play' : 'Reproduzir')
    : (isEn ? 'Pause' : 'Pausar');
}

function setHeroScene(key) {
  const cfg = HERO_SCENES[key] || HERO_SCENES.guaras;
  currentHeroScene = key;

  document.querySelectorAll('[data-hero-scene]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.heroScene === key);
  });

  const badge = document.getElementById('hero-scene-badge');
  if (badge) {
    const isEn = document.documentElement.lang === 'en-US';
    badge.textContent = isEn ? cfg.badgeEn : cfg.badgePt;
  }

  const vid = document.getElementById('hero-ambient-video');
  const srcEl = document.getElementById('hero-ambient-src');
  if (!vid || !srcEl) return;

  if (cfg.type === 'image') {
    vid.pause();
    vid.classList.add('is-hidden');
    updateHeroToggleLabel();
    return;
  }

  vid.classList.remove('is-hidden');
  if (srcEl.getAttribute('src') !== cfg.src) {
    vid.poster = cfg.poster;
    srcEl.setAttribute('src', cfg.src);
    vid.load();
  }
  vid.muted = true;
  vid.loop = true;
  if (!heroReducedMotion) {
    vid.play().then(updateHeroToggleLabel).catch(updateHeroToggleLabel);
  } else {
    vid.pause();
    updateHeroToggleLabel();
  }
}

function toggleHeroAmbientPlayback() {
  const vid = document.getElementById('hero-ambient-video');
  if (!vid || currentHeroScene === 'drone') return;
  if (vid.paused) {
    vid.play().then(updateHeroToggleLabel).catch(updateHeroToggleLabel);
  } else {
    vid.pause();
    updateHeroToggleLabel();
  }
}

function initHeroAmbientVideo() {
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  function syncReducedMotion(prefersReducedMotion) {
    heroReducedMotion = prefersReducedMotion;
    for (const video of document.querySelectorAll('video[autoplay]')) {
      if (prefersReducedMotion) {
        video.removeAttribute('autoplay');
        video.pause();
      }
    }
    updateHeroToggleLabel();
  }
  syncReducedMotion(reducedMotionQuery.matches);
  reducedMotionQuery.addEventListener('change', (event) => {
    syncReducedMotion(event.matches);
  });

  const vid = document.getElementById('hero-ambient-video');
  if (vid) {
    vid.addEventListener('play', updateHeroToggleLabel);
    vid.addEventListener('pause', updateHeroToggleLabel);
    if (!heroReducedMotion) {
      vid.muted = true;
      vid.loop = true;
      vid.play().catch(() => {});
    }
  }
  document.addEventListener('pnml:langchange', () => {
    const cfg = HERO_SCENES[currentHeroScene];
    const badge = document.getElementById('hero-scene-badge');
    if (cfg && badge) {
      badge.textContent = document.documentElement.lang === 'en-US' ? cfg.badgeEn : cfg.badgePt;
    }
    updateHeroToggleLabel();
  });
}
