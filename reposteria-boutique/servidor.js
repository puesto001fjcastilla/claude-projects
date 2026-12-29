/* Servidor de la web y del panel. Sin dependencias: solo Node.js (v18 o superior).
   Arrancar:  node servidor.js   →  http://localhost:4190  ·  panel en /admin  */
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const A = require('./lib/almacen');
const Auth = require('./lib/auth');
const T = require('./lib/tienda');
const V = require('./lib/vistas');
const Correo = require('./lib/correo');

A.iniciar();
Auth.iniciar();

const PUERTO = Number(process.env.PORT || 4190);
const PUBLICO = path.join(__dirname, 'public');
const SUBIDAS = path.join(PUBLICO, 'uploads');
fs.mkdirSync(SUBIDAS, { recursive: true });

const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.json': 'application/json' };
const CSP = "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'";

/* ---------- utilidades de respuesta ---------- */
function cabeceras(extra = {}) {
  return { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'same-origin', 'Content-Security-Policy': CSP, ...extra };
}
const html = (res, cuerpo, estado = 200) => { res.writeHead(estado, cabeceras({ 'Content-Type': TIPOS['.html'] })); res.end(cuerpo); };
const enviarJson = (res, datos, estado = 200, extra = {}) => { res.writeHead(estado, cabeceras({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra })); res.end(JSON.stringify(datos)); };
const error = (res, msg, estado = 400) => enviarJson(res, { error: msg }, estado);

function leerCuerpo(req, limite = 100 * 1024) {
  return new Promise((ok, mal) => {
    if (!/application\/json/.test(req.headers['content-type'] || '')) return mal({ estado: 415, msg: 'Formato no válido.' });
    let tam = 0; const trozos = [];
    req.on('data', c => { tam += c.length; if (tam > limite) { mal({ estado: 413, msg: 'Demasiado grande.' }); req.destroy(); } else trozos.push(c); });
    req.on('end', () => { try { ok(JSON.parse(Buffer.concat(trozos).toString('utf8') || '{}')); } catch { mal({ estado: 400, msg: 'Datos no válidos.' }); } });
    req.on('error', () => mal({ estado: 400, msg: 'Error de lectura.' }));
  });
}

const ipDe = req => req.socket.remoteAddress || '';
const urlPanel = () => (Correo.leer().urlWeb || `http://localhost:${PUERTO}`).replace(/\/+$/, '') + '/admin';

/* Límite simple de envíos públicos por IP (anti-spam) */
const envios = new Map();
function demasiados(ip, max = 15) {
  const ahora = Date.now(), r = (envios.get(ip) || []).filter(t => ahora - t < 10 * 60 * 1000);
  r.push(ahora); envios.set(ip, r);
  return r.length > max;
}

/* ---------- validación ---------- */
const txt = (v, max, min = 0) => { const s = String(v ?? '').trim().slice(0, max); return s.length >= min ? s : null; };
const num = (v, min, max) => { const n = Number(v); return Number.isFinite(n) && n >= min && n <= max ? Math.round(n * 100) / 100 : null; };
const emailOk = e => /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(e || '');
const lista = (v, maxItems, maxLen) => (Array.isArray(v) ? v : String(v || '').split(','))
  .map(x => String(x).trim().slice(0, maxLen)).filter(Boolean).slice(0, maxItems);
const rutaImagen = v => (v === '' || /^\/uploads\/[a-z0-9]{16,40}\.(jpg|png|webp)$/.test(v || '') ? v || '' : null);

function limpiarProducto(b, previo = {}) {
  const cats = A.leer('categorias').map(c => c.id);
  const p = {
    nombre: txt(b.nombre, 80, 1), cat: cats.includes(b.cat) ? b.cat : null, precio: num(b.precio, 0, 10000),
    desc: txt(b.desc, 300), descLarga: txt(b.descLarga, 3000),
    etiquetas: lista(b.etiquetas, 4, 30), alergenos: lista(b.alergenos, 14, 30),
    tamanos: !!b.tamanos, fresco: !!b.fresco, destacado: !!b.destacado, activo: b.activo !== false,
    imagen: rutaImagen(b.imagen)
  };
  if (p.nombre === null) return { error: 'El nombre es obligatorio.' };
  if (p.cat === null) return { error: 'Elige una categoría.' };
  if (p.precio === null) return { error: 'El precio no es válido.' };
  if (p.imagen === null) return { error: 'La imagen no es válida.' };
  return { ...previo, ...p, arte: previo.arte || ['tarta', {}] };
}

