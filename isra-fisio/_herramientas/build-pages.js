// Genera las páginas de servicios y lesiones, sus índices (/servicios y /lesiones) y el sitemap.xml.
// Uso:  node _herramientas/build-pages.js .
const fs = require('fs'), path = require('path');
const site = path.resolve(process.argv[2] || '.');
const SITE = 'https://israfisio.vercel.app';
const TODAY = new Date().toISOString().slice(0, 10);
const PAGES = require('./paginas-contenido.js');
const WA = (t) => `https://wa.me/34669726261?text=${encodeURIComponent(t)}`;
const bySlug = Object.fromEntries(PAGES.map(p => [p.slug, p]));
const services = PAGES.filter(p => p.kind === 'servicio');
const lesions = PAGES.filter(p => p.kind === 'lesion');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const strip = (s) => s.replace(/<[^>]+>/g, '');

// Reutiliza los iconos (sprite SVG) de la portada
const home = fs.readFileSync(path.join(site, 'index.html'), 'utf8');
const sprite = home.match(/<svg width="0" height="0"[\s\S]*?<\/svg>\n/)[0];

const HUBS = {
  servicio: { slug: 'servicios', name: 'Servicios' },
  lesion: { slug: 'lesiones', name: 'Lesiones' },
};

function head({ title, desc, url, ld, ogTitle }) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="es-ES" href="${url}">
<meta name="theme-color" content="#070b18">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="article">
<meta property="og:locale" content="es_ES">
<meta property="og:site_name" content="Isra Fisio">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(ogTitle || title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}/img/og-isra-fisio-fisioterapeuta-granada.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Isra, fisioterapeuta en Granada — Isra Fisio">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/paginas.css">
<script type="application/ld+json">
${JSON.stringify(ld, null, 1)}
</script>
</head>
<body>
${sprite}
<a class="skip" href="#main">Saltar al contenido</a>
<header class="header">
  <div class="wrap">
    <a href="/" class="brand" aria-label="Isra Fisio, fisioterapeuta en Granada — inicio"><svg aria-hidden="true"><use href="#if-mark"/></svg>Isra <b>Fisio</b></a>
    <nav class="nav" id="nav" aria-label="Menú principal">
      <a href="/">Inicio</a>
      <a href="/servicios"${url.endsWith('/servicios') ? ' aria-current="page"' : ''}>Servicios</a>
      <a href="/lesiones"${url.endsWith('/lesiones') ? ' aria-current="page"' : ''}>Lesiones</a>
      <a href="/#sobre-mi">Sobre mí</a>
      <a href="/#faq">FAQ</a>
      <a href="/#contacto" class="btn btn-primary">Pide tu cita</a>
    </nav>
    <button class="menu-btn" id="menuBtn" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button>
  </div>
</header>
`;
}

function crumbsHtml(items) {
  return `<nav class="crumbs" aria-label="Ruta de navegación"><ol>${items.map((c, i) =>
    i === items.length - 1 ? `<li aria-current="page">${c.name}</li>` : `<li><a href="${c.href}">${c.name}</a></li>`).join('')}</ol></nav>`;
}
const crumbsLd = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: SITE + (c.href === '/' ? '/' : c.href) })),
});

const relCard = (p) => `<a class="rel" href="/${p.slug}"><span class="emo" aria-hidden="true">${p.emo}</span><h3>${p.nav}</h3><p>${p.card}</p><span>Ver más →</span></a>`;

function footer() {
  return `
<footer class="footer">
  <div class="wrap">
    <div class="f-cols">
      <div>
        <a href="/" class="brand"><svg aria-hidden="true"><use href="#if-mark"/></svg>Isra <b>Fisio</b></a>
        <address class="f-nap"><strong>Isra Fisio</strong> — Fisioterapeuta en Granada<br>Granada, Andalucía (España) · Consulta con cita previa<br>WhatsApp: <a href="https://wa.me/34669726261" rel="noopener">+34 669 72 62 61</a><br>Instagram: <a href="https://www.instagram.com/isra_fisio_/" rel="noopener">@isra_fisio_</a></address>
      </div>
      <div><h2>Servicios</h2><ul>${services.map(p => `<li><a href="/${p.slug}">${p.nav}</a></li>`).join('')}</ul></div>
      <div><h2>Lesiones</h2><ul>${lesions.map(p => `<li><a href="/${p.slug}">${p.nav}</a></li>`).join('')}</ul></div>
    </div>
    <div class="f-bot">
      <span>© ${new Date().getFullYear()} Isra Fisio · Fisioterapia, rendimiento y salud en Granada</span>
      <nav aria-label="Información legal"><a href="/aviso-legal">Aviso legal</a><a href="/privacidad">Privacidad</a><a href="/cookies">Cookies</a></nav>
      <span>Diseño web: Javier Castilla</span>
    </div>
  </div>
