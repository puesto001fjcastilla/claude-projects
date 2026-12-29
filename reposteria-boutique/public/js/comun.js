/* Código común a todas las páginas: cesta, menú, avisos y formularios. */
const Cesta = (() => {
  const CLAVE = 'almibar-cesta';
  const leer = () => { try { const c = JSON.parse(localStorage.getItem(CLAVE)); return Array.isArray(c) ? c : []; } catch { return []; } };
  const guardar = c => { localStorage.setItem(CLAVE, JSON.stringify(c)); pintarContador(); };
  const contar = () => leer().reduce((s, l) => s + (l.cantidad || 0), 0);
  function anadir(linea) {
    const c = leer();
    const igual = c.find(l => l.tipo === 'producto' && linea.tipo === 'producto' && l.id === linea.id && (l.tamano || '') === (linea.tamano || ''));
    if (igual) igual.cantidad = Math.min(50, igual.cantidad + linea.cantidad);
    else c.push({ ...linea, clave: Date.now().toString(36) + Math.random().toString(36).slice(2, 5) });
    guardar(c);
  }
  function pintarContador() {
    const n = contar();
    document.querySelectorAll('[data-num-cesta]').forEach(e => { e.textContent = n; e.classList.toggle('lleno', n > 0); });
  }
  return { leer, guardar, anadir, contar, pintarContador };
})();

function avisar(html, ms = 4000) {
  const a = document.getElementById('avisoFlotante');
  if (!a) return;
  a.innerHTML = html; a.classList.add('visible');
  clearTimeout(avisar.t); avisar.t = setTimeout(() => a.classList.remove('visible'), ms);
}

async function enviarJSON(url, datos) {
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || 'No se ha podido enviar. Inténtalo de nuevo.');
  return j;
}

const euro = n => (Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')) + ' €';
const escapar = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

(() => {
  Cesta.pintarContador();
  addEventListener('storage', Cesta.pintarContador);

  const boton = document.getElementById('botonMenu'), nav = document.getElementById('nav');
  if (boton) boton.addEventListener('click', () => {
    const abierto = nav.classList.toggle('abierto');
    boton.setAttribute('aria-expanded', abierto);
    boton.textContent = abierto ? 'Cerrar' : 'Menú';
  });

  document.querySelectorAll('[data-autoenvio]').forEach(s => s.addEventListener('change', () => s.form.submit()));

  // Formularios de contacto y presupuesto
  document.querySelectorAll('form[data-formulario]').forEach(f => {
    const trampa = document.createElement('input');
    Object.assign(trampa, { type: 'text', name: 'web', tabIndex: -1, autocomplete: 'off', className: 'oculto' });
    trampa.setAttribute('aria-hidden', 'true');
    f.appendChild(trampa);
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const estado = f.querySelector('.formulario__estado'), btn = f.querySelector('[type=submit]');
      const datos = Object.fromEntries(new FormData(f));
      datos.privacidad = !!datos.privacidad;
      btn.disabled = true; estado.className = 'formulario__estado'; estado.textContent = 'Enviando…';
      try {
        const r = await enviarJSON(f.dataset.formulario, datos);
        estado.textContent = r.mensaje || 'Enviado.'; estado.classList.add('ok'); f.reset();
      } catch (err) { estado.textContent = err.message; estado.classList.add('mal'); }
      btn.disabled = false;
    });
  });
})();
