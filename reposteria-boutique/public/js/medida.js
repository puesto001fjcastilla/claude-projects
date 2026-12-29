(() => {
  const C = JSON.parse(document.getElementById('datosConf').textContent);
  const f = document.getElementById('conf');
  const uno = (g, id) => C[g].find(o => o.id === id);

  function seleccion() {
    return {
      bizcocho: f.bizcocho.value, relleno: f.relleno.value, cobertura: f.cobertura.value, tamano: f.tamano.value,
      extras: [...f.querySelectorAll('input[name=extras]:checked')].map(i => i.value),
      dieta: f.dieta.value, mensaje: f.mensaje.value.trim()
    };
  }

  function pintar() {
    const s = seleccion();
    const b = uno('bizcocho', s.bizcocho), r = uno('relleno', s.relleno), c = uno('cobertura', s.cobertura), t = uno('tamano', s.tamano);
    const extras = C.extras.filter(x => s.extras.includes(x.id)), dieta = C.dietas.find(d => d.id === s.dieta);
    const precio = t.precio + b.precio + r.precio + c.precio + extras.reduce((a, x) => a + x.precio, 0) + (dieta ? dieta.precio : 0);
    const deco = (extras.find(x => x.deco) || {}).deco || 'ninguna';
    document.getElementById('dibujo').innerHTML = Arte.tarta({
      pisos: t.pisos || 1, cobertura: c.color, topping: c.topping, crema: r.color, bizcocho: b.color,
      deco, goteado: s.extras.includes('goteo'), texto: s.mensaje
    });
    document.getElementById('precio').textContent = euro(precio);
    document.getElementById('resumen').textContent = [t.nombre, `${b.nombre} con ${r.nombre.toLowerCase()}`, `cobertura ${c.nombre.toLowerCase()}`,
      extras.map(x => x.nombre.toLowerCase()).join(', '), dieta && dieta.nombre.toLowerCase()].filter(Boolean).join(' · ');
  }

  f.addEventListener('input', pintar);
  f.addEventListener('change', pintar);
  f.addEventListener('submit', e => {
    e.preventDefault();
    Cesta.anadir({ tipo: 'medida', sel: seleccion(), cantidad: 1 });
    avisar('Tu tarta a medida está en la cesta. <a href="/cesta">Ver la cesta</a>');
  });
  pintar();
})();