function limpiarServicio(b, previo = {}) {
  const artes = ['mesaDulce', 'globos', 'anillos', 'cupcakes', 'rodillo', 'empresa', 'tarta', 'macarons', 'galletas'];
  const s = {
    nombre: txt(b.nombre, 80, 1), desc: txt(b.desc, 400), desde: num(b.desde, 0, 100000),
    unidad: txt(b.unidad, 30), porPersona: !!b.porPersona, incluye: lista(b.incluye, 8, 80),
    arte: artes.includes(b.arte) ? b.arte : (previo.arte || 'tarta'), activo: b.activo !== false
  };
  if (s.nombre === null) return { error: 'El nombre es obligatorio.' };
  if (s.desde === null) return { error: 'El precio no es válido.' };
  return { ...previo, ...s };
}

function limpiarCategoria(b, previo = {}) {
  const c = { nombre: txt(b.nombre, 40, 1), desc: txt(b.desc, 200), orden: num(b.orden, 0, 999) ?? 99 };
  if (c.nombre === null) return { error: 'El nombre es obligatorio.' };
  return { ...previo, ...c };
}

function limpiarAjustes(b) {
  const a = A.leer('ajustes'), n = { ...a };
  const textos = { nombre: 40, subtitulo: 60, ciudad: 40, direccion: 120, telefono: 20, email: 120, instagram: 200, horario: 300, aviso: 200, portadaTitulo: 140, portadaTexto: 500, nosotrosTitulo: 100, nosotrosTexto: 4000 };
  for (const [k, max] of Object.entries(textos)) if (k in b) n[k] = txt(b[k], max) ?? a[k];
  if (!n.nombre) return { error: 'El nombre del negocio es obligatorio.' };
  if ('whatsapp' in b) n.whatsapp = String(b.whatsapp || '').replace(/\D/g, '').slice(0, 15);
  if (n.instagram && !/^https:\/\//.test(n.instagram)) return { error: 'El enlace de Instagram debe empezar por https://' };
  if (!emailOk(n.email)) return { error: 'El email no es válido.' };
  for (const [k, min, max] of [['envioPrecio', 0, 100], ['envioGratisDesde', 0, 10000], ['antelacionObrador', 0, 720], ['antelacionDespensa', 0, 720]])
    if (k in b) { const v = num(b[k], min, max); if (v === null) return { error: `Valor no válido en ${k}.` }; n[k] = v; }
  if ('pedidosAbiertos' in b) n.pedidosAbiertos = !!b.pedidosAbiertos;
  if ('franjas' in b) n.franjas = lista(b.franjas, 6, 40);
  if ('diasCerrado' in b) n.diasCerrado = lista(b.diasCerrado, 100, 10).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d));
  if ('tamanos' in b) {
    if (!Array.isArray(b.tamanos) || !b.tamanos.length) return { error: 'Tiene que haber al menos un tamaño de tarta.' };
    n.tamanos = b.tamanos.slice(0, 6).map((t, i) => ({ id: txt(t.id, 10) || String(i + 1), nombre: txt(t.nombre, 40) || 'Tamaño', factor: num(t.factor, 0.1, 20) || 1 }));
  }
  if ('faq' in b) n.faq = (Array.isArray(b.faq) ? b.faq : []).slice(0, 30).map(f => ({ p: txt(f.p, 200) || '', r: txt(f.r, 1500) || '' })).filter(f => f.p);
  return n;
}

