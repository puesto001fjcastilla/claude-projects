// Panel local del portfolio. Solo escucha en este ordenador (127.0.0.1) y no se publica con la web.
// Se abre con «Panel del portfolio.cmd». Guarda el contenido en contenido.json y regenera portfolio-javi/index.html
// a partir de molde.html. Los datos de contacto y los precios van en portfolio-javi/contacto.js y precios.js.
const http = require('http'), fs = require('fs'), path = require('path'), vm = require('vm'), zlib = require('zlib'), { exec, execFile } = require('child_process');
const { generar, leerMolde, archivosGoogle } = require('./plantilla');

const PUERTO = Number(process.env.PORT) || 4180;
const WEB = path.join(__dirname, '..', 'portfolio-javi');
const COPIAS = path.join(__dirname, 'copias');
const PUBLICAR = path.join(__dirname, 'publicar');
const SUBIDAS = path.join(WEB, 'img', 'subidas');
const ARCHIVO = { contenido: path.join(__dirname, 'contenido.json'), contacto: path.join(WEB, 'contacto.js'), precios: path.join(WEB, 'precios.js'), index: path.join(WEB, 'index.html') };
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml; charset=utf-8' };
const IMAGEN = /\.(jpe?g|png|webp|svg)$/i;

// ---------- Lectura ----------
function leerJs(archivo, nombre) {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(archivo, 'utf8'), ctx, { timeout: 500 });
  return JSON.parse(JSON.stringify(ctx.window[nombre] || {}));
}
const leerTodo = () => ({
  contenido: JSON.parse(fs.readFileSync(ARCHIVO.contenido, 'utf8')),
  contacto: leerJs(ARCHIVO.contacto, 'CONTACTO'),
  precios: leerJs(ARCHIVO.precios, 'PRECIOS')
});
function recorrer(dir, base = dir, salida = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) recorrer(p, base, salida);
    else if (!e.name.endsWith('.tmp')) salida.push({ ruta: path.relative(base, p).split(path.sep).join('/'), tamano: fs.statSync(p).size });
  }
  return salida;
}
const imagenes = () => recorrer(path.join(WEB, 'img'), WEB).filter(f => IMAGEN.test(f.ruta) && !/(-movil|-640|-entera|compartir)\./.test(f.ruta) && !/^img\/[\w-]+\.(jpe?g|png)$/.test(f.ruta));

