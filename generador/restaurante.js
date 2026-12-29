const { crearSitio, foto } = require('./comun');

const carta = [
  ['Para picar', 'montaditos', 'Montaditos variados en bandeja', [['Montadito de pimientos asados', 'Con queso fresco, la unidad', '3,50', 'gluten lacteos'], ['Tortilla de patatas', 'Pincho recién cuajado', '4', 'huevo'], ['Jamón ibérico', 'Cortado a cuchillo, 80 g', '18', 'carne'], ['Croquetas de puchero', 'Seis unidades', '10', 'gluten lacteos huevo carne']]],
  ['Para compartir', 'bravas', 'Plato de patatas bravas', [['Patatas bravas', 'Con salsa picante de la casa', '7', ''], ['Remojón granadino', 'Naranja, bacalao y aceituna', '11', 'pescado'], ['Berenjenas con miel de caña', 'Fritas al momento', '9', 'gluten'], ['Ensalada de tomate y almendra', 'Tomate de la Vega', '10', 'frutos']]],
  ['De la cocina', 'carne', 'Carne guisada con verduras', [['Habas con jamón', 'Con huevo frito', '13', 'huevo carne'], ['Carrillada al vino tinto', 'Con verduras asadas', '17', 'carne'], ['Arroz de la casa', 'Para dos, precio por persona', '16', 'pescado'], ['Trucha a la plancha', 'Con verduras de temporada', '16', 'pescado']]],
  ['Dulce', 'postre', 'Postre servido en un plato', [['Bizcocho borracho', 'Con crema tostada', '5', 'gluten huevo lacteos'], ['Helado de almendra', 'Hecho en casa', '5', 'lacteos frutos'], ['Fruta de temporada', 'Preparada al momento', '4', '']]]
];
const nombres = { gluten: 'Gluten', lacteos: 'Lácteos', huevo: 'Huevo', pescado: 'Pescado', frutos: 'Frutos secos', carne: 'Carne' };
const menus = [['Del barrio', 28, ['Tres tapas al centro', 'Un principal a elegir', 'Postre de la casa']], ['De la Vega', 35, ['Cuatro tapas al centro', 'Arroz o carrillada', 'Postre y café']], ['De fiesta', 44, ['Jamón ibérico y cinco tapas', 'Dos principales', 'Postre, café y copa']]];

