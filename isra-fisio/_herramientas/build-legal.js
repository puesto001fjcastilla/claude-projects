// Genera las páginas legales y la 404 con la misma cabecera/estilo.
const fs = require('fs'), path = require('path');
const site = process.argv[2];
const SITE = 'https://israfisio.vercel.app';
const PH = (t) => `<mark>[${t}]</mark>`;

const page = ({ slug, title, desc, robots = 'noindex, follow', body, canonical = true }) => `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Isra Fisio</title>
<meta name="description" content="${desc}">
<meta name="robots" content="${robots}">
${canonical ? `<link rel="canonical" href="${SITE}/${slug}">` : ''}
<meta name="theme-color" content="#070b18">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<style>
@font-face{font-family:"Archivo";font-weight:500 900;font-stretch:62% 125%;font-display:swap;src:url(/fonts/archivo-latin.woff2) format("woff2")}
@font-face{font-family:"Inter";font-weight:400 700;font-display:swap;src:url(/fonts/inter-latin.woff2) format("woff2")}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,system-ui,sans-serif;color:#0b1124;background:#f4f6fb;line-height:1.7}
a{color:#1f56ff}
header{background:#070b18;padding:1.2rem 0}
.wrap{width:min(820px,92vw);margin:0 auto}
.brand{display:inline-flex;align-items:center;gap:.6rem;color:#fff;text-decoration:none;font-family:Archivo,sans-serif;font-weight:900;font-stretch:80%;font-size:1.3rem;letter-spacing:.06em;text-transform:uppercase}
.brand b{color:#7ea0ff}
.brand img{width:36px;height:36px}
main{padding:3.5rem 0 4rem}
h1{font-family:Archivo,sans-serif;font-stretch:72%;font-weight:900;text-transform:uppercase;font-size:clamp(2.4rem,6vw,3.6rem);line-height:.95;margin-bottom:1.5rem}
h2{font-size:1.15rem;margin:2rem 0 .6rem}
p,li{color:#4a5272;margin-bottom:.8rem}
ul{padding-left:1.2rem}
mark{background:#fff3b0;color:#0b1124;padding:0 .2rem;border-radius:4px}
.btn{display:inline-block;margin-top:1.5rem;background:#1f56ff;color:#fff;padding:.9rem 1.4rem;border-radius:999px;font-weight:700;text-decoration:none}
footer{background:#04060e;color:rgba(255,255,255,.6);padding:2rem 0;font-size:.85rem}
footer a{color:rgba(255,255,255,.8);margin-right:1rem}
</style>
</head>
<body>
<header><div class="wrap"><a class="brand" href="/"><img src="/favicon.svg" alt="" width="36" height="36">Isra <b>Fisio</b></a></div></header>
<main><div class="wrap">
${body}
</div></main>
<footer><div class="wrap"><a href="/">Inicio</a><a href="/aviso-legal">Aviso legal</a><a href="/privacidad">Privacidad</a><a href="/cookies">Cookies</a><br>© 2026 Isra Fisio · Fisioterapeuta en Granada</div></footer>
</body>
</html>
`;

const titular = `<ul>
<li><strong>Titular:</strong> ${PH('Nombre y apellidos de Isra')}</li>
<li><strong>NIF:</strong> ${PH('NIF')}</li>
<li><strong>Domicilio:</strong> ${PH('Dirección de la consulta')}, Granada (España)</li>
<li><strong>Teléfono / WhatsApp:</strong> +34 669 72 62 61</li>
<li><strong>Correo electrónico:</strong> ${PH('email de contacto')}</li>
<li><strong>Profesión regulada:</strong> Fisioterapeuta. Título: Grado en Fisioterapia (Universidad de Granada), expedido en España.</li>
<li><strong>Colegio profesional:</strong> Ilustre Colegio Profesional de Fisioterapeutas de Andalucía — nº de colegiado ${PH('número de colegiado')}. Normas profesionales: código deontológico del colegio.</li>
</ul>`;

