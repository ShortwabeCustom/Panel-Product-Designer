# Panel — Alexis Valdez Cortez · Product Designer

**URL:** https://panel.productdesign.mx | **Directorio:** `/var/www/panel.productdesign.mx`

Presentación interactiva de 10 secciones para panel de selección a posición de Product Designer. Evidencia aplicada del caso PAX/GIC (Abril 2026). No es un portafolio; es un artefacto de comunicación narrativa.

## Stack

| Capa | Tecnología |
|------|-----------|
| Framework | Next.js 16.2.2 (App Router) |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS v4 (CSS-first, sin config JS) |
| Animaciones | Framer Motion |
| Export | Estático (`output: 'export'` → `/out/`) |
| Servidor | Nginx sirve `/out/` — sin PM2, sin puerto nuevo |
| SSL | Let's Encrypt (Certbot, expira 2026-07-28, auto-renew) |
| Nginx config | `/etc/nginx/sites-available/panel.productdesign.mx` |

## Deploy

```bash
cd /var/www/panel.productdesign.mx
npm run build
# El build genera /out/ — nginx lo sirve directamente.
# No se necesita reiniciar PM2 ni nginx (solo si cambia nginx config).
```

## Estructura del proyecto

```
src/
├── app/
│   ├── layout.tsx         # metadata + fuente
│   ├── page.tsx           # ensambla todas las secciones
│   └── globals.css        # design tokens Tailwind v4
├── components/
│   ├── sections/
│   │   ├── Hero.tsx               # "de la evidencia al impacto" + dual CTA
│   │   ├── WhoIAm.tsx             # 4 cards: Investigo/Defino/Diseño/Mido (#perfil)
│   │   ├── ImpactSystem.tsx       # Diagrama SVG radial 4 ejes + 8 fases (#modelo)
│   │   ├── Methodology.tsx        # 7 pasos: Discovery → Medición
│   │   ├── Context.tsx            # Evidencia aplicada PAX/GIC (#evidencia)
│   │   ├── Findings.tsx           # 4 hallazgos + 5 categorías incidentes
│   │   ├── DesignOps.tsx          # Marco 3 niveles (quick/estructural/continuo)
│   │   ├── ExpectedImpact.tsx     # 4 pilares + indicadores (#impacto)
│   │   ├── NinetyDays.tsx         # Timeline 3 fases (#90-dias)
│   │   ├── WhyProductDesigner.tsx # Manifiesto + tabla contraste UX/PD (#cierre)
│   │   └── Footer.tsx             # Nav + links externos
│   └── ui/
│       └── Navbar.tsx     # sticky: Perfil/Modelo/Evidencia/Impacto/90días/Cierre
└── data/
    ├── profile.ts         # nombre, rol, bios, fortalezas, 4 atributos
    └── caseStudy.ts       # challenge, objetivo, 8 etapas, hallazgos, framework DesignOps
out/                       # build estático (no commitear)
```

## Secciones de la landing

| # | Sección | Anchor | Contenido principal |
|---|---------|--------|---------------------|
| 1 | Hero | — | "de la evidencia al impacto" · dual CTA |
| 2 | Quién soy como PD | `#perfil` | 4 cards: Investigo / Defino / Diseño / Mido |
| 3 | Product Design Impact System | `#modelo` | Diagrama SVG radial |
| 4 | Mi forma de trabajar | `#metodologia` | 7 pasos |
| 5 | Evidencia aplicada PAX/GIC | `#evidencia` | Reto + rol + 8 etapas del flujo |
| 6 | Hallazgos clave | `#hallazgos` | 4 findings + 5 categorías incidentes |
| 7 | Design Ops | `#design-ops` | Marco 3 niveles |
| 8 | Impacto esperado | `#impacto` | 4 pilares + 6 indicadores |
| 9 | Primeros 90 días | `#90-dias` | Timeline: Diagnosticar / Priorizar / Escalar |
| 10 | ¿Por qué Product Designer? | `#cierre` | Manifiesto + tabla contraste UX/UI vs PD |

## Design tokens (`globals.css` / `tailwind.config.ts`)

- **Ink** — fondos oscuros (`ink-950` → `ink-700`)
- **Fog** — textos y bordes (`fog-50` → `fog-500`)
- **Electric** — acento azul (`electric-400`, `electric-500`)
- **Violet** — acento secundario

## Galería de evidencia de campo

Imágenes para el slider de hallazgos en `/out/evidence-gallery/` y `/public/evidence-gallery/`:

| Archivo | Contenido sugerido |
|---------|--------------------|
| `campo-01.jpg` | Sucursal / entorno operativo |
| `campo-02.jpg` | Sesión de shadowing / asesor en campo |
| `campo-03.jpg` | Pantalla PAX o SRCC en contexto real |
| `campo-04.jpg` | Bitácora o artefacto de trabajo |
| `campo-05.jpg` | Entrevista contextual / gestor GIC |
| `campo-06.jpg` | Visor de rutas / mapa de operación |
| `campo-07.jpg` | Anotaciones / post-its de research |
| `campo-08.jpg` | Hallazgo documentado / síntesis |

Especificaciones: JPG (preferido), PNG o WebP · 1200×800 px mínimo · relación 3:2.

## Pendientes

- [ ] Completar `linkedinProfile` en `src/data/profile.ts` con datos reales de LinkedIn
- [ ] Agregar foto/avatar real en `/public/images/alexis-avatar.png` (usa monograma "AV")
- [ ] Revisar cifras y contenido de `src/data/caseStudy.ts` con datos reales de la investigación
- [ ] Evaluar si `AboutAlexis.tsx` (ya no en `page.tsx`) se elimina o reutiliza
