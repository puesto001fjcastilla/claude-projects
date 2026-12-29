# Informe de mediciones SEO — Isra Fisio

Fecha: 22/12/2026 · Herramientas: Google Lighthouse 12.8 (móvil y escritorio) + auditoría on-page propia de las 13 páginas del sitemap.
Web nueva medida en local (servidor con compresión gzip, igual que Vercel). Web actual medida en https://israfisio.vercel.app/.

## 1. Lighthouse — portada

| | Web actual (móvil) | Web nueva (móvil) | Web actual (escritorio) | Web nueva (escritorio) |
|---|---|---|---|---|
| SEO | 100 | **100** | 100 | **100** |
| Accesibilidad | 93 | **100** | 89 | **100** |
| Buenas prácticas | 100 | **100** | 100 | **100** |
| Rendimiento | 84 | **87–94** | 98 | **99–100** |
| LCP (carga del elemento principal) | 3,7 s | **2,5 s** | 0,9 s | **0,5 s** |
| CLS (saltos de diseño) | 0 | 0 | 0,001 | 0 |
| Peso total | 357 KB | **255 KB** | 357 KB | **255 KB** |

Subpáginas (dolor lumbar, servicios, fisioterapia deportiva): SEO 100, accesibilidad 100, buenas prácticas 100, rendimiento 96–98 en móvil y 100 en escritorio.

El 100 de SEO en Lighthouse solo comprueba lo básico (título, descripción, rastreable…). La diferencia real está en la auditoría on-page.

## 2. Auditoría on-page

| Criterio | Web actual | Web nueva |
|---|---|---|
| Páginas indexables | 1 | **13** (portada, 2 índices, 4 servicios, 6 lesiones) |
| Palabras de contenido | 361 | **1.738 en portada** + 600–700 en cada página de servicio o lesión |
| Título | genérico, sin «Granada» (39 caracteres) | «Fisioterapeuta en Granada…», 46–63 caracteres, todos distintos |
| Encabezado H1 | 1 | 1 por página |
| Encabezados H2 | 5 | 8–11 por página |
| Canonical | no | sí, en todas |
| Open Graph / Twitter (vista previa al compartir) | no | sí, en todas |
| Datos estructurados (schema.org) | ninguno | Physiotherapy, Person, FAQPage, BreadcrumbList, MedicalWebPage… |
| robots.txt / sitemap.xml | 404 / 404 | sí / sí (13 URL) |
| Favicon / manifest | 404 / 404 | sí / sí |
| Imágenes sin tamaño (provocan saltos) | 3 de 3 | 0 |
| Formato de imagen | JPEG/PNG sin redimensionar (≈250 KB de sobra) | AVIF + WebP + JPG adaptados a cada pantalla |
| Enlaces internos | 0 | 16–19 por página, 0 rotos |
| Página 404 propia | no | sí |

## 3. Corregido durante esta medición

- **Logo de «Sobre mí» deformado** en pantallas estrechas: a la regla base de imágenes le faltaba `height:auto`. Corregido en la portada y en `css/paginas.css`.
- **Botón «Pide tu cita» del menú** en gris al 75 % en lugar de blanco: lo pisaba el estilo de los enlaces del menú.
- **Contraste insuficiente**: rótulo «Historias destacadas» y hashtags de Instagram.
- **ARIA**: los paneles de zonas usaban `<article role="tabpanel">`, una combinación no permitida. Ahora son `<div>`.
- **Enlace poco descriptivo**: «Más información» pasa a «Más información sobre las cookies».
- **Cabecera**: degradado oscuro sutil cuando aún no se ha hecho scroll (mejor legibilidad).
- Etiqueta «Granada» reubicada en el móvil para que no tape el lema del logo.
- Lectura de scroll al cargar pasada a `requestAnimationFrame` (evita un recálculo forzado).
- Probado y descartado: `content-visibility` en las secciones, porque empeoraba el bloqueo en móvil (de 200 a 600 ms).

## 4. Lo que queda (no depende del código)

- **Rendimiento móvil (87–94)**: el coste es de pintado (sombras, desenfoques y degradados del diseño), no de JavaScript (46 ms). Está dentro de lo bueno según Google (LCP < 2,5 s, CLS 0).
- Las mediciones reales de Google (Core Web Vitals de usuarios) solo existirán tras publicar con dominio propio y tener tráfico: ver **Search Console → Métricas web principales** a las 4–6 semanas.
- El posicionamiento local depende sobre todo del **perfil de Google Business** (reseñas reales, categoría «Fisioterapeuta», misma dirección y teléfono que la web). Ver `SEO-PENDIENTE.md`.