// ---------- Comprobación de datos ----------
const texto = (v, max = 200) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
const largo = (v, max = 1500) => String(v ?? '').replace(/\r\n?/g, '\n').trim().slice(0, max);
function num(v, min, max, nombre, entero = false) {
  const n = Number(v);
  if (v === '' || v == null || !Number.isFinite(n) || n < min || n > max || (entero && !Number.isInteger(n)))
    throw new Error(`Revisa «${nombre}»: tiene que ser un número${entero ? ' entero' : ''} entre ${min} y ${max}.`);
  return n;
}
const hace = (v, nombre) => { if (!v) throw new Error(`Falta «${nombre}».`); return v; };
const lista = (v, max, nombre) => { if (!Array.isArray(v) || v.length > max) throw new Error(`En «${nombre}» puede haber hasta ${max}.`); return v; };
const rutaLocal = v => /^[\w\-./]+$/.test(v) && !v.split('/').includes('..') && !v.startsWith('/');
function enlace(v, nombre) {
  v = texto(v, 300);
  if (v && !/^https?:\/\/[^\s"<>]+$/i.test(v) && !/^#[\w-]+$/.test(v) && !rutaLocal(v.replace(/#[\w-]*$/, ''))) throw new Error(`El enlace de «${nombre}» no es válido. Pon una dirección que empiece por https:// o una ruta de la web, como demos/casa-rural/index.html.`);
  return v;
}

function limpiarContenido(c) {
  const s = c.seo || {}, po = c.portada || {}, t = c.trabajos || {}, pr = c.presupuesto || {}, pc = c.proceso || {}, yo = c.sobreMi || {}, co = c.contacto || {};
  const dominio = texto(s.dominio, 100).replace(/\/+$/, '');
  if (dominio && !/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(dominio)) throw new Error('El dominio tiene que ser como https://javiercastilla.es (sin nada detrás).');
  return {
    seo: { titulo: hace(texto(s.titulo, 80), 'Título de la página'), descripcion: texto(s.descripcion, 200), compartir: texto(s.compartir, 200), dominio },
    portada: { antetitulo: texto(po.antetitulo, 70), titulo: hace(texto(po.titulo, 80), 'Titular de la portada'),texto: texto(po.texto, 300), boton: hace(texto(po.boton, 40), 'Texto del botón'), enlace: texto(po.enlace, 40) },
    trabajos: {
      titulo: texto(t.titulo, 60) || 'Trabajos', intro: texto(t.intro, 400),
      lista: lista(t.lista, 30, 'Trabajos').map((x, i) => {
        const nombre = hace(texto(x.nombre, 80), `Nombre del trabajo ${i + 1}`);
        const imagen = texto(x.imagen, 200);
        if (!imagen) throw new Error(`Falta la imagen de «${nombre}».`);
        if (!rutaLocal(imagen) || !IMAGEN.test(imagen)) throw new Error(`La imagen de «${nombre}» no es válida.`);
        return { nombre, estado: texto(x.estado, 30), descripcion:texto(x.descripcion, 300), imagen, alt: texto(x.alt, 150), enlace: enlace(x.enlace, nombre), textoEnlace: texto(x.textoEnlace, 30), oculto: !!x.oculto };
      })
    },
    servicios: {
      titulo: texto(c.servicios?.titulo, 80) || 'Webs para negocios de Granada', intro: texto(c.servicios?.intro, 400),
      lista: lista(c.servicios?.lista || [], 12, 'Servicios').map((x, i) => ({ titulo: hace(texto(x.titulo, 60), `Título del servicio ${i + 1}`), texto: texto(x.texto, 400) }))
    },
    presupuesto: { mostrar: !!pr.mostrar, titulo: texto(pr.titulo, 60) || 'Calcula tu presupuesto', intro: texto(pr.intro, 400) },
    proceso: { titulo: texto(pc.titulo, 80), pasos: lista(pc.pasos, 8, 'Pasos').map((p, i) => ({ titulo: hace(texto(p.titulo, 40), `Título del paso ${i + 1}`), texto: texto(p.texto, 300) })) },
    sobreMi: { titulo: hace(texto(yo.titulo, 80), 'Título de «Sobre mí»'), texto: largo(yo.texto) },
    preguntas: lista(c.preguntas, 20, 'Preguntas').map((p, i) => ({ pregunta: hace(texto(p.pregunta, 150), `Pregunta ${i + 1}`), respuesta: texto(p.respuesta, 800) })),
    contacto: { titulo: hace(texto(co.titulo, 80), 'Título de contacto'), texto: texto(co.texto, 300) },
    pie: { frase: texto(c.pie?.frase, 100) }
  };
}

function limpiarContacto(c = {}) {
  const r = { email: texto(c.email), telefono: texto(c.telefono, 40), titular: texto(c.titular), nif: texto(c.nif, 20), direccion: texto(c.direccion, 300) };
  if (r.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email)) throw new Error('El correo no parece correcto.');
  return r;
}

function limpiarPrecios(p = {}) {
  const usados = new Set();
  const extras = lista(p.extras, 20, 'Opciones de la calculadora').map((x, i) => {
    const nombre = hace(texto(x.nombre, 60), `Nombre de la opción ${i + 1}`);
    let id = texto(x.id, 40).toLowerCase().replace(/[^a-z0-9-]/g, '')
      || nombre.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'opcion';
    while (usados.has(id)) id += '-2';
    usados.add(id);
    const o = { id, nombre, detalle: texto(x.detalle, 90) };
    if (x.tipo === 'porcentaje') o.porcentaje = num(x.valor, 0, 300, `${nombre}: porcentaje`);
    else o.precio = num(x.valor, 0, 100000, `${nombre}: precio`);
    o.semanas = num(x.semanas, 0, 52, `${nombre}: plazo`);
    return o;
  });
  const incluidas = num(p.paginasIncluidas, 1, 50, 'Páginas que incluye', true);
  return {
    base: num(p.base, 0, 100000, 'Web básica'), paginasIncluidas: incluidas, paginaExtra: num(p.paginaExtra, 0, 100000, 'Cada página más'),
    maxPaginas: num(p.maxPaginas, incluidas, 100, 'Máximo de páginas', true), semanasBase: num(p.semanasBase, 0, 52, 'Plazo de la web básica'),
    semanasPorPagina: num(p.semanasPorPagina, 0, 52, 'Plazo por página más'),
    margen: [num(p.margen?.[0], 0.5, 1, 'Horquilla desde'), num(p.margen?.[1], 1, 2, 'Horquilla hasta')],
    extras, mantenimiento: num(p.mantenimiento, 0, 10000, 'Mantenimiento')
  };
}

// ---------- Escritura ----------
const j = JSON.stringify;
const textoContacto = c => `// Tus datos públicos. Se cambian desde el panel (Panel del portfolio.cmd).
// El correo y el teléfono salen en la portada. Todos salen en la página legal.
window.CONTACTO = {
  email: ${j(c.email)},
  telefono: ${j(c.telefono)},
  titular: ${j(c.titular)},    // nombre y apellidos completos, o razón social
  nif: ${j(c.nif)},
  direccion: ${j(c.direccion)}   // domicilio profesional
};
`;
const textoPrecios = p => `// Precios de la calculadora de presupuesto. Se cambian desde el panel (Panel del portfolio.cmd).
// Todos los importes son en euros y sin IVA. "semanas" es lo que añade cada cosa al plazo.
window.PRECIOS = {
  base: ${p.base},              // web de hasta "paginasIncluidas" páginas, adaptada al móvil y publicada
  paginasIncluidas: ${p.paginasIncluidas},
  paginaExtra: ${p.paginaExtra},        // cada página más
  maxPaginas: ${p.maxPaginas},
  semanasBase: ${p.semanasBase},
  semanasPorPagina: ${p.semanasPorPagina},
  margen: [${p.margen.join(', ')}],     // horquilla que se muestra: del ${Math.round(p.margen[0] * 100)} % al ${Math.round(p.margen[1] * 100)} % del cálculo
  extras: [
${p.extras.map(x => '    ' + j(x)).join(',\n')}
  ],
  mantenimiento: ${p.mantenimiento}       // euros al mes, opcional
};
`;
function escribir(archivo, contenido) {
  const tmp = archivo + '.tmp';
  fs.writeFileSync(tmp, contenido);
  fs.renameSync(tmp, archivo);
}

// ---------- Copias de seguridad: una carpeta por copia, se quedan las 40 últimas ----------
function copiar(motivo) {
  const id = new Date().toISOString().replace(/\.\d+Z$/, '').replace(/[T:]/g, '-') + '-' + Math.random().toString(36).slice(2, 5);
  const dir = path.join(COPIAS, id);
  fs.mkdirSync(dir, { recursive: true });
  for (const [n, a] of Object.entries(ARCHIVO)) if (fs.existsSync(a)) fs.copyFileSync(a, path.join(dir, path.basename(a)));
  fs.writeFileSync(path.join(dir, 'motivo.txt'), motivo);
  const todas = fs.readdirSync(COPIAS, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name).sort();
  for (const v of todas.slice(0, Math.max(0, todas.length - 40))) fs.rmSync(path.join(COPIAS, v), { recursive: true, force: true });
  return id;
}
function copias() {
  if (!fs.existsSync(COPIAS)) return [];
  return fs.readdirSync(COPIAS, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => {
    const dir = path.join(COPIAS, e.name), m = path.join(dir, 'motivo.txt');
    return { id: e.name, fecha: fs.statSync(dir).mtime.toISOString(), motivo: fs.existsSync(m) ? fs.readFileSync(m, 'utf8') : '' };
  }).sort((a, b) => b.id.localeCompare(a.id));
}
function restaurar(id) {
  if (!/^[\w-]+$/.test(id) || !fs.existsSync(path.join(COPIAS, id))) throw new Error('Esa copia no existe.');
  const dir = path.join(COPIAS, id);
  // Comprueba que la copia se puede leer antes de tocar nada.
  JSON.parse(fs.readFileSync(path.join(dir, 'contenido.json'), 'utf8'));
  copiar('Antes de restaurar una copia');
  for (const a of Object.values(ARCHIVO)) { const o = path.join(dir, path.basename(a)); if (fs.existsSync(o)) escribir(a, fs.readFileSync(o)); }
}

// ---------- Herramientas ----------
function comprobar() {
  const { contenido: c, contacto, precios } = leerTodo(), r = [];
  const add = (nivel, texto, ir) => r.push({ nivel, texto, ir });
  if (!contacto.email) add('error', 'Falta tu correo: sin él, el formulario de contacto no funciona.', 'contacto');
  const faltan = [['titular', 'el titular'], ['nif', 'el NIF'], ['direccion', 'el domicilio']].filter(([k]) => !contacto[k]).map(([, n]) => n);
  if (faltan.length) add('error', `La página legal necesita ${faltan.length > 1 ? faltan.slice(0, -1).join(', ') + ' y ' + faltan.at(-1) : faltan[0]}. No publiques la web sin ellos.`, 'contacto');
  if (!c.seo.dominio) add('aviso', 'Todavía no has puesto tu dominio. Cuando lo tengas, añádelo para que la web se vea bien al compartirla.', 'seo');
  // SEO
  const lt = c.seo.titulo.length, ld = (c.seo.descripcion || '').length;
  if (lt > 60) add('aviso', `El título para Google tiene ${lt} letras: Google corta a partir de unas 60.`, 'seo');
  else if (lt < 30) add('aviso', `El título para Google es corto (${lt} letras). Di qué haces y dónde: «Diseño de páginas web en Granada».`, 'seo');
  if (!ld) add('aviso', 'Falta la descripción para Google.', 'seo');
  else if (ld < 110 || ld > 165) add('aviso', `La descripción para Google tiene ${ld} letras. Lo ideal son entre 120 y 160.`, 'seo');
  const clave = /granada/i;
  if (!clave.test(c.seo.titulo)) add('aviso', 'El título para Google no dice «Granada». Ayuda mucho a salir en búsquedas de tu zona.', 'seo');
  if (!clave.test(`${c.portada.antetitulo || ''} ${c.portada.titulo}`)) add('aviso', 'El titular de la portada (o el texto pequeño de encima) no dice «Granada». Google da mucha importancia a ese titular.', 'portada');
  const sinAlt = c.trabajos.lista.filter(x => !x.oculto && !x.alt).map(x => x.nombre);
  if (sinAlt.length) add('aviso', `Describe la imagen de ${sinAlt.map(n => `«${n}»`).join(', ')}: Google lee esa descripción para entender la imagen.`, 'trabajos');
  const pesadas = c.trabajos.lista.filter(x => /\.(jpe?g|png)$/i.test(x.imagen)).map(x => x.nombre);
  if (pesadas.length) add('aviso', `La imagen de ${pesadas.map(n => `«${n}»`).join(', ')} no está en WebP, el formato que recomienda Google. Súbela desde el panel y se convierte sola.`, 'trabajos');
  const visibles = c.trabajos.lista.filter(x => !x.oculto);
  if (!visibles.length) add('aviso', 'No hay ningún trabajo visible.', 'trabajos');
  const usadas = new Set();
  for (const x of c.trabajos.lista) {
    const img = path.join(WEB, x.imagen); usadas.add(x.imagen);
    if (!fs.existsSync(img)) add('error', `No encuentro la imagen de «${x.nombre}».`, 'trabajos');
    else if (fs.statSync(img).size > 800 * 1024) add('aviso', `La imagen de «${x.nombre}» pesa ${Math.round(fs.statSync(img).size / 1024)} KB: hará la web más lenta. Súbela de nuevo desde el panel y se reducirá sola.`, 'trabajos');
    if (x.enlace && !/^https?:/i.test(x.enlace) && !fs.existsSync(path.join(WEB, x.enlace.replace(/#.*$/, '')))) add('error', `El enlace de «${x.nombre}» lleva a una página que no existe.`, 'trabajos');
  }
  const anclas = new Set(['inicio', 'dudas', 'contacto', ...(visibles.length ? ['trabajos'] : []), ...(c.servicios?.lista?.length ? ['servicios'] : []), ...(c.presupuesto.mostrar ? ['presupuesto'] : []), ...(c.proceso.pasos.length ? ['proceso'] : [])]);
  const textos = [c.portada.texto, c.trabajos.intro, c.servicios?.intro, ...(c.servicios?.lista || []).map(x => x.texto), c.presupuesto.intro, c.sobreMi.texto, c.contacto.texto, ...c.preguntas.map(p => p.respuesta), ...c.proceso.pasos.map(p => p.texto)].join(' ');
  for (const [, , url] of textos.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    if (url.startsWith('#') && !anclas.has(url.slice(1))) add('error', `Hay un enlace a «${url}», pero esa sección no está en la web.`, 'preguntas');
  }
  if (!fs.existsSync(path.join(WEB, 'img', 'compartir.jpg'))) add('aviso', 'Falta la imagen para compartir (img/compartir.jpg).', 'seo');
  if (!precios.extras?.length) add('aviso', 'La calculadora no tiene opciones para marcar.', 'precios');
  if (fs.existsSync(SUBIDAS)) {
    const sobran = recorrer(SUBIDAS, WEB).filter(f => !usadas.has(f.ruta) && !usadas.has(f.ruta.replace(/-640\.webp$/, '.webp')));
    if (sobran.length) add('aviso', `Hay ${sobran.length} imagen${sobran.length > 1 ? 'es subidas que no usas' : ' subida que no usas'}. Puedes borrarla${sobran.length > 1 ? 's' : ''} en «Imágenes».`, 'imagenes');
  }
  const todo = recorrer(WEB), peso = todo.reduce((s, f) => s + f.tamano, 0);
  add('info', `La web tiene ${todo.length} archivos y pesa ${(peso / 1048576).toFixed(1).replace('.', ',')} MB en total.`);
  if (!r.some(x => x.nivel === 'error')) add('ok', 'No hay errores: la web está lista para publicarse.');
  return r;
}

// Crea un ZIP con la carpeta portfolio-javi, listo para subir al alojamiento.
const TABLA = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = b => { let c = 0xffffffff; for (const x of b) c = TABLA[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function paquete() {
  fs.mkdirSync(PUBLICAR, { recursive: true });
  const ahora = new Date(), partes = [], central = [];
  const hora = (ahora.getHours() << 11) | (ahora.getMinutes() << 5) | (ahora.getSeconds() >> 1);
  const dia = ((ahora.getFullYear() - 1980) << 9) | ((ahora.getMonth() + 1) << 5) | ahora.getDate();
  let pos = 0;
  const archivos = recorrer(WEB);
  for (const f of archivos) {
    const datos = fs.readFileSync(path.join(WEB, f.ruta)), nombre = Buffer.from(f.ruta, 'utf8');
    const comprimido = zlib.deflateRawSync(datos, { level: 9 }), usar = comprimido.length < datos.length;
    const cuerpo = usar ? comprimido : datos, crc = crc32(datos);
    const cab = Buffer.alloc(30);
    cab.writeUInt32LE(0x04034b50, 0); cab.writeUInt16LE(20, 4); cab.writeUInt16LE(0x0800, 6); cab.writeUInt16LE(usar ? 8 : 0, 8);
    cab.writeUInt16LE(hora, 10); cab.writeUInt16LE(dia, 12); cab.writeUInt32LE(crc, 14); cab.writeUInt32LE(cuerpo.length, 18); cab.writeUInt32LE(datos.length, 22);
    cab.writeUInt16LE(nombre.length, 26); cab.writeUInt16LE(0, 28);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0); cen.writeUInt16LE(20, 4); cen.writeUInt16LE(20, 6); cen.writeUInt16LE(0x0800, 8); cen.writeUInt16LE(usar ? 8 : 0, 10);
    cen.writeUInt16LE(hora, 12); cen.writeUInt16LE(dia, 14); cen.writeUInt32LE(crc, 16); cen.writeUInt32LE(cuerpo.length, 20); cen.writeUInt32LE(datos.length, 24);
    cen.writeUInt16LE(nombre.length, 28); cen.writeUInt32LE(pos, 42);
    partes.push(cab, nombre, cuerpo); central.push(cen, nombre);
    pos += 30 + nombre.length + cuerpo.length;
  }
  const dir = Buffer.concat(central), fin = Buffer.alloc(22);
  fin.writeUInt32LE(0x06054b50, 0); fin.writeUInt16LE(archivos.length, 8); fin.writeUInt16LE(archivos.length, 10); fin.writeUInt32LE(dir.length, 12); fin.writeUInt32LE(pos, 16);
  const nombre = `portfolio-javi-${ahora.toISOString().slice(0, 10)}.zip`;
  fs.writeFileSync(path.join(PUBLICAR, nombre), Buffer.concat([...partes, dir, fin]));
  return { nombre, archivos: archivos.length, tamano: fs.statSync(path.join(PUBLICAR, nombre)).size };
}

const CARPETAS = { web: WEB, copias: COPIAS, publicar: PUBLICAR };
function abrirCarpeta(cual) {
  const dir = CARPETAS[cual];
  if (!dir) throw new Error('Carpeta desconocida.');
  fs.mkdirSync(dir, { recursive: true });
  if (process.platform === 'win32') execFile('explorer.exe', [dir]);
}

// Imagen subida desde el panel (ya reducida en el navegador). Se comprueba que de verdad es una imagen.
// Con «pequena», es la versión de 640 px de una imagen ya subida: se guarda como nombre-640.webp, a su lado.
function guardarImagen(datos, pista, pequena) {
  if (pequena) {
    const m = /^img\/subidas\/([\w-]+)\.webp$/.exec(pequena);
    if (!m || !fs.existsSync(path.join(WEB, pequena))) throw new Error('Imagen desconocida.');
    if (!(datos.subarray(0, 4).toString('latin1') === 'RIFF' && datos.subarray(8, 12).toString('latin1') === 'WEBP')) throw new Error('La versión pequeña tiene que ser WebP.');
    fs.writeFileSync(path.join(SUBIDAS, `${m[1]}-640.webp`), datos);
    return { ruta: `img/subidas/${m[1]}-640.webp`, tamano: datos.length };
  }
  const tipo = datos.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])) ? 'jpg'
    : datos.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47])) ? 'png'
    : datos.subarray(0, 4).toString('latin1') === 'RIFF' && datos.subarray(8, 12).toString('latin1') === 'WEBP' ? 'webp' : '';
  if (!tipo) throw new Error('Ese archivo no es una imagen JPG, PNG o WebP.');
  const base = String(pista || 'imagen').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\.[a-z0-9]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'imagen';
  fs.mkdirSync(SUBIDAS, { recursive: true });
  const nombre = `${base}-${Date.now().toString(36)}.${tipo}`;
  fs.writeFileSync(path.join(SUBIDAS, nombre), datos);
  return { ruta: `img/subidas/${nombre}`, tamano: datos.length };
}
function borrarImagen(ruta) {
  if (!/^img\/subidas\/[\w-]+\.(jpg|png|webp)$/.test(ruta)) throw new Error('Solo se pueden borrar imágenes subidas desde el panel.');
  const { contenido } = leerTodo();
  if (contenido.trabajos.lista.some(x => x.imagen === ruta)) throw new Error('Esa imagen la usa un trabajo. Cámbiala allí antes de borrarla.');
  fs.rmSync(path.join(WEB, ruta), { force: true });
  fs.rmSync(path.join(WEB, ruta.replace(/\.webp$/, '-640.webp')), { force: true });
}

