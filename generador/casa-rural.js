const { crearSitio, foto } = require('./comun');

const cuartos = [
  ['hab-barranco', 'Habitación del barranco', 'Cama de matrimonio y banco de madera a los pies. Es la más amplia de la casa y la primera que recibe el sol.', ['Cama de 150 cm', 'Baño propio con ducha', 'Planta primera']],
  ['hab-parra', 'Habitación de la parra', 'Tonos azules, cabecero de madera y una puerta que da directamente al patio. Fresca incluso en agosto.', ['Cama de 150 cm', 'Salida al patio', 'Planta baja']],
  ['hab-arriba', 'Habitación de arriba', 'Un ventanal corrido sobre la cama deja entrar la luz de la mañana. Muy tranquila, al final de la escalera.', ['Cama de 150 cm', 'Baño compartido', 'Planta segunda']],
  ['hab-horno', 'Habitación del horno', 'Ocupa el lugar del antiguo horno de pan. Suelo de madera, cama baja y mucho espacio para las maletas.', ['Cama de 150 cm', 'Baño compartido', 'Planta baja']]
];
const galeria = [['pueblo', 'El pueblo, al pie de la sierra'], ['fachada', 'La fachada en primavera'], ['salon', 'La chimenea del salón'], ['patio', 'El patio de la tinaja'], ['hab-barranco', 'Habitación del barranco'], ['calle', 'La calle que sube a la casa'], ['mesa', 'Mesa de verano'], ['hab-arriba', 'Habitación de arriba'], ['rincon', 'Un rincón a la sombra'], ['atardecer', 'La sierra al atardecer'], ['porche', 'El tinao'], ['escalera', 'Subida al barrio alto']];

