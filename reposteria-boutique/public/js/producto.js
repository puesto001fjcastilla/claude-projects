(() => {
  const f = document.querySelector('[data-anadir]');
  if (!f) return;
  const input = f.cantidad, precio = document.querySelector('[data-precio]');
  const fijar = n => { input.value = Math.min(50, Math.max(1, n || 1)); };
  f.querySelector('[data-mas]').addEventListener('click', () => fijar(+input.value + 1));
  f.querySelector('[data-menos]').addEventListener('click', () => fijar(+input.value - 1));
  input.addEventListener('change', () => fijar(parseInt(input.value, 10)));
  f.querySelectorAll('input[name=tamano]').forEach(r => r.addEventListener('change', () => { precio.textContent = euro(+r.dataset.precio); }));
  const marcado = f.querySelector('input[name=tamano]:checked');
  if (marcado) precio.textContent = euro(+marcado.dataset.precio);

  f.addEventListener('submit', e => {
    e.preventDefault();
    const t = f.querySelector('input[name=tamano]:checked');
    Cesta.anadir({ tipo: 'producto', id: f.dataset.id, tamano: t ? t.value : '', cantidad: +input.value });
    avisar(`Añadido: ${escapar(f.dataset.nombre)}. <a href="/cesta">Ver la cesta</a>`);
    fijar(1);
  });
})();
