(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const euro = n => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });
  const esc = Arte.esc;
  const pintar = ([fn, opts]) => Arte[fn](opts || {});
  const ENVIO = 4.9, ENVIO_GRATIS = 60;

  /* ---------- Ilustraciones fijas ---------- */
  $('#heroTarta').innerHTML = Arte.tarta({ pisos: 2, deco: 'fresas', cobertura: '#f6d3da', topping: '#c2456b' });
  $('#nosotrosArte').innerHTML = Arte.macarons({});
  const galeria = [
    ['tarta', { cobertura: '#cfe6f0', topping: '#f7b6c2', deco: 'velas' }, '#fdeef0'],
    ['cupcakes', { crema: ['#f6c1cc', '#c9e2c1', '#f3d9a6'] }, '#eef5ea'],
    ['cheesecake', {}, '#fbf3e6'],
    ['tarta', { pisos: 3, cobertura: '#fffaf4', topping: '#fffaf4', deco: 'flores', goteado: false }, '#f3eef8'],
    ['galletas', { glaseado: '#cfe6f0' }, '#eaf3f7'],
    ['tarta', { cobertura: '#7a4330', topping: '#3d1f17', crema: '#c58a64', deco: 'chocolate' }, '#f6ece6'],
    ['macarons', {}, '#fdeef0'],
    ['tarta', { cobertura: '#d9e8c8', topping: '#e98aa0', deco: 'flores' }, '#eef5ea']
  ];
  $('#galeria').innerHTML = galeria.map(([f, o, bg]) => `<figure style="background:${bg}">${Arte[f](o)}</figure>`).join('');

  /* ---------- Menú móvil y cabecera ---------- */
  const hamb = $('#hamburguesa'), menu = $('#menu');
  hamb.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    hamb.setAttribute('aria-expanded', abierto);
  });
  $$('#menu a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('abierto'); hamb.setAttribute('aria-expanded', 'false'); }));
  addEventListener('scroll', () => $('#cabecera').classList.toggle('con-sombra', scrollY > 20), { passive: true });

  /* ---------- Toast ---------- */
  let tt;
  const toast = msg => {
    const t = $('#toast'); t.textContent = msg; t.classList.add('visible');
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove('visible'), 2600);
  };

  /* ---------- Tienda ---------- */
  const estado = { cat: 'tartas', filtro: '', q: '', orden: 'destacados' };

  function renderEtiquetas() {
    const f = FILTROS[estado.cat];
    $('#etiquetas').innerHTML = `<button class="etiqueta ${!estado.filtro ? 'activa' : ''}" data-f="">Todo</button>` +
      Object.entries(f).map(([k, v]) => `<button class="etiqueta ${estado.filtro === k ? 'activa' : ''}" data-f="${k}">${v}</button>`).join('');
  }

  function renderTienda() {
    const q = estado.q.trim().toLowerCase();
    let lista = PRODUCTOS.filter(p => p.cat === estado.cat &&
      (!estado.filtro || p.filtro.includes(estado.filtro)) &&
      (!q || (p.nombre + ' ' + p.desc).toLowerCase().includes(q)));
    if (estado.orden === 'precio-asc') lista.sort((a, b) => a.precio - b.precio);
    if (estado.orden === 'precio-desc') lista.sort((a, b) => b.precio - a.precio);

    $('#vacio').hidden = lista.length > 0;
    $('#rejilla').innerHTML = lista.map(p => `
      <article class="producto" data-id="${p.id}">
        <div class="producto__arte">${pintar(p.arte)}
          <div class="producto__tags">${p.etiquetas.map(e => `<span>${e}</span>`).join('')}</div>
        </div>
        <div class="producto__info">
          <h3>${p.nombre}</h3>
          <p>${p.desc}</p>
          ${p.tamanos ? `<label class="producto__tam"><span class="sr">Tamaño</span><select class="sel-tam">${TAMANOS_TARTA.map(t => `<option value="${t.id}">${t.nombre} · ${euro(Math.round(p.precio * t.factor))}</option>`).join('')}</select></label>` : ''}
          <div class="producto__pie">
            <strong class="producto__precio">${p.tamanos ? 'desde ' : ''}${euro(p.precio)}</strong>
            <div class="cantidad" aria-label="Cantidad">
              <button type="button" class="menos" aria-label="Quitar uno">−</button><span class="num">1</span><button type="button" class="mas" aria-label="Añadir uno">+</button>
            </div>
          </div>
          <button class="btn btn--primario btn--ancho anadir">Añadir a la cesta</button>
          ${p.fresco ? '<small class="producto__nota">Encargo con 48 h de antelación</small>' : '<small class="producto__nota">Envío a toda España</small>'}
        </div>
      </article>`).join('');
  }

  function cambiarCat(cat) {
    estado.cat = cat; estado.filtro = '';
    $$('.pestana').forEach(b => { const on = b.dataset.cat === cat; b.classList.toggle('activa', on); b.setAttribute('aria-selected', on); });
    renderEtiquetas(); renderTienda();
  }

  $$('.pestana').forEach(b => b.addEventListener('click', () => cambiarCat(b.dataset.cat)));
  $$('[data-ir]').forEach(a => a.addEventListener('click', () => cambiarCat(a.dataset.ir)));
  $('#etiquetas').addEventListener('click', e => {
    const b = e.target.closest('.etiqueta'); if (!b) return;
    estado.filtro = b.dataset.f; renderEtiquetas(); renderTienda();
  });
  $('#buscar').addEventListener('input', e => { estado.q = e.target.value; renderTienda(); });
  $('#orden').addEventListener('change', e => { estado.orden = e.target.value; renderTienda(); });

  $('#rejilla').addEventListener('click', e => {
    const card = e.target.closest('.producto'); if (!card) return;
    const num = $('.num', card);
    if (e.target.closest('.mas')) num.textContent = Math.min(20, +num.textContent + 1);
    if (e.target.closest('.menos')) num.textContent = Math.max(1, +num.textContent - 1);
    if (e.target.closest('.anadir')) {
      const p = PRODUCTOS.find(x => x.id === card.dataset.id);
      let precio = p.precio, detalle = '', clave = p.id;
      if (p.tamanos) {
        const t = TAMANOS_TARTA.find(x => x.id === $('.sel-tam', card).value);
        precio = Math.round(p.precio * t.factor); detalle = t.nombre; clave += '-' + t.id;
      }
      Cesta.anadir({ clave, nombre: p.nombre, detalle, precio, cantidad: +num.textContent, fresco: !!p.fresco, arte: p.arte });
      num.textContent = 1;
    }
  });

  cambiarCat('tartas');

  /* ---------- Tarta a medida ---------- */
  const sel = { bizcocho: 'vainilla', relleno: 'quesocrema', cobertura: 'rosa', tamano: '8', extras: new Set(['fresas', 'goteo']) };

  $$('.chips').forEach(caja => {
    const g = caja.dataset.grupo;
    caja.innerHTML = CONFIG_MEDIDA[g].map(o => `
      <button type="button" class="chip" data-v="${o.id}" ${o.color ? `style="--punto:${o.color}"` : ''}>
        ${o.color ? '<i></i>' : ''}${o.nombre}${o.precio && g !== 'tamano' ? ` <small>+${o.precio} €</small>` : ''}${g === 'tamano' ? ` <small>${o.precio} €</small>` : ''}
      </button>`).join('');
    caja.addEventListener('click', e => {
      const b = e.target.closest('.chip'); if (!b) return;
      if (g === 'extras') sel.extras.has(b.dataset.v) ? sel.extras.delete(b.dataset.v) : sel.extras.add(b.dataset.v);
      else sel[g] = b.dataset.v;
      actualizarMedida();
    });
  });
  $('#mensajeTarta').addEventListener('input', actualizarMedida);

  function calcMedida() {
    const o = g => CONFIG_MEDIDA[g].find(x => x.id === sel[g]);
    const extras = CONFIG_MEDIDA.extras.filter(x => sel.extras.has(x.id));
    const precio = o('tamano').precio + o('bizcocho').precio + o('relleno').precio + o('cobertura').precio +
      extras.reduce((s, x) => s + x.precio, 0) + ($('#dietaTarta').value ? 4 : 0);
    return { bizcocho: o('bizcocho'), relleno: o('relleno'), cobertura: o('cobertura'), tamano: o('tamano'), extras, precio };
  }

  function opcionesArte(c) {
    const deco = (c.extras.find(x => x.deco) || {}).deco || 'oro';
    return { pisos: c.tamano.pisos, cobertura: c.cobertura.color, topping: c.cobertura.topping, crema: c.relleno.color, bizcocho: c.bizcocho.color, deco, goteado: sel.extras.has('goteo'), texto: $('#mensajeTarta').value };
  }

  function actualizarMedida() {
    $$('.chips').forEach(caja => {
      const g = caja.dataset.grupo;
      $$('.chip', caja).forEach(b => b.classList.toggle('activa', g === 'extras' ? sel.extras.has(b.dataset.v) : sel[g] === b.dataset.v));
    });
    const c = calcMedida();
    $('#vistaTarta').innerHTML = Arte.tarta(opcionesArte(c));
    $('#precioMedida').textContent = euro(c.precio);
  }
  $('#dietaTarta').addEventListener('change', actualizarMedida);

  $('#configurador').addEventListener('submit', e => {
    e.preventDefault();
    const c = calcMedida(), msg = $('#mensajeTarta').value.trim(), dieta = $('#dietaTarta').value;
    const detalle = [c.tamano.nombre, c.bizcocho.nombre + ' + ' + c.relleno.nombre, c.cobertura.nombre,
      c.extras.map(x => x.nombre).join(', '), dieta, msg && `«${msg}»`].filter(Boolean).join(' · ');
    Cesta.anadir({ clave: 'medida-' + Date.now(), nombre: 'Tarta a medida', detalle, precio: c.precio, cantidad: 1, fresco: true, arte: ['tarta', opcionesArte(c)] });
  });
  actualizarMedida();

  /* ---------- Celebraciones ---------- */
  $('#servicios').innerHTML = SERVICIOS.map(s => `
    <article class="servicio">
      <div class="servicio__arte">${Arte[s.arte]({})}</div>
      <div class="servicio__info">
        <h3>${s.nombre}</h3>
        <p>${s.desc}</p>
        <ul>${s.incluye.map(i => `<li>${i}</li>`).join('')}</ul>
        <div class="servicio__pie">
          <span>Desde <strong>${euro(s.desde)}</strong> <small>${s.unidad}</small></span>
          <button class="btn btn--linea btn--peq" data-servicio="${s.id}">Pedir presupuesto</button>
        </div>
      </div>
    </article>`).join('');

  const modal = $('#modalPresupuesto'), formP = $('#formPresupuesto');
  let servicioActual = null;
  const estimar = () => {
    if (!servicioActual) return;
    const n = +formP.invitados.value || 0, s = servicioActual;
    const porPersona = /invitado|persona|ración/.test(s.unidad);
    $('#estimacion').innerHTML = porPersona && n
      ? `Estimación orientativa: <strong>${euro(s.desde * n)}</strong> para ${n} ${s.unidad.includes('ración') ? 'raciones' : 'personas'}`
      : `Precio de partida: <strong>${euro(s.desde)}</strong> (${s.unidad})`;
  };
  $('#servicios').addEventListener('click', e => {
    const b = e.target.closest('[data-servicio]'); if (!b) return;
    servicioActual = SERVICIOS.find(s => s.id === b.dataset.servicio);
    $('#presupuestoTipo').textContent = servicioActual.nombre;
    formP.reset(); formP.fecha.min = fechaISO(3);
    $('.formulario__ok', formP).hidden = true; $('button[type=submit]', formP).hidden = false;
    estimar(); modal.showModal();
  });
  formP.invitados.addEventListener('input', estimar);
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
  formP.addEventListener('submit', e => {
    e.preventDefault();
    // DEMO: aquí se enviaría el formulario (Formspree, email o WhatsApp del negocio).
    $('.formulario__ok', formP).hidden = false; $('button[type=submit]', formP).hidden = true;
    setTimeout(() => modal.close(), 2200);
  });

  /* ---------- Contacto ---------- */
  $('#formContacto').addEventListener('submit', e => {
    e.preventDefault(); e.target.reset();
    $('.formulario__ok', e.target).hidden = false;
  });

  /* ---------- Fechas ---------- */
  function fechaISO(dias) {
    const d = new Date(); d.setDate(d.getDate() + dias);
    return d.toISOString().slice(0, 10);
  }

  /* ---------- Cesta ---------- */
  const Cesta = (() => {
    const KEY = 'almibar-cesta';
    let items = [];
    try { items = JSON.parse(localStorage.getItem(KEY)) || []; } catch { items = []; }
    let paso = 1;
    const cesta = $('#cesta'), velo = $('#velo'), form = $('#formEntrega');

    const guardar = () => localStorage.setItem(KEY, JSON.stringify(items));
    const subtotal = () => items.reduce((s, i) => s + i.precio * i.cantidad, 0);
    const esEnvio = () => form.entrega.value === 'envio';
    const gastos = () => (esEnvio() && subtotal() < ENVIO_GRATIS ? ENVIO : 0);

    function render() {
      const n = items.reduce((s, i) => s + i.cantidad, 0);
      $('#numCarrito').textContent = n;
      $('#numCarrito').classList.toggle('lleno', n > 0);
      $('#cestaVacia').hidden = items.length > 0;
      $('#cestaLista').innerHTML = items.map((i, idx) => `
        <li class="linea">
          <div class="linea__arte">${pintar(i.arte)}</div>
          <div class="linea__info">
            <strong>${esc(i.nombre)}</strong>
            ${i.detalle ? `<small>${esc(i.detalle)}</small>` : ''}
            <div class="linea__fila">
              <div class="cantidad cantidad--peq">
                <button data-a="menos" data-i="${idx}" aria-label="Quitar uno">−</button><span>${i.cantidad}</span><button data-a="mas" data-i="${idx}" aria-label="Añadir uno">+</button>
              </div>
              <span>${euro(i.precio * i.cantidad)}</span>
            </div>
          </div>
          <button class="linea__quitar" data-a="quitar" data-i="${idx}" aria-label="Eliminar ${esc(i.nombre)}">×</button>
        </li>`).join('');
      const sub = subtotal();
      $('#subtotal').textContent = euro(sub);
      $('#gastosEnvio').textContent = paso === 1 ? 'Se calcula en el siguiente paso' : (gastos() ? euro(gastos()) : 'Gratis');
      $('#total').textContent = euro(sub + (paso === 1 ? 0 : gastos()));
      $('#siguiente').disabled = items.length === 0 && paso < 3;
      // fecha mínima según haya productos frescos
      const fresco = items.some(i => i.fresco), min = fechaISO(fresco ? 2 : 1);
      form.fecha.min = min;
      if (form.fecha.value && form.fecha.value < min) form.fecha.value = '';
      $('#notaFecha').textContent = fresco ? 'Tu pedido lleva productos de obrador: primera fecha disponible en 48 h.' : 'Pedido de despensa: listo desde mañana.';
    }

    function irPaso(p) {
      paso = p;
      $$('.cesta__cuerpo').forEach(c => c.hidden = +c.dataset.paso !== p);
      $$('.cesta__pasos span').forEach(s => s.classList.toggle('activo', +s.dataset.p <= p));
      $('#atras').hidden = p !== 2;
      $('#siguiente').textContent = p === 1 ? 'Tramitar pedido' : p === 2 ? 'Confirmar pedido' : 'Seguir comprando';
      $('.totales').hidden = p === 3;
      render();
    }

    function abrir() { cesta.classList.add('abierta'); cesta.setAttribute('aria-hidden', 'false'); velo.hidden = false; document.body.classList.add('sin-scroll'); }
    function cerrar() { cesta.classList.remove('abierta'); cesta.setAttribute('aria-hidden', 'true'); velo.hidden = true; document.body.classList.remove('sin-scroll'); if (paso === 3) irPaso(1); }

    function anadir(item) {
      const ya = items.find(i => i.clave === item.clave);
      ya ? (ya.cantidad += item.cantidad) : items.push(item);
      guardar(); render();
      toast(`«${item.nombre}» añadido a la cesta`);
      const b = $('#abrirCarrito'); b.classList.remove('rebote'); void b.offsetWidth; b.classList.add('rebote');
    }

    $('#cestaLista').addEventListener('click', e => {
      const b = e.target.closest('[data-a]'); if (!b) return;
      const i = items[+b.dataset.i];
      if (b.dataset.a === 'mas') i.cantidad++;
      if (b.dataset.a === 'menos') i.cantidad = Math.max(1, i.cantidad - 1);
      if (b.dataset.a === 'quitar') items.splice(+b.dataset.i, 1);
      guardar(); render();
    });

    form.addEventListener('change', () => {
      $('.solo-envio', form).hidden = !esEnvio();
      form.direccion.required = esEnvio();
      render();
    });

    $('#siguiente').addEventListener('click', () => {
      if (paso === 1 && items.length) return irPaso(2);
      if (paso === 2) {
        if (!form.reportValidity()) return;
        return confirmar();
      }
      if (paso === 3) { cerrar(); location.hash = '#tienda'; }
    });
    $('#atras').addEventListener('click', () => irPaso(1));

    function confirmar() {
      const datos = Object.fromEntries(new FormData(form));
      const num = 'ALM-' + String(Date.now()).slice(-6);
      const total = subtotal() + gastos();
      const fecha = new Date(datos.fecha + 'T12:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
      const lineas = items.map(i => `${i.cantidad}× ${i.nombre}${i.detalle ? ' (' + i.detalle + ')' : ''} — ${euro(i.precio * i.cantidad)}`);
      const textoWa = `Hola, quiero confirmar el pedido ${num}:\n${lineas.join('\n')}\nEntrega: ${datos.entrega === 'envio' ? 'envío a domicilio' : 'recogida en tienda'}, ${fecha}, ${datos.franja}\nTotal: ${euro(total)}`;
      $('#confirmacion').innerHTML = `
        <div class="confirmacion__ok">✓</div>
        <h3>¡Pedido recibido, ${esc(datos.nombre.split(' ')[0])}!</h3>
        <p>Número de pedido <strong>${num}</strong></p>
        <ul>${lineas.map(l => `<li>${esc(l)}</li>`).join('')}</ul>
        <p><strong>${datos.entrega === 'envio' ? 'Envío a domicilio' : 'Recogida en tienda'}</strong> · ${fecha} · ${esc(datos.franja)}</p>
        <p class="confirmacion__total">Total: <strong>${euro(total)}</strong></p>
        <p class="confirmacion__nota">Te enviaremos la confirmación a ${esc(datos.email)}. Pagas al recoger, por Bizum o con tarjeta.</p>
        <a class="btn btn--verde btn--ancho" target="_blank" rel="noopener" href="https://wa.me/34600000000?text=${encodeURIComponent(textoWa)}">Confirmar también por WhatsApp</a>`;
      items = []; guardar(); form.reset();
      $('.solo-envio', form).hidden = true;
      irPaso(3);
    }

    $('#abrirCarrito').addEventListener('click', abrir);
    $('#cerrarCesta').addEventListener('click', cerrar);
    velo.addEventListener('click', cerrar);
    addEventListener('keydown', e => { if (e.key === 'Escape' && cesta.classList.contains('abierta')) cerrar(); });

    irPaso(1);
    return { anadir };
  })();
})();
