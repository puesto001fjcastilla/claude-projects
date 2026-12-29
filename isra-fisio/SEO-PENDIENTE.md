# Isra Fisio — SEO: qué está hecho y qué falta

## Hecho en la web
- Título y descripción optimizados para "fisioterapeuta en Granada" y "fisioterapia deportiva".
- URL canónica, `hreflang` es-ES, `robots` con vista previa grande de imágenes.
- Open Graph y Twitter Card con imagen social propia de 1200×630 (`img/og-…jpg`).
- Datos estructurados (JSON-LD): WebSite, WebPage, Physiotherapy (negocio local), Person (Isra, con su título de la UGR), servicios y FAQPage.
- Un solo H1 con la palabra clave; H2/H3 ordenados; secciones con `aria-labelledby`.
- El contenido del mapa del cuerpo ("lesiones que trato") va en el HTML, así Google lo puede indexar.
- Imágenes en AVIF + WebP + JPG, en 3 tamaños, con `alt` descriptivo, `width`/`height` y carga diferida.
- Fuentes alojadas en la propia web (sin Google Fonts): más rápida y cumple el RGPD.
- Precarga de la foto principal y de las fuentes (mejora el LCP).
- favicon.ico, favicon.svg, apple-touch-icon, iconos 192/512/maskable y site.webmanifest.
- robots.txt, sitemap.xml (con imágenes), página 404 y URLs limpias (vercel.json).
- Aviso legal, privacidad y cookies (con `noindex`). Los reels de Instagram solo se cargan tras pulsar el botón (cookies de Meta).
- Cabeceras de seguridad y caché de un año para imágenes y fuentes.

## Páginas de servicios y lesiones (12 páginas)
- Índices: `/servicios` y `/lesiones`.
- Servicios: fisioterapia deportiva, artes marciales, readaptación y fuerza, terapia manual.
- Lesiones: dolor lumbar, dolor cervical, hombro, rodilla, esguince de tobillo, lesiones musculares.
- Cada una lleva su propio título y descripción, H1, ruta de navegación, preguntas frecuentes con datos estructurados (MedicalWebPage + BreadcrumbList + FAQPage), avisos de «cuándo ir al médico» y enlaces entre páginas.
- **Para editar textos**: cambiar `_herramientas/paginas-contenido.js` y ejecutar
  `node _herramientas/build-pages.js .` (regenera las páginas y el `sitemap.xml`).
- Para añadir una página nueva: copiar un bloque en `paginas-contenido.js` con otro `slug`, volver a generar y enlazarla desde la portada.

## Falta (lo tiene que hacer Isra o Javi)
0. **Revisar con Isra los textos de las páginas de lesiones**: son información general correcta, pero conviene que los lea y los ajuste a su forma de trabajar.
1. **Rellenar las páginas legales**: nombre completo, NIF, dirección, email y **número de colegiado**
   (marcados en amarillo en aviso-legal.html y privacidad.html). Se regeneran con
   `node _herramientas/build-legal.js .` o se editan a mano.
2. **Dominio**: si se compra uno propio (recomendado, p. ej. `israfisio.es`), sustituir
   `https://israfisio.vercel.app` por el nuevo en index.html, robots.txt y en la constante `SITE`
   de `_herramientas/build-pages.js` y `build-legal.js`; después volver a generar las páginas.
3. **Google Business Profile** (lo que más pesa en búsquedas locales): crear la ficha
   "Isra Fisio — Fisioterapeuta" en Granada, enlazar la web y pedir reseñas a pacientes reales.
4. **Google Search Console**: verificar el dominio y enviar `sitemap.xml`.
5. **Dirección y horario**: cuando se sepan, añadirlos a la web y al JSON-LD
   (`streetAddress`, `postalCode`, `openingHoursSpecification`) — mejora mucho el SEO local.
6. **Nombre completo de Isra** en la sección "Sobre mí" y en el JSON-LD (`Person.name`): refuerza la confianza (E-E-A-T) en una web de salud.
7. En la bio de Instagram, poner el enlace a la web.