// ---------- Servidor ----------
const json = (res, estado, datos) => { res.writeHead(estado, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); res.end(j(datos)); };
function cuerpo(req, max) {
  return new Promise((ok, mal) => {
    const trozos = []; let total = 0;
    req.on('data', t => { total += t.length; if (total > max) { mal(new Error('El archivo es demasiado grande.')); req.destroy(); } else trozos.push(t); });
    req.on('end', () => ok(Buffer.concat(trozos)));
    req.on('error', mal);
  });
}
function estatico(res, ruta) {
  let rel;
  try { rel = decodeURIComponent(ruta.slice('/web/'.length)) || 'index.html'; } catch { res.writeHead(400); return res.end(); }
  if (rel.endsWith('/')) rel += 'index.html';
  const archivo = path.join(WEB, path.normalize(rel));
  if (!archivo.startsWith(WEB + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(archivo, (e, datos) => {
    if (e) { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }); return res.end('No existe'); }
    res.writeHead(200, { 'content-type': TIPOS[path.extname(archivo).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(datos);
  });
}

const servidor = http.createServer(async (req, res) => {
  try {
    const host = req.headers.host || '';
    if (!/^(localhost|127\.0\.0\.1):\d+$/.test(host)) { res.writeHead(403); return res.end(); }
    const url = new URL(req.url, 'http://local'), ruta = url.pathname;

    if (req.method === 'POST') {
      // Solo se aceptan peticiones del propio panel.
      const origen = req.headers.origin, tipo = String(req.headers['content-type'] || '');
      if (origen && origen !== `http://${host}`) return json(res, 403, { error: 'Petición no permitida.' });
      if (ruta === '/api/imagen') {
        if (!/^image\/(jpeg|png|webp)$/.test(tipo)) return json(res, 415, { error: 'Sube una imagen JPG, PNG o WebP.' });
        return json(res, 200, guardarImagen(await cuerpo(req, 10 * 1048576), url.searchParams.get('nombre'), url.searchParams.get('pequena')));
      }
      if (!tipo.startsWith('application/json')) return json(res, 415, { error: 'Petición no permitida.' });
      const d = JSON.parse((await cuerpo(req, 500000)).toString('utf8') || '{}');
      if (ruta === '/api/previa') {
        // Vista previa de lo que aún no se ha guardado: la página con los datos dentro, sin escribir nada.
        let limpio;
        try { limpio = { contenido: limpiarContenido(d.contenido || {}), contacto: limpiarContacto(d.contacto), precios: limpiarPrecios(d.precios) }; }
        catch (e) { return json(res, 422, { error: e.message }); }
        const dentro = v => JSON.stringify(v).replace(/</g, '\\u003c');
        const html = generar(limpio.contenido, leerMolde(), limpio)
          // Con <base>, los enlaces «#seccion» saltarían a la web guardada: aquí solo desplazan la vista.
          .replace('<head>', `<head>\n<base href="/web/" target="_self"><style>html{scroll-behavior:auto!important}</style><script>document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();document.getElementById(a.getAttribute('href').slice(1))?.scrollIntoView({behavior:'smooth'})}})</script>`)
          .replace('<script src="contacto.js"></script>', () => `<script>window.CONTACTO=${dentro(limpio.contacto)}</script>`)
          .replace('<script src="precios.js"></script>', () => `<script>window.PRECIOS=${dentro(limpio.precios)}</script>`);
        res.writeHead(200, { 'content-type': TIPOS['.html'], 'cache-control': 'no-store' });
        return res.end(html);
      }
      if (ruta === '/api/guardar') {
        const limpio = { contenido: limpiarContenido(d.contenido || {}), contacto: limpiarContacto(d.contacto), precios: limpiarPrecios(d.precios) };
        const html = generar(limpio.contenido, leerMolde(), limpio);
        // Una copia por cada rato de trabajo: si la última es de hace menos de 5 minutos, no se repite.
        const ultima = copias()[0];
        if (!ultima || Date.now() - new Date(ultima.fecha).getTime() > 5 * 60000 || ultima.motivo !== 'Antes de guardar') copiar('Antes de guardar');
        escribir(ARCHIVO.contenido, JSON.stringify(limpio.contenido, null, 2) + '\n');
        escribir(ARCHIVO.contacto, textoContacto(limpio.contacto));
        escribir(ARCHIVO.precios, textoPrecios(limpio.precios));
        escribir(ARCHIVO.index, html);
        // robots.txt y sitemap.xml para Google (el mapa del sitio solo si hay dominio).
        const { robots, sitemap } = archivosGoogle(limpio.contenido);
        escribir(path.join(WEB, 'robots.txt'), robots);
        if (sitemap) escribir(path.join(WEB, 'sitemap.xml'), sitemap); else fs.rmSync(path.join(WEB, 'sitemap.xml'), { force: true });
        return json(res, 200, limpio);
      }
      if (ruta === '/api/copia') return json(res, 200, { id: copiar(texto(d.motivo, 80) || 'Copia hecha a mano') });
      if (ruta === '/api/restaurar') { restaurar(String(d.id || '')); return json(res, 200, leerTodo()); }
      if (ruta === '/api/paquete') return json(res, 200, paquete());
      if (ruta === '/api/abrir') { abrirCarpeta(d.cual); return json(res, 200, {}); }
      if (ruta === '/api/borrar-imagen') { borrarImagen(String(d.ruta || '')); return json(res, 200, { imagenes: imagenes() }); }
      return json(res, 404, { error: 'No existe.' });
    }
    if (req.method !== 'GET') { res.writeHead(405); return res.end(); }
    if (ruta === '/api/datos') return json(res, 200, leerTodo());
    if (ruta === '/api/imagenes') return json(res, 200, { imagenes: imagenes() });
    if (ruta === '/api/copias') return json(res, 200, { copias: copias() });
    if (ruta === '/api/comprobar') return json(res, 200, { resultado: comprobar() });
    if (ruta === '/') {
      res.writeHead(200, { 'content-type': TIPOS['.html'], 'cache-control': 'no-store' });
      return res.end(fs.readFileSync(path.join(__dirname, 'panel.html')));
    }
    if (ruta === '/web') { res.writeHead(302, { location: '/web/' }); return res.end(); }
    if (ruta.startsWith('/web/')) return estatico(res, ruta);
    res.writeHead(404); res.end();
  } catch (e) {
    json(res, 400, { error: e instanceof SyntaxError ? 'Los datos no han llegado bien. Recarga el panel.' : e.message });
  }
});

const abrir = () => { if (process.argv.includes('--abrir')) exec(`start "" http://localhost:${PUERTO}/`); };
servidor.on('error', e => {
  if (e.code === 'EADDRINUSE') { console.log('El panel ya estaba abierto. Lo abro en el navegador.'); abrir(); setTimeout(() => process.exit(0), 500); }
  else throw e;
});
servidor.listen(PUERTO, '127.0.0.1', () => {
  console.log(`Panel del portfolio: http://localhost:${PUERTO}\nDeja esta ventana abierta mientras lo uses. Para cerrarlo, cierra la ventana.`);
  abrir();
});