</footer>
<a class="wa-float" href="${WA('Hola Isra, me gustaría pedir cita.')}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp"><svg><use href="#i-wa"/></svg></a>
<script>
(()=>{const n=document.getElementById('nav'),b=document.getElementById('menuBtn');
b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});})();
</script>
</body>
</html>
`;
}

const ctaBand = (wa) => `
<section class="p-cta" aria-labelledby="h-cta">
  <div class="wrap">
    <h2 id="h-cta">¿Empezamos?</h2>
    <p>Cuéntame tu caso por WhatsApp y te respondo lo antes posible para agendar tu valoración en Granada.</p>
    <div class="btns">
      <a class="btn btn-wa" href="${WA(wa)}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg>Escribir por WhatsApp</a>
      <a class="btn btn-ghost" href="https://www.instagram.com/isra_fisio_/" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-ig"/></svg>@isra_fisio_</a>
    </div>
  </div>
</section>`;

const photo = `
      <div class="p-photo">
        <div class="frame"><picture>
          <source type="image/avif" srcset="/img/isra-fisioterapeuta-granada-400.avif 400w, /img/isra-fisioterapeuta-granada-640.avif 640w" sizes="340px">
          <source type="image/webp" srcset="/img/isra-fisioterapeuta-granada-400.webp 400w, /img/isra-fisioterapeuta-granada-640.webp 640w" sizes="340px">
          <img src="/img/isra-fisioterapeuta-granada-400.jpg" alt="Isra, fisioterapeuta en Granada" width="400" height="500" decoding="async" fetchpriority="high">
        </picture></div>
        <div class="tag"><b>Isra · Fisioterapeuta</b><small>Grado en Fisioterapia (UGR)</small></div>
      </div>`;

/* ---------- Páginas de detalle ---------- */
for (const p of PAGES) {
  const url = `${SITE}/${p.slug}`;
  const hub = HUBS[p.kind];
  const crumbs = [{ name: 'Inicio', href: '/' }, { name: hub.name, href: `/${hub.slug}` }, { name: p.nav, href: `/${p.slug}` }];
  const about = p.kind === 'lesion'
    ? { '@type': 'MedicalCondition', name: p.condition }
    : { '@type': 'Service', name: p.service, serviceType: p.service, provider: { '@id': `${SITE}/#negocio` }, areaServed: { '@type': 'City', name: 'Granada' }, url };
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage', '@id': `${url}#webpage`, url, name: p.title, description: p.desc, inLanguage: 'es-ES',
        isPartOf: { '@id': `${SITE}/#website` }, about, audience: { '@type': 'Patient' },
        author: { '@id': `${SITE}/#isra` }, reviewedBy: { '@id': `${SITE}/#isra` }, lastReviewed: TODAY, dateModified: TODAY,
        breadcrumb: { '@id': `${url}#breadcrumb` },
        primaryImageOfPage: `${SITE}/img/isra-fisioterapeuta-granada-960.jpg`,
      },
      { ...crumbsLd(crumbs), '@id': `${url}#breadcrumb` },
      {
        '@type': 'FAQPage', '@id': `${url}#faq`,
        mainEntity: p.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      { '@type': 'Person', '@id': `${SITE}/#isra`, name: 'Isra', jobTitle: 'Fisioterapeuta', url: `${SITE}/#sobre-mi`, sameAs: ['https://www.instagram.com/isra_fisio_/'] },
    ],
  };
  const others = (p.kind === 'lesion' ? lesions : services).filter(x => x.slug !== p.slug);
  const html = head({ title: p.title, desc: p.desc, url, ld }) + `
<main id="main">
<section class="p-hero" aria-labelledby="h1">
  <div class="wrap">
    ${crumbsHtml(crumbs)}
    <div class="p-hero-grid">
      <div>
        <span class="eyebrow">${p.kind === 'lesion' ? 'Lesiones que trato' : 'Servicio'} · Granada</span>
        <h1 class="display" id="h1">${p.h1}</h1>
        <p class="lead">${p.lead}</p>
        <div class="p-ctas">
          <a class="btn btn-wa" href="${WA(p.wa)}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg>Pide cita por WhatsApp</a>
          <a class="btn btn-ghost" href="#faq">Preguntas frecuentes</a>
        </div>
      </div>${photo}
    </div>
  </div>
</section>

<div class="p-body">
  <div class="wrap p-grid">
    <article class="prose">${p.body}
    </article>
    <aside class="aside" aria-label="Pedir cita y otras páginas">
      <div class="card dark">
        <h2>Pide tu cita</h2>
        <p>Escríbeme por WhatsApp con tu caso y te respondo lo antes posible.</p>
        <a class="btn btn-wa" href="${WA(p.wa)}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg>WhatsApp</a>
      </div>
      <div class="card">
        <h2>${p.kind === 'lesion' ? 'Otras lesiones' : 'Otros servicios'}</h2>
        <ul>${others.map(x => `<li><a href="/${x.slug}">${x.nav}</a></li>`).join('')}</ul>
      </div>
    </aside>
  </div>
</div>

<section class="p-faq" id="faq" aria-labelledby="h-faq">
  <div class="wrap">
    <h2 id="h-faq">Preguntas frecuentes</h2>
    <div class="faq">
      ${p.faqs.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${f.q}</summary><p>${f.a}</p></details>`).join('\n      ')}
    </div>
    <p style="margin-top:1.5rem;font-size:.85rem;color:var(--text-2)">Contenido revisado por Isra, fisioterapeuta graduado por la Universidad de Granada. Es información general: cada caso necesita una valoración individual.</p>
  </div>
