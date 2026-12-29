// Genera portfolio-javi/index.html a partir de molde.html y contenido.json.
const fs = require('fs'), path = require('path');

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const enlaceSeguro = u => /^(#|\/|https?:\/\/|mailto:|tel:|[a-z0-9][\w\-./]*$)/i.test(u) && !/^\s*javascript:/i.test(u);
// Texto con enlaces sencillos: [texto](direccion). Todo lo demás se escapa.
const rico = t => esc(t).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, txt, url) => enlaceSeguro(url.replace(/&amp;/g, '&')) ? `<a href="${url}">${txt}</a>` : m);
const parrafos = t => String(t || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).map(p => `<p>${rico(p).replace(/\n/g, '<br>')}</p>`).join('');
// Evita que palabras cortas («a», «tu», «de») se queden solas al final de una línea del titular.
const unir = t => esc(t).replace(/ (\S{1,2}) /g, ' $1&nbsp;');

// Texto plano (sin la sintaxis de enlaces) para los datos estructurados.
const plano = t => String(t || '').replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').replace(/\s+/g, ' ').trim();
// JSON dentro de <script>: sin «</» para que no pueda cerrar la etiqueta.
const jsonLd = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
// Si junto a una imagen hay una versión pequeña (nombre-640.webp), el navegador del móvil descarga esa.
const RAIZ = path.join(__dirname, '..', 'portfolio-javi');
function srcset(ruta) {
  const peq = ruta.replace(/\.(webp|jpe?g|png)$/i, '-640.webp');
  return peq !== ruta && fs.existsSync(path.join(RAIZ, peq)) ? ` srcset="${esc(peq)} 640w, ${esc(ruta)} 1280w" sizes="(max-width: 820px) 92vw, 620px"` : '';
}

