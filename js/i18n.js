/* ============================================================================
   Portal PNML II — Seletor de Idioma PT-BR ⇄ EN-US (sem dependências)
   - Dicionário baseado no texto original em português (fonte única de verdade)
   - Traduz texto estático, atributos acessíveis (alt, aria-label, placeholder,
     title, aria-valuetext) e conteúdo dinâmico via MutationObserver
   - Converte separadores decimais (176,27 → 176.27) apenas no modo EN-US
   - Preferência persistida em localStorage e no parâmetro de URL ?lang=en
   ============================================================================ */
(function () {
  'use strict';

  const STORAGE_KEY = 'pnml-lang';
  const ATTRS = ['alt', 'aria-label', 'placeholder', 'title', 'aria-valuetext'];
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA']);

  // --------------------------------------------------------------------------
  // DICIONÁRIO PT-BR → EN-US (números mantidos no formato PT; convertidos depois)
  // --------------------------------------------------------------------------
  const DICT = {
    // ---- Head / metadados ----
    "PNML II — Observatório Geoespacial 3D, Flora, Carbono Azul e Plano de Manejo": "PNML II — 3D Geospatial Observatory, Flora, Blue Carbon & Management Plan",
    "Observatório Digital Público do Parque Natural Municipal do Linguado II (Balneário Barra do Sul, SC — Dissertação v13 Final): Modelo 3D RPAS-LiDAR 4K, Comparador 1957↔2023, Tour Virtual 360°, Flora Ameaçada e Parcelas de Campo (n=2), Carbono Azul e Fotolivro.": "Public Digital Observatory of Linguado II Municipal Nature Park (Balneário Barra do Sul, SC, Brazil — Final Thesis v13): 4K RPAS-LiDAR 3D model, 1957↔2023 comparison, 360° virtual tour, threatened flora and field plots (n=2), Blue Carbon and photobook.",
    "Parque Natural Municipal do Linguado II — Observatório Geoespacial 3D, Flora & Carbono Azul": "Linguado II Municipal Nature Park — 3D Geospatial Observatory, Flora & Blue Carbon",
    "Explore o modelo 3D RPAS-LiDAR 4K, comparador histórico 1957↔2023, tour virtual 360°, flora ameaçada, parcelas de campo (n=2) e dados auditados da Dissertação v13 Final (PPGTA/IFC & SEMMAM).": "Explore the 4K RPAS-LiDAR 3D model, the 1957↔2023 historical comparison, the 360° virtual tour, threatened flora, field plots (n=2) and audited data from the Final Thesis v13 (PPGTA/IFC & SEMMAM).",
    "Parque Natural Municipal do Linguado II — Observatório Digital 3D": "Linguado II Municipal Nature Park — 3D Digital Observatory",
    "Dinâmica costeira 1957–2023, RPAS-LiDAR 3D, Flora da Restinga, Carbono Azul e Subsídios ao Plano de Manejo (Balneário Barra do Sul, SC).": "Coastal dynamics 1957–2023, 3D RPAS-LiDAR, Restinga flora, Blue Carbon and support for the Management Plan (Balneário Barra do Sul, SC, Brazil).",

    // ---- Cabeçalho ----
    "Observatório Digital Público • Decreto Municipal nº 2.015/2024": "Public Digital Observatory • Municipal Decree No. 2.015/2024",
    "Balneário Barra do Sul • Baía da Babitonga (SC)": "Balneário Barra do Sul • Babitonga Bay (SC, Brazil)",
    "Parque Natural Municipal do Linguado II (PNML II)": "Linguado II Municipal Nature Park (PNML II)",
    "Observatório Geoespacial 3D, Dinâmica da Paisagem (1957–2023), Carbono Azul e Subsídios ao Plano de Manejo": "3D Geospatial Observatory, Landscape Dynamics (1957–2023), Blue Carbon and Support for the Management Plan",
    "Mestrado Profissional em Ciências Ambientais": "Professional Master's in Environmental Sciences",
    "Dados RPAS-LiDAR (2023):": "RPAS-LiDAR data (2023):",
    "Gestão Municipal:": "Municipal Management:",
    "Prefeitura de Balneário Barra do Sul / SEMMAM (Decreto Municipal nº 2.015/2024)": "City of Balneário Barra do Sul / SEMMAM (Municipal Decree No. 2.015/2024)",
    "Mestrado PPGTA / IFC": "PPGTA / IFC Master's Program",
    "Site da SEMMAM": "SEMMAM Website",
    "Pesquisa UNIVALI": "UNIVALI Research",
    "Grupo Pró-Babitonga": "Pro-Babitonga Group (GPB)",
    "MPF Joinville": "Federal Prosecutor (MPF Joinville)",
    "Símbolo do Parque Natural Municipal do Linguado II — Santa Catarina, Brasil": "Emblem of Linguado II Municipal Nature Park — Santa Catarina, Brazil",

    // ---- Navegação ----
    "Seções do Observatório do PNML II": "PNML II Observatory sections",
    "Módulos do Portal PNML II": "PNML II Portal modules",
    "Visão Geral & Gráficos": "Overview & Charts",
    "Modelo 3D & Vídeos": "3D Model & Videos",
    "Tour Virtual 360°": "360° Virtual Tour",
    "Álbum de Fotos & Drone": "Photo & Drone Album",
    "Mapas & Tabelas": "Maps & Tables",
    "Fotolivro & Downloads": "Photobook & Downloads",

    // ---- Aba 1: vitrine ----
    "Vista Aérea Oficial • PNML II (176,27 ha)": "Official Aerial View • PNML II (176,27 ha)",
    "Ilha do Linguado — Mosaico de Restinga Arbórea, Manguezal e Apicum na Baía da Babitonga": "Linguado Island — Mosaic of Restinga Forest, Mangrove and Salt Flat (Apicum) in Babitonga Bay",
    "Vista aérea panorâmica do Parque Natural Municipal do Linguado II e Canal do Linguado na Baía da Babitonga": "Panoramic aerial view of Linguado II Municipal Nature Park and the Linguado Channel in Babitonga Bay",
    "🌐 Explorar Modelo 3D 4K": "🌐 Explore 4K 3D Model",
    "📸 Entrar no Tour 360°": "📸 Start the 360° Tour",
    "🚁 Álbum (24 Fotos)": "🚁 Album (24 Photos)",
    "Seu navegador não suporta vídeo HTML5.": "Your browser does not support HTML5 video.",
    "Sobrevoo 3D RPAS-LiDAR (2023)": "3D RPAS-LiDAR Flyover (2023)",
    "Relevo e Dossel Florestal do Parque": "Terrain and Forest Canopy of the Park",
    "+ Vídeos": "+ Videos",

    // ---- KPIs ----
    "Área Física Consolidada": "Consolidated Physical Area",
    "≈ 247 campos de futebol": "≈ 247 soccer fields",
    "SIRGAS 2000 / UTM 22S (EPSG:31982); Datum Vertical Imbituba": "SIRGAS 2000 / UTM 22S (EPSG:31982); Imbituba Vertical Datum",
    "Modelo oficial de conversão de altitudes do IBGE (2020) que vincula altitudes GNSS ao nível médio do mar de Imbituba (SC), corrigindo +0,34 m em relação ao antigo MAPGEO2010.": "Official IBGE (2020) height conversion model linking GNSS heights to the Imbituba (SC) mean sea level, a +0,34 m correction relative to the former MAPGEO2010.",
    "(+0,34 m sobre MAPGEO2010).": "(+0,34 m over MAPGEO2010).",
    "Restinga Arbórea (1957–2023)": "Restinga Forest (1957–2023)",
    "Área Ajustada de Olofsson": "Olofsson Adjusted Area",
    "Estimador estatístico pós-estratificado (Olofsson et al., 2014) que corrige vieses de classificação do mapa usando a matriz de erros amostral e calcula o intervalo de confiança de 95%.": "Post-stratified statistical estimator (Olofsson et al., 2014) that corrects map classification bias using the sample error matrix and computes the 95% confidence interval.",
    ": 77,83 ± 3,53 ha). Coalescência de": ": 77,83 ± 3,53 ha). Coalescence from",
    "134 manchas (1978) → 14 manchas (2023)": "134 patches (1978) → 14 patches (2023)",
    "Carbono Azul": "Blue Carbon",
    "Carbono capturado e estocado por ecossistemas costeiros vegetados (manguezais, marismas/apicuns e restingas associadas), sobretudo em solos saturados sem oxigênio por séculos.": "Carbon captured and stored by vegetated coastal ecosystems (mangroves, salt marshes/salt flats and associated restingas), mostly in waterlogged, oxygen-free soils for centuries.",
    "Auditado": "Audited",
    "≈ emissões anuais de ~15 mil automóveis": "≈ annual emissions of ~15 thousand cars",
    "Manguezal de Franja: 264,98 Mg C/ha": "Fringe Mangrove: 264,98 Mg C/ha",
    "(92,46% no solo).": "(92,46% in the soil).",
    "Maturidade Sucessional (CONAMA 417)": "Successional Maturity (CONAMA 417)",
    "em Estágio Avançado (37,53 ha) ou Primário c/ Emergentes (29,42 ha; H": "in Advanced Stage (37,53 ha) or Primary w/ Emergents (29,42 ha; H",
    "máx": "max",
    "méd": "mean",
    "17,46 m na MP-A, 18,40 m no CHM e 21,40 m na nuvem bruta; modelagem": "17,46 m at MP-A, 18,40 m in the CHM and 21,40 m in the raw point cloud;",
    "ABA": "ABA modeling",
    "Area-Based Approach (Abordagem Baseada em Área): método que relaciona métricas 3D da nuvem de pontos LiDAR em parcelas de referência com biomassa e estágios florestais em toda a área.": "Area-Based Approach: a method that relates 3D LiDAR point-cloud metrics in reference plots to biomass and forest stages across the whole area.",

    // ---- Dinâmica / gráficos ----
    "Dinâmica Multitemporal de 66 Anos (1957–2023)": "66-Year Multitemporal Dynamics (1957–2023)",
    "Quatro macroclasses funcionais sob auditoria pós-estratificada (OA": "Four functional macroclasses under post-stratified accuracy assessment (OA",
    "Gráfico de evolução da cobertura vegetal entre 1957 e 2023": "Chart of vegetation cover change between 1957 and 2023",
    "Restinga Arbórea: 77,49 ha (43,96%)": "Restinga Forest: 77,49 ha (43,96%)",
    "Restinga Herbácea: 62,81 ha (35,63%)": "Herbaceous Restinga: 62,81 ha (35,63%)",
    "Manguezal Estuarino: 14,08 ha (7,99%)": "Estuarine Mangrove: 14,08 ha (7,99%)",
    "−27,35% desde 1957 (Olofsson:": "−27,35% since 1957 (Olofsson:",
    "Apicum / Solo Exposto: 21,89 ha (12,42%)": "Salt Flat (Apicum) / Bare Soil: 21,89 ha (12,42%)",
    "Planície hipersalina (>40 PSU) de APP.": "Hypersaline flat (>40 PSU), a Permanent Preservation Area (APP).",
    "Estágios Sucessionais (CONAMA 417/2009)": "Successional Stages (CONAMA 417/2009)",
    "Random Forest / IFFSC na Restinga Arbórea (77,49 ha; OA = 92,83% — consistência algorítmica no holdout 70/30, complementar ao censo de campo).": "Random Forest / IFFSC on the Restinga Forest (77,49 ha; OA = 92,83% — algorithmic consistency on the 70/30 holdout, complementary to the field census).",
    "86,40% Madura": "86,40% Mature",
    "Gráfico de distribuição dos estágios sucessionais CONAMA 417 na Restinga Arbórea": "Chart of CONAMA 417 successional stage distribution in the Restinga Forest",
    "Primário c/ Emergentes (H ≥ 14 m):": "Primary w/ Emergents (H ≥ 14 m):",
    "Estágio Avançado (6–14 m):": "Advanced Stage (6–14 m):",
    "Estágio Médio / Borda (3–6 m):": "Intermediate Stage / Edge (3–6 m):",
    "Estágio Inicial / Clareiras (< 3 m):": "Early Stage / Gaps (< 3 m):",
    "Primário c/ Emergentes (H ≥ 14 m)": "Primary w/ Emergents (H ≥ 14 m)",
    "Estágio Avançado (6–14 m)": "Advanced Stage (6–14 m)",
    "Estágio Médio / Borda (3–6 m)": "Intermediate Stage / Edge (3–6 m)",
    "Estágio Inicial / Clareiras (< 3 m)": "Early Stage / Gaps (< 3 m)",

    // ---- Comparador ----
    "Regeneração Secular pós-1935 • Co-registro Cartográfico 1:18.000": "Century-long Regeneration after 1935 • Cartographic Co-registration 1:18.000",
    "Comparador Interativo Antes × Depois (1957 ↔ 2023)": "Interactive Before × After Comparison (1957 ↔ 2023)",
    "Arraste o divisor horizontalmente (mouse, toque ou teclado) para visualizar a expansão de": "Drag the divider horizontally (mouse, touch or keyboard) to see the",
    "+32,21% da Restinga Arbórea": "+32,21% expansion of the Restinga Forest",
    "(58,61 ha → 77,49 ha) e a coalescência dos capões florestais sobre os cordões arenosos.": "(58,61 ha → 77,49 ha) and the coalescence of forest patches over the sandy beach ridges.",
    "◀ 1957 • Aerofoto DSG (58,61 ha Arbórea)": "◀ 1957 • DSG Aerial Photo (58,61 ha Forest)",
    "2023 • RPAS-LiDAR (77,49 ha Arbórea) ▶": "2023 • RPAS-LiDAR (77,49 ha Forest) ▶",
    "Divisor comparativo entre o mapa de 1957 e o mapa de 2023": "Comparison divider between the 1957 map and the 2023 map",
    "Posição da Cortina (": "Curtain Position (",
    "Restinga Arbórea": "Restinga Forest",
    "Restinga Herbácea": "Herbaceous Restinga",
    "Manguezal": "Mangrove",
    "Mapa de cobertura vegetal do PNML II em 2023 (RPAS-LiDAR e Ortomosaico RGB): Restinga Arbórea expandida para 77,49 ha": "PNML II vegetation cover map in 2023 (RPAS-LiDAR and RGB orthomosaic): Restinga Forest expanded to 77,49 ha",
    "Mapa histórico de cobertura vegetal do PNML II em 1957 (Aerofotogrametria Cruzeiro do Sul / DSG): Restinga Arbórea com 58,61 ha": "Historical PNML II vegetation cover map in 1957 (Cruzeiro do Sul / DSG aerial survey): Restinga Forest covering 58,61 ha",

    // ---- Zoneamento ----
    "Zoneamento Ambiental (6 Zonas SNUC)": "Environmental Zoning (6 SNUC Zones)",
    "Escala cadastral 1:1.000 • Partição exata (": "Cadastral scale 1:1.000 • Exact partition (",
    "(ZI+ZPE) e": "(ZI+ZPE) and",
    "(168,72 ha c/ ZSCA)": "(168,72 ha incl. ZSCA)",
    "95,23% Proteção Estrita": "95,23% Strict Protection",
    "Gráfico de distribuição do zoneamento ambiental em seis zonas": "Chart of the environmental zoning distribution across six zones",
    "Zona Proposta": "Proposed Zone",
    "Área (ha)": "Area (ha)",
    "Zona de Intangibilidade (ZI)": "Intangibility Zone (ZI)",
    "Zona de Preservação Entremarés (ZPE)": "Intertidal Preservation Zone (ZPE)",
    "Zona de Uso Especial / Conflitante (ZUE — BR-280 + LT 138 kV)": "Special / Conflicting Use Zone (ZUE — BR-280 + 138 kV power line)",
    "Zona de Recuperação Ambiental (ZRA – Pedreira)": "Environmental Recovery Zone (ZRA – Quarry)",
    "Zona Transitória de Ocupação Consolidada (ZOCF – Vila Antenor)": "Transitional Consolidated Occupation Zone (ZOCF – Vila Antenor)",
    "Zona de Salvaguarda Cultural e Arqueológica (ZSCA – Sambaqui 33830)": "Cultural and Archaeological Safeguard Zone (ZSCA – Shell Mound 33830)",
    "Total Consolidado (Δ = 0,000000 m²)": "Consolidated Total (Δ = 0,000000 m²)",
    "Zona de Preservação Entremarés e Conservação Ecossistêmica (ZPE)": "Intertidal Preservation and Ecosystem Conservation Zone (ZPE)",
    "Zona de Uso Especial / Conflitante – Infraestrutura (ZUE)": "Special / Conflicting Use Zone – Infrastructure (ZUE)",
    "Zona Transitória de Ocupação Consolidada e Adequação Fundiária (ZOCF)": "Transitional Consolidated Occupation and Land Tenure Zone (ZOCF)",
    "Zona de Salvaguarda Cultural e Arqueológica (ZSCA – Sambaqui 33830)": "Cultural and Archaeological Safeguard Zone (ZSCA – Shell Mound 33830)",
    "Zona de Intangibilidade": "Intangibility Zone",
    "Zona de Preservação Entremarés e Conservação Ecossistêmica": "Intertidal Preservation and Ecosystem Conservation Zone",
    "Zona de Uso Especial / Conflitante – Infraestrutura": "Special / Conflicting Use Zone – Infrastructure",
    "Zona de Recuperação Ambiental": "Environmental Recovery Zone",
    "Zona Transitória de Ocupação Consolidada e Adequação Fundiária": "Transitional Consolidated Occupation and Land Tenure Zone",
    "Zona de Salvaguarda Cultural e Arqueológica": "Cultural and Archaeological Safeguard Zone",

    // ---- Carbono Azul ----
    "Valoração Híbrida de Carbono Azul": "Hybrid Blue Carbon Valuation",
    "Híbrido Tier 2–3 (RPAS-LiDAR espacial Tier 3 + alometria regional IFFSC) + Tier 2 Solo (0–100 cm)": "Hybrid Tier 2–3 (spatial RPAS-LiDAR Tier 3 + regional IFFSC allometry) + Tier 2 Soil (0–100 cm)",
    "±16,47% Incerteza": "±16,47% Uncertainty",
    "Gráfico de estoque de carbono azul por fitofisionomia": "Chart of blue carbon stock by vegetation type",
    "Estoque Total Consolidado PNML II:": "Total Consolidated PNML II Stock:",
    "Equivalente Atmosférico (CO₂e):": "Atmospheric Equivalent (CO₂e):",
    "Manguezal de Franja (MP-B):": "Fringe Mangrove (MP-B):",
    "(971,58 t CO₂e/ha), com": "(971,58 t CO₂e/ha), with",
    "retidos nos Gleissolos Tiomórficos anóxicos. Biomassa aérea viva global:": "stored in anoxic Thiomorphic Gleysols. Total live aboveground biomass:",
    "(Híbrido Tier 2–3) + Solo:": "(Hybrid Tier 2–3) + Soil:",
    "Manguezal Franja (MP-B)": "Fringe Mangrove (MP-B)",
    "Manguezal Bacia": "Basin Mangrove",
    "Restinga Clímax (MP-A)": "Climax Restinga (MP-A)",
    "Restinga Borda": "Restinga Edge",
    "Restinga Herbácea (MP-D)": "Herbaceous Restinga (MP-D)",
    "Apicum (MP-C)": "Salt Flat (MP-C)",
    "Carbono Vegetal Aéreo (Híbrido Tier 2–3 — Mg C/ha)": "Aboveground Plant Carbon (Hybrid Tier 2–3 — Mg C/ha)",
    "Carbono Orgânico do Solo 0–100 cm (Tier 2 — Mg C/ha)": "Soil Organic Carbon 0–100 cm (Tier 2 — Mg C/ha)",
    "Estoque (Mg C/ha)": "Stock (Mg C/ha)",
    "Restinga Arbórea (ha)": "Restinga Forest (ha)",
    "Restinga Herbácea (ha)": "Herbaceous Restinga (ha)",
    "Apicum / Solo Exposto (ha)": "Salt Flat / Bare Soil (ha)",
    "Manguezal Estuarino (ha)": "Estuarine Mangrove (ha)",
    "1957 (Aerofoto DSG)": "1957 (DSG Aerial Photo)",
    "1978 (Aerofoto SPU)": "1978 (SPU Aerial Photo)",

    // ---- Âncora de campo ----
    "Verdade Terrestre Presencial • Dissertação v13 Final": "On-site Ground Truth • Final Thesis v13",
    "Âncora Empírica de Campo (n = 2 • 0,02 ha) — Convergência Campo × RPAS-LiDAR": "Empirical Field Anchor (n = 2 • 0,02 ha) — Field × RPAS-LiDAR Convergence",
    "Duas unidades amostrais exploratórias de 10 m × 10 m (CAP ≥ 12 cm; SIRGAS 2000 / UTM 22S):": "Two exploratory 10 m × 10 m sample units (CBH ≥ 12 cm; SIRGAS 2000 / UTM 22S):",
    "UA 1": "SU 1",
    "UA 2": "SU 2",
    ") e": ") and",
    "📊 Ver Fitossociologia (17 Espécies • Quadro 2)": "📊 View Phytosociology (17 Species • Chart 2)",
    "Estrutura & Riqueza": "Structure & Richness",
    "50 indivíduos vivos": "50 live individuals",
    "53 fustes": "53 stems",
    "nativos distribuídos em": "of native trees distributed across",
    "17 espécies": "17 species",
    "e": "and",
    "13 famílias": "13 families",
    "botânicas (+4 indivíduos mortos em pé).": "(+4 standing dead individuals).",
    "Diversidade Alfa": "Alpha Diversity",
    "Índice de Shannon-Wiener (": "Shannon-Wiener index (",
    "nats·ind⁻¹) e equabilidade de Pielou (": "nats·ind⁻¹) and Pielou evenness (",
    "), compatíveis com restingas arbóreas maduras.": "), consistent with mature restinga forests.",
    "Emergente Dominante": "Dominant Emergent",
    "DAP máx. = 49,66 cm": "max. DBH = 49,66 cm",
    "Ht est. = 22,23 m": "est. Ht = 22,23 m",
    "— corroborando o teto emergente de": "— corroborating the emergent canopy ceiling of",
    "na nuvem RPAS-LiDAR.": "in the RPAS-LiDAR point cloud.",
    "Índice Discriminante IFFSC": "IFFSC Discriminant Index",
    "Y = 7,56 (Avançado)": "Y = 7,56 (Advanced)",
    "na UA 1 e": "at SU 1 and",
    "na UA 2 (ambos": "at SU 2 (both",
    "), confirmando": "), confirming",
    "Estágio Avançado": "Advanced Stage",
    "em campo.": "in the field.",
    "Nota metodológica de escala:": "Methodological note on scale:",
    "Em razão da natureza exploratória/qualitativa (": "Due to the exploratory/qualitative nature (",
    "= 2) e do efeito de escala inerente a microparcelas de": "= 2) and the scale effect inherent to micro-plots of",
    "sobre a variância da área basal, essas duas UAs atuam exclusivamente como verdade terrestre qualitativa/estrutural independente, mantidas fora da calibração alométrica global.": "on basal area variance, these two SUs serve exclusively as independent qualitative/structural ground truth and are kept out of the global allometric calibration.",

    // ---- Flora ----
    "Patrimônio Botânico • MMA nº 148/2022 & CONSEMA nº 51/2014 (SC)": "Botanical Heritage • MMA No. 148/2022 & CONSEMA No. 51/2014 (SC)",
    "Flora Ameaçada & Tesouros Botânicos do PNML II": "Threatened Flora & Botanical Treasures of PNML II",
    "Em alinhamento ao": "In line with the",
    "e ao": "and the",
    ", Balneário Barra do Sul é classificado em": ", Balneário Barra do Sul is classified as",
    "Floresta de Restinga": "Restinga Forest",
    "(com faixa de transição para Floresta Ombrófila Densa de Terras Baixas no morrote cristalino). Nas parcelas preliminares de campo foram registradas espécies ameaçadas e endêmicas protegidas por lei.": "(with a transition belt to Lowland Dense Ombrophilous Forest on the crystalline hillock). Threatened and endemic species protected by law were recorded in the preliminary field plots.",
    "🌿 Ver Lista Completa da Flora (Quadro 1 •": "🌿 View Full Flora List (Chart 1 •",
    "Táxons)": "Taxa)",
    "Canela-sassafrás": "Brazilian Sassafras",
    "Laurácea aromática ameaçada em nível nacional e estadual (CONSEMA nº 51/2014), registrada no dossel interior do fragmento.": "Aromatic laurel threatened at national and state level (CONSEMA No. 51/2014), recorded in the inner canopy of the fragment.",
    "Canela-preta": "Black Laurel (Canela-preta)",
    "Criticamente em Perigo em Santa Catarina (CONSEMA nº 51/2014) e Vulnerável no Brasil; bioindicadora de clímax florestal.": "Critically Endangered in Santa Catarina (CONSEMA No. 51/2014) and Vulnerable in Brazil; a bioindicator of forest climax.",
    "Olandi / Guanandi": "Guanandi (Santa Maria tree)",
    "Árvore estruturante das florestas de restinga sobre solos hidromórficos e espódicos, sob proteção estrita em SC.": "Keystone structural tree of restinga forests on hydromorphic and spodic soils, under strict protection in SC.",
    "Palmito-juçara": "Juçara Palm",
    "Palmeira-chave da Mata Atlântica, essencial para a dispersão zoocórica e manutenção da rede trófica de aves e mamíferos.": "Keystone Atlantic Forest palm, essential for animal-mediated seed dispersal and for sustaining the food web of birds and mammals.",
    "Bromélia-poço-de-jacó": "Jacob's Well Bromeliad",
    "VU-SC • Endêmica": "VU-SC • Endemic",
    "Epífita tanque endêmica da Mata Atlântica protegida pela Resolução CONSEMA nº 51/2014, amostrada nas copas do PNML II.": "Endemic Atlantic Forest tank epiphyte protected by CONSEMA Resolution No. 51/2014, sampled in the PNML II canopy.",
    "Gravatá & Samambaiaçu": "Gravatá Bromeliad & Tree Fern",
    "Endêmica SC / Prot. Legal": "SC Endemic / Legally Protected",
    "Bromélia endêmica catarinense e feto arborescente bioindicador de sub-bosque úmido, além do ecótono legal restinga–manguezal (CONAMA 261/1999).": "Bromeliad endemic to Santa Catarina and a tree fern indicating humid understory, plus the legal restinga–mangrove ecotone (CONAMA 261/1999).",

    // ---- Linha de base zero ----
    "Linha de Base Zero (": "Zero Baseline (",
    ") — Condicionantes Técnico-Jurídicas": ") — Technical and Legal Requirements",
    "Marco pericial preventivo frente a projetos de dragagem ou reabertura parcial do Canal do Linguado.": "Preventive expert benchmark against dredging projects or partial reopening of the Linguado Channel.",
    "Auditoria Pré-Intervenção (MPF / SEMMAM)": "Pre-Intervention Audit (MPF / SEMMAM)",
    "1. Modelagem Hidrodinâmica hgeoHNOR2020": "1. hgeoHNOR2020 Hydrodynamic Modeling",
    "Simulação numérica acoplada ao MDT RPAS-LiDAR no referencial vertical oficial": "Numerical simulation coupled to the RPAS-LiDAR DTM in the official vertical reference",
    "(correção de +0,34 m sobre MAPGEO2010), prevendo novas cotas de inundação de maré.": "(+0,34 m correction over MAPGEO2010), forecasting new tidal flooding levels.",
    "2. Campanha Geoquímica": "2. Geochemical Survey",
    "Razão entre Sulfetos Voláteis em Ácido (AVS) e Metais Simultaneamente Extraídos (SEM): indicador geoquímico que avalia o risco de liberação tóxica de metais pesados caso o lodo estuarino seja dragado e oxidado.": "Ratio of Acid-Volatile Sulfides (AVS) to Simultaneously Extracted Metals (SEM): a geochemical indicator of the risk of toxic heavy-metal release if estuarine mud is dredged and oxidized.",
    "Análise prévia de Sulfetos Voláteis em Ácido e Metais Simultaneamente Extraídos para evitar a oxidação ácida da pirita (": "Prior analysis of Acid-Volatile Sulfides and Simultaneously Extracted Metals to prevent acid oxidation of pyrite (",
    ") e remobilização tóxica de": ") and toxic remobilization of",
    "Zn, Pb e Cu": "Zn, Pb and Cu",
    "nos Gleissolos Tiomórficos.": "in the Thiomorphic Gleysols.",
    "3. Proteção Geotécnica das Margens": "3. Geotechnical Bank Protection",
    "Salvaguarda física da ZPE (81,44 ha) e do cordão de Manguezal (14,08 ha) contra solapamento por aumento abrupto da velocidade das correntes de enchente e vazante.": "Physical safeguarding of the ZPE (81,44 ha) and the mangrove belt (14,08 ha) against undercutting from abrupt increases in flood and ebb current velocity.",
    "4. Neutralidade de Carbono Azul": "4. Blue Carbon Neutrality",
    "Obrigação de compensação ecológica integral caso intervenções causem emissões por exposição de solos anóxicos ou supressão sobre o estoque auditado de": "Obligation of full ecological offsetting if interventions cause emissions through exposure of anoxic soils or vegetation removal affecting the audited stock of",

    // ---- Fotolivro (faixa) ----
    "Publicação Gratuita • Acervo Educativo": "Free Publication • Educational Collection",
    "Leve o Parque com Você — Fotolivro Digital (32 páginas)": "Take the Park with You — Digital Photobook (32 pages)",
    "Baixe ou leia no navegador o Fotolivro": "Download or read in your browser the photobook",
    "Canal do Linguado e Parque Natural Municipal do Linguado II": "Linguado Channel and Linguado II Municipal Nature Park",
    ": história de 1907–2023, flora das restingas, fauna estuarina e pranchas de drone (7,47 MB).": ": history from 1907–2023, restinga flora, estuarine fauna and drone plates (7,47 MB).",
    "⬇ Baixar Fotolivro (PDF)": "⬇ Download Photobook (PDF)",
    "📖 Ler Online no Portal": "📖 Read Online in the Portal",

    // ---- Cards localização / cuidados / guia ----
    "Localização & Mapa Oficial (SIBBS)": "Location & Official Map (SIBBS)",
    "Ilha do Linguado — Balneário Barra do Sul (SC)": "Linguado Island — Balneário Barra do Sul (SC)",
    "Inserido na Baía da Babitonga e classificado no": "Located in Babitonga Bay and classified in the",
    "DSA/PMMA municipal (SIBBS)": "municipal DSA/PMMA (SIBBS)",
    "como": "as",
    "Área Prioritária nº 4 — Ilhas do Canal do Linguado": "Priority Area No. 4 — Linguado Channel Islands",
    "(Decreto nº 2.015/2024).": "(Decree No. 2.015/2024).",
    "🗺️ Abrir SIBBS / DSA Barra do Sul": "🗺️ Open SIBBS / DSA Barra do Sul",
    "Proteção Integral (SNUC) • Como Cuidar": "Full Protection (SNUC) • How to Help",
    "Preservação da Flora e dos Manguezais": "Preserving the Flora and Mangroves",
    "(167,87 ha • ZI + ZPE) sob proteção ecossistêmica estrita e": "(167,87 ha • ZI + ZPE) under strict ecosystem protection and",
    "(168,72 ha) ao somar a ZSCA (Sambaqui Linguado II), com apenas": "(168,72 ha) when adding the ZSCA (Linguado II Shell Mound), with only",
    "(7,55 ha) de usos/infraestruturas preexistentes.": "(7,55 ha) of pre-existing uses/infrastructure.",
    "• É proibida a coleta de bromélias, corte de árvores, caça, fogo, descarte de resíduos e introdução de exóticas.": "• Collecting bromeliads, cutting trees, hunting, fires, dumping waste and introducing exotic species are prohibited.",
    "• Pesquisas e visitas técnicas devem ser articuladas com a": "• Research and technical visits must be coordinated with",
    "Catálogo Botânico de Santa Catarina": "Santa Catarina Botanical Catalog",
    "Guia de Flora da Restinga de SC": "SC Restinga Flora Guide",
    "Consulte chaves interativas,": "Browse interactive keys,",
    "317 espécies e 2.734 fotografias": "317 species and 2.734 photographs",
    "no portal acadêmico": "on the academic portal",
    "(Binfaré & Falkenberg / UFSC), além da regra legal da": "(Binfaré & Falkenberg / UFSC), plus the legal rule of",
    "CONAMA nº 261/1999": "CONAMA No. 261/1999",
    "(transição restinga–manguezal = manguezal).": "(restinga–mangrove transition = mangrove).",
    "🌿 Acessar restingasc.com": "🌿 Visit restingasc.com",
    "📋 Quadro 1 (PNML II)": "📋 Chart 1 (PNML II)",

    // ---- QR / compartilhamento ----
    "QR Code oficial do Observatório Digital PNML II": "Official QR code of the PNML II Digital Observatory",
    "Divulgação Científica & Educação Ambiental": "Science Outreach & Environmental Education",
    "Compartilhe este Observatório com a População (QR Code Oficial)": "Share this Observatory with the Public (Official QR Code)",
    "Escaneie ou compartilhe o link público deste portal para acessar no celular o modelo 3D, vídeos, tour 360°, álbum da fauna ameaçada e mapas oficiais da dissertação — preparado para impressão direta no Fotolivro e sinalização interpretativa do parque.": "Scan or share this portal's public link to access the 3D model, videos, 360° tour, threatened fauna album and the thesis's official maps on your phone — ready for direct printing in the photobook and on the park's interpretive signage.",
    "🔗 Copiar Link do Portal": "🔗 Copy Portal Link",
    "✓ Link Copiado!": "✓ Link Copied!",
    "💬 Compartilhar no WhatsApp": "💬 Share on WhatsApp",
    "⬇ QR Code Vetorial (SVG)": "⬇ Vector QR Code (SVG)",

    // ---- Aba 2: Modelo 3D ----
    "Modelo 3D Interativo RPAS-LiDAR (Ortofoto 4K + Contorno de Copas)": "Interactive RPAS-LiDAR 3D Model (4K Orthophoto + Crown Outline)",
    "Malha adensada (340×233 • 10 m), Ortomosaico Ultra-HD 4K (2023), contorno de copas (Outline) ativo por padrão e explorador .las.": "Densified mesh (340×233 • 10 m), Ultra-HD 4K orthomosaic (2023), crown outline enabled by default and .las explorer.",
    "⛶ Tela Cheia": "⛶ Full Screen",
    "✕ Sair da Tela Cheia": "✕ Exit Full Screen",
    "↗ Abrir em Nova Aba": "↗ Open in New Tab",
    "WebGL Three.js • Economia de Dados Móveis (QR Code)": "WebGL Three.js • Mobile Data Saver (QR Code)",
    "Visualizador 3D Interativo do Dossel e Terreno (RPAS-LiDAR 2023)": "Interactive 3D Canopy and Terrain Viewer (RPAS-LiDAR 2023)",
    "Visualizador 3D Interativo do Dossel e Terreno do PNML II": "Interactive 3D canopy and terrain viewer of PNML II",
    "Explore em tempo real a malha topográfica": "Explore in real time the topographic mesh",
    ", o Ortomosaico 2023 em": ", the 2023 orthomosaic in",
    "com contorno de copas (": "with crown outline (",
    "), a série multitemporal (1957–2023), as 6 zonas SNUC e as nuvens de pontos": "), the multitemporal series (1957–2023), the 6 SNUC zones and the point clouds",
    "🚀 Carregar Modelo 3D Interativo (8,2 MB)": "🚀 Load Interactive 3D Model (8,2 MB)",
    "↗ Abrir Direto em Nova Aba": "↗ Open Directly in New Tab",
    "Inicializando Visualizador WebGL 3D Ultra-HD (8,2 MB + Textura 4K)...": "Initializing Ultra-HD WebGL 3D Viewer (8,2 MB + 4K Texture)...",
    "Montando malha MDT hgeoHNOR2020 (340×233), Ortomosaico 2023 4K, Outline de dossel e nuvens .las.": "Building hgeoHNOR2020 DTM mesh (340×233), 4K 2023 orthomosaic, canopy outline and .las clouds.",
    "✒️ Ortofoto 4K + Outline:": "✒️ 4K Orthophoto + Outline:",
    "Textura 4096 px e contorno escuro (Outline) ativados por padrão para destacar o relevo das copas (alternável no painel esquerdo).": "4096 px texture and dark outline enabled by default to highlight crown relief (toggle in the left panel).",
    "🔄 Girar 3D & Arraste (✋):": "🔄 3D Rotate & Drag (✋):",
    "Modo padrão": "Default mode",
    "Girar 3D": "3D Rotate",
    "ativo; alterne para": "active; switch to",
    "Mover Terreno": "Pan Terrain",
    "no botão flutuante direito ou use o botão direito do mouse.": "with the floating button on the right or use the right mouse button.",
    "☁️ Nuvens LiDAR 3D (.las):": "☁️ 3D LiDAR Clouds (.las):",
    "Explore no botão azul do painel esquerdo os voxels G3D-SDI, tomografia CONAMA 417 e confronto ALS 2012 vs. RPAS 2023.": "Use the blue button in the left panel to explore G3D-SDI voxels, CONAMA 417 tomography and the ALS 2012 vs. RPAS 2023 comparison.",
    "👁️ Painéis Retráteis (Tecla H):": "👁️ Collapsible Panels (H key):",
    "Minimize ou reabra o título, controles e legenda a qualquer momento para inspeção em tela limpa.": "Collapse or reopen the title, controls and legend at any time for a clean-screen inspection.",
    "Vídeos 3D de Sobrevoo (Base RPAS-LiDAR 2023) & Expedição": "3D Flyover Videos (RPAS-LiDAR 2023 Base) & Expedition",
    "Renderizações cinemáticas em alta definição (data auditada 2023) e registro de campo nos bosques de mangue.": "High-definition cinematic renders (audited 2023 date) and field footage in the mangrove stands.",
    "MP4 H.264 • Streaming Rápido": "MP4 H.264 • Fast Streaming",
    "Sobrevoo 3D • Ano-Base 2023": "3D Flyover • Base Year 2023",
    "Modelo 3D Ortomosaico RPAS / LiDAR (2023)": "3D Model — RPAS / LiDAR Orthomosaic (2023)",
    "Órbita completa e sobrevoo rasante sobre o dossel da Restinga Arbórea, morrotes e canal (40 s).": "Full orbit and low-altitude flyover over the Restinga Forest canopy, hillocks and channel (40 s).",
    "⬇ Baixar Vídeo Web (6,38 MB)": "⬇ Download Web Video (6,38 MB)",
    "Sobrevoo Temático • Ano-Base 2023": "Thematic Flyover • Base Year 2023",
    "Modelo 3D Mapa Consolidado 4 Classes (2023)": "3D Model — Consolidated 4-Class Map (2023)",
    "Visualização tridimensional com realce de contorno para Manguezal, Restinga Arbórea, Herbácea e Apicum.": "Three-dimensional view with outline enhancement for Mangrove, Restinga Forest, Herbaceous Restinga and Salt Flat.",
    "⬇ Baixar Vídeo Web (4,33 MB)": "⬇ Download Web Video (4,33 MB)",
    "Registro em Campo • Fauna & Manguezal": "Field Record • Fauna & Mangrove",
    "Avifauna no Interior do Manguezal (Expedição)": "Birdlife inside the Mangrove (Expedition)",
    "Registro direto da avifauna silvestre associada ao bosque de mangue-vermelho no cinturão perimetral de manguezal na Zona de Intangibilidade (ZI).": "Direct footage of wild birds associated with the red mangrove stand in the perimeter mangrove belt within the Intangibility Zone (ZI).",
    "⬇ Baixar Clipe (4,76 MB)": "⬇ Download Clip (4,76 MB)",

    // ---- Aba 3: Tour 360 ----
    "Tour Virtual 360° — Imersão Aérea e Terrestre": "360° Virtual Tour — Aerial and Ground Immersion",
    "Clique nos marcadores": "Click the",
    "dentro das cenas para explorar dados ecológicos, cotas MDT e Carbono Azul.": "markers inside the scenes to explore ecological data, DTM elevations and Blue Carbon.",
    "🗂️ Álbum Completo (27 Pontos)": "🗂️ Full Album (27 Points)",
    "🚤 Trajetória 3D (25,1 km)": "🚤 3D Route (25,1 km)",
    "🌊 Cena 1: Canal & Orla NW": "🌊 Scene 1: Channel & NW Shore",
    "🦀 Cena 2: Manguezal & Apicum": "🦀 Scene 2: Mangrove & Salt Flat",
    "🌳 Cena 3: Restinga Clímax": "🌳 Scene 3: Climax Restinga",
    "🏛️ Cena 4: Interface NW & Zonas": "🏛️ Scene 4: NW Interface & Zones",
    "Cena 3 — Dossel Clímax de Restinga Arbórea & Morro Sul": "Scene 3 — Climax Restinga Forest Canopy & South Hill",
    "Núcleo interior preservado da Restinga Arbórea (ZI — 86,43 ha).": "Preserved inner core of the Restinga Forest (ZI — 86,43 ha).",
    "CONAMA 417 Avançado": "CONAMA 417 Advanced",
    "Imersão Panorâmica 360° — PNML II": "360° Panoramic Immersion — PNML II",
    "Explore as 27 cenas panorâmicas reais da expedição científica pelos bosques de Restinga Arbórea, Manguezal e margens do Canal do Linguado.": "Explore the 27 real panoramic scenes from the scientific expedition through the Restinga Forest, Mangrove and Linguado Channel banks.",
    "Abrir Álbum Panorâmico 360° em Tela Cheia": "Open 360° Panoramic Album in Full Screen",
    "Acervo Completo da Expedição 360° (27 Pontos Reais)": "Complete 360° Expedition Collection (27 Real Points)",
    "Clique em qualquer ponto para carregar a panorâmica interativa acima.": "Click any point to load the interactive panorama above.",
    "Todos (27)": "All (27)",
    "Manguezal (6)": "Mangrove (6)",
    "Orla & Canal (7)": "Shore & Channel (7)",
    "Canal": "Channel",
    "Cena 1 — Vista Canal do Linguado & Orla Noroeste": "Scene 1 — Linguado Channel View & Northwest Shore",
    "Canal & ZPE (MDT ≤ 0,80 m)": "Channel & ZPE (DTM ≤ 0,80 m)",
    "Desembarque no braço estuarino norte-noroeste: evidência direta do ambiente lêntico de baixa energia resultante do fechamento hidroviário de 1935.": "Landing at the north-northwest estuarine arm: direct evidence of the low-energy, slow-water environment resulting from the 1935 waterway closure.",
    "Canal do Linguado — Linha de Base Zero": "Linguado Channel — Zero Baseline",
    "Corpo hídrico de circulação restrita. Qualquer eventual reabertura demanda modelagem acoplada hgeoHNOR2020 (+0,34 m), campanha AVS/SEM (FeS₂, Zn, Pb, Cu) e neutralidade de Carbono Azul.": "Water body with restricted circulation. Any reopening requires coupled hgeoHNOR2020 modeling (+0,34 m), an AVS/SEM survey (FeS₂, Zn, Pb, Cu) and Blue Carbon neutrality.",
    "Faixa Entremarés (ZPE — 81,44 ha)": "Intertidal Belt (ZPE — 81,44 ha)",
    "Cordão halofítico protegido na cota crítica MDT ≤ 0,80 m (hgeoHNOR2020), estabilizado contra erosão de maré desde 1978.": "Protected halophytic belt at the critical DTM elevation ≤ 0,80 m (hgeoHNOR2020), stabilized against tidal erosion since 1978.",
    "Cena 2 — Cordão Perimetral de Manguezal & Apicum": "Scene 2 — Perimeter Mangrove Belt & Salt Flat",
    "Carbono Azul: 264,98 Mg C/ha": "Blue Carbon: 264,98 Mg C/ha",
    "Interior do bosque estuarino de franja (MP-B): H_méd = 2,26 m, LAI = 3,83 m²/m² e 92,46% do carbono total retido nos Gleissolos Tiomórficos anóxicos.": "Inside the fringe estuarine stand (MP-B): H_mean = 2,26 m, LAI = 3,83 m²/m² and 92,46% of total carbon stored in anoxic Thiomorphic Gleysols.",
    "Gleissolo Tiomórfico Anóxico (245,00 Mg C/ha)": "Anoxic Thiomorphic Gleysol (245,00 Mg C/ha)",
    "Substrato lamoso estuarino saturado onde se concentram 92,46% dos 264,98 Mg C/ha (971,58 t CO₂e/ha) auditados na Macro-Parcela MP-B.": "Waterlogged estuarine mud substrate holding 92,46% of the 264,98 Mg C/ha (971,58 t CO₂e/ha) audited in Macro-Plot MP-B.",
    "Dossel Compacto de Manguezal (LAD = 1,69 m²/m³)": "Compact Mangrove Canopy (LAD = 1,69 m²/m³)",
    "Estrato lenhoso de porte baixo (H_méd = 2,26 m) omitido em mapas ópticos globais, mas mapeado em 100% pelo protocolo RPAS-LiDAR + MDT.": "Low woody stratum (H_mean = 2,26 m) missed by global optical maps but 100% mapped by the RPAS-LiDAR + DTM protocol.",
    "Cena 3 — Dossel Clímax de Restinga Arbórea & Morro Sul": "Scene 3 — Climax Restinga Forest Canopy & South Hill",
    "CONAMA 417 Avançado / Primário (86,40%)": "CONAMA 417 Advanced / Primary (86,40%)",
    "Núcleo interior preservado da Restinga Arbórea (ZI — 86,43 ha): H_máx até 17,46 m na MP-A e 21,40 m na nuvem bruta, coalescido de 134 para 14 manchas.": "Preserved inner core of the Restinga Forest (ZI — 86,43 ha): H_max up to 17,46 m at MP-A and 21,40 m in the raw cloud, coalesced from 134 to 14 patches.",
    "Estrato Emergente e Clímax (CONAMA 417/2009)": "Emergent and Climax Stratum (CONAMA 417/2009)",
    "86,40% (66,95 ha) da Restinga Arbórea atingiram Estágio Avançado ou Vegetação Primária, com LAI = 5,84 m²/m² e 142,50 Mg/ha de biomassa aérea.": "86,40% (66,95 ha) of the Restinga Forest has reached Advanced Stage or Primary Vegetation, with LAI = 5,84 m²/m² and 142,50 Mg/ha of aboveground biomass.",
    "Sub-bosque e Solo Arenoso Drenado (MDT > 1,35 m)": "Understory and Drained Sandy Soil (DTM > 1,35 m)",
    "Espodossolo Ferrocárbico livre de hipersalinidade, permitindo sucessão secundária contínua (+32,21% desde 1957).": "Ferrocarbic Spodosol free of hypersalinity, allowing continuous secondary succession (+32,21% since 1957).",
    "Cena 4 — Interface BR-280 / Vila Antenor / Sambaqui": "Scene 4 — BR-280 / Vila Antenor / Shell Mound Interface",
    "Zonas ZUE, ZOCF & ZSCA (SNUC)": "ZUE, ZOCF & ZSCA Zones (SNUC)",
    "Borda estuarina e interface com o setor noroeste do PNML II, articulando preservação estrita (95,23%) com infraestrutura (ZUE 4,50 ha), Vila Antenor (ZOCF 1,20 ha) e Sambaqui (ZSCA 0,85 ha).": "Estuarine edge and interface with the northwest sector of PNML II, combining strict preservation (95,23%) with infrastructure (ZUE 4,50 ha), Vila Antenor (ZOCF 1,20 ha) and the Shell Mound (ZSCA 0,85 ha).",
    "Setor Noroeste — ZUE, ZOCF & ZSCA": "Northwest Sector — ZUE, ZOCF & ZSCA",
    "Zoneamento 1:1.000 com fechamento exato (Δ = 0,000000 m²): isola BR-280 + LT 138 kV (ZUE: 4,50 ha), Vila Antenor (ZOCF: 1,20 ha) e Sambaqui Linguado II IPHAN 33830 (ZSCA: 0,85 ha).": "1:1.000 zoning with exact closure (Δ = 0,000000 m²): isolates BR-280 + 138 kV power line (ZUE: 4,50 ha), Vila Antenor (ZOCF: 1,20 ha) and Linguado II Shell Mound IPHAN 33830 (ZSCA: 0,85 ha).",
    "Blindagem Ecotonal e Zona de Amortecimento": "Ecotonal Shielding and Buffer Zone",
    "Mata de vento periférica amortece cisalhamento eólico e aerossol salino, protegendo o núcleo florestal interior.": "A peripheral windbreak forest dampens wind shear and salt spray, protecting the inner forest core.",
    "Desembarque & Canal": "Landing & Channel",
    "Dossel Clímax (Destaque)": "Climax Canopy (Featured)",
    "Manguezal Franja (Destaque)": "Fringe Mangrove (Featured)",
    "Bosque de Manguezal": "Mangrove Stand",
    "Orla & Interface NW (Destaque)": "Shore & NW Interface (Featured)",
    "Orla & Canal": "Shore & Channel",
    "Biblioteca Pannellum não encontrada localmente.": "Pannellum library not found locally.",
    "Não foi possível carregar esta cena panorâmica no momento. Utilize o botão abaixo para abrir o álbum 360° em tela cheia.": "This panoramic scene could not be loaded right now. Use the button below to open the 360° album in full screen.",
    "Erro ao inicializar o visualizador 360°.": "Error initializing the 360° viewer.",
    "Registro equiretangular em campo (expedição científica no Parque Natural Municipal do Linguado II).": "Equirectangular field capture (scientific expedition in Linguado II Municipal Nature Park).",
    "360° Campo": "360° Field",

    // ---- Aba 4: Álbum ----
    "Álbum Público de Fotografias — Drone, Ecossistemas & Fauna": "Public Photo Album — Drone, Ecosystems & Fauna",
    "Seleção curada das campanhas aéreas (RPAS/DJI), biodiversidade ameaçada da Baía da Babitonga, expedições em solo e projeções 360°. Clique para ampliar.": "Curated selection from aerial campaigns (RPAS/DJI), threatened biodiversity of Babitonga Bay, ground expeditions and 360° projections. Click to enlarge.",
    "Filtros do Álbum de Fotos": "Photo album filters",
    "Todas (24)": "All (24)",
    "🚁 Drone / Aéreas (9)": "🚁 Drone / Aerial (9)",
    "🦅 Fauna Ameaçada (6)": "🦅 Threatened Fauna (6)",
    "🌿 Ecossistemas & Campo (5)": "🌿 Ecosystems & Field (5)",
    "Carregando álbum de fotografias...": "Loading photo album...",
    "Drone / Aérea": "Drone / Aerial",
    "Fauna Ameaçada": "Threatened Fauna",
    "Ecossistema & Campo": "Ecosystem & Field",
    "Projeção 360°": "360° Projection",
    "Não foi possível carregar o catálogo de fotos.": "The photo catalog could not be loaded.",
    "Observatório PNML II (2023)": "PNML II Observatory (2023)",
    "Título da Imagem": "Image Title",
    "⬇ Baixar Alta Res.": "⬇ Download High Res.",
    "✕ Fechar": "✕ Close",
    "Imagem anterior": "Previous image",
    "Próxima imagem": "Next image",

    // ---- Aba 5: Mapas & Tabelas ----
    "Mapas Cartográficos, Nuvens LiDAR 3D & Gráficos — Dissertação v13 Final": "Cartographic Maps, 3D LiDAR Clouds & Charts — Final Thesis v13",
    "Seleção curada de": "Curated selection of",
    "18 pranchas principais": "18 main plates",
    "dentre as": "out of the",
    "28 figuras da Dissertação v13 Final": "28 figures in the Final Thesis v13",
    "(base 2023), otimizadas para inspeção em tela cheia. Clique para ampliar.": "(2023 base), optimized for full-screen inspection. Click to enlarge.",
    "Filtros das Figuras da Dissertação": "Thesis figure filters",
    "Seleção Curada (18 / 28)": "Curated Selection (18 / 28)",
    "🗺️ Mapas Cartográficos (8)": "🗺️ Cartographic Maps (8)",
    "☁️ Nuvens LiDAR 3D (5)": "☁️ 3D LiDAR Clouds (5)",
    "📈 Gráficos & Perfis (5)": "📈 Charts & Profiles (5)",
    "Carregando pranchas da dissertação...": "Loading thesis plates...",
    "Erro ao carregar pranchas da dissertação.": "Error loading thesis plates.",
    "Mapa Cartográfico": "Cartographic Map",
    "Nuvem LiDAR 3D": "3D LiDAR Cloud",
    "Gráfico / Perfil": "Chart / Profile",
    "Quadros de Flora/Fitossociologia e Tabelas da Dissertação v13 Final (25 Conjuntos)": "Flora/Phytosociology Charts and Tables from the Final Thesis v13 (25 Datasets)",
    "Flora geral (Quadro 1), fitossociologia das 17 espécies em 2 parcelas de campo (Quadro 2), dinâmica 1957–2023, LiDAR 3D, Carbono Azul, Olofsson e 6 zonas SNUC.": "General flora (Chart 1), phytosociology of the 17 species in 2 field plots (Chart 2), 1957–2023 dynamics, 3D LiDAR, Blue Carbon, Olofsson and 6 SNUC zones.",
    "Buscar nas tabelas e nos quadros florísticos": "Search the tables and floristic charts",
    "🔎 Filtrar (ex: Calophyllum, Euterpe, Carbono, Olofsson)...": "🔎 Filter (e.g., Calophyllum, Euterpe, Carbono, Olofsson)...",
    "Categorias das Tabelas Científicas": "Scientific table categories",
    "Todas (25)": "All (25)",
    "🌿 Flora & Campo (2)": "🌿 Flora & Field (2)",
    "Dinâmica 1957–2023 (10)": "1957–2023 Dynamics (10)",
    "LiDAR 3D & Biofísica (6)": "3D LiDAR & Biophysics (6)",
    "Carbono Azul (2)": "Blue Carbon (2)",
    "Acurácia & Olofsson (3)": "Accuracy & Olofsson (3)",
    "Zoneamento SNUC (2)": "SNUC Zoning (2)",
    "Carregando tabelas científicas...": "Loading scientific tables...",
    "Erro ao carregar tabelas científicas.": "Error loading scientific tables.",
    "Nenhuma tabela encontrada para este filtro.": "No tables found for this filter.",
    "Dados auditados — Dissertação v13 Final": "Audited data — Final Thesis v13",

    // ---- Aba 6: Fotolivro & Downloads ----
    "Produto Técnico-Tecnológico • PPGTA / IFC": "Technical-Technological Product • PPGTA / IFC",
    "Fotolivro Digital: Canal do Linguado e Parque Natural Municipal do Linguado II": "Digital Photobook: Linguado Channel and Linguado II Municipal Nature Park",
    "Obra visual e documental que reconstitui a cicatriz hidroviária do aterramento do Canal do Linguado (1907–1935), a evolução cartográfica da paisagem costeira (": "A visual and documentary work reconstructing the waterway scar left by the landfilling of the Linguado Channel (1907–1935), the cartographic evolution of the coastal landscape (",
    "), a flora dos terraços arenosos e manguezais, e registros de fauna ameaçada bioindicadora da Baía da Babitonga — com destaque para o guará (": "), the flora of sandy terraces and mangroves, and records of threatened bioindicator fauna of Babitonga Bay — notably the scarlet ibis (",
    "), o guaiamum (": "), the blue land crab (",
    "— CR-SC/VU-BR), o caranguejo-uçá (": "— CR-SC/VU-BR), the mangrove crab (",
    ") e a toninha (": ") and the Franciscana dolphin (",
    "Formato Web Otimizado (32 páginas):": "Web-Optimized Format (32 pages):",
    "7,47 MB (carregamento rápido via QR Code).": "7,47 MB (fast loading via QR code).",
    "Conteúdo integrado:": "Integrated content:",
    "fotografias aéreas RPAS, mapas históricos 1957–2023 e modelagem 3D.": "RPAS aerial photographs, 1957–2023 historical maps and 3D modeling.",
    "⬇ Baixar Fotolivro (PDF • 7,47 MB)": "⬇ Download Photobook (PDF • 7,47 MB)",
    "↗ Abrir PDF em Tela Cheia": "↗ Open PDF in Full Screen",
    "Visualizador embutido do Fotolivro Canal do Linguado e PNML II": "Embedded viewer of the Linguado Channel and PNML II photobook",
    "Em dispositivos móveis onde o navegador bloqueie PDF embutido no quadro, utilize os botões": "On mobile devices where the browser blocks embedded PDFs, use the",
    "Baixar Fotolivro": "Download Photobook",
    "ou": "or",
    "Abrir PDF em Tela Cheia": "Open PDF in Full Screen",
    "ao lado.": "buttons alongside.",
    "Documento Principal • 194 f.": "Main Document • 194 pp.",
    "Dissertação de Mestrado (PDF Final v13)": "Master's Thesis (Final PDF v13)",
    "Texto integral ABNT (28 figuras, 4 quadros, 22 tabelas + A.1, 14 fórmulas e 180 referências): dinâmica 1957–2023, parcelas exploratórias (n = 2), CONAMA 261 e 417, Carbono Azul (Tier 2–3) e Plano de Manejo.": "Full ABNT-formatted text in Portuguese (28 figures, 4 charts, 22 tables + A.1, 14 formulas and 180 references): 1957–2023 dynamics, exploratory plots (n = 2), CONAMA 261 and 417, Blue Carbon (Tier 2–3) and Management Plan.",
    "👁️ Ler no Portal": "👁️ Read in the Portal",
    "⬇ PDF (6,91 MB)": "⬇ PDF (6,91 MB)",
    "Base Vetorial SIG • EPSG:31982": "GIS Vector Layer • EPSG:31982",
    "Zoneamento Ambiental 6 Zonas (GeoPackage)": "6-Zone Environmental Zoning (GeoPackage)",
    "Camada vetorial oficial das 6 zonas SNUC (ZI, ZPE, ZRA, ZOCF, ZSCA e ZUE) com fechamento topológico exato (Δ = 0,000000 m² em 176,27 ha), pronta para QGIS.": "Official vector layer of the 6 SNUC zones (ZI, ZPE, ZRA, ZOCF, ZSCA and ZUE) with exact topological closure (Δ = 0,000000 m² over 176,27 ha), ready for QGIS.",
    "🗺️ Baixar Zoneamento (.gpkg • 1,05 MB)": "🗺️ Download Zoning (.gpkg • 1,05 MB)",
    "Base Vetorial CONAMA 417 • 2023": "CONAMA 417 Vector Layer • 2023",
    "Estágios CONAMA 417 (GeoPackage)": "CONAMA 417 Stages (GeoPackage)",
    "Mapeamento vetorial contínuo (": "Continuous vector mapping (",
    ") dos estágios sucessionais da Restinga Arbórea (77,49 ha) obtidos por Random Forest e métricas RPAS-LiDAR calibradas ao IFFSC.": ") of the Restinga Forest successional stages (77,49 ha) derived from Random Forest and RPAS-LiDAR metrics calibrated to the IFFSC.",
    "Padrão: CONAMA nº 417/2009 + IFFSC": "Standard: CONAMA No. 417/2009 + IFFSC",
    "Holdout 70/30: OA = 92,83% (consistência algorítmica)": "70/30 holdout: OA = 92,83% (algorithmic consistency)",
    "🌳 Baixar CONAMA 417 (.gpkg • 2,51 MB)": "🌳 Download CONAMA 417 (.gpkg • 2,51 MB)",
    "Divulgação & Impressão": "Outreach & Printing",
    "Kit QR Code Oficial do Portal": "Official Portal QR Code Kit",
    "QR Code oficial PNML II": "Official PNML II QR code",
    "Arquivos em alta resolução com correção de erro nível H para inserção direta nas páginas impressas do Fotolivro e placas do PNML II.": "High-resolution files with level-H error correction for direct insertion into the printed photobook pages and PNML II signs.",
    "⬇ SVG Vetor": "⬇ SVG Vector",
    "Dissertação de Mestrado — PNML II (1957–2023)": "Master's Thesis — PNML II (1957–2023)",
    "Versão Final v13 (194 f.) • PPGTA / IFC – Campus Araquari": "Final Version v13 (194 pp.) • PPGTA / IFC – Araquari Campus",
    "Leitor PDF da Dissertação de Mestrado do PNML II (Versão 13 Final)": "PDF reader for the PNML II Master's Thesis (Final Version 13)",
    "⬇ Baixar": "⬇ Download",

    // ---- Rodapé ----
    "Realização, Pesquisa e Apoio Institucional": "Execution, Research and Institutional Support",
    "Realização, Pesquisa Científica & Apoio Técnico-Institucional": "Execution, Scientific Research & Technical-Institutional Support",
    "Realização & Pesquisa": "Execution & Research",
    "PPGTA / Instituto Federal Catarinense (IFC – Campus Araquari)": "PPGTA / Federal Institute of Santa Catarina (IFC – Araquari Campus)",
    "(PPGTA / IFC – Campus Araquari)": "(PPGTA / IFC – Araquari Campus)",
    "Gestão da Unidade de Conservação": "Protected Area Management",
    "Prefeitura de Balneário Barra do Sul / SEMMAM (Decreto nº 2.015/2024)": "City of Balneário Barra do Sul / SEMMAM (Decree No. 2.015/2024)",
    "Levantamento RPAS-LiDAR (2023)": "RPAS-LiDAR Survey (2023)",
    "UNIVALI & Terra Brasil Serviços de Engenharia": "UNIVALI & Terra Brasil Engineering Services",
    "Apoio Socioambiental & Referências": "Socio-environmental Support & References",
    "Símbolo PNML II": "PNML II emblem",
    "Portal Digital Integrado — Parque Natural Municipal do Linguado II (PNML II)": "Integrated Digital Portal — Linguado II Municipal Nature Park (PNML II)",
    "Autor: Matheus Andrade Holowka • Contato:": "Author: Matheus Andrade Holowka • Contact:",
    "• PPGTA / IFC – Campus Araquari • Balneário Barra do Sul (SC)": "• PPGTA / IFC – Araquari Campus • Balneário Barra do Sul (SC, Brazil)",
    "Referencial Geodésico: SIRGAS 2000 / UTM 22S (EPSG:31982) • hgeoHNOR2020": "Geodetic Reference: SIRGAS 2000 / UTM 22S (EPSG:31982) • hgeoHNOR2020",
    "Topo": "Top",
    "Voltar ao início da página": "Back to top of page",

    // ---- Melhorias UX inspiradas no FlorestaSC (v14) ----
    "Observatório Digital Público": "Public Digital Observatory",
    "— Português (Brasil)": "— Portuguese (Brazil)",
    "Visão Geral": "Overview",
    "Modelo 3D": "3D Model",
    "Tour 360°": "360° Tour",
    "Galeria Drone": "Drone Gallery",
    "Acervo & Downloads": "Archive & Downloads",
    "Buscar espécie, mapa, dado...": "Search species, map, dataset...",
    "Resultados da busca no portal": "Portal search results",
    "Nenhum resultado encontrado no portal.": "No results found in the portal.",
    "Nesta página:": "On this page:",
    "Navegação rápida desta aba": "Quick navigation for this tab",
    "Indicadores": "Indicators",
    "Dinâmica 1957–2023": "1957–2023 Dynamics",
    "Linha do Tempo": "Timeline",
    "Comparador": "Comparator",
    "Zoneamento SNUC": "SNUC Zoning",
    "Carbono Azul": "Blue Carbon",
    "Flora Ameaçada": "Threatened Flora",
    "Baseline Zero": "Baseline Zero",
    "Educação & Escolas": "Education & Schools",
    "Histórico Socioambiental • 117 Anos de Transformação Costeira": "Socio-environmental History • 117 Years of Coastal Change",
    "Linha do Tempo — Canal do Linguado & PNML II (1907–2024)": "Timeline — Linguado Channel & PNML II (1907–2024)",
    "Linha do Tempo Histórica do Canal do Linguado e do PNML II": "Historical Timeline of the Linguado Channel and PNML II",
    "Da barreira ferroviária à Proteção Integral": "From railway causeway to Strict Protection",
    "Aterramento do Canal": "Channel Damming",
    "Fechamento hidrodinâmico para a Estrada de Ferro São Paulo–Rio Grande, induzindo assoreamento acelerado.": "Hydrodynamic closure for the São Paulo–Rio Grande Railway, triggering rapid siltation.",
    "Aerolevantamento 1957": "1957 Aerial Survey",
    "Marco cartográfico inicial:": "Initial cartographic baseline:",
    "de Restinga Arbórea e": "of Arboreal Restinga and",
    "de Manguezal.": "of Mangrove.",
    "Aerolevantamento 1978": "1978 Aerial Survey",
    "Avanço da Restinga Herbácea (": "Expansion of Herbaceous Restinga (",
    ") e consolidação inicial dos paleocordões arenosos.": ") and early consolidation of sandy paleoridges.",
    "LiDAR Estadual (SDS-SC)": "State LiDAR (SDS-SC)",
    "Primeiro levantamento aerotransportado 3D; Restinga Arbórea atinge": "First airborne 3D survey; Arboreal Restinga reaches",
    "Voo RPAS-LiDAR (UNIVALI)": "RPAS-LiDAR Flight (UNIVALI)",
    "Nuvem 3D de": "3D point cloud of",
    ", Baseline Zero 1:1.000 e": ", 1:1,000 Baseline Zero and",
    "Decreto nº 2.015/2024": "Decree No. 2.015/2024",
    "Criação oficial do": "Official creation of",
    "como Unidade de Conservação de Proteção Integral.": "as a Strict Protection Conservation Unit.",
    "Divulgação Científica & Rede Escolar": "Science Outreach & School Network",
    "Educação Ambiental, Escolas & Ficha Metodológica": "Environmental Education, Schools & Methodological Sheet",
    "Educação Ambiental, Escolas e Ficha Metodológica": "Environmental Education, Schools and Methodological Sheet",
    "Roteiro pronto para professores, estudantes e visitantes explorarem o PNML II em sala de aula ou por QR Code nas trilhas educativas.": "Ready-to-use guide for teachers, students, and visitors to explore PNML II in class or via QR Code on educational trails.",
    "1. Aula Imersiva com Tour 360°": "1. Immersive Lesson with 360° Tour",
    "Navegue pelos 27 pontos geotagados (Restinga, Manguezal e Orla do Canal) com hotspots educativos explicando apicum, maré de sizígia e espécies ameaçadas.": "Browse 27 geotagged spots (Restinga, Mangrove, and Channel shoreline) with educational hotspots explaining salt flats, spring tides, and threatened species.",
    "2. Leitura do Fotolivro (32 páginas)": "2. Photobook Reading (32 pages)",
    "Material gratuito com a história do Canal do Linguado (1907–2023), guia visual da flora de restinga, fauna estuarina e pranchas de drone para impressão.": "Free resource covering the history of the Linguado Channel (1907–2023), visual restinga flora guide, estuarine fauna, and print-ready drone plates.",
    "3. Laboratório de Paisagem & Clima": "3. Landscape & Climate Lab",
    "Compare 1957 × 2023 no deslizador interativo, explore o Modelo 3D LiDAR e discuta o papel dos": "Compare 1957 × 2023 in the interactive slider, explore the 3D LiDAR Model, and discuss the role of",
    "estocados na ilha.": "stored on the island.",
    "Ficha Metodológica Resumida (Protocolo Científico, Referenciais & Calibração FlorestaSC/IFFSC)": "Summary Methodological Sheet (Scientific Protocol, Reference Frames & FlorestaSC/IFFSC Calibration)",
    "Referencial Geodésico:": "Geodetic Reference:",
    "SIRGAS 2000 / UTM 22S (EPSG:31982); altitudes ortométricas referenciadas ao": "SIRGAS 2000 / UTM 22S (EPSG:31982); orthometric heights referenced to",
    "(offset validado de +0,34 m em relação ao MAPGEO2010).": "(validated +0.34 m offset relative to MAPGEO2010).",
    "Acurácia & Validação:": "Accuracy & Validation:",
    "Auditoria Olofsson et al. (2014) com": "Olofsson et al. (2014) audit with",
    "(OA = 96,14%, Kappa = 0,944); Random Forest CONAMA 417 holdout 70/30 com OA = 92,83%.": "(OA = 96.14%, Kappa = 0.944); Random Forest CONAMA 417 70/30 holdout with OA = 92.83%.",
    "Integração Estadual (SC):": "State Integration (SC):",
    "Calibração dendrométrica e florística alinhada ao": "Dendrometric and floristic calibration aligned with",
    "e ao mapa estadual de restinga no": "and the Santa Catarina state restinga map on",
    "Filtros de conservação da Flora (Quadro 1)": "Flora conservation filters (Chart 1)",
    "Todos (49)": "All (49)",
    "CR / EN (Ameaçadas)": "CR / EN (Threatened)",
    "VU (Vulneráveis)": "VU (Vulnerable)",
    "Endêmicas SC": "SC Endemic",
    "Parcelas de Campo": "Field Plots",
    "Como Citar este Portal e os Dados Abertos": "How to Cite this Portal and Open Data",
    "Referência Científica & Dados Abertos": "Scientific Reference & Open Data",
    "Licença CC BY 4.0 ↗": "CC BY 4.0 License ↗",
    "Como Citar a Dissertação, o Portal e os GeoPackages": "How to Cite the Thesis, Portal, and GeoPackages",
    "Os arquivos vetoriais (.gpkg), tabelas (.csv), pranchas e publicações deste portal são disponibilizados em acesso aberto mediante atribuição de fonte (CC BY 4.0).": "Vector files (.gpkg), tables (.csv), map plates, and publications in this portal are provided under open access with source attribution (CC BY 4.0).",
    "Formato da citação": "Citation format",
    "Copiar Citação": "Copy Citation",
    "Referências estaduais integradas:": "Integrated state references:",
    "MPF / Grupo Pró-Babitonga (GPB) • FlorestaSC (FURB) • Restinga SC": "MPF / Grupo Pró-Babitonga (GPB) • FlorestaSC (FURB) • Restinga SC",
    "Grupo Pró-Babitonga ↗": "Grupo Pró-Babitonga ↗",
    "PNML II — Observatório Digital": "PNML II — Digital Observatory",
    "Balneário Barra do Sul (SC)": "Balneário Barra do Sul (SC, Brazil)",
    "Dados geoespaciais, modelos 3D RPAS-LiDAR e subsídios científicos ao Plano de Manejo sob licença aberta": "Geospatial data, RPAS-LiDAR 3D models, and scientific inputs to the Management Plan under open license",
    "Acesso Rápido": "Quick Access",
    "Visão Geral & Indicadores": "Overview & Indicators",
    "Modelo 3D RPAS-LiDAR": "3D RPAS-LiDAR Model",
    "Tour Virtual 360° (27 Pontos)": "360° Virtual Tour (27 Points)",
    "Fotolivro, Dissertação & Como Citar": "Photobook, Thesis & How to Cite",
    "Parceiros & Redes": "Partners & Networks",
    "SEMMAM — Balneário Barra do Sul ↗": "SEMMAM — Balneário Barra do Sul ↗",
    "MonitoraSC — Restinga de SC ↗": "MonitoraSC — Santa Catarina Restinga ↗",
    "Grupo Pró-Babitonga (GPB) ↗": "Grupo Pró-Babitonga (GPB) ↗",
    "Referencial & Contato": "Reference & Contact",

    // ---- Vídeo ambiente no Hero e novos clipes (Guarás & Dossel) ----
    "Cenas de fundo do painel de abertura": "Opening hero background scenes",
    "Guarás": "Scarlet Ibises",
    "Dossel": "Canopy",
    "Pausar": "Pause",
    "Reproduzir": "Play",
    "Fauna Estuarina em Movimento • PNML II (176,27 ha)": "Living Estuarine Wildlife • PNML II (176.27 ha)",
    "Vídeos 3D (Base RPAS-LiDAR 2023), Dossel & Fauna do PNML II": "3D Videos (2023 RPAS-LiDAR), Canopy & Wildlife of PNML II",
    "Renderizações cinemáticas em alta definição (data auditada 2023) e cenas de natureza nos bosques de mangue e restinga.": "High-definition cinematic renderings (audited 2023 baseline) and nature scenes in the mangrove and restinga forests.",
    "Fauna Ameaçada • EN-SC": "Threatened Wildlife • EN-SC",
    "Guarás (Eudocimus ruber) no Manguezal Estuarino": "Scarlet Ibises (Eudocimus ruber) in the Estuarine Mangrove",
    "Forrageamento de guarás nas margens lodosas entremarés junto às raízes-escoras do manguezal, espécie-bandeira do complexo da Baía da Babitonga.": "Scarlet ibises foraging on intertidal mudflats among mangrove prop roots, a flagship species of the Babitonga Bay complex.",
    "⬇ Baixar Clipe HD (1,17 MB)": "⬇ Download HD Clip (1.17 MB)",
    "Restinga Clímax • CONAMA 417": "Climax Restinga • CONAMA 417",
    "Dossel Clímax da Restinga Arbórea & Epifitismo": "Climax Arboreal Restinga Canopy & Epiphytism",
    "Perspectiva ascendente do fuste maduro, lianas e estrato epifítico denso sob o dossel fechado característico dos estágios Avançado e Primário.": "Upward view of a mature trunk, lianas, and dense epiphytic layer beneath the closed canopy typical of Advanced and Primary stages.",
    "⬇ Baixar Clipe HD (2,47 MB)": "⬇ Download HD Clip (2.47 MB)",
    "Carbono Azul • 264,98 Mg C/ha": "Blue Carbon • 264.98 Mg C/ha",
    "Fluxo de Maré entre Rizóforos e Pneumatóforos": "Tidal Flow Through Prop Roots & Pneumatophores",
    "Circulação estuarina sob raízes-escoras e pneumatóforos do manguezal (MDT ≤ 0,80 m), berçário marinho e maior reservatório de Carbono Azul da ilha.": "Estuarine tidal flow among mangrove prop roots and pneumatophores (DTM ≤ 0.80 m), marine nursery and the island's highest Blue Carbon pool.",
    "⬇ Baixar Clipe HD (2,08 MB)": "⬇ Download HD Clip (2.08 MB)",

    // ---- Álbum (JSON) ----
    "Acervo 360° / Fotolivro PNML II": "360° Collection / PNML II Photobook",
    "Acervo RPAS / PNML II (DJI)": "RPAS Collection / PNML II (DJI)",
    "Ave limícola migratória neártica registrada nos baixios arenolodosos da Baía da Babitonga.": "Nearctic migratory shorebird recorded on the sandy-mud flats of Babitonga Bay.",
    "Avifauna costeira associada às águas abrigadas e trapiches do Canal do Linguado.": "Coastal birdlife associated with the sheltered waters and piers of the Linguado Channel.",
    "Batuíra-de-bando (Charadrius semipalmatus)": "Semipalmated Plover (Charadrius semipalmatus)",
    "Biól. Everton da Rocha": "Biol. Everton da Rocha",
    "Biól. Everton da Rocha (Nikon P1000)": "Biol. Everton da Rocha (Nikon P1000)",
    "Bosque de franja (14,08 ha totais no PNML II) responsável pelo pico de 264,98 Mg C/ha de Carbono Azul.": "Fringe stand (14,08 ha in total in PNML II) responsible for the Blue Carbon peak of 264,98 Mg C/ha.",
    "Canal do Linguado, Orla Noroeste e Vila Antenor": "Linguado Channel, Northwest Shore and Vila Antenor",
    "Composição hemisférica destacando palmeiras emergentes típicas da Floresta Ombrófila Densa de Terras Baixas e Restingas.": "Hemispherical composition highlighting emergent palms typical of Lowland Dense Ombrophilous Forest and Restingas.",
    "Conectividade longitudinal entre planícies de apicum, restinga herbácea (62,81 ha) e bosques insulares de transição.": "Longitudinal connectivity between salt flats, herbaceous restinga (62,81 ha) and transitional island stands.",
    "Cordão Perimetral de Manguezal na Enseada Estuarina": "Perimeter Mangrove Belt in the Estuarine Cove",
    "Cordão halofítico pioneiro que estabiliza as margens contra erosão e precede a colonização arbórea de manguezal.": "Pioneer halophytic belt that stabilizes the banks against erosion and precedes mangrove tree colonization.",
    "Dossel de Restinga Arbórea Clímax e Sinuosidade de Copas": "Climax Restinga Forest Canopy and Crown Sinuosity",
    "Eduardo / Expedição PNML II": "Eduardo / PNML II Expedition",
    "Espécie característica de áreas alagadas rasas e margens lênticas protegidas pela ZPE.": "Species typical of shallow wetlands and slow-water margins protected by the ZPE.",
    "Espécie-bandeira ameaçada registrada nas planícies lodosas do Canal do Linguado, bioindicadora da qualidade trófica estuarina.": "Threatened flagship species recorded on the mudflats of the Linguado Channel, a bioindicator of estuarine trophic quality.",
    "Estrutura vertical multiestratificada e epifitismo característicos dos estágios Avançado e Primário pela Resolução CONAMA nº 417/2009.": "Multi-layered vertical structure and epiphytism characteristic of the Advanced and Primary stages under CONAMA Resolution No. 417/2009.",
    "Fronteira sul da ilha combinando braço de maré protegido e núcleo florestal contínuo.": "Southern edge of the island combining a sheltered tidal arm and a continuous forest core.",
    "Gaivotão (Larus dominicanus)": "Kelp Gull (Larus dominicanus)",
    "Garça-azul (Egretta caerulea) no Estuário": "Little Blue Heron (Egretta caerulea) in the Estuary",
    "Gradiente de planície hipersalina supramareal (>40 PSU) e sedimentos anóxicos protegidos na Zona de Preservação Entremarés (ZPE).": "Supratidal hypersaline flat gradient (>40 PSU) and anoxic sediments protected in the Intertidal Preservation Zone (ZPE).",
    "Guará-vermelho (Eudocimus ruber) em Forrageamento": "Scarlet Ibis (Eudocimus ruber) Foraging",
    "Guará-vermelho (Eudocimus ruber) no Dossel de Mangue": "Scarlet Ibis (Eudocimus ruber) in the Mangrove Canopy",
    "Horizonte do Dossel Emergente da Restinga Arbórea": "Emergent Canopy Skyline of the Restinga Forest",
    "Imersão geométrica na micro-topografia e diversidade de sub-bosque das Macro-Parcelas florestais.": "Geometric immersion in the micro-topography and understory diversity of the forest Macro-Plots.",
    "Indício de uso do hábitat entremarés pela fauna silvestre, documentado com escala métrica durante a expedição.": "Evidence of intertidal habitat use by wildlife, documented with a metric scale during the expedition.",
    "Levantamento de campo e aferição dendrométrica no interior do maciço florestal.": "Field survey and dendrometric measurement inside the forest block.",
    "Maciço coalescido (86,40% em estágios Avançado e Primário c/ Emergentes), com rugosidade estrutural elevada captada no RPAS-LiDAR.": "Coalesced forest block (86,40% in Advanced and Primary w/ Emergents stages), with high structural roughness captured by RPAS-LiDAR.",
    "Marisma Estuarina (Spartina alterniflora) e Mangue": "Estuarine Salt Marsh (Spartina alterniflora) and Mangrove",
    "Mosaico Planície Herbácea, Apicum e Canal": "Mosaic of Herbaceous Flat, Salt Flat and Channel",
    "Panorama Amplo 180° — Apicum, Manguezal e Baía": "Wide 180° Panorama — Salt Flat, Mangrove and Bay",
    "Panorama Aéreo Integral da Ilha e Canal do Linguado": "Full Aerial Panorama of Linguado Island and Channel",
    "Pernilongo-de-costas-brancas (Himantopus melanurus)": "White-backed Stilt (Himantopus melanurus)",
    "Perspectiva Esférica (Little Planet) — Interior Florestal": "Spherical Perspective (Little Planet) — Forest Interior",
    "Perspectiva Little Planet — Jerivá (Syagrus) e Dossel": "Little Planet Perspective — Queen Palm (Syagrus) and Canopy",
    "Predadora de pequenos peixes e crustáceos sobre os canais de maré ao redor da Ilha do Linguado.": "Predator of small fish and crustaceans along the tidal channels around Linguado Island.",
    "Projeção estereográfica 360° registrando o fechamento integral de copas e a estratificação vertical da Restinga.": "360° stereographic projection showing full canopy closure and the vertical stratification of the Restinga.",
    "Registro de Pegada de Mastofauna em Substrato Lodoso": "Mammal Footprint Record on Muddy Substrate",
    "Rizóforos de Mangue-vermelho (Rhizophora mangle)": "Red Mangrove Prop Roots (Rhizophora mangle)",
    "Rodovia BR-280 e Zona de Uso Especial (ZUE)": "BR-280 Highway and Special Use Zone (ZUE)",
    "Rodrigo / Expedição PNML II": "Rodrigo / PNML II Expedition",
    "Sandro / Expedição PNML II": "Sandro / PNML II Expedition",
    "Sandro / Expedição PNML II (DJI)": "Sandro / PNML II Expedition (DJI)",
    "Setor Sudeste: Enseada Estuarina e Restinga Arbórea": "Southeast Sector: Estuarine Cove and Restinga Forest",
    "Setor noroeste articulando a interface estuarina (ZPE), a ocupação consolidada da Vila Antenor (ZOCF — 1,20 ha) e a floresta arbórea contínua.": "Northwest sector linking the estuarine interface (ZPE), the consolidated settlement of Vila Antenor (ZOCF — 1,20 ha) and the continuous forest.",
    "Sistema radicular aéreo responsável pela dissipação de energia de maré e retenção de 245,00 Mg C/ha nos Gleissolos Tiomórficos.": "Aerial root system that dissipates tidal energy and retains 245,00 Mg C/ha in the Thiomorphic Gleysols.",
    "Sobrevoo em alta altitude evidenciando os 176,27 ha do PNML II, o cordão perimetral de manguezal e a matriz da Baía da Babitonga.": "High-altitude flyover showing the 176,27 ha of PNML II, the perimeter mangrove belt and the Babitonga Bay matrix.",
    "Sub-bosque e Epífitas Vasculares da Restinga Primária": "Understory and Vascular Epiphytes of the Primary Restinga",
    "Transição Ecotonal Manguezal–Apicum em Maré Baixa": "Mangrove–Salt Flat Ecotone at Low Tide",
    "Transição horizontal contínua entre a planície entremarés exposta e o bosque estuarino do Canal do Linguado.": "Continuous horizontal transition between the exposed intertidal flat and the estuarine stand of the Linguado Channel.",
    "Trecho sobre o aterramento histórico do Canal do Linguado (1907–1935) margeado pela floresta de proteção da Zona de Intangibilidade.": "Stretch over the historical landfill of the Linguado Channel (1907–1935), bordered by the protective forest of the Intangibility Zone.",
    "Túnel Vegetal 360° — Pteridófitas e Sub-bosque": "360° Green Tunnel — Ferns and Understory",
    "Uso simultâneo do bosque de manguezal como sítio de pouso/abrigo e dos bancos lodosos para alimentação.": "Simultaneous use of the mangrove stand as a roosting/shelter site and of the mudbanks for feeding.",
    "Vista obliqua sobre o dossel fechado da Zona de Intangibilidade (ZI — 86,43 ha).": "Oblique view over the closed canopy of the Intangibility Zone (ZI — 86,43 ha).",
    "Vistoria Fitossociológica em Floresta Densa de Restinga": "Phytosociological Survey in Dense Restinga Forest",

    // ---- Figuras (JSON) ----
    "Acúmulo líquido de biomassa arbórea acima do solo e equivalente atmosférico mitigado na ilha.": "Net accumulation of aboveground tree biomass and the atmospheric equivalent mitigated on the island.",
    "Arquitetura Vertical e Perfis de Altura (RPAS-LiDAR 2023)": "Vertical Architecture and Height Profiles (RPAS-LiDAR 2023)",
    "Classificação pós-estratificada (OA_w = 94,14%; K̂ = 0,9128): Restinga Arbórea 77,49 ha, Herbácea 62,81 ha, Apicum 21,89 ha e Manguezal 14,08 ha.": "Post-stratified classification (OA_w = 94,14%; K̂ = 0,9128): Restinga Forest 77,49 ha, Herbaceous 62,81 ha, Salt Flat 21,89 ha and Mangrove 14,08 ha.",
    "Comparativo de métricas percentis, LAI, LAD e rugosidade estrutural entre fitofisionomias.": "Comparison of percentile metrics, LAI, LAD and structural roughness across vegetation types.",
    "Compartimentos geomorfológicos: planície de maré/estuarina, terraços arenosos e morrote cristalino.": "Geomorphological units: tidal/estuarine flat, sandy terraces and crystalline hillock.",
    "Demonstração visual do Efeito Manto no ALS aerotransportado (~1–2 pts/m²) frente ao detalhamento intracopa do RPAS-LiDAR (~900+ pts/m²).": "Visual demonstration of the blanket effect in airborne ALS (~1–2 pts/m²) versus the intra-crown detail of RPAS-LiDAR (~900+ pts/m²).",
    "Distribuição de Espodossolos Ferrocárbicos/Hidromórficos e Gleissolos Tiomórficos anóxicos (reservatório principal de Carbono Azul).": "Distribution of Ferrocarbic/Hydromorphic Spodosols and anoxic Thiomorphic Gleysols (main Blue Carbon reservoir).",
    "Distribuição volumétrica da área foliar em voxels 1×1×1 m, evidenciando o adensamento estuarino (LAD = 1,69 m²/m³) na MP-B.": "Volumetric leaf area distribution in 1×1×1 m voxels, showing estuarine densification (LAD = 1,69 m²/m³) at MP-B.",
    "Evolução Secular da Cobertura Vegetal (1957–2023)": "Long-term Vegetation Cover Change (1957–2023)",
    "Evolução do Estoque de Carbono Aéreo e CO₂e (1957–2023)": "Aboveground Carbon Stock and CO₂e Change (1957–2023)",
    "Extratos 3D de alta densidade (~900–1.100 pts/m²) nas Macro-Parcelas MP-A (Restinga Clímax), MP-B (Manguezal), MP-C (Apicum) e MP-D (Herbácea).": "High-density 3D clips (~900–1.100 pts/m²) in Macro-Plots MP-A (Climax Restinga), MP-B (Mangrove), MP-C (Salt Flat) and MP-D (Herbaceous).",
    "Figura 1 — Mapa Geológico do PNML II": "Figure 1 — Geological Map of PNML II",
    "Figura 10 — Mapa Consolidado de Cobertura Vegetal (2023)": "Figure 10 — Consolidated Vegetation Cover Map (2023)",
    "Figura 14 — Caixas Axonométricas 3D das Nuvens RPAS-LiDAR (.las reais)": "Figure 14 — 3D Axonometric Boxes of RPAS-LiDAR Clouds (real .las)",
    "Figura 15 — Voxelização 3D de Densidade Foliar (LAD e G3D-SDI)": "Figure 15 — 3D Leaf Density Voxelization (LAD and G3D-SDI)",
    "Figura 16 — Tomografia Explodida dos Estratos CONAMA nº 417/2009 (MP-A)": "Figure 16 — Exploded Tomography of CONAMA No. 417/2009 Strata (MP-A)",
    "Figura 17 — Estágios Sucessionais CONAMA nº 417/2009 (Restinga Arbórea)": "Figure 17 — CONAMA No. 417/2009 Successional Stages (Restinga Forest)",
    "Figura 2 — Mapa Geomorfológico do PNML II": "Figure 2 — Geomorphological Map of PNML II",
    "Figura 20 — Corredor 3D de Nuvem LiDAR do Transecto Ecotonal A–A' (250 m)": "Figure 20 — 3D LiDAR Cloud Corridor of Ecotonal Transect A–A' (250 m)",
    "Figura 23 — Proposta de Zoneamento Ambiental em 6 Zonas (SNUC)": "Figure 23 — Proposed 6-Zone Environmental Zoning (SNUC)",
    "Figura 24 — Confronto de Resolução LiDAR: ALS (2012) vs. RPAS (2023)": "Figure 24 — LiDAR Resolution Comparison: ALS (2012) vs. RPAS (2023)",
    "Figura 3 — Mapa Pedológico do PNML II": "Figure 3 — Soil Map of PNML II",
    "Figura 4 — Delineamento Amostral Multiescalar (MP-A..D e 30 Sub-parcelas)": "Figure 4 — Multiscale Sampling Design (MP-A..D and 30 Sub-plots)",
    "Figura 6 — Dinâmica Multitemporal das 4 Macroclasses (1957–2023)": "Figure 6 — Multitemporal Dynamics of the 4 Macroclasses (1957–2023)",
    "Mapeamento contínuo calibrado ao IFFSC/SC: 86,40% (66,95 ha) em Estágio Avançado ou Vegetação Primária c/ Emergentes.": "Continuous mapping calibrated to IFFSC/SC: 86,40% (66,95 ha) in Advanced Stage or Primary Vegetation w/ Emergents.",
    "Métricas de Coalescência Florestal (1957–2023)": "Forest Coalescence Metrics (1957–2023)",
    "Painel comparativo de 66 anos (1957 DSG, 1978 SPU, 2012 ALS e 2023 RPAS-LiDAR) sob grade geodésica padronizada.": "66-year comparison panel (1957 DSG, 1978 SPU, 2012 ALS and 2023 RPAS-LiDAR) on a standardized geodetic grid.",
    "Partição topológica exata 1:1.000 (Δ = 0,000000 m² em 176,27 ha): ZI (86,43 ha), ZPE (81,44 ha), ZUE, ZRA, ZOCF e ZSCA.": "Exact 1:1.000 topological partition (Δ = 0,000000 m² over 176,27 ha): ZI (86,43 ha), ZPE (81,44 ha), ZUE, ZRA, ZOCF and ZSCA.",
    "Perfil Biométrico 2D Integrado — Transecto A–A' (250 m)": "Integrated 2D Biometric Profile — Transect A–A' (250 m)",
    "Posicionamento das 4 Macro-Parcelas Virtuais (600 m²) e 30 sub-parcelas ABA (200 m²) sobre o mosaico ecossistêmico.": "Placement of the 4 Virtual Macro-Plots (600 m²) and 30 ABA sub-plots (200 m²) over the ecosystem mosaic.",
    "Redução de 134 manchas (1978) para 14 manchas (2023), com aumento do tamanho médio (MPS) de 0,45 ha para 5,53 ha.": "Reduction from 134 patches (1978) to 14 patches (2023), with mean patch size (MPS) increasing from 0,45 ha to 5,53 ha.",
    "Separação vertical explícita de Solo/Serrapilheira, Herbáceo, Sub-bosque, Dossel Arbóreo e Árvores Emergentes (H_máx = 17,46 m na MP-A / 21,40 m na nuvem).": "Explicit vertical separation of Soil/Litter, Herbaceous, Understory, Tree Canopy and Emergent Trees (H_max = 17,46 m at MP-A / 21,40 m in the cloud).",
    "Seção longitudinal associando cota topográfica hgeoHNOR2020, dossel LiDAR, salinidade edáfica e transição sucessional.": "Longitudinal section linking hgeoHNOR2020 elevation, LiDAR canopy, soil salinity and successional transition.",
    "Tendências espaciais das quatro classes funcionais em 66 anos: expansão arbórea (+32,21%) e estabilização do manguezal pós-1978.": "Spatial trends of the four functional classes over 66 years: forest expansion (+32,21%) and mangrove stabilization after 1978.",
    "Transição contínua manguezal–apicum–restinga herbácea–restinga arbórea com MDT hgeoHNOR2020 e cota crítica de maré (0,80 m).": "Continuous mangrove–salt flat–herbaceous restinga–restinga forest transition with hgeoHNOR2020 DTM and critical tide elevation (0,80 m).",
    "Unidades geológicas costeiras quaternárias (planícies aluvio-marinhas e cordões holocênicos; base DSA/CPRM).": "Quaternary coastal geological units (alluvial-marine plains and Holocene beach ridges; DSA/CPRM base).",

    // ---- Tabelas (títulos e categorias) ----
    "Acurácia, Olofsson & Validação ML": "Accuracy, Olofsson & ML Validation",
    "Carbono Azul & Biomassa": "Blue Carbon & Biomass",
    "Dinâmica 1957–2023 & Paisagem": "1957–2023 Dynamics & Landscape",
    "Flora Ameaçada, Campo (n = 2) & Restinga (SC)": "Threatened Flora, Field (n = 2) & Restinga (SC)",
    "Perfilamento RPAS-LiDAR 3D & Biofísica": "3D RPAS-LiDAR Profiling & Biophysics",
    "Zoneamento SNUC & Gestão": "SNUC Zoning & Management",
    "Comparação entre a área mapeada (contagem direta) e a área ajustada estatisticamente por matriz de erro com Intervalo de Confiança a 95% no PNML II (2023)": "Comparison between mapped area (pixel count) and error-matrix adjusted area with 95% Confidence Interval in PNML II (2023)",
    "Composição florística do PNML II: espécies registradas nas parcelas de campo, flora ameaçada de extinção e táxons comuns da Floresta de Restinga e Manguezal de Balneário Barra do Sul (SC)": "Floristic composition of PNML II: species recorded in field plots, threatened flora and common taxa of the Restinga Forest and Mangrove of Balneário Barra do Sul (SC)",
    "Distribuição do delineamento amostral multiescalar e estatística do dossel na Restinga Arbórea (Classe 2)": "Multiscale sampling design distribution and canopy statistics in the Restinga Forest (Class 2)",
    "Especificações técnicas das bases aerofotogramétricas e altimétricas utilizadas na série histórica (1957–2023)": "Technical specifications of the aerial survey and elevation datasets used in the historical series (1957–2023)",
    "Estimativas dos atributos dendrométricos, alométricos e biofísicos do dossel florestal por fitofisionomia no PNML II (Modelagem RPAS-LiDAR)": "Estimates of dendrometric, allometric and biophysical forest canopy attributes by vegetation type in PNML II (RPAS-LiDAR modeling)",
    "Estrutura fitossociológica das 17 espécies arbóreas nativas amostradas nas duas parcelas exploratórias de campo (n = 2; 0,02 ha) no PNML II, ordenadas pelo Valor de Importância (VI)": "Phytosociological structure of the 17 native tree species sampled in the two exploratory field plots (n = 2; 0,02 ha) in PNML II, ranked by Importance Value (IV)",
    "Evolução das métricas de estrutura da paisagem por classe temática no PNML II (1957–2023)": "Change in landscape structure metrics by thematic class in PNML II (1957–2023)",
    "Evolução das áreas (ha) e proporções (%) das classes de cobertura vegetal no PNML II em 1957, 1978, 2012 e 2023": "Change in areas (ha) and proportions (%) of vegetation cover classes in PNML II in 1957, 1978, 2012 and 2023",
    "Evolução do estoque de biomassa aérea acima do solo (AGB), carbono orgânico e dióxido de carbono equivalente (CO₂e) no PNML II (1957–2023)": "Change in aboveground biomass (AGB), organic carbon and carbon dioxide equivalent (CO₂e) stocks in PNML II (1957–2023)",
    "Matriz comparativa de aplicabilidade metodológica entre o Inventário Florestal de Campo e o RPAS-LiDAR para os parâmetros da Resolução CONAMA nº 417/2009": "Comparative matrix of methodological applicability between the Field Forest Inventory and RPAS-LiDAR for CONAMA Resolution No. 417/2009 parameters",
    "Matriz de confusão detalhada na partição espacial holdout de validação de consistência algorítmica (30%; N = 1.800 pixels de 1,0 m² aninhados em n = 9 sub-parcelas virtuais disjuntas) para a classificação supervisionada Random Forest dos estágios sucessionais da Restinga Arbórea (Resolução CONAMA nº 417/2009)": "Detailed confusion matrix on the spatial holdout partition for algorithmic consistency validation (30%; N = 1.800 pixels of 1,0 m² nested in n = 9 disjoint virtual sub-plots) for the supervised Random Forest classification of Restinga Forest successional stages (CONAMA Resolution No. 417/2009)",
    "Matriz de confusão, acurácia do produtor, acurácia do usuário e acurácia global para o mapeamento do PNML II (base RPAS-LiDAR 2023)": "Confusion matrix, producer's accuracy, user's accuracy and overall accuracy for PNML II mapping (RPAS-LiDAR 2023 base)",
    "Matriz de transição espacial e probabilidades de Markov entre 1957 e 1978 (em ha e %)": "Spatial transition matrix and Markov probabilities between 1957 and 1978 (ha and %)",
    "Matriz de transição espacial e probabilidades de Markov entre 1978 e 2012 (em ha e %)": "Spatial transition matrix and Markov probabilities between 1978 and 2012 (ha and %)",
    "Matriz de transição espacial e probabilidades de Markov entre 2012 e 2023 (em ha e %)": "Spatial transition matrix and Markov probabilities between 2012 and 2023 (ha and %)",
    "Matriz síntese de transição secular e probabilidades de Markov entre 1957 e 2023 (66 anos, em ha e %)": "Summary long-term transition matrix and Markov probabilities between 1957 and 2023 (66 years, ha and %)",
    "Memória de cálculo e parâmetros empíricos da modelagem biofísica (LAI, LAD, Área Basal e Biomassa AGB) nas parcelas representativas do PNML II": "Calculation record and empirical parameters of the biophysical modeling (LAI, LAD, Basal Area and AGB Biomass) in the representative PNML II plots",
    "Métricas estruturais da paisagem para a Restinga Arbórea (Classe 2) no PNML II (1957–2023)": "Landscape structure metrics for the Restinga Forest (Class 2) in PNML II (1957–2023)",
    "Métricas estruturais, dendrométricas e do perfil vertical do dossel obtidas por perfilamento RPAS-LiDAR (2023) para as parcelas amostrais representativas da Restinga Arbórea (Classe 2) no PNML II": "Structural, dendrometric and vertical canopy profile metrics from RPAS-LiDAR profiling (2023) for the representative Restinga Forest (Class 2) sample plots in PNML II",
    "Parametrização operacional dos estágios sucessionais da Restinga Arbórea (Resolução CONAMA nº 417/2009) em descritores tridimensionais RPAS-LiDAR e espectrais RGB": "Operational parameterization of Restinga Forest successional stages (CONAMA Resolution No. 417/2009) into 3D RPAS-LiDAR and RGB spectral descriptors",
    "Parâmetros tridimensionais, volumetria aparente do dossel e rugosidade estrutural obtidos por RPAS-LiDAR (2023) no PNML II": "Three-dimensional parameters, apparent canopy volume and structural roughness from RPAS-LiDAR (2023) in PNML II",
    "Proposta de zoneamento ambiental para o Plano de Manejo do Parque Natural Municipal do Linguado II": "Proposed environmental zoning for the Management Plan of Linguado II Municipal Nature Park",
    "Quantificação das feições antrópicas e socioculturais mapeadas no PNML II (base RPAS-LiDAR 2023)": "Quantification of human-made and socio-cultural features mapped in PNML II (RPAS-LiDAR 2023 base)",
    "Síntese comparativa dos reservatórios de Carbono Azul (Biomassa Vegetal vs. Solo Edáfico) por fitofisionomia no PNML II": "Comparative summary of Blue Carbon pools (Plant Biomass vs. Soil) by vegetation type in PNML II",
    "Variação líquida (Δ ha) e taxa anual intrínseca de mudança (r, em % a.a.) por subperíodo no PNML II": "Net change (Δ ha) and intrinsic annual rate of change (r, % per year) by sub-period in PNML II",
  };

  // Padrões para textos montados dinamicamente pelo app.js
  const PATTERNS = [
    [/^Ponto #(\d+) — (.+)$/, (m, L) => `Point #${m[1]} — ${L(m[2])}`],
    [/^Ponto #(\d+)$/, (m) => `Point #${m[1]}`],
    [/^Registro: (.+)$/, (m) => `Recorded: ${m[1]}`],
    [/^Crédito: (.+)$/, (m, L) => `Credit: ${L(m[1])}`],
    [/^(.+) • (\d+) linhas$/, (m, L) => `${L(m[1])} • ${m[2]} rows`],
    [/^⬇ Exportar CSV \((.+)\)$/, (m, L) => `⬇ Export CSV (${L(m[1])})`],
    [/^Tabela (\S+) – (.+)$/, (m, L) => `Table ${m[1]} – ${L(m[2])}`],
    [/^Quadro (\S+) – (.+)$/, (m, L) => `Chart ${m[1]} – ${L(m[2])}`],
    [/^Tabela (\S+)$/, (m) => `Table ${m[1]}`],
    [/^Quadro (\S+)$/, (m) => `Chart ${m[1]}`],
    [/^(\d+)% 1957 e (\d+)% 2023$/, (m) => `${m[1]}% 1957 and ${m[2]}% 2023`],
  ];

  // ---------------------------------------------------------------------------
  // MOTOR DE TRADUÇÃO
  // ---------------------------------------------------------------------------
  const norm = (s) => String(s).replace(/\s+/g, ' ').trim();

  // 176,27 → 176.27 | 18.816,45 → 18,816.45 (somente no modo EN-US)
  const NUM_RE = /(?<![\w.,])(?:\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+,\d+)(?![.,]?\d)/g;
  function convertNumbers(s) {
    return s.replace(NUM_RE, (n) => n.replace(/\./g, '\u0000').replace(/,/g, '.').replace(/\u0000/g, ','));
  }

  function lookup(key) {
    if (Object.prototype.hasOwnProperty.call(DICT, key)) return DICT[key];
    for (const [re, fn] of PATTERNS) {
      const m = key.match(re);
      if (m) return fn(m, lookup);
    }
    return key;
  }

  // Retorna a tradução EN (com números convertidos) ou null se nada mudar
  function translateCore(text) {
    const key = norm(text);
    if (!key) return null;
    const out = convertNumbers(lookup(key));
    return out === key ? null : out;
  }

  let reverseMap = null;
  function reverse() {
    if (!reverseMap) {
      reverseMap = new Map();
      Object.keys(DICT).forEach((k) => reverseMap.set(convertNumbers(DICT[k]), k));
    }
    return reverseMap;
  }

  function withSameWhitespace(original, core) {
    const lead = original.match(/^\s*/)[0];
    const trail = original.match(/\s*$/)[0];
    return lead + core + trail;
  }

  let lang = 'pt';
  const textStore = new WeakMap();  // Text → { pt, en }
  const attrStore = new WeakMap();  // Element → Map(attr → { pt, en })

  function isSkippable(el) {
    if (!el) return true;
    if (SKIP_TAGS.has(el.tagName)) return true;
    if (el.closest('[data-i18n-skip]')) return true;
    const langEl = el.closest('[lang]');
    if (langEl && langEl !== document.documentElement && /^pt/i.test(langEl.getAttribute('lang'))) return true;
    return false;
  }

  function processText(node) {
    if (!node.parentElement || isSkippable(node.parentElement)) return;
    const cur = node.data;
    if (!cur.trim()) return;
    const rec = textStore.get(node);
    if (rec && cur === rec.en) return;
    let src = cur;
    const rev = reverse().get(norm(cur));
    if (rev) src = withSameWhitespace(cur, rev);
    const out = translateCore(src);
    const en = out === null ? src : withSameWhitespace(src, out);
    textStore.set(node, { pt: src, en });
    if (cur !== en) node.data = en;
  }

  function processAttr(el, attr) {
    if (!el.hasAttribute(attr) || isSkippable(el)) return;
    const cur = el.getAttribute(attr);
    let map = attrStore.get(el);
    if (!map) { map = new Map(); attrStore.set(el, map); }
    const rec = map.get(attr);
    if (rec && cur === rec.en) return;
    let src = cur;
    const rev = reverse().get(norm(cur));
    if (rev) src = rev;
    const out = translateCore(src);
    const en = out === null ? src : out;
    map.set(attr, { pt: src, en });
    if (cur !== en) el.setAttribute(attr, en);
  }

  function processTree(root) {
    if (root.nodeType === Node.TEXT_NODE) { processText(root); return; }
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) processText(n);
    const els = [root, ...root.querySelectorAll('*')];
    els.forEach((el) => ATTRS.forEach((a) => { if (el.hasAttribute(a)) processAttr(el, a); }));
  }

  function restoreTree(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      const rec = textStore.get(n);
      if (rec && n.data === rec.en && rec.en !== rec.pt) n.data = rec.pt;
    }
    root.querySelectorAll('*').forEach((el) => {
      const map = attrStore.get(el);
      if (!map) return;
      map.forEach((rec, attr) => {
        if (el.getAttribute(attr) === rec.en && rec.en !== rec.pt) el.setAttribute(attr, rec.pt);
      });
    });
  }

  // Metadados do documento
  const META = {};
  function captureMeta() {
    META.title = document.title;
    META.metas = Array.from(document.querySelectorAll('meta[name="description"], meta[property="og:title"], meta[property="og:description"], meta[name="twitter:title"], meta[name="twitter:description"]'))
      .map((m) => ({ el: m, pt: m.getAttribute('content') }));
    META.ogLocale = document.querySelector('meta[property="og:locale"]');
  }
  function applyMeta(isEn) {
    document.title = isEn ? (translateCore(META.title) || META.title) : META.title;
    META.metas.forEach(({ el, pt }) => el.setAttribute('content', isEn ? (translateCore(pt) || pt) : pt));
    if (META.ogLocale) META.ogLocale.setAttribute('content', isEn ? 'en_US' : 'pt_BR');
  }

  // Links com destino alternativo em inglês (ex.: mensagem do WhatsApp)
  function applyHrefSwaps(isEn) {
    document.querySelectorAll('[data-i18n-href-en]').forEach((a) => {
      if (!a.dataset.i18nHrefPt) a.dataset.i18nHrefPt = a.getAttribute('href');
      a.setAttribute('href', isEn ? a.dataset.i18nHrefEn : a.dataset.i18nHrefPt);
    });
  }

  function updateSwitchers() {
    document.querySelectorAll('[data-lang-set]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.langSet === lang ? 'true' : 'false');
    });
  }

  let observer = null;
  function startObserver() {
    if (observer || typeof MutationObserver === 'undefined') return;
    observer = new MutationObserver((records) => {
      if (lang !== 'en') return;
      records.forEach((r) => {
        if (r.type === 'characterData') processText(r.target);
        else if (r.type === 'attributes') processAttr(r.target, r.attributeName);
        else r.addedNodes.forEach((n) => processTree(n));
      });
      observer.takeRecords(); // descarta as mutações geradas pela própria tradução
    });
    observer.observe(document.body, {
      subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ATTRS,
    });
  }

  function setLang(next, opts = {}) {
    next = next === 'en' ? 'en' : 'pt';
    const changed = next !== lang;
    lang = next;
    const isEn = lang === 'en';

    document.documentElement.lang = isEn ? 'en-US' : 'pt-BR';
    if (isEn) processTree(document.body); else restoreTree(document.body);
    if (observer) observer.takeRecords();
    applyMeta(isEn);
    applyHrefSwaps(isEn);
    updateSwitchers();

    if (opts.persist !== false) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* armazenamento indisponível */ }
      try {
        const url = new URL(window.location.href);
        if (isEn) url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
        window.history.replaceState(null, '', url);
      } catch (e) { /* URL API indisponível */ }
    }
    if (changed || opts.force) {
      document.dispatchEvent(new CustomEvent('pnml:langchange', { detail: { lang } }));
    }
  }

  function initialLang() {
    try {
      const p = new URLSearchParams(window.location.search).get('lang');
      if (p) return /^en/i.test(p) ? 'en' : 'pt';
    } catch (e) { /* ignora */ }
    try {
      const s = localStorage.getItem(STORAGE_KEY);
      if (s) return s;
    } catch (e) { /* ignora */ }
    return 'pt';
  }

  window.PNML_I18N = {
    get lang() { return lang; },
    get locale() { return lang === 'en' ? 'en-US' : 'pt-BR'; },
    t(s) {
      if (lang !== 'en') return s;
      const out = translateCore(s);
      return out === null ? s : out;
    },
    setLang,
  };

  function init() {
    captureMeta();
    document.querySelectorAll('[data-lang-set]').forEach((btn) => {
      btn.addEventListener('click', () => setLang(btn.dataset.langSet));
    });
    startObserver();
    const start = initialLang();
    if (start === 'en') setLang('en', { persist: false });
    else updateSwitchers();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