</section>

<section class="p-related" aria-labelledby="h-rel">
  <div class="wrap">
    <span class="eyebrow">Te puede interesar</span>
    <h2 id="h-rel">Más sobre fisioterapia en Granada</h2>
    <div class="rel-grid">${p.related.map(s => relCard(bySlug[s])).join('')}</div>
  </div>
</section>
${ctaBand(p.wa)}
</main>` + footer();
  fs.writeFileSync(path.join(site, `${p.slug}.html`), html);
}

/* ---------- Páginas índice ---------- */
const hubDefs = [
  { kind: 'servicio', slug: 'servicios', title: 'Servicios de Fisioterapia en Granada | Isra Fisio',
    desc: 'Servicios de fisioterapia en Granada: fisioterapia deportiva, artes marciales, readaptación de lesiones con fuerza y terapia manual. Pide cita por WhatsApp.',
    h1: 'Servicios de fisioterapia <em>en Granada</em>',
    lead: 'Un enfoque completo, del diagnóstico al rendimiento. Elige el servicio que encaja contigo o escríbeme y lo vemos juntos.' },
  { kind: 'lesion', slug: 'lesiones', title: 'Lesiones que Trato | Fisioterapeuta en Granada · Isra Fisio',
    desc: 'Lesiones y dolores que trato como fisioterapeuta en Granada: dolor lumbar, cervical, hombro, rodilla, esguince de tobillo y roturas fibrilares.',
    h1: 'Lesiones y dolores <em>que trato</em>',
    lead: 'Información clara sobre las lesiones más frecuentes en consulta: qué son, cómo las trato y cuándo conviene consultar antes con un médico.' },
];
for (const h of hubDefs) {
  const url = `${SITE}/${h.slug}`;
  const items = PAGES.filter(p => p.kind === h.kind);
  const crumbs = [{ name: 'Inicio', href: '/' }, { name: HUBS[h.kind].name, href: `/${h.slug}` }];
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', '@id': `${url}#webpage`, url, name: h.title, description: h.desc, inLanguage: 'es-ES',
        isPartOf: { '@id': `${SITE}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` },
        mainEntity: { '@type': 'ItemList', itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/${p.slug}`, name: p.nav })) } },
      { ...crumbsLd(crumbs), '@id': `${url}#breadcrumb` },
    ],
  };
  const html = head({ title: h.title, desc: h.desc, url, ld }) + `
<main id="main">
<section class="p-hero" aria-labelledby="h1">
  <div class="wrap">
    ${crumbsHtml(crumbs)}
    <span class="eyebrow">Isra Fisio · Granada</span>
    <h1 class="display" id="h1">${h.h1}</h1>
    <p class="lead">${h.lead}</p>
  </div>
</section>
<div class="p-body">
  <div class="wrap">
    <div class="hub-grid">${items.map(p => `<a class="hub" href="/${p.slug}"><span class="emo" aria-hidden="true">${p.emo}</span><h2>${p.nav}</h2><p>${p.card}</p><span>Ver más →</span></a>`).join('')}</div>
  </div>
</div>
<section class="p-related" aria-labelledby="h-rel">
  <div class="wrap">
    <span class="eyebrow">${h.kind === 'lesion' ? 'Servicios' : 'Lesiones frecuentes'}</span>
    <h2 id="h-rel">${h.kind === 'lesion' ? 'Cómo trabajo' : 'Lesiones que trato'}</h2>
    <div class="rel-grid">${PAGES.filter(p => p.kind !== h.kind).map(relCard).join('')}</div>
  </div>
</section>
${ctaBand('Hola Isra, me gustaría pedir cita.')}
</main>` + footer();
  fs.writeFileSync(path.join(site, `${h.slug}.html`), html);
}

/* ---------- Sitemap ---------- */
const urls = [
  { loc: `${SITE}/`, pri: '1.0', images: ['isra-fisioterapeuta-granada-960.jpg', 'logo-isra-fisio-fisioterapia-rendimiento-salud-720.jpg'] },
  ...hubDefs.map(h => ({ loc: `${SITE}/${h.slug}`, pri: '0.8' })),
  ...PAGES.map(p => ({ loc: `${SITE}/${p.slug}`, pri: '0.7' })),
];
fs.writeFileSync(path.join(site, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <priority>${u.pri}</priority>${(u.images || []).map(i => `
    <image:image><image:loc>${SITE}/img/${i}</image:loc></image:image>`).join('')}
  </url>`).join('\n')}
</urlset>
`);

for (const p of PAGES) {
  const words = strip(p.lead + p.body + p.faqs.map(f => f.q + f.a).join(' ')).split(/\s+/).length;
  console.log(`${p.slug.padEnd(40)} ${String(p.title.length).padStart(3)} car. título  ${String(p.desc.length).padStart(3)} car. desc  ~${words} palabras`);
}
console.log('Índices: /servicios, /lesiones · sitemap.xml con', urls.length, 'URLs');
