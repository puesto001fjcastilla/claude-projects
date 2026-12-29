/* Avisos por email mediante SMTP (sin dependencias).
   Configuración en datos/correo.json, editable desde el panel (Avisos por email). */
const net = require('net'), tls = require('tls'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const { DIR } = require('./almacen');

const ARCHIVO = path.join(DIR, 'correo.json');
const BASE = {
  activo: false, host: '', puerto: 465, seguridad: 'ssl', usuario: '', clave: '',
  remitente: '', destino: '', avisoPedidos: true, avisoPresupuestos: true, avisoMensajes: true,
  confirmarCliente: false, urlWeb: '', ultimo: null
};

function leer() {
  try { return { ...BASE, ...JSON.parse(fs.readFileSync(ARCHIVO, 'utf8')) }; } catch { return { ...BASE }; }
}
function guardar(c) {
  const tmp = ARCHIVO + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(c, null, 2));
  fs.renameSync(tmp, ARCHIVO);
}
function publico() { const { clave, ...resto } = leer(); return { ...resto, claveGuardada: !!clave }; }
function anotar(ok, detalle) { const c = leer(); c.ultimo = { fecha: new Date().toISOString(), ok, detalle: String(detalle).slice(0, 300) }; guardar(c); }

/* ---------- Cliente SMTP ---------- */
const limpio = s => String(s ?? '').replace(/[\r\n]+/g, ' ').trim();
const cabecera = s => /^[\x20-\x7e]*$/.test(s) ? s : `=?UTF-8?B?${Buffer.from(s, 'utf8').toString('base64')}?=`;
const direccion = s => { const m = /<([^<>\s]+@[^<>\s]+)>/.exec(s); return limpio(m ? m[1] : s); };

