(() => {
  const sel = document.getElementById('selServicio'), inv = document.querySelector('input[name=invitados]');
  const fecha = document.querySelector('#presupuesto input[name=fecha]'), est = document.getElementById('estimacion');
  const d = new Date(); d.setDate(d.getDate() + 3);
  fecha.min = d.toISOString().slice(0, 10);

  function estimar() {
    const o = sel.selectedOptions[0]; if (!o) return;
    const desde = +o.dataset.desde, n = +inv.value || 0;
    est.innerHTML = o.dataset.pp === '1' && n
      ? `Orientativo para ${n} ${o.dataset.unidad.includes('ración') ? 'raciones' : 'personas'}: <strong>desde ${euro(Math.round(desde * n))}</strong>`
      : `Precio de partida: <strong>${euro(desde)}</strong> ${escapar(o.dataset.unidad)}`;
  }
  sel.addEventListener('change', estimar);
  inv.addEventListener('input', estimar);
  document.querySelectorAll('[data-servicio]').forEach(a => a.addEventListener('click', () => { sel.value = a.dataset.servicio; estimar(); }));
  const hash = location.hash.slice(1);
  if ([...sel.options].some(o => o.value === hash)) sel.value = hash;
  estimar();
})();