function limpiarConfigurador(b) {
  const actual = A.leer('configurador'), n = {};
  for (const g of Object.keys(actual)) {
    const filas = Array.isArray(b[g]) ? b[g] : actual[g];
    if (!filas.length) return { error: `El grupo «${g}» no puede quedar vacío.` };
    n[g] = filas.slice(0, 20).map((o, i) => {
      const f = { id: (txt(o.id, 30) || A.slugify(o.nombre || 'opcion' + i)).replace(/[^a-z0-9-]/gi, ''), nombre: txt(o.nombre, 40) || 'Opción', precio: num(o.precio, 0, 5000) ?? 0 };
      if (o.color !== undefined) f.color = /^#[0-9a-f]{6}$/i.test(o.color) ? o.color : '#cccccc';
      if (o.topping !== undefined) f.topping = /^#[0-9a-f]{6}$/i.test(o.topping) ? o.topping : '#cccccc';
      if (o.pisos !== undefined) f.pisos = Math.min(3, Math.max(1, parseInt(o.pisos, 10) || 1));
      if (o.deco) f.deco = ['flores', 'fresas', 'oro', 'velas', 'frutos', 'chocolate'].includes(o.deco) ? o.deco : undefined;
      return f;
    });
    const ids = n[g].map(o => o.id);
    if (new Set(ids).size !== ids.length) return { error: `Hay opciones repetidas en «${g}».` };
  }
  return n;
}

/* ---------- API pública ---------- */
async function apiPublica(req, res, ruta) {
  if (req.method === 'GET' && ruta === '/api/catalogo') {
    const prods = A.leer('productos').filter(p => p.activo).map(({ id, slug, nombre, precio, tamanos, fresco, imagen, arte }) => ({ id, slug, nombre, precio, tamanos, fresco, imagen, arte }));
    return enviarJson(res, { productos: prods, tamanos: A.leer('ajustes').tamanos, configurador: A.leer('configurador') });
  }
  if (req.method !== 'POST') return error(res, 'No encontrado.', 404);
  if (demasiados(ipDe(req))) return error(res, 'Demasiados envíos seguidos. Espera unos minutos.', 429);
  const b = await leerCuerpo(req);
  if (b.web) return enviarJson(res, { ok: true }); // trampa para robots

  if (ruta === '/api/pedidos') {
    const aj = A.leer('ajustes');
    if (!aj.pedidosAbiertos) return error(res, 'Ahora mismo no aceptamos pedidos online. Llámanos y te atendemos.');
    const r = T.resolverLineas(b.lineas);
    if (r.error) return error(res, r.error);
    const entrega = b.entrega === 'envio' ? 'envio' : 'recogida';
    const hayObrador = r.lineas.some(l => l.fresco);
    const fErr = T.fechaValida(b.fecha, hayObrador);
    if (fErr) return error(res, fErr);
    const cliente = { nombre: txt(b.nombre, 80, 2), telefono: txt(b.telefono, 20, 6), email: txt(b.email, 120), direccion: entrega === 'envio' ? txt(b.direccion, 200, 5) : '' };
    if (!cliente.nombre || !cliente.telefono) return error(res, 'Revisa tu nombre y teléfono.');
    if (!emailOk(cliente.email)) return error(res, 'Revisa tu email.');
    if (entrega === 'envio' && !cliente.direccion) return error(res, 'Escribe la dirección de entrega.');
    if (!b.privacidad) return error(res, 'Tienes que aceptar la política de privacidad.');
    const pedidos = A.leer('pedidos'), anio = new Date().getFullYear();
    const sec = pedidos.filter(p => p.numero.startsWith(`A${anio}-`)).length + 1;
    const pedido = {
      id: A.nuevoId('o'), numero: `A${anio}-${String(sec).padStart(4, '0')}`, creado: new Date().toISOString(),
      cliente, entrega, fecha: b.fecha, franja: aj.franjas.includes(b.franja) ? b.franja : aj.franjas[0] || '',
      notas: txt(b.notas, 600) || '', lineas: r.lineas, ...T.totales(r.lineas, entrega), estado: 'nuevo', notasInternas: ''
    };
    A.guardar('pedidos', [pedido, ...pedidos]);
    Correo.avisarPedido(pedido, aj, urlPanel());
    const { cliente: c, notasInternas, id, ...publico } = pedido;
    return enviarJson(res, { ok: true, pedido: { ...publico, nombre: c.nombre, email: c.email } }, 201);
  }

  if (ruta === '/api/presupuestos') {
    const s = A.leer('servicios').find(x => x.id === b.servicio);
    const p = {
      id: A.nuevoId('b'), creado: new Date().toISOString(), servicio: s ? s.nombre : 'Otro',
      fecha: /^\d{4}-\d{2}-\d{2}$/.test(b.fecha || '') ? b.fecha : '', invitados: parseInt(b.invitados, 10) || 0,
      nombre: txt(b.nombre, 80, 2), telefono: txt(b.telefono, 20, 6), email: txt(b.email, 120), idea: txt(b.idea, 1500) || '',
      estado: 'nuevo', notas: ''
    };
    if (!p.nombre || !p.telefono || !emailOk(p.email)) return error(res, 'Revisa nombre, teléfono y email.');
    if (!b.privacidad) return error(res, 'Tienes que aceptar la política de privacidad.');
    A.guardar('presupuestos', [p, ...A.leer('presupuestos')]);
    Correo.avisarPresupuesto(p, A.leer('ajustes'), urlPanel());
    return enviarJson(res, { ok: true, mensaje: 'Recibido. Te mandamos el presupuesto en menos de 24 horas.' }, 201);
  }

  if (ruta === '/api/mensajes') {
    const m = { id: A.nuevoId('m'), creado: new Date().toISOString(), nombre: txt(b.nombre, 80, 2), telefono: txt(b.telefono, 20) || '', email: txt(b.email, 120), mensaje: txt(b.mensaje, 2000, 2), leido: false };
    if (!m.nombre || !emailOk(m.email) || !m.mensaje) return error(res, 'Revisa nombre, email y mensaje.');
    if (!b.privacidad) return error(res, 'Tienes que aceptar la política de privacidad.');
    A.guardar('mensajes', [m, ...A.leer('mensajes')]);
    Correo.avisarMensaje(m, A.leer('ajustes'), urlPanel());
    return enviarJson(res, { ok: true, mensaje: 'Gracias. Te respondemos en menos de 24 horas.' }, 201);
  }
  return error(res, 'No encontrado.', 404);
}

