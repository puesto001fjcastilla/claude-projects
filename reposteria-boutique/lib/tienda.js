/* Cálculo de precios y validación de pedidos en el servidor.
   El navegador solo manda qué quiere; el precio se calcula siempre aquí. */
const A = require('./almacen');

const r2 = n => Math.round(n * 100) / 100;

function precioProducto(p, tamanoId) {
  if (!p.tamanos) return { precio: p.precio, detalle: '' };
  const t = A.leer('ajustes').tamanos.find(x => x.id === tamanoId) || A.leer('ajustes').tamanos[0];
  return { precio: Math.round(p.precio * t.factor), detalle: t.nombre, tamano: t.id };
}

function precioMedida(sel = {}) {
  const c = A.leer('configurador');
  const uno = g => c[g].find(x => x.id === sel[g]);
  const b = uno('bizcocho'), r = uno('relleno'), cob = uno('cobertura'), t = uno('tamano');
  if (!b || !r || !cob || !t) return null;
  const extras = c.extras.filter(x => Array.isArray(sel.extras) && sel.extras.includes(x.id));
  const dieta = c.dietas.find(x => x.id === sel.dieta);
  const mensaje = String(sel.mensaje || '').slice(0, 40);
  const precio = t.precio + b.precio + r.precio + cob.precio + extras.reduce((s, x) => s + x.precio, 0) + (dieta ? dieta.precio : 0);
  const detalle = [t.nombre, `${b.nombre} con ${r.nombre.toLowerCase()}`, `cobertura ${cob.nombre.toLowerCase()}`,
    extras.map(x => x.nombre.toLowerCase()).join(', '), dieta && dieta.nombre.toLowerCase(), mensaje && `«${mensaje}»`].filter(Boolean).join(' · ');
  return { precio, detalle };
}

/* Convierte las líneas que manda el navegador en líneas con precio real */
function resolverLineas(lineas) {
  if (!Array.isArray(lineas) || !lineas.length || lineas.length > 50) return { error: 'La cesta está vacía.' };
  const prods = A.leer('productos'), salida = [];
  for (const l of lineas) {
    const cantidad = Math.min(50, Math.max(1, parseInt(l.cantidad, 10) || 1));
    if (l.tipo === 'medida') {
      const m = precioMedida(l.sel);
      if (!m) return { error: 'Hay una tarta a medida con opciones que ya no existen. Vuelve a configurarla.' };
      salida.push({ tipo: 'medida', nombre: 'Tarta a medida', detalle: m.detalle, precio: m.precio, cantidad, fresco: true });
    } else {
      const p = prods.find(x => x.id === l.id && x.activo);
      if (!p) return { error: 'Algún producto de tu cesta ya no está disponible.' };
      const pr = precioProducto(p, l.tamano);
      salida.push({ tipo: 'producto', id: p.id, nombre: p.nombre, detalle: pr.detalle, precio: pr.precio, cantidad, fresco: !!p.fresco });
    }
  }
  return { lineas: salida };
}

function totales(lineas, entrega) {
  const aj = A.leer('ajustes');
  const subtotal = r2(lineas.reduce((s, l) => s + l.precio * l.cantidad, 0));
  const envio = entrega === 'envio' && subtotal < aj.envioGratisDesde ? aj.envioPrecio : 0;
  return { subtotal, envio, total: r2(subtotal + envio) };
}

/* Primera fecha posible (AAAA-MM-DD) según la antelación y los días de cierre */
function fechaMinima(hayObrador) {
  const aj = A.leer('ajustes');
  const horas = hayObrador ? aj.antelacionObrador : aj.antelacionDespensa;
  const d = new Date();
  d.setDate(d.getDate() + Math.ceil(horas / 24));
  return iso(d);
}
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

function fechaValida(fecha, hayObrador) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha || '')) return 'Elige una fecha de entrega.';
  if (fecha < fechaMinima(hayObrador)) return 'Esa fecha es demasiado pronto para preparar tu pedido.';
  const aj = A.leer('ajustes');
  if ((aj.diasCerrado || []).includes(fecha)) return 'Ese día el obrador está cerrado. Elige otra fecha.';
  const max = new Date(); max.setMonth(max.getMonth() + 6);
  if (fecha > iso(max)) return 'Solo aceptamos pedidos con hasta 6 meses de antelación.';
  return null;
}

module.exports = { precioProducto, precioMedida, resolverLineas, totales, fechaMinima, fechaValida, r2 };
