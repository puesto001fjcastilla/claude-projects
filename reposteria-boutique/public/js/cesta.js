(async () => {
  const CONF = JSON.parse(document.getElementById('datosCesta').textContent);
  const caja = document.getElementById('cesta');
  let cat;
  try { cat = await (await fetch('/api/catalogo')).json(); }
  catch { caja.innerHTML = '<p>No se ha podido cargar la cesta. Recarga la página.</p>'; return; }

  const prod = id => cat.productos.find(p => p.id === id);
  const C = cat.configurador;

  /* Precio y descripción de cada línea (orientativo: el servidor recalcula al confirmar) */
  function info(l) {
    if (l.tipo === 'medida') {
      const s = l.sel || {}, g = (k, id) => C[k].find(o => o.id === id);
      const b = g('bizcocho', s.bizcocho), r = g('relleno', s.relleno), c = g('cobertura', s.cobertura), t = g('tamano', s.tamano);
      if (!b || !r || !c || !t) return null;
      const ex = C.extras.filter(x => (s.extras || []).includes(x.id)), d = C.dietas.find(x => x.id === s.dieta);
      return {
        nombre: 'Tarta a medida', fresco: true,
        detalle: [t.nombre, `${b.nombre} con ${r.nombre.toLowerCase()}`, `cobertura ${c.nombre.toLowerCase()}`, ex.map(x => x.nombre.toLowerCase()).join(', '), d && d.nombre.toLowerCase(), s.mensaje && `«${s.mensaje}»`].filter(Boolean).join(' · '),
        precio: t.precio + b.precio + r.precio + c.precio + ex.reduce((a, x) => a + x.precio, 0) + (d ? d.precio : 0),
        imagen: Arte.tarta({ pisos: t.pisos, cobertura: c.color, topping: c.topping, crema: r.color, deco: (ex.find(x => x.deco) || {}).deco || 'ninguna', goteado: (s.extras || []).includes('goteo') })
      };
    }
    const p = prod(l.id); if (!p) return null;
    let precio = p.precio, detalle = '';
    if (p.tamanos) { const t = cat.tamanos.find(x => x.id === l.tamano) || cat.tamanos[0]; precio = Math.round(p.precio * t.factor); detalle = t.nombre; }
    const [fn, op] = p.arte || ['tarta', {}];
    return { nombre: p.nombre, detalle, precio, fresco: p.fresco, slug: p.slug, foto: p.imagen, imagen: (Arte[fn] || Arte.tarta)(op || {}) };
  }

  // Quita de la cesta lo que ya no existe
  let lineas = Cesta.leer();
  const validas = lineas.filter(l => info(l));
  if (validas.length !== lineas.length) { Cesta.guardar(validas); lineas = validas; avisar('Hemos quitado de tu cesta productos que ya no están disponibles.'); }

  const estado = { entrega: 'recogida' };

  function pintar() {
    lineas = Cesta.leer();
    if (!lineas.length) {
      caja.innerHTML = `<div class="hecho"><p class="entradilla">Tu cesta está vacía.</p><div class="acciones"><a class="boton" href="/tienda">Ir a la tienda</a><a class="enlace" href="/tartas-a-medida">Diseñar una tarta</a></div></div>`;
      return;
    }
    const filas = lineas.map(l => ({ l, i: info(l) }));
    const subtotal = filas.reduce((s, f) => s + f.i.precio * f.l.cantidad, 0);
    const envio = estado.entrega === 'envio' && subtotal < CONF.envioGratisDesde ? CONF.envioPrecio : 0;
    const fresco = filas.some(f => f.i.fresco);
    const min = fresco ? CONF.minObrador : CONF.minDespensa;
    const faltan = CONF.envioGratisDesde - subtotal;

    caja.innerHTML = `
      <div>
        <div class="cesta__lineas">${filas.map(({ l, i }) => `
          <div class="lin">
            <div class="lin__img">${i.foto ? `<img src="${escapar(i.foto)}" alt="">` : `<div class="estampa">${i.imagen}</div>`}</div>
            <div>
              <h3>${i.slug ? `<a href="/producto/${escapar(i.slug)}">${escapar(i.nombre)}</a>` : escapar(i.nombre)}</h3>
              ${i.detalle ? `<p class="lin__det">${escapar(i.detalle)}</p>` : ''}
              <div class="lin__fila">
                <span class="cantidad cantidad--peq"><button type="button" data-acc="menos" data-k="${l.clave}" aria-label="Uno menos">−</button><input value="${l.cantidad}" readonly aria-label="Cantidad"><button type="button" data-acc="mas" data-k="${l.clave}" aria-label="Uno más">+</button></span>
                <button class="lin__quitar" type="button" data-acc="quitar" data-k="${l.clave}">Quitar</button>
              </div>
            </div>
            <span class="lin__precio">${euro(i.precio * l.cantidad)}</span>
          </div>`).join('')}
        </div>
        <p class="nota" style="margin-top:1rem">${fresco ? `Tu pedido lleva productos de obrador: la primera fecha disponible es el ${fechaBonita(min)}.` : 'Pedido de despensa: listo en 24 horas.'}</p>
        <p style="margin-top:2rem"><a class="enlace" href="/tienda">Seguir comprando</a></p>
      </div>
      <aside class="caja">
        <h2>Datos del pedido</h2>
        ${CONF.abiertos ? '' : '<p class="formulario__estado mal">Ahora mismo no aceptamos pedidos online. Llámanos y te atendemos.</p>'}
        <form class="formulario" id="pedido" novalidate>
          <fieldset class="entregas"><legend>Entrega</legend>
            <label><input type="radio" name="entrega" value="recogida"${estado.entrega === 'recogida' ? ' checked' : ''}><span>Recogida en tienda<small>Gratis</small></span></label>
            <label><input type="radio" name="entrega" value="envio"${estado.entrega === 'envio' ? ' checked' : ''}><span>Envío a domicilio<small>${escapar(CONF.ciudad)} y área · ${euro(CONF.envioPrecio)}, gratis desde ${euro(CONF.envioGratisDesde)}</small></span></label>
          </fieldset>
          <div class="dos">
            <label class="campo">Fecha <input type="date" name="fecha" min="${min}" value="${estado.fecha && estado.fecha >= min ? estado.fecha : ''}" required></label>
            <label class="campo">Hora <select name="franja">${CONF.franjas.map(fr => `<option${estado.franja === fr ? ' selected' : ''}>${escapar(fr)}</option>`).join('')}</select></label>
          </div>
          <label class="campo">Nombre y apellidos <input name="nombre" required maxlength="80" autocomplete="name" value="${escapar(estado.nombre)}"></label>
          <div class="dos">
            <label class="campo">Teléfono <input name="telefono" type="tel" required maxlength="20" autocomplete="tel" value="${escapar(estado.telefono)}"></label>
            <label class="campo">Email <input name="email" type="email" required maxlength="120" autocomplete="email" value="${escapar(estado.email)}"></label>
          </div>
          ${estado.entrega === 'envio' ? `<label class="campo">Dirección de entrega <input name="direccion" required maxlength="200" autocomplete="street-address" value="${escapar(estado.direccion)}"></label>` : ''}
          <label class="campo">Notas <textarea name="notas" rows="2" maxlength="600" placeholder="Alergias, dedicatoria, timbre…">${escapar(estado.notas)}</textarea></label>
          <div class="totales">
            <div><span>Subtotal</span><span>${euro(subtotal)}</span></div>
            <div><span>Entrega</span><span>${envio ? euro(envio) : 'Gratis'}</span></div>
            ${estado.entrega === 'envio' && faltan > 0 ? `<p class="nota">Te faltan ${euro(Math.round(faltan * 100) / 100)} para el envío gratis.</p>` : ''}
            <div class="totales__total"><span>Total</span><span>${euro(Math.round((subtotal + envio) * 100) / 100)}</span></div>
          </div>
          <label class="casilla"><input type="checkbox" name="privacidad" required> Acepto las <a href="/condiciones" target="_blank">condiciones</a> y la <a href="/privacidad" target="_blank">privacidad</a></label>
          <button class="boton boton--ancho" type="submit"${CONF.abiertos ? '' : ' disabled'}>Hacer el pedido</button>
          <p class="nota">Pagas al recoger o al recibirlo: efectivo, tarjeta o Bizum.</p>
          <p class="formulario__estado" role="status"></p>
        </form>
      </aside>`;
  }

  function fechaBonita(iso) {
    return new Date(iso + 'T12:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
  }

  function recordar() {
    const f = document.getElementById('pedido'); if (!f) return;
    for (const k of ['fecha', 'franja', 'nombre', 'telefono', 'email', 'direccion', 'notas']) if (f[k]) estado[k] = f[k].value;
  }

  caja.addEventListener('click', e => {
    const b = e.target.closest('[data-acc]'); if (!b) return;
    recordar();
    const c = Cesta.leer(), l = c.find(x => x.clave === b.dataset.k); if (!l) return;
    if (b.dataset.acc === 'mas') l.cantidad = Math.min(50, l.cantidad + 1);
    if (b.dataset.acc === 'menos') l.cantidad = Math.max(1, l.cantidad - 1);
    Cesta.guardar(b.dataset.acc === 'quitar' ? c.filter(x => x !== l) : c);
    pintar();
  });

  caja.addEventListener('change', e => {
    if (e.target.name === 'entrega') { recordar(); estado.entrega = e.target.value; pintar(); }
    if (e.target.name === 'fecha' && CONF.cerrado.includes(e.target.value)) {
      e.target.setCustomValidity('Ese día el obrador está cerrado.'); e.target.reportValidity();
    } else if (e.target.name === 'fecha') e.target.setCustomValidity('');
  });

  caja.addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target, st = f.querySelector('.formulario__estado'), btn = f.querySelector('[type=submit]');
    if (!f.reportValidity()) return;
    const d = Object.fromEntries(new FormData(f));
    d.privacidad = !!d.privacidad;
    d.lineas = Cesta.leer().map(({ tipo, id, tamano, sel, cantidad }) => ({ tipo, id, tamano, sel, cantidad }));
    btn.disabled = true; st.className = 'formulario__estado'; st.textContent = 'Enviando pedido…';
    try {
      const { pedido: p } = await enviarJSON('/api/pedidos', d);
      Cesta.guardar([]);
      const resumen = `Hola, soy ${p.nombre}. Acabo de hacer el pedido ${p.numero} para el ${fechaBonita(p.fecha)}.`;
      caja.innerHTML = `
        <div class="hecho">
          <p class="hecho__num">Pedido ${escapar(p.numero)}</p>
          <h2>Gracias, ${escapar(p.nombre.split(' ')[0])}. Ya lo tenemos.</h2>
          <p>Te escribiremos para confirmarlo. ${p.entrega === 'envio' ? 'Te lo llevamos' : 'Puedes recogerlo'} el <strong>${fechaBonita(p.fecha)}</strong>, ${escapar(p.franja.toLowerCase())}.</p>
          <ul>${p.lineas.map(l => `<li><span>${l.cantidad} × ${escapar(l.nombre)}${l.detalle ? ` <small>(${escapar(l.detalle)})</small>` : ''}</span><span>${euro(l.precio * l.cantidad)}</span></li>`).join('')}
            <li><span>Entrega</span><span>${p.envio ? euro(p.envio) : 'Gratis'}</span></li>
            <li><strong>Total</strong><strong>${euro(p.total)}</strong></li></ul>
          <div class="acciones">
            ${CONF.whatsapp ? `<a class="boton" target="_blank" rel="noopener" href="https://wa.me/${escapar(CONF.whatsapp)}?text=${encodeURIComponent(resumen)}">Avisar por WhatsApp</a>` : ''}
            <a class="enlace" href="/">Volver al inicio</a>
          </div>
        </div>`;
      scrollTo(0, 0);
    } catch (err) {
      st.textContent = err.message; st.classList.add('mal'); btn.disabled = false;
    }
  });

  pintar();
})();