function smtp(conf, { para, asunto, texto, responderA }) {
  return new Promise((ok, mal) => {
    let socket, buffer = '', espera = null, terminado = false;
    const fin = (err, res) => { if (terminado) return; terminado = true; clearTimeout(reloj); try { socket.end(); } catch { } err ? mal(err) : ok(res); };
    const reloj = setTimeout(() => fin(new Error('El servidor de correo no responde (tiempo agotado).')), 20000);

    const alRecibir = d => {
      buffer += d.toString('utf8');
      if (!espera) return; // se procesa cuando se pida la siguiente respuesta
      const lineas = buffer.split('\r\n');
      for (let i = 0; i < lineas.length - 1; i++) {
        if (/^\d{3} /.test(lineas[i]) || /^\d{3}$/.test(lineas[i])) {
          const respuesta = lineas.slice(0, i + 1).join('\n');
          buffer = lineas.slice(i + 1).join('\r\n');
          const e = espera; espera = null;
          if (e) e(respuesta);
          return;
        }
      }
    };
    const enganchar = s => {
      s.on('data', alRecibir);
      s.on('error', e => fin(new Error(
        ['ECONNREFUSED', 'ENOTFOUND', 'EAI_AGAIN', 'ETIMEDOUT'].includes(e.code) ? `No se puede conectar con ${conf.host}:${conf.puerto}. Revisa el servidor y el puerto.`
          : /certificate|SSL|TLS|wrong version/i.test(e.message) ? 'Fallo de seguridad al conectar. Prueba a cambiar entre SSL (465) y STARTTLS (587).'
            : 'Error de conexión: ' + e.message)));
    };
    const leerResp = () => new Promise(r => { espera = r; if (buffer.includes('\r\n')) alRecibir(''); });
    async function paso(cmd, codigos, oculto) {
      if (cmd !== null) socket.write(cmd + '\r\n');
      const r = await leerResp();
      const cod = parseInt(r.slice(0, 3), 10);
      if (!codigos.includes(cod)) throw new Error(`El servidor de correo rechazó «${oculto || cmd || 'conexión'}»: ${r.split('\n').pop()}`);
      return r;
    }

    const host = limpio(conf.host), puerto = Number(conf.puerto) || 465;
    const de = direccion(conf.remitente || conf.usuario), destinos = (Array.isArray(para) ? para : [para]).map(direccion).filter(Boolean);
    if (!host || !de || !destinos.length) return fin(new Error('Falta el servidor, el remitente o el destinatario.'));

    async function conversar() {
      await paso(null, [220]);
      const nombre = 'almibar.local';
      let ehlo = await paso('EHLO ' + nombre, [250]);
      if (conf.seguridad === 'starttls') {
        if (!/STARTTLS/i.test(ehlo)) throw new Error('El servidor no admite STARTTLS. Prueba con SSL en el puerto 465.');
        await paso('STARTTLS', [220]);
        socket.removeAllListeners('data');
        socket = tls.connect({ socket, servername: host });
        enganchar(socket);
        await new Promise((r, j) => { socket.once('secureConnect', r); socket.once('error', j); });
        ehlo = await paso('EHLO ' + nombre, [250]);
      }
      if (conf.usuario) {
        await paso('AUTH LOGIN', [334]);
        await paso(Buffer.from(conf.usuario).toString('base64'), [334], 'usuario');
        await paso(Buffer.from(conf.clave || '').toString('base64'), [235], 'contraseña (revisa usuario y contraseña de aplicación)');
      }
      await paso(`MAIL FROM:<${de}>`, [250]);
      for (const d of destinos) await paso(`RCPT TO:<${d}>`, [250, 251]);
      await paso('DATA', [354]);
      const nombreRem = limpio(conf.nombreRemitente || '');
      const cuerpo = Buffer.from(String(texto).replace(/\r?\n/g, '\r\n'), 'utf8').toString('base64').replace(/.{76}/g, '$&\r\n');
      const msg = [
        `From: ${nombreRem ? cabecera(nombreRem) + ' ' : ''}<${de}>`,
        `To: ${destinos.map(d => `<${d}>`).join(', ')}`,
        responderA ? `Reply-To: <${direccion(responderA)}>` : null,
        `Subject: ${cabecera(limpio(asunto))}`,
        `Date: ${new Date().toUTCString().replace('GMT', '+0000')}`,
        `Message-ID: <${crypto.randomBytes(12).toString('hex')}@${de.split('@')[1]}>`,
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=utf-8',
        'Content-Transfer-Encoding: base64',
        '', cuerpo, '.'
      ].filter(x => x !== null).join('\r\n');
      await paso(msg, [250], 'mensaje');
      socket.write('QUIT\r\n');
      fin(null, true);
    }

    socket = conf.seguridad === 'ssl'
      ? tls.connect({ host, port: puerto, servername: host })
      : net.connect({ host, port: puerto });
    enganchar(socket);
    conversar().catch(e => fin(e));
  });
}

