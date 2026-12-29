/* Acceso al panel: contraseña con scrypt, sesiones en memoria con cookie HttpOnly. */
const crypto = require('crypto'), fs = require('fs'), path = require('path');
const { DIR } = require('./almacen');

const ARCHIVO = path.join(DIR, 'admin.json');
const sesiones = new Map();          // token -> caduca (ms)
const intentos = new Map();          // ip -> { n, hasta }
const DURACION = 8 * 60 * 60 * 1000; // 8 horas

const hash = (clave, sal) => crypto.scryptSync(clave, sal, 64).toString('hex');

function iniciar() {
  if (fs.existsSync(ARCHIVO)) return;
  const clave = crypto.randomBytes(9).toString('base64url');
  guardarClave(clave);
  fs.writeFileSync(path.join(DIR, 'CLAVE-INICIAL.txt'),
    `Usuario: admin\nContraseña inicial: ${clave}\n\nCámbiala en el panel (Ajustes > Cuenta) y borra este archivo.\n`);
  console.log('Panel: se ha creado una contraseña inicial en datos/CLAVE-INICIAL.txt');
}

function guardarClave(clave) {
  const sal = crypto.randomBytes(16).toString('hex');
  fs.writeFileSync(ARCHIVO, JSON.stringify({ usuario: 'admin', sal, hash: hash(clave, sal) }, null, 2));
}

function comprobar(usuario, clave) {
  const a = JSON.parse(fs.readFileSync(ARCHIVO, 'utf8'));
  if (typeof clave !== 'string' || usuario !== a.usuario) return false;
  const h = Buffer.from(hash(clave, a.sal), 'hex');
  return crypto.timingSafeEqual(h, Buffer.from(a.hash, 'hex'));
}

function bloqueado(ip) {
  const r = intentos.get(ip);
  return r && r.n >= 5 && r.hasta > Date.now();
}
function fallo(ip) {
  const r = intentos.get(ip);
  if (!r || r.hasta < Date.now()) intentos.set(ip, { n: 1, hasta: Date.now() + 15 * 60 * 1000 });
  else r.n++;
}

function crearSesion() {
  const t = crypto.randomBytes(32).toString('hex');
  sesiones.set(t, Date.now() + DURACION);
  return t;
}

function tokenDe(req) {
  const m = /(?:^|;\s*)adm=([a-f0-9]{64})/.exec(req.headers.cookie || '');
  return m ? m[1] : null;
}

function valida(req) {
  const t = tokenDe(req), exp = t && sesiones.get(t);
  if (!exp) return false;
  if (exp < Date.now()) { sesiones.delete(t); return false; }
  sesiones.set(t, Date.now() + DURACION);
  return true;
}

function cerrar(req) { const t = tokenDe(req); if (t) sesiones.delete(t); }

const cookie = (t, maxAge) => `adm=${t}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${maxAge}`;

module.exports = { iniciar, comprobar, guardarClave, bloqueado, fallo, intentos, crearSesion, valida, cerrar, cookie, DURACION };