// extra: { contacto, precios } — para los datos de negocio. Es opcional.
function generar(c, molde, extra = {}) {
  const dominio = (c.seo.dominio || '').replace(/\/+$/, '');
  const visibles = c.trabajos.lista.filter(x => !x.oculto);
  const datos = extra.contacto || {}, precios = extra.precios || {};
  const imagen = dominio ? `${dominio}/img/compartir.jpg` : null;
  const negocio = {
    '@type': 'ProfessionalService',
    ...(dominio && { '@id': `${dominio}/#negocio`, url: `${dominio}/`, image: imagen, logo: `${dominio}/icono-512.png` }),
    name: 'Javier Castilla',
    alternateName: 'Javier Castilla · Diseño web en Granada',
    description: plano(c.seo.descripcion),
    ...(datos.email && { email: datos.email }),
    ...(datos.telefono && { telephone: `+34${String(datos.telefono).replace(/\D/g, '').replace(/^34(?=\d{9}$)/, '')}` }),
    address: { '@type': 'PostalAddress', addressLocality: 'Granada', addressRegion: 'Andalucía', addressCountry: 'ES' },
    areaServed: [{ '@type': 'City', name: 'Granada' }, { '@type': 'AdministrativeArea', name: 'Provincia de Granada' }, { '@type': 'Country', name: 'España' }],
    knowsLanguage: 'es',
    priceRange: precios.base ? `Desde ${precios.base} €` : '€€',
    founder: { '@type': 'Person', name: 'Javier Castilla', jobTitle: 'Diseñador y desarrollador web' },
    ...(c.servicios?.lista?.length && {
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: plano(c.servicios.titulo),
        itemListElement: c.servicios.lista.map(x => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `Diseño web para ${x.titulo.toLowerCase()}`, description: plano(x.texto), areaServed: 'Granada' } }))
      }
    }),
    ...(precios.base && {
      makesOffer: {
        '@type': 'Offer', name: 'Diseño de página web a medida',
        description: `Web de ${precios.paginasIncluidas || 3} páginas adaptada al móvil.`,
        priceSpecification: { '@type': 'PriceSpecification', minPrice: precios.base, priceCurrency: 'EUR', valueAddedTaxIncluded: false },
        areaServed: 'Granada'
      }
    })
  };
  const grafo = [
    negocio,
    { '@type': 'WebSite', ...(dominio && { '@id': `${dominio}/#web`, url: `${dominio}/`, publisher: { '@id': `${dominio}/#negocio` } }), name: 'Javier Castilla', inLanguage: 'es-ES' },
    ...(c.preguntas.length ? [{ '@type': 'FAQPage', mainEntity: c.preguntas.map(p => ({ '@type': 'Question', name: plano(p.pregunta), acceptedAnswer: { '@type': 'Answer', text: plano(p.respuesta) } })) }] : [])
  ];
  const cabeza = [
    `<title>${esc(c.seo.titulo)}</title>`,
    `<meta name="description" content="${esc(c.seo.descripcion)}">`,
    `<meta name="robots" content="index, follow, max-image-preview:large">`,
    `<meta name="author" content="Javier Castilla">`,
    `<meta name="theme-color" content="#04134d">`,
    `<meta name="geo.region" content="ES-GR">`,
    `<meta name="geo.placename" content="Granada">`,
    ...(dominio ? [`<link rel="canonical" href="${esc(dominio)}/">`] : []),
    `<link rel="preload" href="fuentes/inter.woff2" as="font" type="font/woff2" crossorigin>`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="es_ES">`,
    `<meta property="og:site_name" content="Javier Castilla">`,
    `<meta property="og:title" content="${esc(c.seo.titulo)}">`,
    `<meta property="og:description" content="${esc(c.seo.compartir || c.seo.descripcion)}">`,
    ...(dominio ? [
      `<meta property="og:url" content="${esc(dominio)}/">`,
      `<meta property="og:image" content="${esc(imagen)}">`,
      `<meta property="og:image:type" content="image/jpeg">`,
      `<meta property="og:image:width" content="1200">`,
      `<meta property="og:image:height" content="630">`,
      `<meta property="og:image:alt" content="Javier Castilla, diseño de páginas web en Granada">`
    ] : []),
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(c.seo.titulo)}">`,
    `<meta name="twitter:description" content="${esc(c.seo.compartir || c.seo.descripcion)}">`,
    ...(dominio ? [`<meta name="twitter:image" content="${esc(imagen)}">`] : []),
    jsonLd({ '@context': 'https://schema.org', '@graph': grafo })
  ].join('\n');
  const menu = [
    visibles.length && '<a href="#trabajos">Trabajos</a>',
    c.servicios?.lista?.length && '<a class="extra" href="#servicios">Servicios</a>',
    c.presupuesto.mostrar && '<a class="extra" href="#presupuesto">Presupuesto</a>',
    c.proceso.pasos.length && '<a class="extra" href="#proceso">Proceso</a>',
    '<a class="extra" href="#dudas">Preguntas</a>',
    '<a href="#contacto">Contacto</a>'
  ].filter(Boolean).join('');
  const portada = `    <h1>${c.portada.antetitulo ? `<span class="ante">${esc(c.portada.antetitulo)}</span> ` : ''}${unir(c.portada.titulo)}</h1>
    <p>${rico(c.portada.texto)}</p>
    <div class="acciones"><a class="boton" href="#contacto">${esc(c.portada.boton)}</a>${visibles.length && c.portada.enlace ? `<a class="enlace" href="#trabajos">${esc(c.portada.enlace)}</a>` : ''}</div>`;
  const trabajos = !visibles.length ? '' : `<section class="ancho" id="trabajos">
  <div class="encabezado"><h2>${esc(c.trabajos.titulo)}</h2><p>${rico(c.trabajos.intro)}</p></div>
  <div class="trabajos">
${visibles.map((x, i) => `    <a href="${esc(x.enlace || x.imagen)}"><span class="vista"><img${i > 0 ? ' loading="lazy"' : ''} decoding="async" src="${esc(x.imagen)}"${srcset(x.imagen)} width="1280" height="800" alt="${esc(x.alt || `Portada de ${x.nombre}`)}"></span>${x.estado ? `<small class="estado">${esc(x.estado)}</small>` : ''}<div class="nombre"><h3>${esc(x.nombre)}</h3>${x.textoEnlace ? `<span>${esc(x.textoEnlace)}</span>` : ''}</div><p>${esc(x.descripcion)}</p></a>`).join('\n')}
  </div>
</section>`;
  const sv = c.servicios || { lista: [] };
  const servicios = !sv.lista.length ? '' : `<section class="ancho hueco servicios" id="servicios">
  <div class="encabezado"><h2>${esc(sv.titulo)}</h2><p>${rico(sv.intro)}</p></div>
  <ul class="tipos">
${sv.lista.map(x => `    <li><h3>${esc(x.titulo)}</h3><p>${rico(x.texto)}</p></li>`).join('\n')}
  </ul>
</section>`;
  const presupuesto = !c.presupuesto.mostrar ? '' :`<section class="ancho hueco presupuesto banda" id="presupuesto">
  <div class="encabezado"><h2>${esc(c.presupuesto.titulo)}</h2><p>${rico(c.presupuesto.intro)}</p></div>
  <div class="calc">
    <div>
      <fieldset><legend>¿Cuántas páginas?</legend>
        <div class="paginas"><button type="button" id="menos" aria-label="Una página menos">−</button><output id="npag" aria-live="polite"></output><button type="button" id="mas" aria-label="Una página más">+</button></div>
        <p class="nota">Cada apartado del menú cuenta como una: inicio, quiénes somos, servicios, contacto…</p>
      </fieldset>
      <fieldset><legend>¿Qué más tiene que hacer?</legend><div id="extras"></div></fieldset>
    </div>
    <aside class="resumen" aria-live="polite">
      <p>Precio orientativo, sin IVA</p>
      <div class="cifra" id="cifra"></div>
      <p id="plazo"></p>
      <ul id="lineas"></ul>
      <button class="boton" type="button" id="pedir">Pedir presupuesto con esto</button>
      <p class="nota" id="mantenimiento"></p>
    </aside>
  </div>
</section>`;
  const proceso = !c.proceso.pasos.length ? '' : `<section class="ancho hueco" id="proceso">
  <h2>${esc(c.proceso.titulo)}</h2>
  <ol class="pasos" style="--n:${Math.min(4, c.proceso.pasos.length)}">
${c.proceso.pasos.map(p => `    <li><h3>${esc(p.titulo)}</h3><p>${rico(p.texto)}</p></li>`).join('\n')}
  </ol>
</section>`;
  const dudas = `<section class="ancho hueco dos dudas banda con-flor" id="dudas">
  <div class="yo"><h2>${esc(c.sobreMi.titulo)}</h2>${parrafos(c.sobreMi.texto)}</div>
  <div>
${c.preguntas.map((p, i) => `    <details${i ? '' : ' open'}><summary>${esc(p.pregunta)}</summary><p>${rico(p.respuesta)}</p></details>`).join('\n')}
  </div>
</section>`;
  // Correo y teléfono escritos en la página (no solo con JavaScript): Google los lee para el negocio local.
  const tel = String(datos.telefono || '').replace(/[^\d+]/g, '');
  const telVisible = /^\d{9}$/.test(tel) ? tel.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3') : datos.telefono;
  const contacto = `<div><h2>${esc(c.contacto.titulo)}</h2><p>${rico(c.contacto.texto)}</p><div id="datos">${datos.email ? `<p><a href="mailto:${esc(datos.email)}">${esc(datos.email)}</a></p>` : ''}${tel ? `<p><a href="tel:${esc(/^\d{9}$/.test(tel) ? '+34' + tel : tel)}">${esc(telVisible)}</a></p>` : ''}</div></div>`;
  const pie = c.pie.frase ? `<span>${esc(c.pie.frase)}</span>` : '';

  const marcas = { CABEZA: cabeza, MENU: '  ' + menu, PORTADA: portada, TRABAJOS: trabajos + (servicios ? '\n' + servicios : ''),PRESUPUESTO: presupuesto, PROCESO: proceso, DUDAS: dudas, CONTACTO: contacto, PIE: pie };
  let html = molde;
  for (const [k, v] of Object.entries(marcas)) {
    if (!html.includes(`{{${k}}}`)) throw new Error(`Al molde le falta la marca {{${k}}}.`);
    html = html.split(`{{${k}}}`).join(v);
  }
  return html;
}

// robots.txt y sitemap.xml. El mapa del sitio solo tiene sentido con dominio.
function archivosGoogle(c, fecha = new Date()) {
  const dominio = (c.seo.dominio || '').replace(/\/+$/, '');
  // Las demos no se bloquean aquí: llevan «noindex», y Google tiene que poder leerlo para no mostrarlas.
  const robots = `User-agent: *\nAllow: /\n${dominio ? `\nSitemap: ${dominio}/sitemap.xml\n` : ''}`;
  const sitemap = dominio ? `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${esc(dominio)}/</loc><lastmod>${fecha.toISOString().slice(0, 10)}</lastmod></url>\n</urlset>\n` : null;
  return { robots, sitemap };
}

module.exports = { generar, esc, archivosGoogle,leerMolde: () => fs.readFileSync(path.join(__dirname, 'molde.html'), 'utf8') };