/* ---------- Avisos ---------- */
const euro = n => n.toFixed(2).replace('.', ',') + ' €';
const fechaLarga = iso => new Date(iso + 'T12:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

async function enviar(datos) {
  const c = leer();
  if (!c.activo) return;
  try { await smtp({ ...c, nombreRemitente: datos.nombreRemitente }, datos); anotar(true, `Enviado: ${datos.asunto}`); }
  catch (e) { anotar(false, e.message); console.error('Email no enviado:', e.message); }
}

function lineasPedido(p) {
  return p.lineas.map(l => `  ${l.cantidad} x ${l.nombre}${l.detalle ? ` (${l.detalle})` : ''}  ·  ${euro(l.precio * l.cantidad)}`).join('\n');
}

function avisarPedido(p, aj, urlPanel) {
  const c = leer();
  if (!c.activo) return;
  if (c.avisoPedidos && c.destino) enviar({
    para: c.destino, responderA: p.cliente.email, nombreRemitente: `${aj.nombre} web`,
    asunto: `Nuevo pedido ${p.numero} · ${p.cliente.nombre} · ${euro(p.total)}`,
    texto: `Nuevo pedido en la web.

Pedido: ${p.numero}
Entrega: ${p.entrega === 'envio' ? 'ENVÍO A DOMICILIO' : 'RECOGIDA EN TIENDA'}
Día: ${fechaLarga(p.fecha)} · ${p.franja}
${p.cliente.direccion ? `Dirección: ${p.cliente.direccion}\n` : ''}
Cliente: ${p.cliente.nombre}
Teléfono: ${p.cliente.telefono}
Email: ${p.cliente.email}
${p.notas ? `Notas: ${p.notas}\n` : ''}
Productos:
${lineasPedido(p)}

Subtotal: ${euro(p.subtotal)}
Entrega: ${p.envio ? euro(p.envio) : 'gratis'}
TOTAL: ${euro(p.total)}

Ver y gestionar el pedido: ${urlPanel}#pedido/${p.id}
(Si respondes a este email, le contestas directamente al cliente.)`
  });
  if (c.confirmarCliente) enviar({
    para: p.cliente.email, responderA: aj.email, nombreRemitente: aj.nombre,
    asunto: `Hemos recibido tu pedido ${p.numero} · ${aj.nombre}`,
    texto: `Hola, ${p.cliente.nombre.split(' ')[0]}:

Gracias por tu pedido. Lo hemos recibido y te escribiremos para confirmarlo.

Pedido: ${p.numero}
${p.entrega === 'envio' ? `Te lo llevamos a: ${p.cliente.direccion}` : `Recogida en tienda: ${aj.direccion}`}
Día: ${fechaLarga(p.fecha)} · ${p.franja}

${lineasPedido(p)}

Entrega: ${p.envio ? euro(p.envio) : 'gratis'}
Total: ${euro(p.total)}

Se paga al recoger o al recibirlo (efectivo, tarjeta o Bizum).
Si necesitas cambiar algo, responde a este email o llámanos al ${aj.telefono}.

${aj.nombre}
${aj.direccion}`
  });
}

function avisarPresupuesto(p, aj, urlPanel) {
  const c = leer();
  if (!c.activo || !c.avisoPresupuestos || !c.destino) return;
  enviar({
    para: c.destino, responderA: p.email, nombreRemitente: `${aj.nombre} web`,
    asunto: `Presupuesto: ${p.servicio} · ${p.nombre}`,
    texto: `Nueva solicitud de presupuesto.

Servicio: ${p.servicio}
Fecha del evento: ${p.fecha ? fechaLarga(p.fecha) : '—'}
Invitados: ${p.invitados}

Nombre: ${p.nombre}
Teléfono: ${p.telefono}
Email: ${p.email}

Idea:
${p.idea || '—'}

Gestionar: ${urlPanel}#presupuestos`
  });
}

function avisarMensaje(m, aj, urlPanel) {
  const c = leer();
  if (!c.activo || !c.avisoMensajes || !c.destino) return;
  enviar({
    para: c.destino, responderA: m.email, nombreRemitente: `${aj.nombre} web`,
    asunto: `Mensaje de ${m.nombre} desde la web`,
    texto: `${m.mensaje}

—
${m.nombre} · ${m.email}${m.telefono ? ' · ' + m.telefono : ''}
Ver en el panel: ${urlPanel}#mensajes`
  });
}

async function prueba(aj) {
  const c = leer();
  if (!c.host || !c.destino) throw new Error('Rellena el servidor y el email que recibe los avisos, y guarda.');
  try {
    await smtp({ ...c, nombreRemitente: `${aj.nombre} web` }, {
      para: c.destino, asunto: `Prueba de avisos · ${aj.nombre}`,
      texto: `Si lees esto, los avisos por email de la web funcionan.\n\nEnviado el ${new Date().toLocaleString('es-ES')}.`
    });
    anotar(true, 'Email de prueba enviado');
  } catch (e) { anotar(false, e.message); throw e; }
}

module.exports = { leer, guardar, publico, avisarPedido, avisarPresupuesto, avisarMensaje, prueba };