/* ---------- API del panel ---------- */
const COLECCIONES_LISTA = { productos: limpiarProducto, servicios: limpiarServicio, categorias: limpiarCategoria };
const ESTADOS = {
  pedidos: ['nuevo', 'confirmado', 'en preparación', 'listo', 'entregado', 'cancelado'],
  presupuestos: ['nuevo', 'contactado', 'aceptado', 'rechazado']
};

async function apiAdmin(req, res, ruta) {
  const m = req.method;
  if (m !== 'GET' && req.headers['x-admin'] !== '1') return error(res, 'Petición no permitida.', 403);

  if (ruta === '/api/admin/entrar' && m === 'POST') {
    const ip = ipDe(req);
    if (Auth.bloqueado(ip)) return error(res, 'Demasiados intentos. Prueba dentro de 15 minutos.', 429);
    const b = await leerCuerpo(req, 4096);
    if (!Auth.comprobar(b.usuario, b.clave)) { Auth.fallo(ip); return error(res, 'Usuario o contraseña incorrectos.', 401); }
    Auth.intentos.delete(ip);
    return enviarJson(res, { ok: true }, 200, { 'Set-Cookie': Auth.cookie(Auth.crearSesion(), Auth.DURACION / 1000) });
  }
  if (!Auth.valida(req)) return error(res, 'Tienes que iniciar sesión.', 401);

  if (ruta === '/api/admin/salir' && m === 'POST') { Auth.cerrar(req); return enviarJson(res, { ok: true }, 200, { 'Set-Cookie': Auth.cookie('', 0) }); }
  if (ruta === '/api/admin/yo') return enviarJson(res, { ok: true, nombre: A.leer('ajustes').nombre });

  if (ruta === '/api/admin/resumen') {
    const ped = A.leer('pedidos'), hoy = new Date().toISOString().slice(0, 10), mes = hoy.slice(0, 7);
    const validos = ped.filter(p => p.estado !== 'cancelado');
    return enviarJson(res, {
      pedidosNuevos: ped.filter(p => p.estado === 'nuevo').length,
      presupuestosNuevos: A.leer('presupuestos').filter(p => p.estado === 'nuevo').length,
      mensajesSinLeer: A.leer('mensajes').filter(x => !x.leido).length,
      ventasMes: T.r2(validos.filter(p => p.creado.startsWith(mes)).reduce((s, p) => s + p.total, 0)),
      pedidosMes: validos.filter(p => p.creado.startsWith(mes)).length,
      proximas: validos.filter(p => p.fecha >= hoy && p.estado !== 'entregado').sort((a, b) => a.fecha.localeCompare(b.fecha)).slice(0, 8),
      productosActivos: A.leer('productos').filter(p => p.activo).length
    });
  }

  let r = /^\/api\/admin\/datos\/(\w+)$/.exec(ruta);
  if (r && m === 'GET') {
    if (!['productos', 'servicios', 'categorias', 'configurador', 'ajustes', 'pedidos', 'presupuestos', 'mensajes'].includes(r[1])) return error(res, 'No encontrado.', 404);
    return enviarJson(res, A.leer(r[1]));
  }

  if (ruta === '/api/admin/pedidos.csv' && m === 'GET') {
    const c = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const filas = [['Número', 'Creado', 'Estado', 'Cliente', 'Teléfono', 'Email', 'Entrega', 'Fecha', 'Franja', 'Productos', 'Subtotal', 'Envío', 'Total']]
      .concat(A.leer('pedidos').map(p => [p.numero, p.creado.slice(0, 16).replace('T', ' '), p.estado, p.cliente.nombre, p.cliente.telefono, p.cliente.email, p.entrega, p.fecha, p.franja,
        p.lineas.map(l => `${l.cantidad}x ${l.nombre}${l.detalle ? ' (' + l.detalle + ')' : ''}`).join(' | '), p.subtotal, p.envio, p.total]));
    res.writeHead(200, cabeceras({ 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="pedidos.csv"' }));
    return res.end('\ufeff' + filas.map(f => f.map(c).join(';')).join('\r\n'));
  }

  // CRUD de productos, servicios y categorías
  r = /^\/api\/admin\/(productos|servicios|categorias)(?:\/([\w-]+))?$/.exec(ruta);
  if (r) {
    const [, col, id] = r, limpiar = COLECCIONES_LISTA[col], datos = A.leer(col);
    if (m === 'POST' && !id) {
      const b = await leerCuerpo(req);
      const nuevo = limpiar(b);
      if (nuevo.error) return error(res, nuevo.error);
      if (col === 'categorias') {
        nuevo.id = A.slugify(nuevo.nombre);
        if (datos.some(c => c.id === nuevo.id)) return error(res, 'Ya existe una categoría con ese nombre.');
      } else nuevo.id = A.nuevoId(col[0]);
      if (col === 'productos') nuevo.slug = A.slugUnico(A.slugify(nuevo.nombre), datos, nuevo.id);
      A.guardar(col, [...datos, nuevo]);
      return enviarJson(res, nuevo, 201);
    }
    const i = datos.findIndex(x => x.id === id);
    if (i < 0) return error(res, 'No encontrado.', 404);
    if (m === 'PUT') {
      const b = await leerCuerpo(req);
      const act = limpiar(b, datos[i]);
      if (act.error) return error(res, act.error);
      if (col === 'productos' && act.nombre !== datos[i].nombre) act.slug = A.slugUnico(A.slugify(act.nombre), datos, id);
      const copia = datos.slice(); copia[i] = act; A.guardar(col, copia);
      return enviarJson(res, act);
    }
    if (m === 'DELETE') {
      if (col === 'categorias' && A.leer('productos').some(p => p.cat === id)) return error(res, 'Esta categoría tiene productos. Muévelos a otra antes de borrarla.');
      if (col === 'productos' && datos[i].imagen) borrarImagen(datos[i].imagen);
      A.guardar(col, datos.filter(x => x.id !== id));
      return enviarJson(res, { ok: true });
    }
  }

  if (ruta === '/api/admin/ajustes' && m === 'PUT') {
    const n = limpiarAjustes(await leerCuerpo(req, 200 * 1024));
    if (n.error) return error(res, n.error);
    A.guardar('ajustes', n); return enviarJson(res, n);
  }
  if (ruta === '/api/admin/configurador' && m === 'PUT') {
    const n = limpiarConfigurador(await leerCuerpo(req));
    if (n.error) return error(res, n.error);
    A.guardar('configurador', n); return enviarJson(res, n);
  }

  // Estados de pedidos, presupuestos y mensajes
  r = /^\/api\/admin\/(pedidos|presupuestos|mensajes)\/([\w-]+)$/.exec(ruta);
  if (r) {
    const [, col, id] = r, datos = A.leer(col), i = datos.findIndex(x => x.id === id);
    if (i < 0) return error(res, 'No encontrado.', 404);
    if (m === 'PATCH') {
      const b = await leerCuerpo(req), x = { ...datos[i] };
      if (col === 'mensajes') x.leido = !!b.leido;
      else {
        if ('estado' in b) { if (!ESTADOS[col].includes(b.estado)) return error(res, 'Estado no válido.'); x.estado = b.estado; }
        const campo = col === 'pedidos' ? 'notasInternas' : 'notas';
        if (campo in b) x[campo] = txt(b[campo], 2000) || '';
      }
      const copia = datos.slice(); copia[i] = x; A.guardar(col, copia);
      return enviarJson(res, x);
    }
    if (m === 'DELETE') { A.guardar(col, datos.filter(x => x.id !== id)); return enviarJson(res, { ok: true }); }
  }

  if (ruta === '/api/admin/subir' && m === 'POST') {
    const b = await leerCuerpo(req, 8 * 1024 * 1024);
    const mm = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(b.datos || '');
    if (!mm) return error(res, 'Sube una imagen JPG, PNG o WebP.');
    const buf = Buffer.from(mm[2], 'base64');
    const firma = buf.subarray(0, 12).toString('hex');
    const tipo = firma.startsWith('ffd8ff') ? 'jpg' : firma.startsWith('89504e47') ? 'png' : (firma.startsWith('52494646') && firma.slice(16, 24) === '57454250') ? 'webp' : null;
    if (!tipo) return error(res, 'El archivo no es una imagen válida.');
    if (buf.length > 5 * 1024 * 1024) return error(res, 'La imagen pesa demasiado (máximo 5 MB).');
    const nombre = crypto.randomBytes(12).toString('hex') + '.' + tipo;
    fs.writeFileSync(path.join(SUBIDAS, nombre), buf);
    return enviarJson(res, { ruta: '/uploads/' + nombre }, 201);
  }

  if (ruta === '/api/admin/correo' && m === 'GET') return enviarJson(res, Correo.publico());
  if (ruta === '/api/admin/correo' && m === 'PUT') {
    const b = await leerCuerpo(req, 8192), c = Correo.leer();
    const host = txt(b.host, 120) || '';
    if (host && !/^[a-z0-9.-]+$/i.test(host)) return error(res, 'El servidor SMTP no es válido (ej.: smtp.gmail.com).');
    const puerto = parseInt(b.puerto, 10);
    if (!(puerto > 0 && puerto < 65536)) return error(res, 'El puerto no es válido.');
    if (!['ssl', 'starttls', 'ninguna'].includes(b.seguridad)) return error(res, 'Elige el tipo de seguridad.');
    const destino = txt(b.destino, 120) || '', remitente = txt(b.remitente, 120) || '';
    if (destino && !emailOk(destino)) return error(res, 'El email que recibe los avisos no es válido.');
    if (remitente && !emailOk(remitente)) return error(res, 'El email remitente no es válido.');
    const urlWeb = txt(b.urlWeb, 200) || '';
    if (urlWeb && !/^https?:\/\/[^\s]+$/.test(urlWeb)) return error(res, 'La dirección de la web debe empezar por https://');
    const n = {
      ...c, activo: !!b.activo, host, puerto, seguridad: b.seguridad, usuario: txt(b.usuario, 120) || '',
      remitente, destino, urlWeb, avisoPedidos: !!b.avisoPedidos, avisoPresupuestos: !!b.avisoPresupuestos,
      avisoMensajes: !!b.avisoMensajes, confirmarCliente: !!b.confirmarCliente
    };
    if (typeof b.clave === 'string' && b.clave) n.clave = b.clave.slice(0, 200); // vacía = mantener la guardada
    if (n.activo && (!n.host || !n.destino)) return error(res, 'Para activar los avisos rellena el servidor y el email que los recibe.');
    Correo.guardar(n);
    return enviarJson(res, Correo.publico());
  }
  if (ruta === '/api/admin/correo/prueba' && m === 'POST') {
    try { await Correo.prueba(A.leer('ajustes')); return enviarJson(res, { ok: true, ...Correo.publico() }); }
    catch (e) { return error(res, e.message); }
  }

  if (ruta === '/api/admin/clave' && m === 'POST') {
    const b = await leerCuerpo(req, 4096);
    if (!Auth.comprobar('admin', b.actual)) return error(res, 'La contraseña actual no es correcta.');
    if (typeof b.nueva !== 'string' || b.nueva.length < 10) return error(res, 'La nueva contraseña debe tener al menos 10 caracteres.');
    Auth.guardarClave(b.nueva);
    try { fs.unlinkSync(path.join(A.DIR, 'CLAVE-INICIAL.txt')); } catch { }
    return enviarJson(res, { ok: true });
  }
  return error(res, 'No encontrado.', 404);
}

function borrarImagen(ruta) {
  if (!rutaImagen(ruta)) return;
  if (A.leer('productos').filter(p => p.imagen === ruta).length > 1) return;
  try { fs.unlinkSync(path.join(PUBLICO, ruta)); } catch { }
}

/* ---------- archivos estáticos ---------- */
function estatico(req, res, ruta) {
  if (ruta === '/admin' || ruta === '/admin/') ruta = '/admin/index.html';
  const archivo = path.join(PUBLICO, path.normalize(ruta));
  if (!archivo.startsWith(PUBLICO + path.sep)) return false;
  let st; try { st = fs.statSync(archivo); } catch { return false; }
  if (!st.isFile()) return false;
  const ext = path.extname(archivo), extra = { 'Content-Type': TIPOS[ext] || 'application/octet-stream' };
  extra['Cache-Control'] = ruta.startsWith('/uploads/') ? 'public, max-age=31536000, immutable' : 'no-cache';
  if (ruta.startsWith('/admin')) extra['X-Robots-Tag'] = 'noindex';
  res.writeHead(200, cabeceras(extra));
  fs.createReadStream(archivo).pipe(res);
  return true;
}

/* ---------- rutas ---------- */
const PAGINAS = {
  '/': V.inicio, '/tartas-a-medida': V.aMedida, '/celebraciones': V.celebraciones, '/nosotros': V.nosotros,
  '/contacto': V.contacto, '/cesta': V.cesta, '/preguntas-frecuentes': V.faq
};

http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    let ruta = decodeURIComponent(url.pathname);
    if (ruta.length > 1 && ruta.endsWith('/') && ruta !== '/admin/') ruta = ruta.slice(0, -1);

    if (ruta.startsWith('/api/admin/')) return await apiAdmin(req, res, ruta);
    if (ruta.startsWith('/api/')) return await apiPublica(req, res, ruta);
    if (req.method !== 'GET' && req.method !== 'HEAD') return error(res, 'Método no permitido.', 405);

    if (PAGINAS[ruta]) return html(res, PAGINAS[ruta]());
    if (ruta === '/tienda') return html(res, V.tienda(url.searchParams));
    if (V.LEGALES[ruta.slice(1)]) return html(res, V.legal(ruta.slice(1)));
    const mp = /^\/producto\/([a-z0-9-]+)$/.exec(ruta);
    if (mp) {
      const p = A.leer('productos').find(x => x.slug === mp[1] && x.activo);
      return p ? html(res, V.producto(p)) : html(res, V.noEncontrada(), 404);
    }
    if (estatico(req, res, ruta)) return;
    html(res, V.noEncontrada(), 404);
  } catch (e) {
    if (e && e.estado) return error(res, e.msg, e.estado);
    console.error(e);
    if (!res.headersSent) error(res, 'Error del servidor.', 500);
  }
}).listen(PUERTO, () => console.log(`Almíbar en http://localhost:${PUERTO}  ·  panel en http://localhost:${PUERTO}/admin`));