const pages = [
  { slug: 'aviso-legal', title: 'Aviso legal', desc: 'Aviso legal de la web de Isra Fisio, fisioterapeuta en Granada.', body: `
<h1>Aviso legal</h1>
<p>En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular de este sitio web:</p>
${titular}
<h2>Objeto</h2>
<p>Esta web informa sobre los servicios de fisioterapia de Isra Fisio en Granada. La información publicada es divulgativa y no sustituye a una valoración profesional individual.</p>
<h2>Propiedad intelectual</h2>
<p>Los textos, imágenes, logotipos y diseño de esta web pertenecen a su titular o se usan con autorización. Queda prohibida su reproducción sin permiso expreso.</p>
<p>Excepción: la ilustración anatómica del mapa «¿Dónde te duele?» es obra de OpenStax, Tomáš Kebert y umimeto.org (<a href="https://commons.wikimedia.org/wiki/File:Muscles_front_and_back.svg" rel="noopener">Wikimedia Commons</a>), con licencia <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" rel="noopener license">CC BY-SA 4.0</a>. La versión con los colores de Isra Fisio (<a href="/img/anatomia-musculos-fisioterapia.svg">anatomia-musculos-fisioterapia.svg</a>) se publica bajo esa misma licencia.</p>
<h2>Enlaces externos</h2>
<p>La web contiene enlaces a WhatsApp e Instagram. El titular no se responsabiliza de los contenidos ni de las políticas de privacidad de esos servicios.</p>
<h2>Legislación aplicable</h2>
<p>Este aviso se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales de Granada, salvo que la normativa de consumidores disponga otra cosa.</p>` },
  { slug: 'privacidad', title: 'Política de privacidad', desc: 'Política de privacidad de Isra Fisio: cómo se tratan tus datos cuando contactas por WhatsApp o Instagram.', body: `
<h1>Política de privacidad</h1>
<p>Conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD), te informamos de cómo se tratan tus datos personales.</p>
<h2>Responsable del tratamiento</h2>
${titular}
<h2>Qué datos tratamos y para qué</h2>
<p>Esta web <strong>no guarda datos en ningún servidor</strong>. El formulario de cita solo prepara un mensaje que tú envías desde tu propia cuenta de WhatsApp. Cuando nos escribes por WhatsApp o Instagram, tratamos los datos que nos facilitas (nombre, teléfono y la información sobre tu motivo de consulta) para responderte y gestionar tu cita.</p>
<p>Los datos de salud que compartas se tratan con la máxima confidencialidad, solo para la atención fisioterapéutica, y conforme a la normativa sanitaria aplicable a la historia clínica.</p>
<h2>Base legal</h2>
<p>Tu consentimiento al contactarnos y, en su caso, la prestación del servicio sanitario que solicitas (art. 6.1.a y b, y art. 9.2.h RGPD).</p>
<h2>Conservación</h2>
<p>Los mensajes de contacto se conservan el tiempo necesario para atender tu solicitud. La documentación clínica se conserva durante los plazos que exige la normativa sanitaria.</p>
<h2>Destinatarios</h2>
<p>No cedemos tus datos a terceros salvo obligación legal. WhatsApp e Instagram (Meta Platforms) actúan como servicios de mensajería con sus propias políticas de privacidad.</p>
<h2>Tus derechos</h2>
<p>Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a ${PH('email de contacto')}. También puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" rel="noopener">aepd.es</a>).</p>` },
  { slug: 'cookies', title: 'Política de cookies', desc: 'Política de cookies de la web de Isra Fisio.', body: `
<h1>Política de cookies</h1>
<p>Esta web <strong>no instala cookies propias</strong> ni usa herramientas de analítica o publicidad.</p>
<h2>Contenido de Instagram</h2>
<p>La sección de Instagram puede mostrar reels publicados en <a href="https://www.instagram.com/isra_fisio_/" rel="noopener">@isra_fisio_</a>. Esos vídeos <strong>solo se cargan si pulsas «Cargar reels»</strong>. En ese momento, Instagram (Meta Platforms Ireland Ltd.) puede instalar sus propias cookies en tu navegador. Puedes consultar su uso en la <a href="https://privacycenter.instagram.com/policies/cookies/" rel="noopener">política de cookies de Instagram</a>.</p>
<p>Tu elección se recuerda en el almacenamiento local del navegador (sin cookies). Para retirarla, borra los datos de este sitio en tu navegador.</p>
<h2>Cómo gestionar las cookies</h2>
<p>Puedes bloquear o eliminar cookies desde la configuración de tu navegador (Chrome, Safari, Firefox o Edge).</p>` },
];

for (const p of pages) fs.writeFileSync(path.join(site, `${p.slug}.html`), page(p));

fs.writeFileSync(path.join(site, '404.html'), page({
  slug: '404', title: 'Página no encontrada', desc: 'La página que buscas no existe.', canonical: false,
  body: `<h1>Esta página no existe</h1>
<p>Puede que el enlace esté mal escrito o que la página se haya movido. Vuelve al inicio o escríbeme por WhatsApp si necesitas cita.</p>
<a class="btn" href="/">Volver al inicio</a>`,
}));
console.log('ok');