crearSitio({
  carpeta: 'restaurante',
  marca: 'Taberna Almirez',
  aviso: 'Web de demostración: la taberna, la carta y los precios son inventados.',
  menu: [['carta.html', 'Carta'], ['nosotros.html', 'La taberna'], ['grupos.html', 'Grupos'], ['reservas.html', 'Reservar', 'boton']],
  pie: `<div><h3>Taberna Almirez</h3><p>Cocina granadina para compartir.</p><p id="abierto"></p></div><div><b>Horario</b><p>Martes a domingo<br>13:00 a 16:00 y 20:00 a 23:30<br>Lunes cerrado<br>Teléfono de muestra: 555 010 140</p></div>`,
  css: `
body{background:#fff;color:#10251e;font:17px/1.6 "Trebuchet MS",Verdana,sans-serif}
h1,h2,h3,.marca{font-family:Rockwell,"Roboto Slab",Georgia,serif;font-weight:700;line-height:1.05}
h1{font-size:clamp(42px,6.6vw,84px)}h2{font-size:clamp(32px,4.5vw,54px)}h3{font-size:26px}
:focus-visible{outline:3px solid #d42a3c;outline-offset:3px}
.demo{background:#fff}.barra{background:#0b5a43;color:#fff}.marca{font-size:23px}
.boton{display:inline-block;background:#ffd23f;color:#10251e;border:0;border-radius:99px;padding:13px 26px!important;font-weight:700;text-decoration:none;cursor:pointer}.boton:hover{background:#ffe48a;text-decoration:none!important}
.portada{display:grid;grid-template-columns:1fr 1.15fr;background:#0b5a43;color:#fff;min-height:min(720px,80vh)}.portada>div{padding:60px 5vw 60px max(5vw,18px);align-self:center}.portada p{font-size:20px}.portada img{width:100%;height:100%;max-height:820px;object-fit:cover}
.verde{background:#073b2d;color:#fff}.yema{background:#ffd23f}
.platos img{width:100%;height:380px;object-fit:cover;margin-bottom:16px}.platos p{margin:0}
.mosaico{display:grid;grid-template-columns:2fr 1fr 1fr;grid-template-rows:minmax(0,1fr);height:520px}.mosaico img{width:100%;height:100%;object-fit:cover}
.alta{width:100%;height:clamp(340px,46vw,600px);object-fit:cover}
.cabeza{display:grid;grid-template-columns:1fr 1fr;background:#ffd23f}.cabeza div{padding:60px 5vw 60px max(5vw,18px);align-self:center}.cabeza img{width:100%;height:430px;object-fit:cover}.cabeza p{font-size:19px;margin:0}
.filtros{display:flex;flex-wrap:wrap;gap:10px;border:0;padding:0;margin:0 0 16px}.filtros legend{margin-bottom:12px;font-weight:700}.filtros label,.horas label{cursor:pointer;border:2px solid #0b5a43;border-radius:99px;padding:9px 18px;min-height:46px}.filtros input,.horas input{position:absolute;opacity:0}.filtros label:has(:checked),.horas label:has(:checked){background:#0b5a43;color:#fff}.filtros label:has(:focus-visible),.horas label:has(:focus-visible){outline:3px solid #d42a3c;outline-offset:3px}
.parte{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(26px,5vw,70px);padding:44px 0;border-top:3px solid #0b5a43}.parte>img{width:100%;height:330px;object-fit:cover}
.plato{display:grid;grid-template-columns:1fr auto;gap:0 18px;padding:13px 0;border-bottom:1px solid #c3d5ce}.plato small{font-size:15px;color:#48615a;grid-column:1}.plato.no{opacity:.45}.plato.no b{text-decoration:line-through}
.menus{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.menus button{text-align:left;background:#fff;color:#10251e;border:3px solid #c3d5ce;border-radius:14px;padding:26px;cursor:pointer}.menus button[aria-pressed=true]{border-color:#0b5a43;background:#e6f2ed}.menus strong{display:block;font:700 40px Rockwell,Georgia,serif}.menus span{display:block;padding:4px 0}.menus .n{font-weight:700;font-size:20px}
.cuentas{display:flex;flex-wrap:wrap;align-items:center;gap:20px 36px;margin-top:28px}.cuentas output{font:700 clamp(25px,3.5vw,38px) Rockwell,Georgia,serif}
.mesa{display:grid;gap:20px}.horas{display:flex;flex-wrap:wrap;gap:8px;border:0;padding:0;margin:0}.horas legend{font-weight:700;margin-bottom:8px}.horas label{border-radius:8px;padding:9px 14px}
footer{background:#10251e;color:#fff}
@media(max-width:820px){.portada,.cabeza,.parte,.menus{grid-template-columns:1fr}.portada img,.cabeza img{height:320px}.mosaico{grid-template-columns:1fr 1fr;grid-template-rows:repeat(2,minmax(0,1fr));height:420px}.mosaico img:first-child{grid-column:1/-1}.platos img{height:280px}}
`,
  js: `{
  const $=id=>document.getElementById(id);
  const ahora=new Date(),m=ahora.getHours()*60+ahora.getMinutes();
  $('abierto').textContent=ahora.getDay()!==1&&((m>=780&&m<960)||(m>=1200&&m<1410))?'Ahora mismo está abierto.':'Ahora mismo está cerrado.';
  if($('filtros')){
    $('filtros').addEventListener('change',()=>{
      const no=[...document.querySelectorAll('#filtros :checked')].map(x=>x.value),p=[...document.querySelectorAll('.plato')];
      p.forEach(x=>x.classList.toggle('no',no.some(a=>x.dataset.a.split(' ').includes(a))));
      $('cuenta').textContent=no.length?'Puedes elegir entre '+p.filter(x=>!x.classList.contains('no')).length+' de '+p.length+' platos.':'';
    });
  }
  if($('menus')){
    let precio=35,nombre='De la Vega';
    const ver=()=>{const n=Math.min(60,Math.max(9,Number($('gente').value)||9));$('suma').textContent=(n*precio).toLocaleString('es-ES')+' € para '+n+' personas';document.querySelectorAll('#menus button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===nombre))};
    $('menus').addEventListener('click',e=>{const b=e.target.closest('button');if(b){precio=Number(b.dataset.p);nombre=b.dataset.n;ver()}});
    $('gente').addEventListener('input',ver);$('gente').addEventListener('change',()=>{$('gente').value=Math.min(60,Math.max(9,Number($('gente').value)||9));ver()});ver();
  }
  if($('mesa')){
    const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    const d=new Date(ahora.getFullYear(),ahora.getMonth(),ahora.getDate()+1);$('dia').min=iso(d);if(d.getDay()===1)d.setDate(d.getDate()+1);$('dia').value=iso(d);
    $('mesa').addEventListener('input',()=>$('hecho').textContent='');
    $('mesa').addEventListener('submit',e=>{
      e.preventDefault();const [a,b,c]=$('dia').value.split('-').map(Number),f=new Date(a,b-1,c);
      $('hecho').textContent=f.getDay()===1?'Los lunes cerramos. Elige otro día.':'Mesa para '+$('gente').value+' en '+$('zona').value.toLowerCase()+', '+f.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})+' a las '+document.querySelector('[name=hora]:checked').value+'. Como es una demostración, no se ha reservado ni guardado nada.';
    });
  }
}`,
  paginas: {
    'index.html': {
      titulo: 'Cocina granadina para compartir', descripcion: 'Taberna de cocina granadina con tapas, arroces y vinos de la tierra.',
      cuerpo: `
<header class="portada"><div><h1>Cocina granadina para compartir</h1><p>Tapas, arroces y guisos que salen al centro de la mesa. Aquí se viene con hambre y con tiempo.</p><a class="boton" href="reservas.html">Reservar mesa</a></div>${foto('mesa', 'Mesa llena de tapas, arroz y vino').replace('loading="lazy"', '')}</header>
<section class="banda"><div class="centro"><h2>Lo que más se pide</h2><div class="tres platos">${[['tortilla', 'Tortilla de patatas', 'Recién cuajada, 4 €'], ['jamon', 'Jamón ibérico', 'Cortado a cuchillo, 18 €'], ['carne', 'Carrillada al vino tinto', 'Con verduras asadas, 17 €']].map(([f, t, d]) => `<article>${foto(f, t)}<h3>${t}</h3><p>${d}</p></article>`).join('')}</div><p style="margin-top:34px"><a class="boton" href="carta.html">Ver la carta completa</a></p></div></section>
<section class="verde"><div class="mosaico">${foto('salon', 'Comedor con suelo hidráulico')}${foto('emplatado', 'Cocinero terminando un plato')}${foto('taburetes', 'Taburetes junto a la barra')}</div><div class="banda centro dos"><h2>Un patio con techo de cristal y una barra larga</h2><div><p>En el patio se come sin prisa. En la barra se pide de pie, se prueba de todo y se habla con quien cocina.</p><a class="boton" href="nosotros.html">Conocer la taberna</a></div></div></section>
<section class="banda yema"><div class="centro dos"><div><h2>¿Sois más de ocho?</h2><p>Preparamos tres menús cerrados para cumpleaños, comidas de empresa y celebraciones de hasta 60 personas.</p><a class="boton" style="background:#0b5a43;color:#fff" href="grupos.html">Calcular un menú</a></div>${foto('barra', 'Barra con tapas y una copa de vino', 'style="width:100%;height:400px;object-fit:cover"')}</div></section>`
    },
    'carta.html': {
      titulo: 'Carta', descripcion: 'Carta completa con precios y filtro de alérgenos.',
      cuerpo: `
<header class="cabeza"><div><h1>Carta</h1><p>Cambia con la temporada. Los precios incluyen IVA.</p></div>${foto('pizarra', 'Pizarra con los platos del día').replace('loading="lazy"', '')}</header>
<section class="banda"><div class="centro"><fieldset class="filtros" id="filtros"><legend>Marca lo que no comes y tacharemos esos platos</legend>${Object.entries(nombres).map(([v, t]) => `<label><input type="checkbox" value="${v}">${t}</label>`).join('')}</fieldset><p id="cuenta" role="status" style="min-height:1.6em"></p>
${carta.map(([t, f, alt, l]) => `<section class="parte">${foto(f, alt)}<div><h2>${t}</h2>${l.map(([n, d, p, a]) => `<div class="plato" data-a="${a}"><b>${n}</b><span>${p} €</span><small>${d}${a ? `. Contiene: ${a.split(' ').map(x => nombres[x].toLowerCase()).join(', ')}` : ''}</small></div>`).join('')}</div></section>`).join('')}
<p>Si tienes una alergia grave, avísanos al reservar. En la cocina se trabaja con todos estos ingredientes.</p></div></section>`
    },
    'nosotros.html': {
      titulo: 'La taberna', descripcion: 'Cómo cocinamos y dónde compramos.',
      cuerpo: `
<header class="cabeza"><div><h1>La taberna</h1><p>Cocina a la vista, producto cercano y una carta corta.</p></div>${foto('entrada', 'Sala con barra verde y grandes ventanales').replace('loading="lazy"', '')}</header>
<section class="banda"><div class="centro dos">${foto('cocina', 'Cocinero removiendo una olla', 'class="alta"')}<div><h2>Los guisos empiezan el día antes</h2><p>El caldo del puchero se hace de noche y de ahí salen las croquetas. La carrillada pasa cuatro horas al fuego y reposa hasta el servicio.</p><p>Un almirez es el mortero de metal de las cocinas de antes. Con uno se machaca el majado de casi todos nuestros guisos.</p></div></div></section>
<section class="banda verde"><div class="centro dos"><div><h2>Compramos cerca</h2><p>La verdura viene de la Vega, la trucha del río y el jamón de la sierra. Si algo no está bueno ese día, no sale.</p><p>Por eso la pizarra cambia más que la carta: pregunta siempre qué hay hoy.</p><a class="boton" href="carta.html">Ver la carta</a></div>${foto('sarten', 'Sartén humeante sobre el fuego', 'class="alta"')}</div></section>`
    },
    'grupos.html': {
      titulo: 'Menús para grupos', descripcion: 'Tres menús cerrados para grupos de 9 a 60 personas.',
      cuerpo: `
<header class="cabeza"><div><h1>Grupos</h1><p>De 9 a 60 personas, con precio cerrado y bebida incluida.</p></div>${foto('croquetas', 'Tres croquetas en un plato').replace('loading="lazy"', '')}</header>
<section class="banda"><div class="centro"><h2>Elige un menú</h2><div class="menus" id="menus">${menus.map(([n, p, l]) => `<button type="button" data-n="${n}" data-p="${p}" aria-pressed="false"><span class="n">${n}</span><strong>${p} €</strong>${l.map(x => `<span>${x}</span>`).join('')}</button>`).join('')}</div><div class="cuentas"><label class="campo">Personas<input type="number" id="gente" min="9" max="60" value="15"></label><output id="suma" for="gente"></output></div></div></section>
<section class="banda verde"><div class="centro dos"><h2>Cómo se organiza</h2><div><details open><summary>¿Con cuánto tiempo reservo?</summary><p>Con una semana suele bastar. En diciembre y en época de comuniones, mejor con un mes.</p></details><details><summary>¿Podéis adaptar el menú?</summary><p>Sí. Dinos cuántas personas tienen alergias o no comen carne y preparamos sus platos aparte.</p></details><details><summary>¿Hay un espacio reservado?</summary><p>El patio se puede cerrar para grupos de más de 35 personas.</p></details></div></div></section>`
    },
    'reservas.html': {
      titulo: 'Reservar mesa', descripcion: 'Reserva mesa en el patio, la sala o la barra.',
      cuerpo: `
<section class="banda"><div class="centro dos" style="align-items:start"><div><h1>Reservar mesa</h1><p>Guardamos la mesa 15 minutos. Para más de ocho personas, mira los <a href="grupos.html">menús de grupo</a>.</p>${foto('salon', 'Comedor de la taberna', 'class="alta" style="height:400px"')}</div>
<form class="mesa" id="mesa"><div class="par"><label class="campo">Día<input type="date" id="dia" required></label><label class="campo">Personas<select id="gente">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<option${n === 2 ? ' selected' : ''}>${n}</option>`).join('')}</select></label></div><label class="campo">Zona<select id="zona"><option>El patio</option><option>La sala</option><option>La barra</option></select></label><fieldset class="horas"><legend>Hora</legend>${['13:30', '14:00', '14:30', '15:00', '20:30', '21:00', '21:30', '22:00'].map((h, i) => `<label><input type="radio" name="hora" value="${h}"${i === 1 ? ' checked' : ''}>${h}</label>`).join('')}</fieldset><label class="campo">Nombre<input id="nombre" autocomplete="name" required></label><label class="campo">Teléfono<input type="tel" id="telefono" autocomplete="tel" required></label><label class="campo">Alergias o comentarios<textarea id="nota" rows="3"></textarea></label><button class="boton">Confirmar reserva</button><div id="hecho" role="status"></div></form></div></section>`
    }
  }
});
