# Portal Digital Integrado — Parque Natural Municipal do Linguado II (PNML II)

**Observatório Geoespacial 3D, Dinâmica da Paisagem (1957–2023), Carbono Azul e Subsídios ao Plano de Manejo**  
Balneário Barra do Sul, Santa Catarina — Baía da Babitonga (`SIRGAS 2000 / UTM 22S • EPSG:31982 • hgeoHNOR2020`).

🔗 **Portal ao vivo (GitHub Pages):** https://mahandrade777-art.github.io/visualizador-pnml-linguado/  
🌐 **Atalho direto para o Modelo 3D WebGL:** https://mahandrade777-art.github.io/visualizador-pnml-linguado/webgl/Visualizador_3D_Dossel_e_Terreno.html  
📸 **Atalho direto para o Álbum 360°:** https://mahandrade777-art.github.io/visualizador-pnml-linguado/360/index.html

---

## Estrutura do Repositório

```text
/
├── .nojekyll                                  # Evita processamento Jekyll no GitHub Pages
├── index.html                                 # Hub principal integrado (4 abas responsivas + QR Code ready)
├── css/
│   └── style.css                              # Identidade visual costeira, layout 80vh WebGL, hotspots e modal
├── js/
│   └── app.js                                 # Abas WAI-ARIA, Chart.js, lazy loading, Pannellum 360° e PDFs
├── webgl/
│   └── Visualizador_3D_Dossel_e_Terreno.html  # Visualizador WebGL 3D (1957–2023, 6 Zonas, Explorador .las)
├── 360/                                       # Tour Pannellum completo (27 panorâmicas + miniaturas + trajetória 3D)
├── tour360/                                   # Guia de extensão de panoramas (acervo ativo em ../360/panos/)
├── docs/
│   ├── Fotolivro_Canal_do_Linguado_PNML_II.pdf                 # Fotolivro Digital otimizado para web (7,47 MB)
│   ├── Dissertacao_Mestrado_PNML_II_1957_2023_v9_final.pdf     # Dissertação final completa (180 f., 6,75 MB)
│   ├── Zoneamento_Ambiental_6Zonas_PNMLII.gpkg                 # Vetores 6 Zonas SNUC (1,05 MB)
│   └── Zoneamento_Estagios_Sucessionais_CONAMA417_PNMLII.gpkg  # Estágios CONAMA 417 / IFFSC (2,51 MB)
├── webgl.html / 360.html                      # Redirecionamentos de compatibilidade (QR Codes legados)
└── README.md
```

---

## Créditos Institucionais
- **Pesquisa:** Mestrado Profissional em Tecnologia e Ambiente (PPGTA) — Instituto Federal Catarinense (*IFC – Campus Araquari*).
- **Dados RPAS-LiDAR (2023):** UNIVALI / Terra Brasil Serviços de Engenharia / Ministério Público Federal (MPF) / Grupo Pró-Babitonga (GPB).
- **Gestão Municipal:** Prefeitura Municipal de Balneário Barra do Sul / SEMMAM (Decreto Municipal nº 2.015/2024).
