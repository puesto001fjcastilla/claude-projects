/* Guarda los datos en archivos JSON dentro de /datos.
   Escritura atómica (archivo temporal + renombrar) para no corromperlos. */
const fs = require('fs'), path = require('path');
const semilla = require('./semilla');

const DIR = path.join(__dirname, '..', 'datos');
const COLECCIONES = Object.keys(semilla);
const cache = {};

const slugify = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'producto';

function iniciar() {
  fs.mkdirSync(DIR, { recursive: true });
  for (const c of COLECCIONES) {
    const f = path.join(DIR, c + '.json');
    if (!fs.existsSync(f)) {
      let datos = JSON.parse(JSON.stringify(semilla[c]));
      if (c === 'productos') datos = datos.map(p => ({ ...p, slug: slugUnico(slugify(p.nombre), datos, p.id) }));
      escribir(c, datos);
    }
    cache[c] = JSON.parse(fs.readFileSync(f, 'utf8'));
  }
}

function escribir(c, datos) {
  const f = path.join(DIR, c + '.json'), tmp = f + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(datos, null, 2));
  fs.renameSync(tmp, f);
  cache[c] = datos;
}

const leer = c => cache[c];
const guardar = (c, datos) => escribir(c, datos);

function slugUnico(base, lista, idPropio) {
  let s = base, i = 2;
  while (lista.some(p => p.slug === s && p.id !== idPropio)) s = `${base}-${i++}`;
  return s;
}

const nuevoId = prefijo => prefijo + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

module.exports = { iniciar, leer, guardar, slugify, slugUnico, nuevoId, DIR };
