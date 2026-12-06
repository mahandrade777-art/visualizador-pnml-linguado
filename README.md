# Portal Digital Integrado — Parque Natural Municipal do Linguado II (PNML II)

**Observatório Geoespacial 3D, Dinâmica da Paisagem (1957–2023), Carbono Azul e Subsídios ao Plano de Manejo**  
Balneário Barra do Sul, Santa Catarina — Baía da Babitonga (`SIRGAS 2000 / UTM 22S • EPSG:31982 • hgeoHNOR2020`).

- 🔗 **Portal Público ao Vivo (GitHub Pages):** https://pnml2.github.io/
- 🌐 **Atalho direto para o Modelo 3D WebGL (4K + Outline):** https://pnml2.github.io/webgl/Visualizador_3D_Dossel_e_Terreno.html
- 📸 **Atalho direto para o Álbum 360° Completo:** https://pnml2.github.io/360/index.html
- 🌿 **Guia de Flora da Restinga de SC (UFSC):** https://restingasc.com/
- 🗺️ **SIBBS — DSA/PMMA Balneário Barra do Sul:** https://www.arcgis.com/apps/instant/basic/index.html?appid=30928ab254c240f8b256e91e1354ac98

---

## Estrutura do Repositório

```text
/
├── .nojekyll                                  # Evita processamento Jekyll no GitHub Pages
├── index.html                                 # Hub público integrado (6 abas responsivas + logos IFC/SEMMAM + QR Code)
├── css/
│   └── style.css                              # Identidade visual costeira, WebGL 80vh, lightbox e tabelas científicas
├── js/
│   └── app.js                                 # Abas WAI-ARIA, 4 gráficos Chart.js, lazy loading, álbum, tabelas CSV e 360°
├── assets/
│   ├── og_preview_pnml2.jpg                   # Capa Open Graph / WhatsApp
│   └── logos/
│       ├── logo_pnml2.png                     # Símbolo oficial do Parque Natural Municipal do Linguado II
│       ├── favicon_pnml2.png                  # Favicon do portal
│       ├── logo_ifc.png                       # Logomarca oficial do Instituto Federal Catarinense
│       ├── logo_semmam.png                    # Logomarca oficial da SEMMAM Balneário Barra do Sul
│       └── qr_portal_pnml2.{png,svg}          # QR Code oficial para Fotolivro e sinalização
├── webgl/
│   ├── Visualizador_3D_Dossel_e_Terreno.html  # WebGL 3D Ultra-HD (malha 340×233, Outline ON, 1957–2023, 6 Zonas, .las)
│   └── textures/ortho2023_hd.jpg              # Ortomosaico RPAS 2023 Ultra-HD 4K (4096×2808)
├── media/
│   ├── comparador/mapa_{1957,2023}_alinhado.jpg # Mapas co-registrados 1957 ↔ 2023 para o slider Antes × Depois
│   ├── videos/                                # Vídeos 3D MP4 H.264 (ano-base 2023 corrigido) + clipe de campo + posters
│   ├── album/{full,thumbs}/                   # Álbum público curado (24 fotos: drone, fauna ameaçada, ecossistemas, 360°)
│   └── figuras/{,thumbs}/                     # Seleção curada de 18 pranchas dentre as 28 figuras da dissertação v11
├── data/
│   ├── album_fotos.json                       # Catálogo de fotos curadas
│   ├── figuras_dissertacao.json               # Catálogo das 18 pranchas curadas (base 2023)
│   └── dissertacao_tabelas.json               # 25 conjuntos: Quadro 1 (Flora, 49 táxons), Quadro 2 (Fitossociologia n=2, 17 spp) + 23 tabelas
├── 360/                                       # Tour Pannellum completo (27 panorâmicas + miniaturas + trajetória 3D)
├── docs/                                      # Fotolivro PDF, Dissertação v11 PDF (187 f.) e GeoPackages (.gpkg)
└── README.md
```

---

## Créditos Institucionais
- **Pesquisa:** Mestrado Profissional em Tecnologia e Ambiente (PPGTA) — Instituto Federal Catarinense (*IFC – Campus Araquari*).
- **Dados RPAS-LiDAR (2023):** UNIVALI / Terra Brasil Serviços de Engenharia / Ministério Público Federal (MPF) / Grupo Pró-Babitonga (GPB).
- **Gestão Municipal:** Prefeitura Municipal de Balneário Barra do Sul / SEMMAM (Decreto Municipal nº 2.015/2024).
