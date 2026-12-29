// Piezas que comparten las tres demos. Cada sitio se define en su propio archivo.
const fs = require('fs'), path = require('path');
const destino = path.join(__dirname, '..', 'portfolio-javi', 'demos');

const foto = (nombre, alt, extra = '') => `<img src="fotos/${nombre}.webp" alt="${alt}" loading="lazy" ${extra}>`;

const base = `*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:100px;color-scheme:light}
body{margin:0;overflow-x:clip}
img{display:block;max-width:100%}
h1,h2,h3{margin:0 0 .5em;text-wrap:balance}
p{margin:0 0 1em;max-width:62ch}
a{color:inherit}
ul{padding:0;margin:0;list-style:none}
button,input,select,textarea{font:inherit;font-size:16px}
.centro{max-width:1200px;margin:auto}
.banda{padding:clamp(56px,8vw,112px) max(5vw,18px)}
.demo{font-size:14px;padding:8px max(5vw,18px)}
.barra{display:flex;align-items:center;gap:8px 30px;padding:16px max(5vw,18px);position:sticky;top:0;z-index:10}
.barra .marca{margin-right:auto;text-decoration:none}
.barra ul{display:flex;align-items:center;gap:28px}
.barra li a{display:block;padding:10px 0;text-decoration:none}
.barra li a:hover,.barra [aria-current]{text-decoration:underline;text-underline-offset:7px;text-decoration-thickness:2px}
.abrir{display:none}
.dos{display:grid;grid-template-columns:1fr 1fr;gap:clamp(30px,6vw,88px);align-items:center}
.tres{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(20px,3vw,36px)}
.campo{display:grid;gap:6px;font-weight:600}
.campo input,.campo select,.campo textarea{width:100%;min-height:48px;padding:11px;border:1px solid #7b8a8c;border-radius:6px;background:#fff;color:#16211f}
.par{display:grid;grid-template-columns:1fr 1fr;gap:14px}
details{border-bottom:1px solid #0003}summary{cursor:pointer;font-weight:600;padding:18px 0}
.pie{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:36px}.pie a{display:block;padding:5px 0;text-decoration:none}.pie a:hover{text-decoration:underline}
@media(max-width:820px){
  .barra{flex-wrap:wrap}.abrir{display:block;min-height:44px;padding:8px 16px;background:none;border:1px solid currentColor;border-radius:6px;color:inherit;cursor:pointer}
  .barra ul{display:none;width:100%;flex-direction:column;align-items:stretch;gap:0;padding:8px 0}.barra.abierta ul{display:flex}.barra li a{padding:13px 0}
  .dos,.tres,.pie{grid-template-columns:1fr}
}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}
`;

const menuJs = `{
  const b=document.querySelector('.abrir'),n=document.querySelector('.barra');
  b.addEventListener('click',()=>b.setAttribute('aria-expanded',n.classList.toggle('abierta')));
}
`;

function crearSitio({ carpeta, marca, aviso, menu, css, js, pie, paginas }) {
  const dir = path.join(destino, carpeta);
  fs.writeFileSync(path.join(dir, 'estilo.css'), base + css);
  fs.writeFileSync(path.join(dir, 'sitio.js'), menuJs + js);
  for (const [archivo, p] of Object.entries(paginas)) {
    const enlaces = menu.map(([a, t, clase]) => `<li><a href="${a}"${clase ? ` class="${clase}"` : ''}${a === archivo ? ' aria-current="page"' : ''}>${t}</a></li>`).join('');
    fs.writeFileSync(path.join(dir, archivo), `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p.titulo} | ${marca}</title>
<meta name="description" content="${p.descripcion}">
<meta name="robots" content="noindex">
<link rel="stylesheet" href="estilo.css">
</head>
<body>
<div class="demo">${aviso} <a href="../../index.html#trabajos">Volver al portfolio</a></div>
<nav class="barra" aria-label="Principal"><a class="marca" href="index.html">${marca}</a><button class="abrir" type="button" aria-expanded="false">Menú</button><ul>${enlaces}</ul></nav>
<main>
${p.cuerpo.trim()}
</main>
<footer class="banda"><div class="centro pie">${pie}<div>${menu.map(([a, t]) => `<a href="${a}">${t}</a>`).join('')}</div></div></footer>
<script src="sitio.js"></script>
</body>
</html>
`);
  }
  console.log(`${carpeta}: ${Object.keys(paginas).length} páginas`);
}
module.exports = { crearSitio, foto };