crearSitio({
  carpeta: 'casa-rural',
  marca: 'Casa del Tinao',
  aviso: 'Web de demostración: la casa y sus datos son inventados.',
  menu: [['casa.html', 'La casa'], ['galeria.html', 'Galería'], ['alrededores.html', 'Alrededores'], ['reservas.html', 'Reservar', 'boton']],
  pie: `<div><h3>Casa del Tinao</h3><p>Alojamiento rural completo para ocho personas en la Alpujarra granadina.</p></div><div><b>Contacto</b><p>Teléfono de muestra: 555 010 120<br>Entrada desde las 16:00<br>Salida hasta las 12:00</p></div>`,
  css: `
body{background:#fff;color:#17303a;font:17px/1.65 "Segoe UI",Candara,system-ui,sans-serif}
h1,h2,h3,.marca{font-family:"Palatino Linotype",Palatino,"Book Antiqua","Noto Serif",serif;font-weight:600;line-height:1.1}
h1{font-size:clamp(40px,6.4vw,78px)}h2{font-size:clamp(31px,4.2vw,50px)}h3{font-size:25px}
:focus-visible{outline:3px solid #c4185c;outline-offset:3px}
.demo{background:#17303a;color:#fff}
.barra{background:#fff;border-bottom:1px solid #d5e2e7}.marca{font-size:25px}
.boton{display:inline-block;background:#b81455;color:#fff;border:0;border-radius:5px;padding:14px 24px!important;font-weight:600;text-decoration:none;cursor:pointer}.boton:hover{background:#8f0d41;text-decoration:none!important}
.portada{position:relative;min-height:min(760px,82vh);display:grid;align-content:end;color:#fff;padding:120px max(5vw,18px) 40px;isolation:isolate}
.portada>img,.cabeza>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
.portada::after,.cabeza::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#0b232d40,#0b232d26 35%,#0b232dd9)}
.portada p{font-size:20px;max-width:46ch}
.cabeza{position:relative;min-height:min(460px,56vh);display:grid;align-content:end;color:#fff;padding:90px max(5vw,18px) 44px;isolation:isolate}.cabeza p{font-size:19px;margin:0}
.buscar{display:grid;grid-template-columns:1fr 1fr .7fr auto;gap:14px;align-items:end;background:#fff;color:#17303a;border-radius:8px;padding:20px;margin-top:16px;max-width:900px}
.pareja{display:grid;grid-template-columns:1.35fr 1fr;gap:16px;align-items:end}.pareja img{width:100%;object-fit:cover}.pareja img:first-child{height:520px}.pareja img:last-child{height:360px}
.azul{background:#0f4558;color:#fff}.claro{background:#e8f2f5}
.cuartos{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:36px}.cuartos a{text-decoration:none}.cuartos img{width:100%;height:330px;object-fit:cover;margin-bottom:14px}.cuartos h3{font-size:21px}.cuartos a:hover h3{text-decoration:underline}
.ancha{position:relative;min-height:560px;display:grid;align-items:center;isolation:isolate;color:#fff;padding:70px max(5vw,18px)}.ancha>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}.ancha::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#0b1c24e0,#0b1c2433 75%);z-index:-1}.ancha div{max-width:520px}
.cuarto{margin-bottom:clamp(48px,7vw,96px)}.cuarto img{width:100%;height:clamp(300px,38vw,480px);object-fit:cover}.cuarto:nth-of-type(even)>img{order:2}.cuarto li,.lista li{padding:9px 0;border-top:1px solid #b9d0d8}
.lista{columns:3;column-gap:40px}.lista li{break-inside:avoid}
.rejilla{columns:3;column-gap:14px}.rejilla button{display:block;width:100%;padding:0;margin:0 0 14px;border:0;background:none;cursor:zoom-in;break-inside:avoid}.rejilla img{width:100%;transition:opacity .2s}.rejilla button:hover img{opacity:.82}
dialog{border:0;padding:0;background:#0b1c24;color:#fff;max-width:min(1100px,94vw);max-height:94vh}dialog::backdrop{background:#0b1c24e6}dialog img{max-height:78vh;margin:auto}dialog div{display:flex;gap:12px;align-items:center;padding:12px 16px}dialog p{margin:0 auto 0 0}dialog button{min-height:44px;padding:8px 16px;border:1px solid #fff;border-radius:5px;background:none;color:#fff;cursor:pointer}
.plan img{width:100%;height:340px;object-fit:cover;margin-bottom:16px}.plan b{color:#b81455}
.pestanas{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:26px}.pestanas button{min-height:46px;padding:10px 20px;border:1px solid #fff;border-radius:5px;background:none;color:#fff;cursor:pointer}.pestanas [aria-pressed=true]{background:#fff;color:#0f4558}
.reserva{display:grid;grid-template-columns:1.2fr 1fr;gap:clamp(28px,5vw,64px);align-items:start}
.mes{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}.mes h2{font-size:27px;margin:0}.mes button{width:46px;height:46px;border:1px solid #7b9aa6;border-radius:50%;background:#fff;color:#17303a;cursor:pointer}.mes button:disabled{opacity:.3}
.dias{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}.dias small{font-size:14px;padding:6px 0}.dias button{aspect-ratio:1;border:0;border-radius:5px;background:#e8f2f5;color:#17303a;padding:0;cursor:pointer}.dias button:hover{background:#bfdbe4}.dias button:disabled{background:none;color:#8b989d;text-decoration:line-through;cursor:default}.dias .dentro{background:#e8a8c1}.dias .extremo{background:#b81455!important;color:#fff!important}
.resumen{background:#e8f2f5;padding:clamp(20px,3vw,34px);border-radius:8px;display:grid;gap:16px}.resumen dl{display:grid;grid-template-columns:1fr auto;gap:8px;margin:0}.resumen dd{margin:0;text-align:right}.resumen .total{font-size:24px;font-weight:700;border-top:1px solid #7b9aa6;padding-top:10px}
footer{background:#17303a;color:#fff}
@media(max-width:820px){.buscar,.reserva,.pareja{grid-template-columns:1fr}.buscar .par{grid-column:auto}.cuartos{grid-template-columns:1fr 1fr}.cuartos img{height:220px}.pareja img:first-child,.pareja img:last-child{height:300px}.cuarto:nth-of-type(even)>img{order:0}.lista,.rejilla{columns:2}.portada{min-height:0}}
`,
  js: `{
  const $=id=>document.getElementById(id);
  const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const leer=v=>{if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(v||''))return null;const [a,m,d]=v.split('-').map(Number);return new Date(a,m-1,d)};
  const mas=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
  const ahora=new Date(),hoy=new Date(ahora.getFullYear(),ahora.getMonth(),ahora.getDate());
  // Ocupación de ejemplo: del 12 al 15 y del 24 al 26 de cada mes.
  const ocupada=d=>{const n=d.getDate();return (n>=12&&n<=15)||(n>=24&&n<=26)};

  if($('buscar')){
    $('entrada').min=iso(hoy);$('salida').min=iso(mas(hoy,2));
    $('entrada').addEventListener('change',()=>{const e=leer($('entrada').value);if(e){$('salida').min=iso(mas(e,2));if(!$('salida').value||$('salida').value<$('salida').min)$('salida').value=$('salida').min}});
  }
  if($('foto')){
    const b=[...document.querySelectorAll('.rejilla button')];let i=0;
    const ver=n=>{i=(n+b.length)%b.length;const x=b[i].querySelector('img');$('grande').src=x.src;$('grande').alt=x.alt;$('texto').textContent=x.alt+' ('+(i+1)+' de '+b.length+')'};
    b.forEach((x,n)=>x.addEventListener('click',()=>{ver(n);$('foto').showModal()}));
    $('antes').onclick=()=>ver(i-1);$('despues').onclick=()=>ver(i+1);$('cerrar').onclick=()=>$('foto').close();
    $('foto').addEventListener('keydown',e=>{if(e.key==='ArrowLeft')ver(i-1);if(e.key==='ArrowRight')ver(i+1)});
  }
  if($('epocas')){
    const t={Primavera:'Las acequias bajan llenas y los cerezos están en flor. Es la mejor época para caminar: días largos y noches de manta.',Verano:'A esta altura se duerme con la ventana abierta. Por la mañana, sendero; a mediodía, sombra y siesta en el patio.',Otoño:'Los castaños se vuelven dorados y empieza la temporada de setas. Es la época con más luz para hacer fotos.',Invierno:'Chimenea encendida, nieve en las cumbres y cocina de cuchara. Conviene llevar cadenas en el coche.'};
    const ver=k=>{document.querySelectorAll('#epocas button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===k));$('epoca').textContent=t[k]};
    $('epocas').innerHTML=Object.keys(t).map(k=>'<button type="button">'+k+'</button>').join('');
    $('epocas').addEventListener('click',e=>{if(e.target.matches('button'))ver(e.target.textContent)});ver('Primavera');
  }
  if($('dias')){
    const q=new URLSearchParams(location.search);
    let a=leer(q.get('entrada')),z=leer(q.get('salida'));
    const libre=(x,y)=>{for(let d=x;d<y;d=mas(d,1))if(ocupada(d))return false;return true};
    let aviso='';
    if(!a||!z||a<hoy||(z-a)/864e5<1.5){a=z=null}else if(!libre(a,z)){a=z=null;aviso='Esas fechas están ocupadas. Elige otras en el calendario.'}
    const g=Number(q.get('personas'));if(g>=1&&g<=8)$('personas').value=g;
    let mes=new Date((a||hoy).getFullYear(),(a||hoy).getMonth(),1);
    const corto=d=>d.toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'}),eur=n=>n.toLocaleString('es-ES')+' €';
    const pintar=()=>{
      $('mes').textContent=mes.toLocaleDateString('es-ES',{month:'long',year:'numeric'});
      $('menos').disabled=mes<=hoy;
      const hueco=(mes.getDay()+6)%7,n=new Date(mes.getFullYear(),mes.getMonth()+1,0).getDate();
      $('dias').innerHTML=['L','M','X','J','V','S','D'].map(x=>'<small>'+x+'</small>').join('')+'<span></span>'.repeat(hueco)+Array.from({length:n},(_,i)=>{const d=mas(mes,i),fin=a&&!z&&d>a&&libre(a,d);const c=(a&&+d===+a)||(z&&+d===+z)?'extremo':a&&z&&d>a&&d<z?'dentro':'';return '<button type="button" data-d="'+iso(d)+'" class="'+c+'" aria-label="'+corto(d)+'"'+(d<hoy||(ocupada(d)&&!fin)?' disabled':'')+'>'+(i+1)+'</button>'}).join('');
      const noches=a&&z?Math.round((z-a)/864e5):0;let suma=0;for(let i=0;i<noches;i++)suma+=[5,6].includes(mas(a,i).getDay())?165:120;
      $('cuenta').innerHTML=noches?'<dt>Entrada</dt><dd>'+corto(a)+'</dd><dt>Salida</dt><dd>'+corto(z)+'</dd><dt>'+noches+' noches</dt><dd>'+eur(suma)+'</dd><dt>Limpieza</dt><dd>50 €</dd><dt class="total">Total</dt><dd class="total">'+eur(suma+50)+'</dd>':'';
      $('guia').textContent=aviso||(noches?'Son '+eur(Math.round((suma+50)/$('personas').value))+' por persona.':a?'Ahora elige el día de salida, con dos noches como mínimo.':'Elige el día de entrada en el calendario.');
      $('pedir').disabled=!noches;
    };
    $('dias').addEventListener('click',e=>{
      const b=e.target.closest('button');if(!b)return;const d=leer(b.dataset.d);aviso='';$('hecho').textContent='';
      if(!a||z||d<=a){if(ocupada(d))return;a=d;z=null}else if((d-a)/864e5<1.5)aviso='La estancia mínima es de dos noches.';else if(!libre(a,d)){aviso='Hay días ocupados en medio. Elige otra salida.'}else z=d;
      pintar();
    });
    $('menos').onclick=()=>{mes=new Date(mes.getFullYear(),mes.getMonth()-1,1);pintar()};
    $('mas').onclick=()=>{mes=new Date(mes.getFullYear(),mes.getMonth()+1,1);pintar()};
    $('personas').onchange=pintar;
    $('form').addEventListener('submit',e=>{e.preventDefault();$('hecho').textContent='Solicitud preparada para '+$('nombre').value+'. Como es una demostración, no se ha enviado ni guardado nada.'});
    pintar();
  }
}`,
  paginas: {
    'index.html': {
      titulo: 'Casa rural en la Alpujarra', descripcion: 'Casa rural completa para ocho personas en la Alpujarra granadina, con chimenea y patio.',
      cuerpo: `
<header class="portada">${foto('pueblo', 'Pueblo blanco al pie de la sierra', 'fetchpriority="high"').replace('loading="lazy"', '')}
  <h1>Una casa entera en la Alpujarra</h1><p>Cuatro habitaciones, chimenea y un patio con sombra. Para hasta ocho personas.</p>
  <form class="buscar" id="buscar" action="reservas.html"><label class="campo">Entrada<input type="date" id="entrada" name="entrada" required></label><label class="campo">Salida<input type="date" id="salida" name="salida" required></label><label class="campo">Personas<select name="personas">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<option${n === 4 ? ' selected' : ''}>${n}</option>`).join('')}</select></label><button class="boton">Ver precio</button></form>
</header>
<section class="banda"><div class="centro dos"><div><h2>Aquí se viene a bajar el ritmo</h2><p>El tinao es el paso cubierto que une las casas de la Alpujarra. El nuestro da sombra a la entrada y por las tardes es el mejor sitio para leer.</p><p>La casa se alquila completa. No compartes nada con otros huéspedes: ni la cocina, ni el patio, ni la chimenea.</p><a class="boton" href="casa.html">Conocer la casa</a></div><div class="pareja">${foto('porche', 'Porche cubierto con plantas')}${foto('rincon', 'Patio con mesa y macetas')}</div></div></section>
<section class="banda claro"><div class="centro"><h2>Cuatro habitaciones distintas</h2><div class="cuartos">${cuartos.map(([f, t, , l]) => `<a href="casa.html#${f}">${foto(f, t)}<h3>${t}</h3>${l[0]}</a>`).join('')}</div></div></section>
<section class="ancha">${foto('salon', 'Salón con la chimenea encendida')}<div><h2>La leña está incluida</h2><p>De octubre a abril dejamos la chimenea preparada para la primera noche y leña suficiente para toda la estancia.</p><a class="boton" href="reservas.html">Ver fechas libres</a></div></section>
<section class="banda"><div class="centro dos">${foto('calle', 'Calle estrecha del pueblo', 'style="width:100%;height:560px;object-fit:cover"')}<div><h2>El coche se queda a la entrada</h2><p>Desde el aparcamiento se llega andando en tres minutos, por una calle empedrada. Si traes mucho equipaje, te ayudamos a subirlo.</p><p>En el pueblo hay panadería, tienda y dos bares. Los senderos salen de la última calle.</p><a class="boton" href="alrededores.html">Qué hacer cerca</a></div></div></section>`
    },
    'casa.html': {
      titulo: 'La casa y sus habitaciones', descripcion: 'Cuatro habitaciones, salón con chimenea, cocina equipada y patio.',
      cuerpo: `
<header class="cabeza">${foto('fachada', 'Fachada blanca con plantas')}<h1>La casa</h1><p>Muros de piedra encalados, techos de madera y todo lo necesario para ocho.</p></header>
<div class="banda centro">${cuartos.map(([f, t, d, l]) => `<section class="dos cuarto" id="${f}">${foto(f, t)}<div><h2>${t}</h2><p>${d}</p><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></div></section>`).join('')}
<h2>Qué incluye</h2><ul class="lista">${['Sábanas y toallas', 'Calefacción', 'Leña de octubre a abril', 'Wifi', 'Lavadora', 'Lavavajillas', 'Horno y cafetera', 'Cuna y trona', 'Barbacoa en el patio', 'Juegos de mesa', 'Guía de senderos', 'Mascotas admitidas'].map(x => `<li>${x}</li>`).join('')}</ul></div>
<section class="banda azul"><div class="centro dos"><h2>Antes de venir</h2><div><details open><summary>¿A qué hora se entra y se sale?</summary><p>La entrada es desde las 16:00 y la salida hasta las 12:00. Si no hay nadie ese día, podemos ser flexibles.</p></details><details><summary>¿Hay escaleras?</summary><p>Sí. Dos habitaciones están en la planta baja, pero el baño principal tiene un escalón. Pregúntanos si alguien se mueve con dificultad.</p></details><details><summary>¿Se pueden hacer fiestas?</summary><p>No. Las casas están muy juntas y pedimos silencio a partir de las 23:00.</p></details></div></div></section>`
    },
    'galeria.html': {
      titulo: 'Galería de fotos', descripcion: 'Fotos de la casa, el patio y el pueblo.',
      cuerpo: `
<section class="banda"><div class="centro"><h1>Galería</h1><p>Pulsa una foto para verla en grande.</p><div class="rejilla">${galeria.map(([f, t]) => `<button type="button">${foto(f, t)}</button>`).join('')}</div></div></section>
<dialog id="foto" aria-label="Foto ampliada"><img id="grande" alt=""><div><p id="texto"></p><button type="button" id="antes">Anterior</button><button type="button" id="despues">Siguiente</button><button type="button" id="cerrar">Cerrar</button></div></dialog>`
    },
    'alrededores.html': {
      titulo: 'Qué hacer cerca', descripcion: 'Senderos, pueblos y planes cerca de la casa en cada época del año.',
      cuerpo: `
<header class="cabeza">${foto('sendero', 'Montañas con nubes bajas')}<h1>Alrededores</h1><p>Senderos desde la puerta y pueblos blancos a pocos minutos.</p></header>
<section class="banda"><div class="centro tres">${[['sendero', 'Desde la puerta', 'Sendero de la acequia', 'Dos horas casi llanas entre castaños. Se puede hacer con niños.'], ['escalera', 'A 5 minutos andando', 'El barrio alto', 'Cuestas, fuentes y flores hasta el mirador de la iglesia.'], ['atardecer', 'A 20 minutos en coche', 'El mirador de poniente', 'El mejor sitio para ver cómo la sierra se vuelve naranja.']].map(([f, b, t, d]) => `<article class="plan">${foto(f, t)}<b>${b}</b><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></section>
<section class="banda azul"><div class="centro dos"><div><h2>Cada época tiene su plan</h2><div class="pestanas" id="epocas"></div><p id="epoca" aria-live="polite" style="font-size:20px"></p></div>${foto('patio', 'Patio con una gran tinaja', 'style="width:100%;height:440px;object-fit:cover"')}</div></section>`
    },
    'reservas.html': {
      titulo: 'Fechas, precio y reserva', descripcion: 'Consulta las fechas libres y el precio total de tu estancia.',
      cuerpo: `
<section class="banda"><div class="centro"><h1>Reservar</h1><p>De domingo a jueves, 120 € por noche. Viernes y sábado, 165 €. La limpieza cuesta 50 € por estancia.</p>
<div class="reserva"><div><div class="mes"><button type="button" id="menos" aria-label="Mes anterior">←</button><h2 id="mes" aria-live="polite"></h2><button type="button" id="mas" aria-label="Mes siguiente">→</button></div><div class="dias" id="dias"></div><p style="margin-top:14px">Los días tachados están ocupados.</p></div>
<form class="resumen" id="form"><p id="guia" role="status" style="margin:0;font-weight:600"></p><dl id="cuenta"></dl><label class="campo">Personas<select id="personas">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<option${n === 4 ? ' selected' : ''}>${n}</option>`).join('')}</select></label><label class="campo">Nombre<input id="nombre" autocomplete="name" required></label><label class="campo">Correo<input type="email" id="correo" autocomplete="email" required></label><button class="boton" id="pedir">Pedir estas fechas</button><div id="hecho" role="status"></div></form></div></div></section>
<section class="banda claro"><div class="centro dos"><h2>Pago y cancelación</h2><div><details open><summary>¿Cómo se paga?</summary><p>Te confirmamos las fechas y reservas con una señal del 30 %. El resto se paga al llegar.</p></details><details><summary>¿Puedo cancelar?</summary><p>Sí, sin coste hasta 15 días antes. Después se pierde la señal, aunque puedes usarla para otra fecha.</p></details></div></div></section>`
    }
  }
});
