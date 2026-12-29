/* Páginas públicas renderizadas en el servidor (buenas para Google y rápidas). */
const A = require('./almacen');
const T = require('./tienda');
const Arte = require('../public/js/arte.js');

const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const euro = n => (Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')) + ' €';
const parrafos = t => String(t || '').split(/\n\s*\n/).map(p => `<p>${h(p).replace(/\n/g, '<br>')}</p>`).join('');
const json = o => JSON.stringify(o).replace(/</g, '\\u003c');
/* *palabra* en los textos del panel = palabra resaltada */
const resaltar = t => h(t).replace(/\*([^*]{1,60})\*/g, '<mark>$1</mark>');
const sinAsteriscos = t => String(t || '').replace(/\*/g, '');

const CINTA = ['Tartas por encargo', 'Galletas decoradas', 'Mesas dulces', 'Talleres', 'Cupcakes', 'Ingredientes', 'Bodas y comuniones', 'Hecho en Granada'];
const cinta = (clase = '') => `<div class="cinta ${clase}" aria-hidden="true"><div class="cinta__pista">${[0, 1].map(() => `<span>${CINTA.map(t => `${t}<i>✦</i>`).join('')}</span>`).join('')}</div></div>`;

function imagen(p, clase = '') {
  if (p.imagen) return `<img class="${clase}" src="${h(p.imagen)}" alt="${h(p.nombre)}" loading="lazy">`;
  const [fn, op] = p.arte || ['tarta', {}];
  return `<div class="estampa ${clase}">${(Arte[fn] || Arte.tarta)(op || {})}</div>`;
}

const desde = p => (p.tamanos ? 'desde ' : '') + euro(p.precio);

/* ---------- Plantilla ---------- */
function pagina({ titulo, descripcion = '', actual = '', cuerpo, scripts = '' }) {
  const aj = A.leer('ajustes');
  const nav = [['/tienda', 'Tienda'], ['/tartas-a-medida', 'Tartas a medida'], ['/celebraciones', 'Celebraciones'], ['/nosotros', 'Nosotros'], ['/contacto', 'Contacto']];
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h(titulo ? `${titulo} · ${aj.nombre}` : `${aj.nombre} · ${aj.subtitulo} en ${aj.ciudad}`)}</title>
<meta name="description" content="${h(sinAsteriscos(descripcion || aj.portadaTexto))}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&family=Shrikhand&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/sitio.css">
</head>
<body>
${aj.aviso ? `<div class="franja">${h(aj.aviso)}</div>` : ''}
<header class="cab">
  <div class="envoltura cab__in">
    <a class="marca" href="/"><span class="marca__nombre">${h(aj.nombre)}</span><span class="marca__sub">${h(aj.subtitulo)} · ${h(aj.ciudad)}</span></a>
    <nav class="nav" id="nav" aria-label="Principal">
      ${nav.map(([u, t]) => `<a href="${u}"${actual === u ? ' aria-current="page"' : ''}>${t}</a>`).join('')}
    </nav>
    <a class="cab__cesta" href="/cesta"${actual === '/cesta' ? ' aria-current="page"' : ''}>Cesta <span class="cab__num" data-num-cesta>0</span></a>
    <button class="cab__menu" id="botonMenu" aria-expanded="false" aria-controls="nav">Menú</button>
  </div>
</header>
<main>
${cuerpo}
</main>
${cinta('cinta--pie')}
<footer class="pie">
  <div class="envoltura">
    <div class="pie__cols">
      <div>
        <p class="pie__titulo">Obrador y tienda</p>
        <p>${h(aj.direccion)}</p>
        <p>${h(aj.telefono)}<br><a href="mailto:${h(aj.email)}">${h(aj.email)}</a></p>
      </div>
      <div>
        <p class="pie__titulo">Horario</p>
        <p>${h(aj.horario).replace(/\n/g, '<br>')}</p>
      </div>
      <div>
        <p class="pie__titulo">Comprar</p>
        ${A.leer('categorias').sort((a, b) => a.orden - b.orden).map(c => `<a href="/tienda?cat=${h(c.id)}">${h(c.nombre)}</a>`).join('')}
        <a href="/tartas-a-medida">Tartas a medida</a>
      </div>
      <div>
        <p class="pie__titulo">Información</p>
        <a href="/preguntas-frecuentes">Preguntas frecuentes</a>
        <a href="/condiciones">Condiciones de compra</a>
        <a href="/aviso-legal">Aviso legal</a>
        <a href="/privacidad">Privacidad</a>
        <a href="/cookies">Cookies</a>
        ${aj.instagram ? `<a href="${h(aj.instagram)}" rel="noopener" target="_blank">Instagram</a>` : ''}
      </div>
    </div>
    <p class="pie__marca">${h(aj.nombre)}</p>
    <p class="pie__copy">© ${new Date().getFullYear()} ${h(aj.nombre)} · ${h(aj.ciudad)}</p>
  </div>
</footer>
<div class="aviso-flotante" id="avisoFlotante" role="status" aria-live="polite"></div>
<script src="/js/comun.js"></script>
${scripts}
</body>
</html>`;
}

const ficha = p => `
  <a class="ficha" href="/producto/${h(p.slug)}">
    <div class="ficha__img">${imagen(p)}${p.etiquetas[0] ? `<span class="ficha__etq">${h(p.etiquetas[0])}</span>` : ''}</div>
    <div class="ficha__linea"><h3>${h(p.nombre)}</h3><span class="ficha__precio">${desde(p)}</span></div>
    <p class="ficha__desc">${h(p.desc)}</p>
  </a>`;

const cabecera = (titulo, entradilla = '', miga = '') => `
  <section class="cabecera-pag envoltura">
    ${miga ? `<p class="miga">${miga}</p>` : ''}
    <h1>${titulo}</h1>
    ${entradilla ? `<p class="entradilla">${entradilla}</p>` : ''}
  </section>`;

/* ---------- Inicio ---------- */
function inicio() {
  const aj = A.leer('ajustes'), prods = A.leer('productos').filter(p => p.activo);
  const dest = prods.filter(p => p.destacado).slice(0, 4);
  const portada = prods.find(p => p.destacado && p.cat === 'tartas') || prods[0];
  const servs = A.leer('servicios').filter(s => s.activo).slice(0, 4);
  return pagina({
    actual: '/', cuerpo: `
  <section class="portada envoltura">
    <div class="portada__texto">
      <h1>${resaltar(aj.portadaTitulo)}</h1>
      <p class="entradilla">${h(aj.portadaTexto)}</p>
      <div class="acciones">
        <a class="boton" href="/tienda">Ver la tienda</a>
        <a class="enlace" href="/tartas-a-medida">Encargar una tarta a medida</a>
      </div>
    </div>
    ${portada ? `<figure class="portada__foto">
      <a href="/producto/${h(portada.slug)}">${imagen(portada)}</a>
      <span class="pegatina pegatina--hero">¡Hecho<br>hoy!</span>
      <figcaption><span>${h(portada.nombre)}</span><span>${desde(portada)}</span></figcaption>
    </figure>` : ''}
  </section>
  ${cinta()}

  <section class="bloque envoltura">
    <div class="bloque__cab"><h2>Esta semana en el mostrador</h2><a class="enlace" href="/tienda">Toda la tienda</a></div>
    <div class="rejilla rejilla--4">${dest.map(ficha).join('')}</div>
  </section>

  <section class="tres envoltura">
    <a class="tres__item" href="/tienda?cat=tartas"><span class="tres__num">I</span><h2>Tartas por encargo</h2><p>Elige sabor y tamaño, y recógela en 48 horas o te la llevamos a casa.</p><span class="enlace">Encargar</span></a>
    <a class="tres__item" href="/tienda?cat=ingredientes"><span class="tres__num">II</span><h2>La despensa</h2><p>Chocolate de cobertura, harinas, colorantes y moldes. Lo mismo que usamos nosotros.</p><span class="enlace">Comprar ingredientes</span></a>
    <a class="tres__item" href="/celebraciones"><span class="tres__num">III</span><h2>Celebraciones</h2><p>Mesas dulces, bodas, comuniones, cumpleaños, talleres y empresas.</p><span class="enlace">Pedir presupuesto</span></a>
  </section>

  <section class="historia">
    <div class="envoltura historia__in">
      <h2>${resaltar(aj.nosotrosTitulo)}</h2>
      <div>${parrafos(aj.nosotrosTexto.split(/\n\s*\n/)[0])}<a class="enlace enlace--claro" href="/nosotros">Nuestra historia</a></div>
    </div>
  </section>

  <section class="bloque envoltura">
    <div class="bloque__cab"><h2>Para tu celebración</h2><a class="enlace" href="/celebraciones">Todos los servicios</a></div>
    <ol class="lista-servicios">
      ${servs.map((s, i) => `<li><a href="/celebraciones#${h(s.id)}"><span class="lista-servicios__n">${String(i + 1).padStart(2, '0')}</span><strong>${h(s.nombre)}</strong><span>${h(s.desc)}</span><span class="lista-servicios__precio">desde ${euro(s.desde)} ${h(s.unidad)}</span></a></li>`).join('')}
    </ol>
  </section>

  <section class="visita envoltura">
    <div><h2>Ven al obrador</h2><p>${h(aj.direccion)}</p><p class="visita__horario">${h(aj.horario).replace(/\n/g, '<br>')}</p></div>
    <div class="acciones"><a class="boton" href="/contacto">Cómo llegar y contacto</a><a class="enlace" href="/preguntas-frecuentes">Preguntas frecuentes</a></div>
  </section>`
  });
}

/* ---------- Tienda ---------- */
function tienda(q) {
  const cats = A.leer('categorias').slice().sort((a, b) => a.orden - b.orden);
  const prods = A.leer('productos').filter(p => p.activo);
  const cat = cats.find(c => c.id === q.get('cat'));
  const busca = (q.get('q') || '').trim().slice(0, 60);
  const orden = q.get('orden') || '';
  const norm = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let lista = prods.filter(p => (!cat || p.cat === cat.id) && (!busca || norm(p.nombre + ' ' + p.desc).includes(norm(busca))));
  if (orden === 'precio') lista.sort((a, b) => a.precio - b.precio);
  if (orden === 'precio-desc') lista.sort((a, b) => b.precio - a.precio);
  if (orden === 'nombre') lista.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));

  const enlace = c => `/tienda${c ? '?cat=' + c : ''}`;
  return pagina({
    titulo: cat ? cat.nombre : 'Tienda', actual: '/tienda',
    descripcion: cat ? cat.desc : 'Tartas, dulces, ingredientes y utensilios de repostería en Granada.',
    cuerpo: `
  ${cabecera(cat ? h(cat.nombre) : 'Tienda', cat ? h(cat.desc) : 'Tartas y dulces del obrador, y la despensa del repostero.', `<a href="/">Inicio</a> / ${cat ? `<a href="/tienda">Tienda</a> / ${h(cat.nombre)}` : 'Tienda'}`)}
  <section class="envoltura tienda">
    <aside class="tienda__lado">
      <p class="tienda__lado-tit">Categorías</p>
      <a href="${enlace('')}"${!cat ? ' aria-current="page"' : ''}>Todo <span>${prods.length}</span></a>
      ${cats.map(c => `<a href="${enlace(c.id)}"${cat && cat.id === c.id ? ' aria-current="page"' : ''}>${h(c.nombre)} <span>${prods.filter(p => p.cat === c.id).length}</span></a>`).join('')}
      <a class="tienda__lado-extra" href="/tartas-a-medida">Tarta a medida →</a>
    </aside>
    <div>
      <form class="tienda__barra" action="/tienda" method="get">
        ${cat ? `<input type="hidden" name="cat" value="${h(cat.id)}">` : ''}
        <label class="campo-busca"><span class="oculto">Buscar</span><input type="search" name="q" value="${h(busca)}" placeholder="Buscar en la tienda"></label>
        <label class="campo-orden">Ordenar
          <select name="orden" data-autoenvio>
            <option value="">Recomendado</option>
            <option value="precio"${orden === 'precio' ? ' selected' : ''}>Precio, de menor a mayor</option>
            <option value="precio-desc"${orden === 'precio-desc' ? ' selected' : ''}>Precio, de mayor a menor</option>
            <option value="nombre"${orden === 'nombre' ? ' selected' : ''}>Nombre</option>
          </select>
        </label>
        <span class="tienda__cuenta">${lista.length} ${lista.length === 1 ? 'producto' : 'productos'}</span>
      </form>
      ${lista.length ? `<div class="rejilla rejilla--3">${lista.map(ficha).join('')}</div>`
        : `<p class="vacio">No hay nada que coincida${busca ? ` con «${h(busca)}»` : ''}. <a href="${enlace(cat ? cat.id : '')}">Ver todo</a></p>`}
    </div>
  </section>`
  });
}

/* ---------- Producto ---------- */
function producto(p) {
  const aj = A.leer('ajustes'), cat = A.leer('categorias').find(c => c.id === p.cat);
  const relacionados = A.leer('productos').filter(x => x.activo && x.cat === p.cat && x.id !== p.id).slice(0, 4);
  const horas = p.fresco ? aj.antelacionObrador : aj.antelacionDespensa;
  return pagina({
    titulo: p.nombre, actual: '/tienda', descripcion: p.desc, cuerpo: `
  <section class="envoltura prod">
    <p class="miga"><a href="/">Inicio</a> / <a href="/tienda">Tienda</a> / ${cat ? `<a href="/tienda?cat=${h(cat.id)}">${h(cat.nombre)}</a> / ` : ''}${h(p.nombre)}</p>
    <div class="prod__grid">
      <div class="prod__img">${imagen(p)}</div>
      <div class="prod__info">
        ${p.etiquetas.length ? `<p class="prod__etqs">${p.etiquetas.map(h).join(' · ')}</p>` : ''}
        <h1>${h(p.nombre)}</h1>
        <p class="prod__precio" data-precio>${desde(p)}</p>
        <p class="prod__desc">${h(p.desc)}</p>
        ${p.descLarga ? `<div class="prod__larga">${parrafos(p.descLarga)}</div>` : ''}
        <form class="prod__form" data-anadir data-id="${h(p.id)}" data-nombre="${h(p.nombre)}">
          ${p.tamanos ? `<fieldset class="tamanos"><legend>Tamaño</legend>
            ${aj.tamanos.map((t, i) => `<label><input type="radio" name="tamano" value="${h(t.id)}" data-precio="${Math.round(p.precio * t.factor)}"${i === 0 ? ' checked' : ''}><span>${h(t.nombre)}</span><span>${euro(Math.round(p.precio * t.factor))}</span></label>`).join('')}
          </fieldset>` : ''}
          <div class="prod__comprar">
            <label class="cantidad"><span class="oculto">Cantidad</span><button type="button" data-menos aria-label="Uno menos">−</button><input name="cantidad" type="number" min="1" max="50" value="1" inputmode="numeric"><button type="button" data-mas aria-label="Uno más">+</button></label>
            <button class="boton boton--ancho" type="submit">Añadir a la cesta</button>
          </div>
        </form>
        <dl class="prod__datos">
          <div><dt>Plazo</dt><dd>${p.fresco ? `Se hace por encargo: necesitamos ${horas} h.` : `Listo en ${horas} h. Envío a toda España.`}</dd></div>
          <div><dt>Entrega</dt><dd>Recogida en tienda o envío en ${h(aj.ciudad)} (${euro(aj.envioPrecio)}, gratis desde ${euro(aj.envioGratisDesde)}).</dd></div>
          ${p.alergenos.length ? `<div><dt>Alérgenos</dt><dd>${p.alergenos.map(h).join(', ')}.</dd></div>` : ''}
        </dl>
      </div>
    </div>
  </section>
  ${relacionados.length ? `<section class="bloque envoltura"><div class="bloque__cab"><h2>También te puede gustar</h2></div><div class="rejilla rejilla--4">${relacionados.map(ficha).join('')}</div></section>` : ''}`,
    scripts: '<script src="/js/producto.js"></script>'
  });
}

/* ---------- Tartas a medida ---------- */
function aMedida() {
  const aj = A.leer('ajustes'), c = A.leer('configurador');
  const grupo = (g, titulo, multi) => `
    <fieldset class="conf__grupo">
      <legend><span>${titulo}</span></legend>
      <div class="opciones">${c[g].map((o, i) => `
        <label class="opcion"><input type="${multi ? 'checkbox' : 'radio'}" name="${g}" value="${h(o.id)}"${!multi && i === 0 ? ' checked' : ''}>
          <span>${o.color ? `<i style="background:${h(o.color)}"></i>` : ''}${h(o.nombre)}</span>
          <small>${g === 'tamano' ? euro(o.precio) : o.precio ? '+' + euro(o.precio) : ''}</small></label>`).join('')}
      </div>
    </fieldset>`;
  return pagina({
    titulo: 'Tartas a medida', actual: '/tartas-a-medida', descripcion: 'Diseña tu tarta: sabor, relleno, cobertura y tamaño, con el precio al momento.',
    cuerpo: `
  ${cabecera('Tartas a medida', `Elige bizcocho, relleno, cobertura y tamaño. El precio se actualiza al momento; después te escribimos para cerrar el diseño. Necesitamos ${Math.max(aj.antelacionObrador, 48)} h, y 5 días si lleva decoración especial.`, '<a href="/">Inicio</a> / Tartas a medida')}
  <section class="envoltura conf">
    <div class="conf__vista">
      <div class="conf__dibujo" id="dibujo"></div>
      <div class="conf__resumen">
        <p id="resumen"></p>
        <p class="conf__precio"><span>Precio</span><strong id="precio">—</strong></p>
      </div>
    </div>
    <form class="conf__form" id="conf">
      ${grupo('tamano', 'Tamaño')}
      ${grupo('bizcocho', 'Bizcocho')}
      ${grupo('relleno', 'Relleno')}
      ${grupo('cobertura', 'Cobertura')}
      ${grupo('extras', 'Extras', true)}
      <fieldset class="conf__grupo"><legend><span>Detalles</span></legend>
        <div class="dos">
          <label class="campo">Texto en la tarta <input type="text" name="mensaje" maxlength="40" placeholder="Feliz cumpleaños, Lucía"></label>
          <label class="campo">Dieta especial
            <select name="dieta"><option value="">Ninguna</option>${c.dietas.map(d => `<option value="${h(d.id)}">${h(d.nombre)} (+${euro(d.precio)})</option>`).join('')}</select>
          </label>
        </div>
      </fieldset>
      <button class="boton boton--ancho" type="submit">Añadir a la cesta</button>
    </form>
  </section>
  <script type="application/json" id="datosConf">${json(c)}</script>`,
    scripts: '<script src="/js/arte.js"></script><script src="/js/medida.js"></script>'
  });
}

/* ---------- Celebraciones ---------- */
function celebraciones() {
  const servs = A.leer('servicios').filter(s => s.activo);
  return pagina({
    titulo: 'Celebraciones', actual: '/celebraciones', descripcion: 'Mesas dulces, tartas de boda, comuniones, cumpleaños, talleres y pedidos para empresas en Granada.',
    cuerpo: `
  ${cabecera('Celebraciones', 'Nos encargamos de la parte dulce: desde un cumpleaños en casa hasta una boda de doscientos invitados. Cuéntanos la idea y te mandamos presupuesto en 24 horas.', '<a href="/">Inicio</a> / Celebraciones')}
  <section class="envoltura servicios">
    ${servs.map((s, i) => `
    <article class="servicio" id="${h(s.id)}">
      <div class="servicio__img"><div class="estampa">${(Arte[s.arte] || Arte.tarta)({})}</div></div>
      <div class="servicio__txt">
        <span class="servicio__n">${String(i + 1).padStart(2, '0')}</span>
        <h2>${h(s.nombre)}</h2>
        <p>${h(s.desc)}</p>
        <ul>${s.incluye.map(x => `<li>${h(x)}</li>`).join('')}</ul>
        <p class="servicio__precio">Desde <strong>${euro(s.desde)}</strong> ${h(s.unidad)}</p>
        <a class="enlace" href="#presupuesto" data-servicio="${h(s.id)}">Pedir presupuesto</a>
      </div>
    </article>`).join('')}
  </section>
  <section class="envoltura formulario-bloque" id="presupuesto">
    <div>
      <h2>Pide tu presupuesto</h2>
      <p>Sin compromiso. Te respondemos en menos de 24 horas por teléfono o email.</p>
      <p class="estimacion" id="estimacion"></p>
    </div>
    <form class="formulario" data-formulario="/api/presupuestos">
      <label class="campo">Qué celebras
        <select name="servicio" id="selServicio" required>${servs.map(s => `<option value="${h(s.id)}" data-desde="${s.desde}" data-pp="${s.porPersona ? 1 : 0}" data-unidad="${h(s.unidad)}">${h(s.nombre)}</option>`).join('')}</select>
      </label>
      <div class="dos">
        <label class="campo">Fecha <input type="date" name="fecha" required></label>
        <label class="campo">Invitados <input type="number" name="invitados" min="1" max="2000" value="20" required></label>
      </div>
      <div class="dos">
        <label class="campo">Nombre <input name="nombre" required maxlength="80" autocomplete="name"></label>
        <label class="campo">Teléfono <input name="telefono" type="tel" required maxlength="20" autocomplete="tel"></label>
      </div>
      <label class="campo">Email <input name="email" type="email" required maxlength="120" autocomplete="email"></label>
      <label class="campo">Cuéntanos tu idea <textarea name="idea" rows="4" maxlength="1500" placeholder="Temática, colores, sabores, lugar…"></textarea></label>
      <label class="casilla"><input type="checkbox" name="privacidad" required> He leído la <a href="/privacidad" target="_blank">política de privacidad</a></label>
      <button class="boton" type="submit">Enviar solicitud</button>
      <p class="formulario__estado" role="status"></p>
    </form>
  </section>`,
    scripts: '<script src="/js/celebraciones.js"></script>'
  });
}

/* ---------- Nosotros ---------- */
function nosotros() {
  const aj = A.leer('ajustes');
  return pagina({
    titulo: 'Nosotros', actual: '/nosotros', cuerpo: `
  ${cabecera(resaltar(aj.nosotrosTitulo), '', '<a href="/">Inicio</a> / Nosotros')}
  <section class="envoltura texto-largo">
    <div class="texto-largo__img"><div class="estampa">${Arte.macarons({ colores: ['#e7cfc4', '#d6dcc2', '#efe0bd', '#d8c8b8', '#c9d3d6', '#e2c3b8'] })}</div></div>
    <div class="texto-largo__txt">${parrafos(aj.nosotrosTexto)}</div>
  </section>
  <section class="envoltura principios">
    <div><h3>Sin atajos</h3><p>Sin premezclas ni conservantes. Mantequilla, huevos camperos y fruta de temporada.</p></div>
    <div><h3>Cada tarta, a mano</h3><p>Diseñamos según tu fiesta, tus colores y tu presupuesto. No hay dos iguales.</p></div>
    <div><h3>Para todos</h3><p>Opciones sin gluten, sin lactosa y veganas bajo pedido. Pregúntanos por los alérgenos.</p></div>
  </section>
  <section class="visita envoltura">
    <div><h2>¿Quieres conocernos?</h2><p>Pásate por el obrador o escríbenos.</p></div>
    <div class="acciones"><a class="boton" href="/contacto">Contacto</a><a class="enlace" href="/celebraciones">Talleres en el obrador</a></div>
  </section>`
  });
}

/* ---------- Contacto ---------- */
function contacto() {
  const aj = A.leer('ajustes');
  return pagina({
    titulo: 'Contacto', actual: '/contacto', cuerpo: `
  ${cabecera('Contacto', 'Para encargos urgentes, mejor llámanos o escríbenos por WhatsApp.', '<a href="/">Inicio</a> / Contacto')}
  <section class="envoltura formulario-bloque">
    <dl class="datos-contacto">
      <div><dt>Dirección</dt><dd>${h(aj.direccion)}</dd></div>
      <div><dt>Horario</dt><dd>${h(aj.horario).replace(/\n/g, '<br>')}</dd></div>
      <div><dt>Teléfono</dt><dd><a href="tel:${h(aj.telefono.replace(/\s/g, ''))}">${h(aj.telefono)}</a></dd></div>
      ${aj.whatsapp ? `<div><dt>WhatsApp</dt><dd><a href="https://wa.me/${h(aj.whatsapp)}" target="_blank" rel="noopener">Escríbenos</a></dd></div>` : ''}
      <div><dt>Email</dt><dd><a href="mailto:${h(aj.email)}">${h(aj.email)}</a></dd></div>
    </dl>
    <form class="formulario" data-formulario="/api/mensajes">
      <div class="dos">
        <label class="campo">Nombre <input name="nombre" required maxlength="80" autocomplete="name"></label>
        <label class="campo">Teléfono <input name="telefono" type="tel" maxlength="20" autocomplete="tel"></label>
      </div>
      <label class="campo">Email <input name="email" type="email" required maxlength="120" autocomplete="email"></label>
      <label class="campo">Mensaje <textarea name="mensaje" rows="6" required maxlength="2000"></textarea></label>
      <label class="casilla"><input type="checkbox" name="privacidad" required> He leído la <a href="/privacidad" target="_blank">política de privacidad</a></label>
      <button class="boton" type="submit">Enviar</button>
      <p class="formulario__estado" role="status"></p>
    </form>
  </section>`
  });
}

/* ---------- Cesta ---------- */
function cesta() {
  const aj = A.leer('ajustes');
  const conf = { envioPrecio: aj.envioPrecio, envioGratisDesde: aj.envioGratisDesde, franjas: aj.franjas, minObrador: T.fechaMinima(true), minDespensa: T.fechaMinima(false), cerrado: aj.diasCerrado || [], abiertos: aj.pedidosAbiertos, ciudad: aj.ciudad, whatsapp: aj.whatsapp };
  return pagina({
    titulo: 'Cesta', actual: '/cesta', cuerpo: `
  ${cabecera('Tu cesta', '', '<a href="/">Inicio</a> / Cesta')}
  <section class="envoltura cesta" id="cesta"><p>Cargando…</p></section>
  <script type="application/json" id="datosCesta">${json(conf)}</script>`,
    scripts: '<script src="/js/arte.js"></script><script src="/js/cesta.js"></script>'
  });
}

/* ---------- FAQ y legales ---------- */
function faq() {
  const aj = A.leer('ajustes');
  return pagina({
    titulo: 'Preguntas frecuentes', cuerpo: `
  ${cabecera('Preguntas frecuentes', '', '<a href="/">Inicio</a> / Preguntas frecuentes')}
  <section class="envoltura faq">${aj.faq.map(f => `<details><summary>${h(f.p)}</summary>${parrafos(f.r)}</details>`).join('')}</section>`
  });
}

const LEGALES = {
  'aviso-legal': ['Aviso legal', a => `<p>Titular: ${h(a.nombre)} (pendiente de completar: razón social, NIF y datos registrales).</p><p>Domicilio: ${h(a.direccion)}. Email: ${h(a.email)}.</p><p>Este sitio web tiene por objeto informar sobre los productos y servicios de ${h(a.nombre)} y permitir la realización de pedidos.</p>`],
  privacidad: ['Política de privacidad', a => `<p>Responsable: ${h(a.nombre)}, ${h(a.direccion)}, ${h(a.email)}.</p><p>Usamos tus datos solo para gestionar tus pedidos, presupuestos y consultas. No los cedemos a terceros salvo obligación legal. Los conservamos mientras dure la relación y los plazos legales.</p><p>Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a ${h(a.email)}. También puedes reclamar ante la Agencia Española de Protección de Datos.</p>`],
  cookies: ['Cookies', () => `<p>Esta web no usa cookies de publicidad ni de análisis. Solo guarda tu cesta en el propio navegador (almacenamiento local) para que no la pierdas al cambiar de página.</p>`],
  condiciones: ['Condiciones de compra', a => `<p>Los productos de obrador se elaboran por encargo y necesitan ${a.antelacionObrador} horas de antelación. Puedes modificar o cancelar un pedido hasta 48 horas antes de la entrega.</p><p>Envío en ${h(a.ciudad)} y área metropolitana: ${euro(a.envioPrecio)}, gratis en pedidos desde ${euro(a.envioGratisDesde)}.</p><p>Al ser productos perecederos y personalizados, no admiten desistimiento una vez entregados (art. 103 de la Ley General para la Defensa de los Consumidores y Usuarios).</p>`]
};
function legal(clave) {
  const [titulo, fn] = LEGALES[clave];
  return pagina({ titulo, cuerpo: `${cabecera(titulo, '', `<a href="/">Inicio</a> / ${titulo}`)}<section class="envoltura texto-legal">${fn(A.leer('ajustes'))}</section>` });
}

function noEncontrada() {
  return pagina({
    titulo: 'Página no encontrada', cuerpo: `${cabecera('Esta página no existe', 'Puede que el producto ya no esté a la venta o que el enlace esté mal escrito.')}
  <section class="envoltura"><div class="acciones"><a class="boton" href="/tienda">Ir a la tienda</a><a class="enlace" href="/">Volver al inicio</a></div></section>`
  });
}

module.exports = { inicio, tienda, producto, aMedida, celebraciones, nosotros, contacto, cesta, faq, legal, LEGALES, noEncontrada };
