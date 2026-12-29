/* Ilustraciones SVG generadas por código (sin fotos).
   Cuando el negocio tenga fotos reales, se sustituyen por <img>. */
const Arte = (() => {
  const svg = (inner, vb = '0 0 200 200') =>
    `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${inner}</svg>`;

  const plato = (y = 172, w = 150) =>
    `<ellipse cx="100" cy="${y + 6}" rx="${w / 2 + 6}" ry="9" fill="#000" opacity=".06"/>
     <ellipse cx="100" cy="${y}" rx="${w / 2}" ry="10" fill="#fff"/>
     <ellipse cx="100" cy="${y - 2}" rx="${w / 2 - 8}" ry="6" fill="#f3ece6"/>`;

  const goteo = (x, y, w, color) => {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="9" rx="4" fill="${color}"/>`;
    const n = Math.max(4, Math.round(w / 14)), paso = (w - 12) / (n - 1);
    for (let i = 0; i < n; i++) {
      const largo = 12 + ((i * 37) % 15);
      s += `<rect x="${x + 3 + i * paso}" y="${y}" width="7" height="${largo}" rx="3.5" fill="${color}"/>`;
    }
    return s;
  };

  const decoracion = (tipo, cx, y, w) => {
    const r = [];
    if (tipo === 'fresas') {
      for (let i = 0; i < 5; i++) {
        const x = cx - w / 2 + 14 + i * ((w - 28) / 4);
        r.push(`<path d="M${x - 7} ${y - 2}q7 22 14 0q-7 -6 -14 0z" fill="#d6344f"/><path d="M${x - 5} ${y - 3}l5 -5 5 5z" fill="#6f8f5a"/>`);
      }
    } else if (tipo === 'frutos') {
      for (let i = 0; i < 9; i++) {
        const x = cx - w / 2 + 10 + i * ((w - 20) / 8), c = ['#4b3a7a', '#c2456b', '#2f2a52'][i % 3];
        r.push(`<circle cx="${x}" cy="${y - 4 - (i % 2) * 3}" r="5" fill="${c}"/>`);
      }
      r.push(`<path d="M${cx - 4} ${y - 14}q8 -10 16 -4q-8 6 -16 4z" fill="#6f8f5a"/>`);
    } else if (tipo === 'flores') {
      [[-.32, 0], [0, -4], [.3, 1]].forEach(([dx, dy], i) => {
        const x = cx + dx * w, yy = y - 6 + dy, c = ['#f7b6c2', '#fff', '#e98aa0'][i];
        for (let p = 0; p < 5; p++) {
          const a = (p / 5) * Math.PI * 2;
          r.push(`<circle cx="${x + Math.cos(a) * 6}" cy="${yy + Math.sin(a) * 6}" r="5" fill="${c}" stroke="#e7cfd3" stroke-width=".6"/>`);
        }
        r.push(`<circle cx="${x}" cy="${yy}" r="3.5" fill="#e8c66a"/>`);
      });
    } else if (tipo === 'chocolate') {
      for (let i = 0; i < 6; i++) {
        const x = cx - w / 2 + 12 + i * ((w - 24) / 5);
        r.push(`<path d="M${x - 6} ${y - 1}q6 -16 12 0z" fill="#fbeee4"/><circle cx="${x}" cy="${y - 11}" r="3" fill="#5a2e22"/>`);
      }
    } else if (tipo === 'velas') {
      [-.25, 0, .25].forEach((dx, i) => {
        const x = cx + dx * w, c = ['#9fc7d9', '#f7b6c2', '#e8c66a'][i];
        r.push(`<rect x="${x - 2.5}" y="${y - 26}" width="5" height="24" rx="2" fill="${c}"/><path d="M${x} ${y - 38}q5 7 0 10q-5 -3 0 -10z" fill="#f4a83a"/>`);
      });
    } else if (tipo === 'oro') {
      for (let i = 0; i < 14; i++) {
        const x = cx - w / 2 + 8 + ((i * 53) % (w - 16)), yy = y - 3 - ((i * 17) % 7);
        r.push(`<circle cx="${x}" cy="${yy}" r="${1.5 + (i % 3)}" fill="#d4ad5f"/>`);
      }
    }
    return r.join('');
  };

  /* Tarta: pisos 1-3, colores y decoración */
  function tarta({ cobertura = '#f6d3da', crema = '#fff6ee', bizcocho = '#f1d49b', topping = '#c2456b', deco = 'fresas', pisos = 1, goteado = true, texto = '' } = {}) {
    const anchos = [130, 96, 66].slice(0, pisos), alto = pisos === 1 ? 62 : 44;
    let y = 172 - 4, s = plato(172, 160);
    anchos.forEach((w, i) => {
      const x = 100 - w / 2, top = y - alto;
      s += `<rect x="${x}" y="${top}" width="${w}" height="${alto}" rx="7" fill="${cobertura}"/>`;
      // capas visibles (línea de crema y bizcocho insinuados)
      s += `<rect x="${x}" y="${top + alto * .55}" width="${w}" height="3" fill="${crema}" opacity=".8"/>`;
      s += `<rect x="${x + 4}" y="${y - 7}" width="${w - 8}" height="3" rx="1.5" fill="${bizcocho}" opacity=".5"/>`;
      s += `<ellipse cx="100" cy="${top}" rx="${w / 2}" ry="7" fill="${crema}"/>`;
      if (goteado) s += goteo(x, top, w, topping);
      s += `<ellipse cx="100" cy="${top}" rx="${w / 2}" ry="6" fill="${goteado ? topping : crema}"/>`;
      if (i === anchos.length - 1) s += decoracion(deco, 100, top, w);
      else s += `<path d="M${x + 6} ${top + 2}q${w / 2 - 6} 10 ${w - 12} 0" stroke="${crema}" stroke-width="3" fill="none" opacity=".7"/>`;
      y = top + 2;
    });
    if (texto) s += `<text x="100" y="${172 - 4 - alto / 3}" text-anchor="middle" font-family="Shrikhand, Georgia, serif" font-size="13" fill="#5b2a2f">${esc(texto).slice(0, 22)}</text>`;
    return svg(s);
  }

  function cheesecake({ base = '#d9a86c', crema = '#fbf0dc', top = '#c2456b' } = {}) {
    return svg(plato(170, 150) +
      `<path d="M30 120h140v38a8 8 0 0 1-8 8H38a8 8 0 0 1-8-8z" fill="${crema}"/>
       <rect x="30" y="152" width="140" height="14" rx="6" fill="${base}"/>
       <ellipse cx="100" cy="120" rx="70" ry="12" fill="${top}"/>
       ${goteo(30, 118, 140, top)}
       <path d="M100 166l40 -46h30v38a8 8 0 0 1 -8 8z" fill="#fff" opacity=".18"/>`);
  }

  function cupcakes({ masa = '#d9a86c', crema = '#f6c1cc', papel = '#f3d9a6', n = 3 } = {}) {
    let s = `<rect x="22" y="140" width="156" height="34" rx="8" fill="#fff"/><rect x="22" y="140" width="156" height="8" rx="4" fill="#f0e6dd"/>`;
    const xs = n === 1 ? [100] : n === 2 ? [70, 130] : [55, 100, 145];
    xs.forEach((x, i) => {
      s += `<path d="M${x - 20} 110l6 34h28l6 -34z" fill="${papel}"/>`;
      for (let l = 0; l < 4; l++) s += `<line x1="${x - 14 + l * 9}" y1="112" x2="${x - 11 + l * 7}" y2="143" stroke="#000" opacity=".07" stroke-width="2"/>`;
      s += `<ellipse cx="${x}" cy="108" rx="24" ry="9" fill="${masa}"/>`;
      s += `<path d="M${x - 22} 106q-2 -16 12 -18q-2 -12 10 -16q12 4 10 16q14 2 12 18z" fill="${Array.isArray(crema) ? crema[i % crema.length] : crema}"/>`;
      s += `<circle cx="${x + 2}" cy="${70}" r="5" fill="#c2456b"/>`;
    });
    return svg(s);
  }

  function macarons({ colores = ['#f7b6c2', '#c9e2c1', '#f3d9a6', '#cbb7e6', '#9fc7d9', '#e98aa0'] } = {}) {
    let s = `<rect x="20" y="70" width="160" height="96" rx="10" fill="#fff"/><rect x="20" y="70" width="160" height="14" rx="6" fill="#f4d3d8"/>
             <path d="M88 70v96M112 70v96" stroke="#c9a46a" stroke-width="3" opacity=".7"/>`;
    colores.forEach((c, i) => {
      const x = 48 + (i % 3) * 52, y = 110 + Math.floor(i / 3) * 34;
      s += `<ellipse cx="${x}" cy="${y - 6}" rx="18" ry="8" fill="${c}"/><rect x="${x - 15}" y="${y - 4}" width="30" height="5" rx="2" fill="#fff6ee"/><ellipse cx="${x}" cy="${y + 5}" rx="18" ry="8" fill="${c}"/>`;
    });
    s += `<path d="M90 60q10 -18 10 -2q0 -16 10 2" stroke="#c2456b" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    return svg(s);
  }

  function galletas({ color = '#d9a86c', glaseado = '#fff' } = {}) {
    let s = plato(160, 160);
    [[60, 118], [100, 110], [140, 118], [80, 140], [122, 140]].forEach(([x, y], i) => {
      s += `<circle cx="${x}" cy="${y}" r="22" fill="${color}"/>`;
      if (i % 2) s += `<circle cx="${x}" cy="${y}" r="15" fill="${glaseado}"/><circle cx="${x}" cy="${y}" r="4" fill="#c2456b"/>`;
      else for (let k = 0; k < 4; k++) s += `<circle cx="${x - 9 + k * 6}" cy="${y - 4 + (k % 2) * 8}" r="3" fill="#4a2c2a"/>`;
    });
    return svg(s);
  }

  /* --- Ingredientes y utensilios --- */
  function saco({ color = '#f3e6d2', etiqueta = '#c2456b', texto = 'Harina' } = {}) {
    return svg(`<ellipse cx="100" cy="174" rx="54" ry="7" fill="#000" opacity=".07"/>
      <path d="M56 54q44 -12 88 0l8 112q-52 10 -104 0z" fill="${color}"/>
      <path d="M56 54q44 -12 88 0l-2 14q-42 -10 -84 0z" fill="#000" opacity=".06"/>
      <rect x="64" y="92" width="72" height="44" rx="6" fill="${etiqueta}"/>
      <text x="100" y="120" text-anchor="middle" font-family="Cormorant Garamond, serif" font-weight="700" font-size="17" fill="#fff">${esc(texto)}</text>`);
  }

  function tarro({ contenido = '#c2456b', tapa = '#c9a46a', texto = '' } = {}) {
    return svg(`<ellipse cx="100" cy="174" rx="46" ry="7" fill="#000" opacity=".07"/>
      <rect x="58" y="64" width="84" height="108" rx="16" fill="#fff" stroke="#eadfd6" stroke-width="2"/>
      <rect x="64" y="96" width="72" height="70" rx="12" fill="${contenido}"/>
      <rect x="62" y="46" width="76" height="22" rx="6" fill="${tapa}"/>
      <rect x="70" y="112" width="60" height="26" rx="4" fill="#fff" opacity=".92"/>
      <text x="100" y="130" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="700" font-size="11" fill="#4a2c2a">${esc(texto)}</text>`);
  }

  function tableta({ color = '#5a2e22', envoltorio = '#f4d3d8', texto = '70%' } = {}) {
    let s = `<g transform="rotate(-10 100 110)"><rect x="40" y="56" width="120" height="110" rx="6" fill="${color}"/>`;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
      s += `<rect x="${48 + i * 38}" y="${64 + j * 22}" width="32" height="16" rx="3" fill="#000" opacity=".15"/>`;
    s += `<rect x="36" y="128" width="128" height="44" rx="4" fill="${envoltorio}"/>
      <text x="100" y="157" text-anchor="middle" font-family="Cormorant Garamond, serif" font-weight="700" font-size="22" fill="#4a2c2a">${esc(texto)}</text></g>`;
    return svg(s);
  }

  function botes({ colores = ['#e2405c', '#f4a83a', '#4f9b6a', '#3d7fc1', '#9a5bc4'] } = {}) {
    let s = `<ellipse cx="100" cy="172" rx="80" ry="7" fill="#000" opacity=".07"/>`;
    colores.forEach((c, i) => {
      const x = 28 + i * 30;
      s += `<rect x="${x}" y="96" width="24" height="74" rx="6" fill="#fff" stroke="#eadfd6"/><rect x="${x + 3}" y="120" width="18" height="47" rx="4" fill="${c}"/><rect x="${x + 6}" y="80" width="12" height="18" rx="3" fill="#4a2c2a"/>`;
    });
    return svg(s);
  }

  function fondant({ colores = ['#fff', '#f7b6c2', '#9fc7d9'] } = {}) {
    let s = `<ellipse cx="100" cy="172" rx="70" ry="7" fill="#000" opacity=".07"/>`;
    colores.forEach((c, i) => {
      const y = 150 - i * 30;
      s += `<rect x="${42 + i * 6}" y="${y}" width="${116 - i * 12}" height="26" rx="10" fill="${c}" stroke="#eadfd6"/>`;
    });
    return svg(s);
  }

  function molde({ color = '#c9cdd2', tipo = 'redondo' } = {}) {
    if (tipo === 'bundt') return svg(`<ellipse cx="100" cy="172" rx="66" ry="7" fill="#000" opacity=".07"/>
      <path d="M38 96q62 -20 124 0l-10 64q-52 14 -104 0z" fill="${color}"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${50 + i * 20} 98l4 60" stroke="#fff" stroke-width="3" opacity=".5"/>`).join('')}
      <ellipse cx="100" cy="96" rx="62" ry="14" fill="#e3e6ea"/><ellipse cx="100" cy="96" rx="14" ry="5" fill="${color}"/>`);
    return svg(`<ellipse cx="100" cy="172" rx="70" ry="8" fill="#000" opacity=".07"/>
      <path d="M32 100v52q68 26 136 0v-52" fill="${color}"/>
      <ellipse cx="100" cy="100" rx="68" ry="18" fill="#e3e6ea"/>
      <ellipse cx="100" cy="102" rx="60" ry="14" fill="${color}" opacity=".6"/>
      <rect x="160" y="112" width="18" height="8" rx="3" fill="#8a8f96"/>`);
  }

  function manga({ color = '#f7b6c2' } = {}) {
    return svg(`<ellipse cx="100" cy="174" rx="60" ry="6" fill="#000" opacity=".07"/>
      <path d="M50 40h100l-38 108h-24z" fill="#fff" stroke="#eadfd6" stroke-width="2"/>
      <path d="M62 70h76l-30 78h-16z" fill="${color}"/>
      <path d="M90 148h20l-4 18h-12z" fill="#b9bfc6"/>
      <path d="M46 36h108" stroke="#c9a46a" stroke-width="6" stroke-linecap="round"/>`);
  }

  function batidora({ color = '#f4d3d8' } = {}) {
    return svg(`<ellipse cx="100" cy="176" rx="64" ry="6" fill="#000" opacity=".07"/>
      <path d="M60 170h80l-8 -50h-64z" fill="#e3e6ea"/>
      <rect x="70" y="40" width="80" height="44" rx="20" fill="${color}"/>
      <rect x="128" y="40" width="22" height="128" rx="10" fill="${color}"/>
      <rect x="54" y="164" width="104" height="10" rx="5" fill="${color}"/>
      <path d="M96 84v34" stroke="#8a8f96" stroke-width="4"/>
      <ellipse cx="96" cy="124" rx="10" ry="12" fill="none" stroke="#8a8f96" stroke-width="3"/>`);
  }

  /* --- Celebraciones (iconos grandes) --- */
  function mesaDulce() {
    return svg(`<rect x="10" y="150" width="180" height="10" rx="3" fill="#c9a46a"/>
      <path d="M14 160h172l-6 30H20z" fill="#fff6ee"/>
      <g transform="translate(-34 26) scale(.62)">${tarta({ pisos: 2, deco: 'flores', cobertura: '#fff', topping: '#f6d3da' }).replace(/<\/?svg[^>]*>/g, '')}</g>
      <g transform="translate(92 66) scale(.42)">${cupcakes({}).replace(/<\/?svg[^>]*>/g, '')}</g>
      <rect x="128" y="118" width="40" height="30" rx="4" fill="#fff"/><circle cx="138" cy="130" r="6" fill="#f7b6c2"/><circle cx="152" cy="132" r="6" fill="#c9e2c1"/>
      <path d="M10 20q45 30 90 0q45 30 90 0" stroke="#f4d3d8" stroke-width="3" fill="none"/>
      ${[30, 60, 100, 140, 170].map((x, i) => `<path d="M${x} ${24 + (i % 2) * 6}l8 14h-16z" fill="${['#c2456b', '#e8c66a', '#9fc7d9'][i % 3]}"/>`).join('')}`);
  }

  function globos() {
    const g = [[60, 70, '#f7b6c2'], [100, 50, '#e8c66a'], [140, 74, '#9fc7d9'], [82, 100, '#c2456b'], [122, 104, '#c9e2c1']];
    return svg(g.map(([x, y, c]) => `<path d="M${x} ${y + 30}q-6 40 ${(x - 100) / -3} 70" stroke="#c9a46a" fill="none"/><ellipse cx="${x}" cy="${y}" rx="22" ry="27" fill="${c}"/><path d="M${x - 3} ${y + 27}h6l-3 5z" fill="${c}"/><ellipse cx="${x - 8}" cy="${y - 10}" rx="5" ry="8" fill="#fff" opacity=".35"/>`).join(''));
  }

  function anillos() {
    return svg(`${tarta({ pisos: 3, deco: 'flores', cobertura: '#fffaf4', crema: '#fff', topping: '#fffaf4', goteado: false }).replace(/<\/?svg[^>]*>/g, '')}`);
  }

  function rodillo() {
    return svg(`<ellipse cx="100" cy="170" rx="80" ry="7" fill="#000" opacity=".07"/>
      <rect x="20" y="130" width="160" height="34" rx="6" fill="#fff6ee" stroke="#eadfd6"/>
      <circle cx="70" cy="146" r="9" fill="#d9a86c"/><circle cx="130" cy="146" r="9" fill="#d9a86c"/>
      <g transform="rotate(-18 100 90)"><rect x="40" y="76" width="120" height="28" rx="14" fill="#e0b98a"/><rect x="12" y="84" width="32" height="12" rx="6" fill="#c9965e"/><rect x="156" y="84" width="32" height="12" rx="6" fill="#c9965e"/></g>
      <path d="M150 40l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#e8c66a"/>`);
  }

  function empresa() {
    let s = `<rect x="34" y="70" width="132" height="96" rx="10" fill="#fff" stroke="#eadfd6" stroke-width="2"/><rect x="34" y="70" width="132" height="20" rx="8" fill="#4a2c2a"/>`;
    for (let i = 0; i < 8; i++) {
      const x = 56 + (i % 4) * 30, y = 112 + Math.floor(i / 4) * 30;
      s += `<circle cx="${x}" cy="${y}" r="11" fill="${['#f7b6c2', '#d9a86c', '#c9e2c1', '#f3d9a6'][i % 4]}"/><circle cx="${x}" cy="${y}" r="4" fill="#c2456b"/>`;
    }
    s += `<text x="100" y="84" text-anchor="middle" font-family="DM Sans" font-size="10" font-weight="700" fill="#fff">TU LOGO</text>`;
    return svg(s);
  }

  function esc(t) { return String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  return { tarta, cheesecake, cupcakes, macarons, galletas, saco, tarro, tableta, botes, fondant, molde, manga, batidora, mesaDulce, globos, anillos, rodillo, empresa, esc };
})();
if (typeof module !== 'undefined') module.exports = Arte;
