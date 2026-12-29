/* Panel de gestión de Almíbar. Una sola página con vistas por #ruta. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const euro = n => Number(n || 0).toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });
  const fecha = iso => iso ? new Date(iso.length === 10 ? iso + 'T12:00' : iso).toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' }) : '—';
  const fechaHora = iso => new Date(iso).toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const claseEstado = e => 'estado estado--' + e.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-');
  const vista = $('#vista');

  const ESTADOS_PED = ['nuevo', 'confirmado', 'en preparación', 'listo', 'entregado', 'cancelado'];
  const ESTADOS_PRE = ['nuevo', 'contactado', 'aceptado', 'rechazado'];
  const ALERGENOS = ['gluten', 'crustáceos', 'huevo', 'pescado', 'cacahuetes', 'soja', 'lácteos', 'frutos secos', 'apio', 'mostaza', 'sésamo', 'sulfitos', 'altramuces', 'moluscos'];

  /* ---------- API ---------- */
  async function api(metodo, url, cuerpo) {
    const r = await fetch(url, {
      method: metodo, credentials: 'same-origin',
      headers: { 'X-Admin': '1', ...(cuerpo !== undefined ? { 'Content-Type': 'application/json' } : {}) },
      body: cuerpo !== undefined ? JSON.stringify(cuerpo) : undefined
    });
    const j = await r.json().catch(() => ({}));
    if (r.status === 401 && !url.endsWith('/entrar')) { mostrarEntrar(); throw new Error('Sesión caducada.'); }
    if (!r.ok) throw new Error(j.error || 'Algo ha fallado.');
    return j;
  }
  const leer = col => api('GET', '/api/admin/datos/' + col);

  function toast(msg, mal = false) {
    const t = $('#toast'); t.textContent = msg; t.className = 'toast visible' + (mal ? ' mal' : '');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('visible'), 3000);
  }
  async function intentar(fn, ok) {
    try { const r = await fn(); if (ok) toast(ok); return r; } catch (e) { toast(e.message, true); throw e; }
  }

  /* ---------- Sesión ---------- */
  function mostrarEntrar() { $('#app').hidden = true; $('#entrar').hidden = false; $('#formEntrar').clave.focus(); }
  $('#formEntrar').addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target; $('#errorEntrar').textContent = '';
    try { await api('POST', '/api/admin/entrar', { usuario: f.usuario.value, clave: f.clave.value }); f.clave.value = ''; arrancar(); }
    catch (err) { $('#errorEntrar').textContent = err.message; }
  });

  async function arrancar() {
    try { await api('GET', '/api/admin/yo'); } catch { return mostrarEntrar(); }
    $('#entrar').hidden = true; $('#app').hidden = false;
    enrutar();
  }

  $('#btnLado').addEventListener('click', () => $('#lado').classList.toggle('abierto'));
  $('#lado').addEventListener('click', e => { if (e.target.closest('a')) $('#lado').classList.remove('abierto'); });

  async function contadores() {
    try {
      const r = await api('GET', '/api/admin/resumen');
      $('[data-cuenta=pedidos]').textContent = r.pedidosNuevos || '';
      $('[data-cuenta=presupuestos]').textContent = r.presupuestosNuevos || '';
      $('[data-cuenta=mensajes]').textContent = r.mensajesSinLeer || '';
      return r;
    } catch { return null; }
  }

  /* ---------- Enrutado ---------- */
  const VISTAS = { resumen, pedidos, pedido, presupuestos, mensajes, productos, producto, categorias, servicios, servicio, medida, ajustes, correo, cuenta };
  let sinGuardar = false;
  addEventListener('beforeunload', e => { if (sinGuardar) e.preventDefault(); });
  vista.addEventListener('input', e => { if (e.target.closest('form[data-cambios]')) sinGuardar = true; });

  async function enrutar() {
    if ($('#app').hidden) return;
    const [nombre, id] = (location.hash.slice(1) || 'resumen').split('/');
    const fn = VISTAS[nombre] || resumen;
    $$('.lado nav a').forEach(a => a.classList.toggle('activo', a.getAttribute('href') === '#' + (nombre === 'pedido' ? 'pedidos' : nombre === 'producto' ? 'productos' : nombre === 'servicio' ? 'servicios' : nombre)));
    sinGuardar = false;
    vista.innerHTML = '<p class="vacio">Cargando…</p>';
    try { await fn(id ? decodeURIComponent(id) : undefined); }
    catch (e) { vista.innerHTML = `<p class="vacio">${h(e.message)}</p>`; }
    $('#tituloVista').textContent = ($('h1', vista) || {}).textContent || '';
    scrollTo(0, 0);
    contadores();
  }
  addEventListener('hashchange', () => {
    if (sinGuardar && !confirm('Tienes cambios sin guardar. ¿Salir igualmente?')) { history.back(); return; }
    enrutar();
  });

  /* ---------- Resumen ---------- */
  async function resumen() {
    const r = await contadores();
    vista.innerHTML = `
      <div class="cab-vista"><h1>Resumen</h1><button class="btn" id="actualizar">Actualizar</button></div>
      <div class="cifras">
        <a class="cifra" href="#pedidos"><span>Pedidos nuevos</span><strong>${r.pedidosNuevos}</strong></a>
        <a class="cifra" href="#presupuestos"><span>Presupuestos sin responder</span><strong>${r.presupuestosNuevos}</strong></a>
        <a class="cifra" href="#mensajes"><span>Mensajes sin leer</span><strong>${r.mensajesSinLeer}</strong></a>
        <div class="cifra"><span>Ventas este mes (${r.pedidosMes} pedidos)</span><strong>${euro(r.ventasMes)}</strong></div>
      </div>
      <section class="tarjeta">
        <h2>Próximas entregas</h2>
        ${r.proximas.length ? tablaPedidos(r.proximas) : '<p class="vacio">No hay entregas pendientes.</p>'}
      </section>
      <section class="tarjeta">
        <h2>Accesos rápidos</h2>
        <div class="grupo" style="display:flex;gap:.5rem;flex-wrap:wrap">
          <a class="btn" href="#producto/nuevo">Añadir producto</a>
          <a class="btn" href="#ajustes">Cambiar horario o avisos</a>
          <a class="btn" href="#medida">Precios de tarta a medida</a>
          <a class="btn" href="/api/admin/pedidos.csv">Descargar pedidos (Excel)</a>
        </div>
        <p class="ayuda" style="margin-top:1rem">${r.productosActivos} productos a la venta.</p>
      </section>`;
    $$('tr[data-ir]', vista).forEach(tr => tr.addEventListener('click', () => location.hash = tr.dataset.ir));
    $('#actualizar').addEventListener('click', enrutar);
  }

  function tablaPedidos(lista) {
    return `<div class="tabla-env"><table>
      <thead><tr><th>Nº</th><th>Entrega</th><th>Cliente</th><th class="ocultar-movil">Tipo</th><th class="num">Total</th><th>Estado</th></tr></thead>
      <tbody>${lista.map(p => `<tr class="clic" data-ir="#pedido/${h(p.id)}">
        <td><strong>${h(p.numero)}</strong><div class="sub">${fechaHora(p.creado)}</div></td>
        <td>${fecha(p.fecha)}<div class="sub">${h(p.franja)}</div></td>
        <td>${h(p.cliente.nombre)}<div class="sub">${h(p.cliente.telefono)}</div></td>
        <td class="ocultar-movil">${p.entrega === 'envio' ? 'Envío' : 'Recogida'}</td>
        <td class="num">${euro(p.total)}</td>
        <td><span class="${claseEstado(p.estado)}">${h(p.estado)}</span></td></tr>`).join('')}</tbody></table></div>`;
  }

  /* ---------- Pedidos ---------- */
  async function pedidos() {
    const todos = await leer('pedidos');
    const filtro = sessionStorage.getItem('filtroPed') || 'activos';
    const hoy = new Date().toISOString().slice(0, 10);
    const filtrar = f => f === 'todos' ? todos : f === 'activos' ? todos.filter(p => !['entregado', 'cancelado'].includes(p.estado)) : f === 'hoy' ? todos.filter(p => p.fecha === hoy) : todos.filter(p => p.estado === f);
    const pinta = (f, q = '') => {
      let l = filtrar(f);
      if (q) { const n = q.toLowerCase(); l = l.filter(p => (p.numero + ' ' + p.cliente.nombre + ' ' + p.cliente.telefono + ' ' + p.cliente.email).toLowerCase().includes(n)); }
      if (f === 'activos' || f === 'hoy') l = l.slice().sort((a, b) => a.fecha.localeCompare(b.fecha));
      $('#listaPed').innerHTML = l.length ? tablaPedidos(l) : '<p class="vacio">No hay pedidos aquí.</p>';
      $$('#listaPed tr[data-ir]').forEach(tr => tr.addEventListener('click', () => location.hash = tr.dataset.ir));
    };
    vista.innerHTML = `
      <div class="cab-vista"><h1>Pedidos</h1><div class="grupo"><a class="btn" href="/api/admin/pedidos.csv">Descargar (Excel)</a></div></div>
      <div class="filtros">
        ${[['activos', 'Pendientes'], ['hoy', 'Para hoy'], ...ESTADOS_PED.map(e => [e, e[0].toUpperCase() + e.slice(1)]), ['todos', 'Todos']].map(([k, t]) => `<button class="pildora${k === filtro ? ' activo' : ''}" data-f="${h(k)}">${h(t)}</button>`).join('')}
        <input type="search" id="buscaPed" placeholder="Buscar nombre, teléfono, nº…">
      </div>
      <section class="tarjeta" id="listaPed"></section>`;
    let actual = filtro;
    $$('.pildora', vista).forEach(b => b.addEventListener('click', () => {
      actual = b.dataset.f; sessionStorage.setItem('filtroPed', actual);
      $$('.pildora', vista).forEach(x => x.classList.toggle('activo', x === b)); pinta(actual, $('#buscaPed').value);
    }));
    $('#buscaPed').addEventListener('input', e => pinta(actual, e.target.value));
    pinta(actual);
  }

  async function pedido(id) {
    const p = (await leer('pedidos')).find(x => x.id === id);
    if (!p) throw new Error('Pedido no encontrado.');
    const tel = p.cliente.telefono.replace(/\D/g, ''), wa = tel.length === 9 ? '34' + tel : tel;
    vista.innerHTML = `
      <a class="volver" href="#pedidos">← Pedidos</a>
      <div class="cab-vista"><h1>Pedido ${h(p.numero)}</h1><div class="grupo"><button class="btn" id="imprimir">Imprimir</button></div></div>
      <div class="dos-col">
        <div>
          <section class="tarjeta">
            <h2>Productos</h2>
            <table class="lineas-ped"><tbody>
              ${p.lineas.map(l => `<tr><td>${l.cantidad} ×</td><td><strong>${h(l.nombre)}</strong>${l.detalle ? `<div class="sub">${h(l.detalle)}</div>` : ''}</td><td class="num">${euro(l.precio * l.cantidad)}</td></tr>`).join('')}
              <tr><td></td><td>Subtotal</td><td class="num">${euro(p.subtotal)}</td></tr>
              <tr><td></td><td>Entrega</td><td class="num">${p.envio ? euro(p.envio) : 'Gratis'}</td></tr>
              <tr class="total-ped"><td></td><td>Total</td><td class="num">${euro(p.total)}</td></tr>
            </tbody></table>
          </section>
          <section class="tarjeta">
            <h2>Entrega</h2>
            <dl class="datos">
              <dt>Tipo</dt><dd>${p.entrega === 'envio' ? 'Envío a domicilio' : 'Recogida en tienda'}</dd>
              <dt>Día</dt><dd><strong>${fecha(p.fecha)}</strong> · ${h(p.franja)}</dd>
              ${p.cliente.direccion ? `<dt>Dirección</dt><dd>${h(p.cliente.direccion)}</dd>` : ''}
              <dt>Notas del cliente</dt><dd>${p.notas ? h(p.notas) : '—'}</dd>
              <dt>Hecho el</dt><dd>${fechaHora(p.creado)}</dd>
            </dl>
          </section>
        </div>
        <div>
          <section class="tarjeta">
            <h2>Estado</h2>
            <label class="campo">Estado del pedido
              <select id="estadoPed">${ESTADOS_PED.map(e => `<option${e === p.estado ? ' selected' : ''}>${e}</option>`).join('')}</select></label>
            <label class="campo">Notas internas <small>Solo las ves tú</small>
              <textarea id="notasPed" rows="4">${h(p.notasInternas)}</textarea></label>
            <button class="btn btn--pri" id="guardarPed">Guardar</button>
          </section>
          <section class="tarjeta">
            <h2>Cliente</h2>
            <dl class="datos"><dt>Nombre</dt><dd>${h(p.cliente.nombre)}</dd><dt>Teléfono</dt><dd>${h(p.cliente.telefono)}</dd><dt>Email</dt><dd>${h(p.cliente.email)}</dd></dl>
            <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:1rem">
              <a class="btn btn--peq" href="tel:${h(tel)}">Llamar</a>
              <a class="btn btn--peq" target="_blank" rel="noopener" href="https://wa.me/${h(wa)}?text=${encodeURIComponent(`Hola ${p.cliente.nombre.split(' ')[0]}, te escribimos de Almíbar por tu pedido ${p.numero}.`)}">WhatsApp</a>
              <a class="btn btn--peq" href="mailto:${h(p.cliente.email)}?subject=${encodeURIComponent('Tu pedido ' + p.numero)}">Email</a>
            </div>
          </section>
          <button class="btn btn--peligro" id="borrarPed">Borrar pedido</button>
        </div>
      </div>`;
    $('#imprimir').addEventListener('click', () => print());
    $('#guardarPed').addEventListener('click', () => intentar(() => api('PATCH', '/api/admin/pedidos/' + p.id, { estado: $('#estadoPed').value, notasInternas: $('#notasPed').value }), 'Pedido guardado').then(contadores));
    $('#borrarPed').addEventListener('click', async () => {
      if (!confirm(`¿Borrar el pedido ${p.numero}? No se puede deshacer. Si solo no se va a hacer, mejor márcalo como «cancelado».`)) return;
      await intentar(() => api('DELETE', '/api/admin/pedidos/' + p.id), 'Pedido borrado'); location.hash = '#pedidos';
    });
  }

  /* ---------- Presupuestos ---------- */
  async function presupuestos() {
    const l = await leer('presupuestos');
    vista.innerHTML = `<div class="cab-vista"><h1>Presupuestos</h1></div>
      <div class="lista-tarjetas">${l.length ? l.map(p => `
        <section class="tarjeta${p.estado === 'nuevo' ? ' no-leido' : ''}" data-id="${h(p.id)}">
          <div class="cab-vista" style="margin-bottom:.6rem"><h2 style="margin:0">${h(p.servicio)} · ${h(p.nombre)}</h2><span class="${claseEstado(p.estado)}">${h(p.estado)}</span></div>
          <dl class="datos">
            <dt>Fecha del evento</dt><dd>${fecha(p.fecha)}</dd><dt>Invitados</dt><dd>${p.invitados}</dd>
            <dt>Contacto</dt><dd>${h(p.telefono)} · <a href="mailto:${h(p.email)}">${h(p.email)}</a></dd><dt>Recibido</dt><dd>${fechaHora(p.creado)}</dd>
          </dl>
          ${p.idea ? `<div class="mensaje">${h(p.idea)}</div>` : ''}
          <div class="fila" style="margin-top:.8rem">
            <label class="campo">Estado <select data-estado>${ESTADOS_PRE.map(e => `<option${e === p.estado ? ' selected' : ''}>${e}</option>`).join('')}</select></label>
            <label class="campo">Notas <input data-notas value="${h(p.notas)}" placeholder="Precio dado, detalles…"></label>
          </div>
          <div style="display:flex;gap:.5rem;justify-content:space-between"><button class="btn btn--pri btn--peq" data-guardar>Guardar</button><button class="btn btn--peligro btn--peq" data-borrar>Borrar</button></div>
        </section>`).join('') : '<p class="vacio">Todavía no hay solicitudes de presupuesto.</p>'}</div>`;
    $$('[data-guardar]', vista).forEach(b => b.addEventListener('click', async () => {
      const t = b.closest('[data-id]');
      await intentar(() => api('PATCH', '/api/admin/presupuestos/' + t.dataset.id, { estado: $('[data-estado]', t).value, notas: $('[data-notas]', t).value }), 'Guardado');
      enrutar();
    }));
    $$('[data-borrar]', vista).forEach(b => b.addEventListener('click', async () => {
      if (!confirm('¿Borrar esta solicitud? No se puede deshacer.')) return;
      await intentar(() => api('DELETE', '/api/admin/presupuestos/' + b.closest('[data-id]').dataset.id), 'Borrado'); enrutar();
    }));
  }

  /* ---------- Mensajes ---------- */
  async function mensajes() {
    const l = await leer('mensajes');
    vista.innerHTML = `<div class="cab-vista"><h1>Mensajes</h1></div>
      <div class="lista-tarjetas">${l.length ? l.map(m => `
        <section class="tarjeta${m.leido ? '' : ' no-leido'}" data-id="${h(m.id)}">
          <div class="cab-vista" style="margin-bottom:.4rem"><h2 style="margin:0">${h(m.nombre)}</h2><span class="sub">${fechaHora(m.creado)}</span></div>
          <p class="sub" style="margin:0"><a href="mailto:${h(m.email)}?subject=${encodeURIComponent('Re: tu mensaje a Almíbar')}">${h(m.email)}</a>${m.telefono ? ' · ' + h(m.telefono) : ''}</p>
          <div class="mensaje">${h(m.mensaje)}</div>
          <div style="display:flex;gap:.5rem;justify-content:space-between">
            <button class="btn btn--peq" data-leido="${m.leido ? 0 : 1}">${m.leido ? 'Marcar como no leído' : 'Marcar como leído'}</button>
            <button class="btn btn--peligro btn--peq" data-borrar>Borrar</button></div>
        </section>`).join('') : '<p class="vacio">No hay mensajes.</p>'}</div>`;
    $$('[data-leido]', vista).forEach(b => b.addEventListener('click', async () => {
      await intentar(() => api('PATCH', '/api/admin/mensajes/' + b.closest('[data-id]').dataset.id, { leido: b.dataset.leido === '1' })); enrutar();
    }));
    $$('[data-borrar]', vista).forEach(b => b.addEventListener('click', async () => {
      if (!confirm('¿Borrar este mensaje? No se puede deshacer.')) return;
      await intentar(() => api('DELETE', '/api/admin/mensajes/' + b.closest('[data-id]').dataset.id), 'Borrado'); enrutar();
    }));
  }

  /* ---------- Productos ---------- */
  const miniatura = p => p.imagen ? `<img src="${h(p.imagen)}" alt="">` : (p.arte && Arte[p.arte[0]] ? Arte[p.arte[0]](p.arte[1] || {}) : '');

  async function productos() {
    const [lista, cats] = await Promise.all([leer('productos'), leer('categorias')]);
    const nomCat = id => (cats.find(c => c.id === id) || {}).nombre || id;
    let cat = sessionStorage.getItem('filtroCat') || '';
    vista.innerHTML = `
      <div class="cab-vista"><h1>Productos</h1><a class="btn btn--pri" href="#producto/nuevo">+ Añadir producto</a></div>
      <div class="filtros">
        <button class="pildora" data-c="">Todos (${lista.length})</button>
        ${cats.map(c => `<button class="pildora" data-c="${h(c.id)}">${h(c.nombre)} (${lista.filter(p => p.cat === c.id).length})</button>`).join('')}
        <input type="search" id="buscaProd" placeholder="Buscar producto…">
      </div>
      <section class="tarjeta"><div class="tabla-env"><table>
        <thead><tr><th></th><th>Producto</th><th class="ocultar-movil">Categoría</th><th class="num">Precio</th><th>A la venta</th><th class="ocultar-movil">Destacado</th></tr></thead>
        <tbody id="filasProd"></tbody></table></div></section>`;
    const pinta = () => {
      const q = $('#buscaProd').value.toLowerCase();
      $$('.pildora', vista).forEach(b => b.classList.toggle('activo', b.dataset.c === cat));
      const l = lista.filter(p => (!cat || p.cat === cat) && (!q || p.nombre.toLowerCase().includes(q)));
      $('#filasProd').innerHTML = l.length ? l.map(p => `
        <tr class="clic${p.activo ? '' : ' inactivo'}" data-id="${h(p.id)}">
          <td><div class="mini">${miniatura(p)}</div></td>
          <td><strong>${h(p.nombre)}</strong><div class="sub">${h(p.etiquetas.join(', '))}</div></td>
          <td class="ocultar-movil">${h(nomCat(p.cat))}</td>
          <td class="num">${p.tamanos ? 'desde ' : ''}${euro(p.precio)}</td>
          <td><label class="check" style="margin:0"><input type="checkbox" data-campo="activo"${p.activo ? ' checked' : ''}> <span class="sub">${p.activo ? 'Sí' : 'Oculto'}</span></label></td>
          <td class="ocultar-movil"><input type="checkbox" data-campo="destacado"${p.destacado ? ' checked' : ''} aria-label="Destacado en portada"></td>
        </tr>`).join('') : '<tr><td colspan="6" class="vacio">No hay productos.</td></tr>';
    };
    $$('.pildora', vista).forEach(b => b.addEventListener('click', () => { cat = b.dataset.c; sessionStorage.setItem('filtroCat', cat); pinta(); }));
    $('#buscaProd').addEventListener('input', pinta);
    $('#filasProd').addEventListener('click', async e => {
      const tr = e.target.closest('tr[data-id]'); if (!tr) return;
      const chk = e.target.closest('input[data-campo]');
      if (!chk) { if (!e.target.closest('label')) location.hash = '#producto/' + tr.dataset.id; return; }
      const p = lista.find(x => x.id === tr.dataset.id);
      const cambio = { ...p, [chk.dataset.campo]: chk.checked };
      try { Object.assign(p, await intentar(() => api('PUT', '/api/admin/productos/' + p.id, cambio), chk.dataset.campo === 'activo' ? (chk.checked ? 'Producto a la venta' : 'Producto oculto en la web') : 'Guardado')); }
      catch { chk.checked = !chk.checked; }
      pinta();
    });
    pinta();
  }

  async function producto(id) {
    const [lista, cats] = await Promise.all([leer('productos'), leer('categorias')]);
    const nuevo = id === 'nuevo';
    const p = nuevo ? { nombre: '', cat: sessionStorage.getItem('filtroCat') || cats[0]?.id, precio: '', desc: '', descLarga: '', etiquetas: [], alergenos: [], tamanos: false, fresco: true, destacado: false, activo: true, imagen: '' } : lista.find(x => x.id === id);
    if (!p) throw new Error('Producto no encontrado.');
    vista.innerHTML = `
      <a class="volver" href="#productos">← Productos</a>
      <div class="cab-vista"><h1>${nuevo ? 'Nuevo producto' : h(p.nombre)}</h1>${!nuevo && p.activo ? `<a class="btn" target="_blank" href="/producto/${h(p.slug)}">Ver en la web ↗</a>` : ''}</div>
      <form id="formProd" data-cambios>
        <div class="dos-col">
          <div>
            <section class="tarjeta">
              <h2>Información</h2>
              <label class="campo">Nombre <input name="nombre" required maxlength="80" value="${h(p.nombre)}"></label>
              <div class="fila">
                <label class="campo">Categoría <select name="cat">${cats.map(c => `<option value="${h(c.id)}"${c.id === p.cat ? ' selected' : ''}>${h(c.nombre)}</option>`).join('')}</select></label>
                <label class="campo">Precio (€) <input name="precio" type="number" step="0.01" min="0" required value="${h(p.precio)}"><small id="ayudaPrecio">${p.tamanos ? 'Precio del tamaño más pequeño.' : ''}</small></label>
              </div>
              <label class="campo">Descripción corta <small>Sale en la tienda, debajo del nombre (máx. 300).</small><textarea name="desc" rows="2" maxlength="300">${h(p.desc)}</textarea></label>
              <label class="campo">Descripción larga <small>Opcional. Sale en la página del producto.</small><textarea name="descLarga" rows="5" maxlength="3000">${h(p.descLarga)}</textarea></label>
              <label class="campo">Etiquetas <small>Separadas por comas. La primera sale sobre la foto. Ej.: Nueva, Sin gluten</small><input name="etiquetas" value="${h(p.etiquetas.join(', '))}"></label>
            </section>
            <section class="tarjeta">
              <h2>Alérgenos</h2>
              <div class="checks">${ALERGENOS.map(a => `<label class="check"><input type="checkbox" name="alergenos" value="${a}"${p.alergenos.includes(a) ? ' checked' : ''}> ${a}</label>`).join('')}</div>
            </section>
          </div>
          <div>
            <section class="tarjeta">
              <h2>Foto</h2>
              <div class="foto" id="foto">${p.imagen ? `<img src="${h(p.imagen)}" alt="">` : (p.arte ? miniatura(p) : '<span class="sub">Sin foto</span>')}</div>
              <input type="hidden" name="imagen" value="${h(p.imagen)}">
              <input type="file" id="archivo" accept="image/jpeg,image/png,image/webp" hidden>
              <div style="display:flex;gap:.5rem;flex-wrap:wrap">
                <button type="button" class="btn" id="subir">${p.imagen ? 'Cambiar foto' : 'Subir foto'}</button>
                <button type="button" class="btn btn--peligro" id="quitarFoto"${p.imagen ? '' : ' hidden'}>Quitar</button>
              </div>
              <p class="ayuda">Mejor cuadrada y con luz natural. Se reduce sola a un tamaño ligero.</p>
            </section>
            <section class="tarjeta">
              <h2>Opciones</h2>
              <label class="check"><input type="checkbox" name="activo"${p.activo ? ' checked' : ''}> A la venta en la web</label>
              <label class="check"><input type="checkbox" name="destacado"${p.destacado ? ' checked' : ''}> Destacado en la portada</label>
              <label class="check"><input type="checkbox" name="fresco"${p.fresco ? ' checked' : ''}> Se hace en el obrador (pide antelación)</label>
              <label class="check"><input type="checkbox" name="tamanos"${p.tamanos ? ' checked' : ''}> Se vende en varios tamaños</label>
              <p class="ayuda">Los tamaños y su precio se cambian en Ajustes.</p>
            </section>
          </div>
        </div>
        <div class="acciones-form">
          <button class="btn btn--pri" type="submit">${nuevo ? 'Crear producto' : 'Guardar cambios'}</button>
          ${nuevo ? '' : '<button type="button" class="btn btn--peligro" id="borrarProd">Borrar producto</button>'}
        </div>
      </form>`;
    const f = $('#formProd');
    f.tamanos.addEventListener('change', () => { $('#ayudaPrecio').textContent = f.tamanos.checked ? 'Precio del tamaño más pequeño.' : ''; });
    activarSubida(f);
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const d = {
        nombre: f.nombre.value, cat: f.cat.value, precio: f.precio.value, desc: f.desc.value, descLarga: f.descLarga.value,
        etiquetas: f.etiquetas.value, alergenos: $$('input[name=alergenos]:checked', f).map(i => i.value),
        activo: f.activo.checked, destacado: f.destacado.checked, fresco: f.fresco.checked, tamanos: f.tamanos.checked, imagen: f.imagen.value
      };
      const btn = $('[type=submit]', f); btn.disabled = true;
      try {
        const r = await intentar(() => nuevo ? api('POST', '/api/admin/productos', d) : api('PUT', '/api/admin/productos/' + p.id, d), nuevo ? 'Producto creado' : 'Cambios guardados');
        sinGuardar = false;
        if (nuevo) location.hash = '#producto/' + r.id; else enrutar();
      } catch { btn.disabled = false; }
    });
    if (!nuevo) $('#borrarProd').addEventListener('click', async () => {
      if (!confirm(`¿Borrar «${p.nombre}»? No se puede deshacer. Si solo quieres dejar de venderlo, desmarca «A la venta».`)) return;
      sinGuardar = false;
      await intentar(() => api('DELETE', '/api/admin/productos/' + p.id), 'Producto borrado'); location.hash = '#productos';
    });
  }

  function activarSubida(f) {
    const archivo = $('#archivo');
    $('#subir').addEventListener('click', () => archivo.click());
    $('#quitarFoto').addEventListener('click', () => { f.imagen.value = ''; $('#foto').innerHTML = '<span class="sub">Sin foto (se usará la ilustración)</span>'; $('#quitarFoto').hidden = true; sinGuardar = true; });
    archivo.addEventListener('change', async () => {
      const file = archivo.files[0]; if (!file) return;
      if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return toast('Sube una foto JPG, PNG o WebP.', true);
      $('#subir').disabled = true; $('#subir').textContent = 'Subiendo…';
      try {
        const datos = await reducir(file, 1600);
        const r = await api('POST', '/api/admin/subir', { datos });
        f.imagen.value = r.ruta; $('#foto').innerHTML = `<img src="${h(r.ruta)}" alt="">`; $('#quitarFoto').hidden = false;
        sinGuardar = true; toast('Foto subida. Recuerda guardar.');
      } catch (e) { toast(e.message, true); }
      $('#subir').disabled = false; $('#subir').textContent = 'Cambiar foto'; archivo.value = '';
    });
  }

  function reducir(file, max) {
    return new Promise((ok, mal) => {
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = () => mal(new Error('No se ha podido leer la imagen.'));
      img.src = url;
    });
  }

  /* ---------- Categorías ---------- */
  async function categorias() {
    const [l, prods] = await Promise.all([leer('categorias'), leer('productos')]);
    l.sort((a, b) => a.orden - b.orden);
    vista.innerHTML = `
      <div class="cab-vista"><h1>Categorías</h1></div>
      <section class="tarjeta">
        <p class="ayuda">Son las secciones de la tienda. El orden decide cómo salen en el menú.</p>
        <div class="tabla-env"><table class="filas"><thead><tr><th>Orden</th><th>Nombre</th><th>Descripción</th><th class="num">Productos</th><th></th></tr></thead>
        <tbody>${l.map(c => `<tr data-id="${h(c.id)}">
          <td><input class="num-in" type="number" data-k="orden" value="${c.orden}"></td>
          <td><input data-k="nombre" value="${h(c.nombre)}" maxlength="40"></td>
          <td><input data-k="desc" value="${h(c.desc)}" maxlength="200"></td>
          <td class="num">${prods.filter(p => p.cat === c.id).length}</td>
          <td style="white-space:nowrap"><button class="btn btn--pri btn--peq" data-guardar>Guardar</button> <button class="btn btn--peligro btn--peq" data-borrar>Borrar</button></td></tr>`).join('')}
          <tr><td><input class="num-in" type="number" id="ordenNueva" value="${(l.at(-1)?.orden || 0) + 1}"></td><td><input id="nombreNueva" placeholder="Nueva categoría"></td><td><input id="descNueva" placeholder="Descripción"></td><td></td><td><button class="btn btn--peq" id="anadirCat">+ Añadir</button></td></tr>
        </tbody></table></div>
      </section>`;
    const fila = tr => Object.fromEntries($$('[data-k]', tr).map(i => [i.dataset.k, i.value]));
    $$('[data-guardar]', vista).forEach(b => b.addEventListener('click', async () => { const tr = b.closest('tr'); await intentar(() => api('PUT', '/api/admin/categorias/' + tr.dataset.id, fila(tr)), 'Categoría guardada'); }));
    $$('[data-borrar]', vista).forEach(b => b.addEventListener('click', async () => {
      if (!confirm('¿Borrar esta categoría?')) return;
      await intentar(() => api('DELETE', '/api/admin/categorias/' + b.closest('tr').dataset.id), 'Categoría borrada'); enrutar();
    }));
    $('#anadirCat').addEventListener('click', async () => {
      await intentar(() => api('POST', '/api/admin/categorias', { nombre: $('#nombreNueva').value, desc: $('#descNueva').value, orden: $('#ordenNueva').value }), 'Categoría creada'); enrutar();
    });
  }

  /* ---------- Servicios (celebraciones) ---------- */
  const ARTES_SERV = [['mesaDulce', 'Mesa dulce'], ['globos', 'Globos'], ['anillos', 'Tarta de boda'], ['cupcakes', 'Cupcakes'], ['rodillo', 'Taller'], ['empresa', 'Empresa'], ['macarons', 'Macarons'], ['galletas', 'Galletas'], ['tarta', 'Tarta']];
  async function servicios() {
    const l = await leer('servicios');
    vista.innerHTML = `
      <div class="cab-vista"><h1>Celebraciones</h1><a class="btn btn--pri" href="#servicio/nuevo">+ Añadir servicio</a></div>
      <section class="tarjeta"><p class="ayuda">Los servicios que salen en la página Celebraciones y en el formulario de presupuesto.</p>
      <table><thead><tr><th></th><th>Servicio</th><th class="num">Desde</th><th>Visible</th></tr></thead><tbody>
      ${l.map(s => `<tr class="clic${s.activo ? '' : ' inactivo'}" data-ir="#servicio/${h(s.id)}"><td><div class="mini">${(Arte[s.arte] || Arte.tarta)({})}</div></td><td><strong>${h(s.nombre)}</strong><div class="sub">${h(s.desc)}</div></td><td class="num">${euro(s.desde)}<div class="sub">${h(s.unidad)}</div></td><td>${s.activo ? 'Sí' : 'No'}</td></tr>`).join('')}
      </tbody></table></section>`;
    $$('tr[data-ir]', vista).forEach(tr => tr.addEventListener('click', () => location.hash = tr.dataset.ir));
  }

  async function servicio(id) {
    const l = await leer('servicios'), nuevo = id === 'nuevo';
    const s = nuevo ? { nombre: '', desc: '', desde: '', unidad: 'por persona', porPersona: true, incluye: [], arte: 'mesaDulce', activo: true } : l.find(x => x.id === id);
    if (!s) throw new Error('Servicio no encontrado.');
    vista.innerHTML = `
      <a class="volver" href="#servicios">← Celebraciones</a>
      <div class="cab-vista"><h1>${nuevo ? 'Nuevo servicio' : h(s.nombre)}</h1></div>
      <form id="formServ" data-cambios><section class="tarjeta">
        <label class="campo">Nombre <input name="nombre" required maxlength="80" value="${h(s.nombre)}"></label>
        <label class="campo">Descripción <textarea name="desc" rows="3" maxlength="400">${h(s.desc)}</textarea></label>
        <div class="fila">
          <label class="campo">Precio desde (€) <input name="desde" type="number" step="0.01" min="0" required value="${h(s.desde)}"></label>
          <label class="campo">Unidad <input name="unidad" maxlength="30" value="${h(s.unidad)}" placeholder="por persona, el pack…"></label>
          <label class="campo">Dibujo <select name="arte">${ARTES_SERV.map(([k, t]) => `<option value="${k}"${k === s.arte ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
        </div>
        <label class="campo">Qué incluye <small>Una cosa por línea.</small><textarea name="incluye" rows="4">${h(s.incluye.join('\n'))}</textarea></label>
        <label class="check"><input type="checkbox" name="porPersona"${s.porPersona ? ' checked' : ''}> El precio es por persona o ración (calcula un total orientativo según los invitados)</label>
        <label class="check"><input type="checkbox" name="activo"${s.activo ? ' checked' : ''}> Visible en la web</label>
      </section>
      <div class="acciones-form"><button class="btn btn--pri" type="submit">${nuevo ? 'Crear' : 'Guardar cambios'}</button>${nuevo ? '' : '<button type="button" class="btn btn--peligro" id="borrarServ">Borrar</button>'}</div></form>`;
    const f = $('#formServ');
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const d = { nombre: f.nombre.value, desc: f.desc.value, desde: f.desde.value, unidad: f.unidad.value, arte: f.arte.value, incluye: f.incluye.value.split('\n'), porPersona: f.porPersona.checked, activo: f.activo.checked };
      await intentar(() => nuevo ? api('POST', '/api/admin/servicios', d) : api('PUT', '/api/admin/servicios/' + s.id, d), 'Guardado');
      sinGuardar = false; location.hash = '#servicios';
    });
    if (!nuevo) $('#borrarServ').addEventListener('click', async () => {
      if (!confirm(`¿Borrar «${s.nombre}»? No se puede deshacer.`)) return;
      sinGuardar = false; await intentar(() => api('DELETE', '/api/admin/servicios/' + s.id), 'Borrado'); location.hash = '#servicios';
    });
  }

  /* ---------- Tarta a medida ---------- */
  const GRUPOS = { tamano: ['Tamaños', 'precio base'], bizcocho: ['Bizcochos', 'suplemento'], relleno: ['Rellenos', 'suplemento'], cobertura: ['Coberturas', 'suplemento'], extras: ['Extras', 'precio'], dietas: ['Dietas especiales', 'suplemento'] };
  const DECOS = ['', 'flores', 'fresas', 'oro', 'velas', 'frutos', 'chocolate'];
  async function medida() {
    const c = await leer('configurador');
    const fila = (g, o = {}) => `<tr>
      <td><input data-k="nombre" value="${h(o.nombre || '')}" maxlength="40" placeholder="Nombre"></td>
      <td><input class="num-in" data-k="precio" type="number" step="0.5" min="0" value="${h(o.precio ?? 0)}"></td>
      ${['bizcocho', 'relleno', 'cobertura'].includes(g) ? `<td><input type="color" data-k="color" value="${h(o.color || '#cccccc')}" title="Color"></td>` : ''}
      ${g === 'cobertura' ? `<td><input type="color" data-k="topping" value="${h(o.topping || '#cccccc')}" title="Color del goteo"></td>` : ''}
      ${g === 'tamano' ? `<td><select data-k="pisos">${[1, 2, 3].map(n => `<option${n === (o.pisos || 1) ? ' selected' : ''}>${n}</option>`).join('')}</select></td>` : ''}
      ${g === 'extras' ? `<td><select data-k="deco">${DECOS.map(d => `<option value="${d}"${d === (o.deco || '') ? ' selected' : ''}>${d || '—'}</option>`).join('')}</select></td>` : ''}
      <td><input type="hidden" data-k="id" value="${h(o.id || '')}"><button type="button" class="btn btn--peligro btn--peq" data-quitar>Quitar</button></td></tr>`;
    const cabeza = g => `<tr><th>Nombre</th><th>${GRUPOS[g][1]} €</th>${['bizcocho', 'relleno', 'cobertura'].includes(g) ? '<th>Color</th>' : ''}${g === 'cobertura' ? '<th>Goteo</th>' : ''}${g === 'tamano' ? '<th>Pisos</th>' : ''}${g === 'extras' ? '<th>Dibujo</th>' : ''}<th></th></tr>`;
    vista.innerHTML = `
      <div class="cab-vista"><h1>Tarta a medida</h1><a class="btn" target="_blank" href="/tartas-a-medida">Ver en la web ↗</a></div>
      <p class="ayuda">Opciones y precios del configurador. El precio final = tamaño + suplementos. Los colores son los del dibujo de la tarta.</p>
      <form id="formMedida" data-cambios>
        ${Object.keys(GRUPOS).map(g => `<section class="tarjeta" data-grupo="${g}"><h2>${GRUPOS[g][0]}</h2>
          <div class="tabla-env"><table class="filas"><thead>${cabeza(g)}</thead><tbody>${(c[g] || []).map(o => fila(g, o)).join('')}</tbody></table></div>
          <button type="button" class="btn btn--peq" data-anadir="${g}" style="margin-top:.6rem">+ Añadir opción</button></section>`).join('')}
        <div class="acciones-form"><button class="btn btn--pri" type="submit">Guardar todo</button></div>
      </form>`;
    const f = $('#formMedida');
    f.addEventListener('click', e => {
      const q = e.target.closest('[data-quitar]');
      if (q) { if ($$('tr', q.closest('tbody')).length <= 1) return toast('Tiene que quedar al menos una opción.', true); q.closest('tr').remove(); sinGuardar = true; }
      const a = e.target.closest('[data-anadir]');
      if (a) { $('tbody', a.closest('section')).insertAdjacentHTML('beforeend', fila(a.dataset.anadir)); sinGuardar = true; }
    });
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const datos = {};
      $$('[data-grupo]', f).forEach(sec => {
        datos[sec.dataset.grupo] = $$('tbody tr', sec).map(tr => {
          const o = Object.fromEntries($$('[data-k]', tr).map(i => [i.dataset.k, i.value]));
          if (!o.id) o.id = o.nombre.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
          if (o.deco === '') delete o.deco;
          return o;
        }).filter(o => o.nombre.trim());
      });
      await intentar(() => api('PUT', '/api/admin/configurador', datos), 'Configurador guardado');
      sinGuardar = false; enrutar();
    });
  }

  /* ---------- Ajustes ---------- */
  async function ajustes() {
    const a = await leer('ajustes');
    const t = (k, label, extra = '', ayuda = '') => `<label class="campo">${label}${ayuda ? ` <small>${ayuda}</small>` : ''}<input name="${k}" value="${h(a[k])}" ${extra}></label>`;
    const ta = (k, label, filas = 3, ayuda = '') => `<label class="campo">${label}${ayuda ? ` <small>${ayuda}</small>` : ''}<textarea name="${k}" rows="${filas}">${h(a[k])}</textarea></label>`;
    vista.innerHTML = `
      <div class="cab-vista"><h1>Ajustes y textos</h1></div>
      <form id="formAj" data-cambios>
        <section class="tarjeta"><h2>Pedidos online</h2>
          <label class="check"><input type="checkbox" name="pedidosAbiertos"${a.pedidosAbiertos ? ' checked' : ''}> Aceptar pedidos en la web <span class="sub">(desmárcalo en vacaciones)</span></label>
          <div class="fila">
            ${t('envioPrecio', 'Precio del envío (€)', 'type="number" step="0.01" min="0"')}
            ${t('envioGratisDesde', 'Envío gratis desde (€)', 'type="number" step="1" min="0"')}
            ${t('antelacionObrador', 'Antelación tartas y dulces (horas)', 'type="number" min="0"')}
            ${t('antelacionDespensa', 'Antelación ingredientes (horas)', 'type="number" min="0"')}
          </div>
          ${ta('franjas', 'Horas de entrega', 2, 'Una por línea.')}
          ${ta('diasCerrado', 'Días cerrados', 2, 'Una fecha por línea, formato 2026-12-25. Esos días no se puede pedir.')}
        </section>
        <section class="tarjeta"><h2>Tamaños de tarta</h2>
          <p class="ayuda">Multiplicador sobre el precio del producto. Ej.: 1,55 = un 55 % más caro que el tamaño pequeño.</p>
          <table class="filas" id="tamanos"><thead><tr><th>Nombre</th><th>Multiplicador</th><th></th></tr></thead><tbody>
          ${a.tamanos.map(x => `<tr><td><input data-k="nombre" value="${h(x.nombre)}"><input type="hidden" data-k="id" value="${h(x.id)}"></td><td><input class="num-in" data-k="factor" type="number" step="0.05" min="0.1" value="${x.factor}"></td><td><button type="button" class="btn btn--peligro btn--peq" data-quitar>Quitar</button></td></tr>`).join('')}
          </tbody></table>
          <button type="button" class="btn btn--peq" id="masTamano" style="margin-top:.6rem">+ Añadir tamaño</button>
        </section>
        <section class="tarjeta"><h2>Datos del negocio</h2>
          <div class="fila">${t('nombre', 'Nombre', 'required maxlength="40"')}${t('subtitulo', 'Subtítulo', 'maxlength="60"')}${t('ciudad', 'Ciudad', 'maxlength="40"')}</div>
          ${t('direccion', 'Dirección', 'maxlength="120"')}
          <div class="fila">${t('telefono', 'Teléfono', 'maxlength="20"')}${t('whatsapp', 'WhatsApp', 'maxlength="15"', 'Con prefijo, sin espacios: 34600000000')}${t('email', 'Email', 'type="email" required')}</div>
          ${t('instagram', 'Enlace de Instagram', 'maxlength="200"')}
          ${ta('horario', 'Horario', 3, 'Una línea por tramo.')}
        </section>
        <section class="tarjeta"><h2>Textos de la web</h2>
          ${t('aviso', 'Aviso de la franja superior', 'maxlength="200"', 'Vacío para quitarlo.')}
          ${t('portadaTitulo', 'Titular de la portada', 'maxlength="140"')}
          ${ta('portadaTexto', 'Texto de la portada', 3)}
          ${t('nosotrosTitulo', 'Título de «Nosotros»', 'maxlength="100"')}
          ${ta('nosotrosTexto', 'Texto de «Nosotros»', 8, 'Deja una línea en blanco entre párrafos.')}
        </section>
        <section class="tarjeta"><h2>Preguntas frecuentes</h2>
          <div id="faq">${a.faq.map(f => `<div class="fila-faq" style="border-bottom:1px solid var(--linea);padding:.6rem 0"><label class="campo">Pregunta <input data-k="p" value="${h(f.p)}"></label><label class="campo">Respuesta <textarea data-k="r" rows="2">${h(f.r)}</textarea></label><button type="button" class="btn btn--peligro btn--peq" data-quitar-faq>Quitar pregunta</button></div>`).join('')}</div>
          <button type="button" class="btn btn--peq" id="masFaq" style="margin-top:.6rem">+ Añadir pregunta</button>
        </section>
        <div class="acciones-form"><button class="btn btn--pri" type="submit">Guardar ajustes</button></div>
      </form>`;
    const f = $('#formAj');
    f.franjas.value = a.franjas.join('\n'); f.diasCerrado.value = (a.diasCerrado || []).join('\n');
    f.addEventListener('click', e => {
      if (e.target.closest('[data-quitar]')) { e.target.closest('tr').remove(); sinGuardar = true; }
      if (e.target.closest('[data-quitar-faq]')) { e.target.closest('.fila-faq').remove(); sinGuardar = true; }
    });
    $('#masTamano').addEventListener('click', () => $('#tamanos tbody').insertAdjacentHTML('beforeend', `<tr><td><input data-k="nombre" placeholder="20 raciones"><input type="hidden" data-k="id" value="t${Date.now().toString(36)}"></td><td><input class="num-in" data-k="factor" type="number" step="0.05" min="0.1" value="1"></td><td><button type="button" class="btn btn--peligro btn--peq" data-quitar>Quitar</button></td></tr>`));
    $('#masFaq').addEventListener('click', () => $('#faq').insertAdjacentHTML('beforeend', `<div class="fila-faq" style="border-bottom:1px solid var(--linea);padding:.6rem 0"><label class="campo">Pregunta <input data-k="p"></label><label class="campo">Respuesta <textarea data-k="r" rows="2"></textarea></label><button type="button" class="btn btn--peligro btn--peq" data-quitar-faq>Quitar pregunta</button></div>`));
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const d = Object.fromEntries([...new FormData(f)].filter(([k]) => !['franjas', 'diasCerrado'].includes(k)));
      d.pedidosAbiertos = f.pedidosAbiertos.checked;
      d.franjas = f.franjas.value.split('\n').map(s => s.trim()).filter(Boolean);
      d.diasCerrado = f.diasCerrado.value.split('\n').map(s => s.trim()).filter(Boolean);
      d.tamanos = $$('#tamanos tbody tr').map(tr => Object.fromEntries($$('[data-k]', tr).map(i => [i.dataset.k, i.value]))).filter(x => x.nombre.trim());
      d.faq = $$('.fila-faq').map(div => ({ p: $('[data-k=p]', div).value, r: $('[data-k=r]', div).value }));
      await intentar(() => api('PUT', '/api/admin/ajustes', d), 'Ajustes guardados');
      sinGuardar = false;
    });
  }

  /* ---------- Avisos por email ---------- */
  const PRESETS = {
    gmail: { host: 'smtp.gmail.com', puerto: 465, seguridad: 'ssl', nota: 'En Gmail necesitas una «contraseña de aplicación» (Cuenta de Google → Seguridad → Verificación en dos pasos → Contraseñas de aplicaciones). La contraseña normal no funciona.' },
    outlook: { host: 'smtp-mail.outlook.com', puerto: 587, seguridad: 'starttls', nota: 'En Outlook o Hotmail puede que tengas que activar «SMTP autenticado» en la configuración de la cuenta.' },
    ionos: { host: 'smtp.ionos.es', puerto: 465, seguridad: 'ssl', nota: 'Usa el email completo como usuario y su contraseña.' },
    hostinger: { host: 'smtp.hostinger.com', puerto: 465, seguridad: 'ssl', nota: 'Usa el email completo como usuario y su contraseña.' }
  };
  async function correo() {
    const c = await api('GET', '/api/admin/correo');
    const estadoUltimo = u => u ? `<p class="${u.ok ? 'sub' : 'error'}" style="margin:.4rem 0 0">Último envío (${fechaHora(u.fecha)}): ${u.ok ? '✓ ' : '✗ '}${h(u.detalle)}</p>` : '<p class="sub" style="margin:.4rem 0 0">Todavía no se ha enviado ningún email.</p>';
    vista.innerHTML = `
      <div class="cab-vista"><h1>Avisos por email</h1></div>
      <p class="ayuda">Recibe un email cada vez que entre un pedido, un presupuesto o un mensaje. Si respondes a ese email, le contestas directamente al cliente.</p>
      <form id="formCorreo" data-cambios>
        <section class="tarjeta"><h2>Qué avisar</h2>
          <label class="check"><input type="checkbox" name="activo"${c.activo ? ' checked' : ''}> <strong>Avisos por email activados</strong></label>
          <label class="campo">Email que recibe los avisos <input name="destino" type="email" value="${h(c.destino)}" placeholder="pedidos@tunegocio.es"></label>
          <label class="check"><input type="checkbox" name="avisoPedidos"${c.avisoPedidos ? ' checked' : ''}> Pedidos nuevos</label>
          <label class="check"><input type="checkbox" name="avisoPresupuestos"${c.avisoPresupuestos ? ' checked' : ''}> Solicitudes de presupuesto</label>
          <label class="check"><input type="checkbox" name="avisoMensajes"${c.avisoMensajes ? ' checked' : ''}> Mensajes de contacto</label>
          <label class="check"><input type="checkbox" name="confirmarCliente"${c.confirmarCliente ? ' checked' : ''}> Mandar también al cliente un email con el resumen de su pedido</label>
          ${estadoUltimo(c.ultimo)}
        </section>
        <section class="tarjeta"><h2>Cuenta de correo que envía</h2>
          <p class="ayuda">Los datos del servidor de salida (SMTP) de vuestro correo. Atajos:
            ${Object.keys(PRESETS).map(k => `<button type="button" class="btn btn--peq" data-preset="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join(' ')}</p>
          <p class="ayuda" id="notaPreset"></p>
          <div class="fila">
            <label class="campo">Servidor SMTP <input name="host" value="${h(c.host)}" placeholder="smtp.gmail.com"></label>
            <label class="campo">Puerto <input name="puerto" type="number" min="1" max="65535" value="${h(c.puerto)}"></label>
            <label class="campo">Seguridad <select name="seguridad">
              <option value="ssl"${c.seguridad === 'ssl' ? ' selected' : ''}>SSL (normalmente puerto 465)</option>
              <option value="starttls"${c.seguridad === 'starttls' ? ' selected' : ''}>STARTTLS (normalmente puerto 587)</option>
              <option value="ninguna"${c.seguridad === 'ninguna' ? ' selected' : ''}>Ninguna (solo para pruebas)</option></select></label>
          </div>
          <div class="fila">
            <label class="campo">Usuario <small>Normalmente el email completo</small><input name="usuario" value="${h(c.usuario)}" autocomplete="off"></label>
            <label class="campo">Contraseña <small>${c.claveGuardada ? 'Guardada. Déjala vacía para no cambiarla.' : 'Sin guardar.'}</small><input name="clave" type="password" autocomplete="new-password" placeholder="${c.claveGuardada ? '••••••••' : ''}"></label>
            <label class="campo">Remitente <small>Vacío = el usuario</small><input name="remitente" type="email" value="${h(c.remitente)}"></label>
          </div>
          <label class="campo">Dirección de la web <small>Para el enlace al panel dentro del email. Ej.: https://almibar-granada.es</small><input name="urlWeb" value="${h(c.urlWeb)}" placeholder="https://"></label>
        </section>
        <div class="acciones-form">
          <button class="btn btn--pri" type="submit">Guardar</button>
          <button class="btn" type="button" id="probarCorreo">Guardar y enviar email de prueba</button>
        </div>
      </form>`;
    const f = $('#formCorreo');
    $$('[data-preset]', f).forEach(b => b.addEventListener('click', () => {
      const p = PRESETS[b.dataset.preset];
      f.host.value = p.host; f.puerto.value = p.puerto; f.seguridad.value = p.seguridad; $('#notaPreset').textContent = p.nota; sinGuardar = true;
    }));
    const datos = () => ({
      activo: f.activo.checked, destino: f.destino.value, avisoPedidos: f.avisoPedidos.checked, avisoPresupuestos: f.avisoPresupuestos.checked,
      avisoMensajes: f.avisoMensajes.checked, confirmarCliente: f.confirmarCliente.checked, host: f.host.value.trim(), puerto: f.puerto.value,
      seguridad: f.seguridad.value, usuario: f.usuario.value.trim(), clave: f.clave.value, remitente: f.remitente.value.trim(), urlWeb: f.urlWeb.value.trim()
    });
    f.addEventListener('submit', async e => {
      e.preventDefault();
      await intentar(() => api('PUT', '/api/admin/correo', datos()), 'Guardado'); sinGuardar = false; enrutar();
    });
    $('#probarCorreo').addEventListener('click', async () => {
      const b = $('#probarCorreo'); b.disabled = true; b.textContent = 'Enviando…';
      try {
        await api('PUT', '/api/admin/correo', datos()); sinGuardar = false;
        await api('POST', '/api/admin/correo/prueba', {});
        toast('Email de prueba enviado. Mira tu bandeja de entrada.');
      } catch (err) { toast(err.message, true); }
      enrutar();
    });
  }

  /* ---------- Cuenta ---------- */
  async function cuenta() {
    vista.innerHTML = `
      <div class="cab-vista"><h1>Cuenta</h1><button class="btn" id="salir">Cerrar sesión</button></div>
      <form class="tarjeta" id="formClave" style="max-width:460px"><h2>Cambiar contraseña</h2>
        <label class="campo">Contraseña actual <input type="password" name="actual" autocomplete="current-password" required></label>
        <label class="campo">Nueva contraseña <small>Mínimo 10 caracteres.</small><input type="password" name="nueva" autocomplete="new-password" minlength="10" required></label>
        <label class="campo">Repite la nueva <input type="password" name="repite" autocomplete="new-password" required></label>
        <button class="btn btn--pri" type="submit">Cambiar</button>
      </form>
      <section class="tarjeta" style="max-width:460px"><h2>Copias de seguridad</h2>
        <p class="ayuda">Todos los datos están en la carpeta <code>datos/</code> del servidor, y las fotos en <code>public/uploads/</code>. Copia esas dos carpetas de vez en cuando.</p></section>`;
    $('#salir').addEventListener('click', async () => { await api('POST', '/api/admin/salir', {}); mostrarEntrar(); });
    $('#formClave').addEventListener('submit', async e => {
      e.preventDefault(); const f = e.target;
      if (f.nueva.value !== f.repite.value) return toast('Las contraseñas nuevas no coinciden.', true);
      await intentar(() => api('POST', '/api/admin/clave', { actual: f.actual.value, nueva: f.nueva.value }), 'Contraseña cambiada'); f.reset();
    });
  }

  arrancar();
})();
