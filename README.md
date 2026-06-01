# Panel — Product Designer

Presentación interactiva de 10 secciones para panel de selección a posición de Product Designer. Evidencia aplicada del caso PAX/GIC (Abril 2026). No es un portafolio — es un artefacto de comunicación narrativa.

**URL:** https://panel.productdesign.mx

---

## Stack

| Capa | Tecnología |
|------|-----------|
| Framework | Next.js 16.2.2 (App Router) |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS v4 (CSS-first, sin config JS) |
| Animaciones | Framer Motion |
| 3D | Three.js + React Three Fiber |
| Export | Estático (`output: 'export'` → `/out/`) |
| Servidor | Nginx sirve `/out/` — sin PM2, sin puerto nuevo |
| SSL | Let's Encrypt (Certbot, expira 2026-07-28, auto-renew) |
| Nginx config | `/etc/nginx/sites-available/panel.productdesign.mx` |

---

## Secciones de la presentación

| # | Componente | Anchor | Contenido |
|---|-----------|--------|-----------|
| 1 | `HeroSystem` | — | Sistema de entrada con evidencia flotante y keywords |
| 2 | `RadialCapabilityMap` | `#perfil` | Mapa radial de capacidades como Product Designer |
| 3 | `CapabilityFlywheel` | `#modelo` | Flywheel del impacto en Product Design |
| 4 | `ProductDesignLoop` | `#metodologia` | Loop de 7 pasos de trabajo |
| 5 | `PaxGicEvidenceScene` | `#evidencia` | Escena 3D del caso PAX/GIC con device model |
| 6 | `InsightMatrix` | `#hallazgos` | Matriz de hallazgos e incidentes de campo |
| 7 | `DesignOpsMaturity` | `#design-ops` | Marco de madurez Design Ops en 3 niveles |
| 8 | `ImpactDashboard` | `#impacto` | Dashboard de impacto esperado con métricas |
| 9 | `Roadmap90Days` | `#90-dias` | Timeline de primeros 90 días |
| 10 | `FinalManifesto` | `#cierre` | Manifiesto + tabla contraste UX/UI vs PD |

---

## Estructura del proyecto

```
/
├── app/
│   ├── layout.tsx                 # Metadata + fuente
│   ├── page.tsx                   # Ensambla PresentationShell
│   └── globals.css                # Design tokens Tailwind v4
├── components/
│   ├── presentation/              # Secciones y componentes de la presentación
│   │   ├── PresentationShell.tsx  # Orquestador principal con ProgressNav
│   │   ├── Section.tsx            # Wrapper de sección con scroll snap
│   │   ├── ProgressNav.tsx        # Navegación de progreso lateral
│   │   ├── HeroSystem.tsx
│   │   ├── RadialCapabilityMap.tsx
│   │   ├── CapabilityFlywheel.tsx
│   │   ├── ProductDesignLoop.tsx
│   │   ├── PaxGicEvidenceScene.tsx
│   │   ├── PaxDeviceModel.tsx
│   │   ├── EvidenceBoard.tsx
│   │   ├── EvidenceCard.tsx
│   │   ├── EvidenceRoutePath.tsx
│   │   ├── InsightMatrix.tsx
│   │   ├── DesignOpsMaturity.tsx
│   │   ├── ImpactDashboard.tsx
│   │   ├── Roadmap90Days.tsx
│   │   ├── FinalManifesto.tsx
│   │   ├── FloatingEvidenceTokens.tsx
│   │   ├── FloatingKeywordLayer.tsx
│   │   └── ModalOverlay.tsx
│   └── three/                     # Escenas 3D
│       ├── HeroScene3D.tsx
│       ├── EvidenceScene3D.tsx
│       ├── EvidenceGallery3D.tsx
│       ├── InfiniteGallery3D.tsx
│       ├── LoopScene3D.tsx
│       └── ClosingScene3D.tsx
├── data/
│   └── presentationContent.ts     # Todo el contenido de la presentación
├── lib/
│   ├── motion.ts                  # Variantes de Framer Motion reutilizables
│   ├── use-three-performance.ts   # Hook de performance para Three.js
│   └── utils.ts
└── public/
    └── evidence-gallery/          # 6 fotos de campo (foto-1.png … foto-6.png)
```

> **Nota:** La carpeta `assets/` contiene los PDFs y CSVs del research de campo (>400 MB en total). Está excluida del repo por tamaño — se almacena directamente en el VPS en `/var/www/panel.productdesign.mx/assets/`.

---

## Design tokens (`globals.css`)

| Escala | Variables |
|--------|-----------|
| **Ink** | Fondos oscuros — `ink-950` → `ink-700` |
| **Fog** | Textos y bordes — `fog-50` → `fog-500` |
| **Electric** | Acento azul — `electric-400`, `electric-500` |
| **Violet** | Acento secundario |

---

## Instalación local

```bash
git clone git@github.com:ShortwabeCustom/Panel-Product-Designer.git
cd Panel-Product-Designer

npm install
npm run dev
```

---

## Scripts

```bash
npm run dev     # Servidor de desarrollo
npm run build   # Build estático → /out/
npm run start   # Preview del build
npm run lint    # ESLint
```

---

## Deploy en producción (VPS)

El proyecto exporta a `/out/` como HTML estático. Nginx lo sirve directamente — no se necesita PM2 ni puerto.

```bash
cd /var/www/panel.productdesign.mx
npm run build
# El build genera /out/ — nginx lo sirve sin reiniciar nada.
```

Solo reiniciar nginx si cambia la configuración:
```bash
nginx -t && systemctl reload nginx
```

---

## Infraestructura

| Item | Valor |
|------|-------|
| URL | `https://panel.productdesign.mx` |
| Tipo | Estático — Nginx sirve `/out/` directamente |
| Nginx config | `/etc/nginx/sites-available/panel.productdesign.mx` |
| SSL | Let's Encrypt (Certbot, expira 2026-07-28, auto-renew) |

---

## Pendientes

- [ ] Completar `linkedinProfile` en `data/presentationContent.ts`
- [ ] Agregar foto/avatar real en `/public/images/alexis-avatar.png`
- [ ] Revisar cifras de la investigación en `presentationContent.ts` con datos reales
