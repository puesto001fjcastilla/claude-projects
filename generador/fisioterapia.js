const { crearSitio, foto } = require('./comun');

const tratamientos = [
  ['espalda', 'Espalda y cuello', 'espalda', 'Lumbago, contracturas y cervicales cargadas.', 'Valoramos cómo te mueves y qué haces durante el día. Combinamos terapia manual con ejercicios cortos que puedes repetir en casa o en el trabajo.', ['Dolor lumbar', 'Cervicales', 'Ciática']],
  ['hombro', 'Hombro y brazo', 'hombro', 'Dolor al levantar el brazo o al dormir de lado.', 'Buscamos qué movimiento provoca el dolor y recuperamos fuerza poco a poco, sin forzarlo. También tratamos codo, muñeca y mano.', ['Tendinopatías', 'Codo de tenista', 'Hombro congelado']],
  ['rodilla', 'Rodilla y pierna', 'rodilla', 'Esguinces, meniscos y molestias al correr.', 'Medimos la fuerza de las dos piernas y subimos la carga por fases. Cada fase termina con una prueba sencilla antes de pasar a la siguiente.', ['Rodilla de corredor', 'Esguinces', 'Sobrecargas']],
  ['postoperatorio', 'Después de una operación', 'goma', 'Prótesis, ligamentos y fracturas.', 'Seguimos las indicaciones de tu cirujano y te explicamos qué esperar cada semana. El objetivo es que vuelvas a tu vida normal con seguridad.', ['Ligamento cruzado', 'Prótesis', 'Fracturas']],
  ['deporte', 'Deporte', 'correr', 'Vuelta a entrenar tras una lesión.', 'Adaptamos el plan a tu deporte y a tu calendario, y hablamos con tu entrenador si lo necesitas.', ['Roturas musculares', 'Prevención', 'Vuelta a competir']]
];

crearSitio({
  carpeta: 'fisioterapia',
  marca: 'Fisioterapia Ribera',
  aviso: 'Web de demostración: la clínica y sus datos son inventados.',
  menu: [['tratamientos.html', 'Tratamientos'], ['clinica.html', 'La clínica'], ['tarifas.html', 'Tarifas'], ['cita.html', 'Pedir cita', 'boton']],
  pie: `<div><h3>Fisioterapia Ribera</h3><p>Sesiones individuales de 50 minutos en Granada.</p></div><div><b>Horario</b><p>Lunes a viernes<br>9:00 a 14:00 y 16:00 a 20:00<br>Teléfono de muestra: 555 010 160</p></div>`,
  css: `
@font-face{font-family:Inter;src:url(../../fuentes/inter.woff2) format("woff2");font-weight:100 900;font-display:swap}
body{background:#fff;color:#3a1420;font:17px/1.65 Inter,system-ui,sans-serif}
h1,h2,h3,.marca{font-weight:650;line-height:1.08;letter-spacing:-.025em}
h1{font-size:clamp(40px,5.6vw,72px)}h2{font-size:clamp(30px,4vw,48px)}h3{font-size:23px}
:focus-visible{outline:3px solid #6b1e38;outline-offset:3px}
.demo{background:#3a1420;color:#fff}.barra{background:#fff}.marca{font-size:21px}
.boton{display:inline-block;background:#6b1e38;color:#fff;border:0;border-radius:12px;padding:14px 24px!important;font-weight:600;text-decoration:none;cursor:pointer}.boton:hover{background:#3a1420;text-decoration:none!important}.boton:disabled{opacity:.45;cursor:default}
.portada{background:#ff7a5c;display:grid;grid-template-columns:1fr 1fr;min-height:min(680px,78vh)}.portada>div{padding:64px 5vw 64px max(5vw,18px);align-self:center}.portada p{font-size:20px}.portada img{width:100%;height:100%;max-height:780px;object-fit:cover;border-radius:60px 0 0 0}
.rosa{background:#ffe9e2}.vino{background:#6b1e38;color:#fff}
.temas{display:grid;grid-template-columns:repeat(6,1fr);gap:18px;margin-top:34px}.temas a{grid-column:span 2;text-decoration:none;background:#ffe9e2;border-radius:20px;overflow:hidden}.temas a:nth-child(n+4){grid-column:span 3}.temas img{width:100%;height:250px;object-fit:cover}.temas div{padding:20px 24px 26px}.temas p{margin:0}.temas a:hover h3{text-decoration:underline}
.pasos{display:grid;grid-template-columns:repeat(3,1fr);gap:40px;margin-top:34px}.pasos h3{color:#ffb9a8}
.red{width:100%;height:clamp(320px,40vw,500px);object-fit:cover;border-radius:28px}
.cabeza{background:#ff7a5c;padding:clamp(50px,7vw,90px) max(5vw,18px)}.cabeza p{font-size:20px;margin:0}
.trat{padding:clamp(36px,5vw,64px) 0}.trat:nth-of-type(even) img{order:2}.etq{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 24px}.etq li{background:#ffe9e2;border-radius:10px;padding:8px 14px}
.equipo{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.equipo li{background:#fff;border-radius:20px;padding:28px}.equipo p{margin:0}
.tarifas li{display:flex;justify-content:space-between;gap:16px;padding:20px 0;border-bottom:1px solid #e3b3a5;font-size:19px}
.bono{background:#ffe9e2;border-radius:24px;padding:clamp(24px,4vw,44px)}.bono input{width:100%;accent-color:#6b1e38;min-height:44px}.bono output{display:block;font-size:27px;font-weight:650;line-height:1.3}
.cita{max-width:860px}.cita fieldset{border:0;padding:0;margin:0 0 40px}.cita legend{font-size:25px;font-weight:650;letter-spacing:-.02em;margin-bottom:16px}
.opciones{display:flex;flex-wrap:wrap;gap:10px}.opciones button,.agenda button{min-height:48px;padding:10px 18px;border:2px solid #e0a99a;border-radius:12px;background:#fff;color:#3a1420;font-weight:600;cursor:pointer}.cita [aria-pressed=true]{background:#6b1e38;border-color:#6b1e38;color:#fff}
.agenda{display:grid;grid-template-columns:repeat(5,1fr);gap:12px}.agenda div{display:grid;gap:8px;align-content:start}.agenda button{padding:10px 4px}.agenda button:disabled{opacity:.4;text-decoration:line-through;cursor:default}
.cita .campo{margin-bottom:16px}#estado{font-weight:600;margin:18px 0}
footer{background:#3a1420;color:#fff}
@media(max-width:820px){.portada,.pasos,.equipo{grid-template-columns:1fr}.portada img{height:340px;border-radius:40px 0 0 0}.temas{grid-template-columns:1fr}.temas a,.temas a:nth-child(n+4){grid-column:auto}.trat:nth-of-type(even) img{order:0}.agenda{grid-template-columns:1fr}.agenda div{grid-template-columns:repeat(4,1fr)}.agenda b{grid-column:1/-1}}
`,
  js: `{
  const $=id=>document.getElementById(id);
  if($('sesiones')){
    const ver=()=>{const n=Number($('sesiones').value),b=Math.floor(n/5),s=n%5,t=b*185+s*40;$('suma').textContent=n+(n===1?' sesión':' sesiones')+': '+t+' €'+(b?', ahorras '+(n*40-t)+' € con '+(b===1?'un bono':b+' bonos'):'')};
    $('sesiones').addEventListener('input',ver);ver();
  }
  if($('cita')){
    let motivo='',hora='';
    const marcar=(caja,b)=>caja.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    const ver=()=>{$('estado').textContent=motivo&&hora?motivo+', '+hora+'.':motivo?'Ahora elige día y hora.':hora?'Falta elegir el motivo.':'Elige un motivo y una hora.';$('pedir').disabled=!(motivo&&hora)};
    $('motivos').addEventListener('click',e=>{const b=e.target.closest('button');if(b){motivo=b.textContent;marcar($('motivos'),b);ver()}});
    const dias=[];for(let d=new Date();dias.length<5;){d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);if(d.getDay()%6)dias.push(d)}
    $('agenda').innerHTML=dias.map((d,i)=>{const n=d.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'short'});return '<div><b>'+n+'</b>'+['9:30','11:00','17:00','18:30'].map((h,j)=>'<button type="button" aria-pressed="false" data-t="'+n+' a las '+h+'"'+((i*3+j)%4===1?' disabled':'')+'>'+h+'</button>').join('')+'</div>'}).join('');
    $('agenda').addEventListener('click',e=>{const b=e.target.closest('button');if(b){hora=b.dataset.t;marcar($('agenda'),b);ver()}});
    $('cita').addEventListener('submit',e=>{e.preventDefault();$('estado').textContent='Cita preparada para '+$('nombre').value+': '+motivo+', '+hora+'. Como es una demostración, no se ha enviado ni guardado nada.'});
    const q=new URLSearchParams(location.search).get('motivo'),b=[...$('motivos').children].find(x=>x.dataset.id===q);if(b)b.click();else ver();
  }
}`,
  paginas: {
    'index.html': {
      titulo: 'Clínica en Granada', descripcion: 'Fisioterapia individual en Granada, con cita en línea.',
      cuerpo: `
<header class="portada"><div><h1>Vuelve a moverte sin pensar en el dolor</h1><p>Sesiones individuales de 50 minutos, con un plan claro desde la primera visita.</p><a class="boton" href="cita.html">Ver huecos libres</a></div>${foto('rodilla', 'Fisioterapeuta valorando la rodilla de un paciente').replace('loading="lazy"', '')}</header>
<section class="banda"><div class="centro"><h2>¿Qué te molesta?</h2><div class="temas">${tratamientos.map(([id, t, f, c]) => `<a href="tratamientos.html#${id}">${foto(f, t)}<div><h3>${t}</h3><p>${c}</p></div></a>`).join('')}</div></div></section>
<section class="banda vino"><div class="centro"><h2>Tu primera visita</h2><div class="pasos"><div><h3>Te escuchamos</h3><p>Cómo empezó, qué te impide hacer y qué has probado ya.</p></div><div><h3>Valoramos</h3><p>Probamos movilidad y fuerza, y empezamos el tratamiento ese mismo día.</p></div><div><h3>Te vas con un plan</h3><p>Sabrás cuántas sesiones calculamos y qué ejercicios hacer en casa.</p></div></div></div></section>
<section class="banda"><div class="centro dos">${foto('casa', 'Persona haciendo estiramientos en casa', 'class="red"')}<div><h2>Lo que haces en casa también cuenta</h2><p>Te damos pocos ejercicios, bien explicados y adaptados al tiempo que tienes. En cada sesión revisamos cómo van.</p><a class="boton" href="clinica.html">Cómo trabajamos</a></div></div></section>`
    },
    'tratamientos.html': {
      titulo: 'Tratamientos', descripcion: 'Espalda, hombro, rodilla, postoperatorio y deporte.',
      cuerpo: `
<header class="cabeza"><div class="centro"><h1>Tratamientos</h1><p>Elige tu caso y mira cómo lo trabajamos.</p></div></header>
<div class="banda centro" style="padding-block:30px">${tratamientos.map(([id, t, f, , d, l]) => `<section class="dos trat" id="${id}">${foto(f, t, 'class="red"')}<div><h2>${t}</h2><p>${d}</p><ul class="etq">${l.map(x => `<li>${x}</li>`).join('')}</ul><a class="boton" href="cita.html?motivo=${id}">Pedir cita</a></div></section>`).join('')}</div>
<section class="banda rosa"><div class="centro"><h2>Cuándo ir antes al médico</h2><p>Si el dolor apareció tras un golpe fuerte, tienes fiebre, pierdes fuerza de repente o no puedes apoyar la pierna, acude primero a urgencias. Esta información es general y no sustituye una consulta.</p></div></section>`
    },
    'clinica.html': {
      titulo: 'La clínica', descripcion: 'Nuestro espacio, el equipo y la forma de trabajar.',
      cuerpo: `
<header class="cabeza"><div class="centro"><h1>La clínica</h1><p>Un espacio tranquilo, con una persona por sesión.</p></div></header>
<section class="banda"><div class="centro dos">${foto('espera', 'Sala de espera luminosa', 'class="red" style="object-position:bottom"')}<div><h2>Sin prisas y sin cambios</h2><p>Te atiende siempre la misma persona, de principio a fin. No hay varias camillas a la vez ni sesiones de quince minutos.</p><p>La entrada no tiene escalones y hay aparcamiento público a dos calles.</p></div></div></section>
<section class="banda rosa"><div class="centro"><h2>El equipo</h2><ul class="equipo"><li><h3>Lucía Ortega</h3><p>Espalda, cuello y dolor persistente.</p></li><li><h3>Marcos Vidal</h3><p>Rodilla, deporte y vuelta a correr.</p></li><li><h3>Inés Robles</h3><p>Hombro y recuperación tras una operación.</p></li></ul><p style="margin-top:20px">Nombres inventados para esta demostración.</p></div></section>
<section class="banda"><div class="centro dos"><div><h2>Manos y ejercicio</h2><p>La terapia manual alivia. El ejercicio hace que el alivio dure. Por eso casi todas las sesiones tienen una parte de cada cosa.</p><p>Medimos tu progreso con pruebas sencillas, para que veas el cambio.</p><a class="boton" href="cita.html">Pedir cita</a></div>${foto('pesas', 'Ejercicio guiado con pesas ligeras', 'class="red"')}</div></section>`
    },
    'tarifas.html': {
      titulo: 'Tarifas y bonos', descripcion: 'Precio de la primera visita, las sesiones y los bonos.',
      cuerpo: `
<header class="cabeza"><div class="centro"><h1>Tarifas</h1><p>El precio que ves es el que pagas.</p></div></header>
<section class="banda"><div class="centro dos" style="align-items:start"><ul class="tarifas"><li><span>Primera visita, con valoración</span><b>45 €</b></li><li><span>Sesión de 50 minutos</span><b>40 €</b></li><li><span>Bono de cinco sesiones</span><b>185 €</b></li><li><span>Sesión a domicilio</span><b>55 €</b></li></ul><div class="bono"><h2>¿Te compensa el bono?</h2><label class="campo">Sesiones que necesitas<input type="range" id="sesiones" min="1" max="15" value="6"></label><output id="suma" for="sesiones"></output><p style="margin:12px 0 0">El bono no caduca y lo puede usar tu familia.</p></div></div></section>
<section class="banda rosa"><div class="centro dos"><h2>Dudas sobre el pago</h2><div><details open><summary>¿Puedo cancelar una cita?</summary><p>Sí, sin coste hasta 24 horas antes.</p></details><details><summary>¿Trabajáis con seguros?</summary><p>Te damos factura para que pidas el reembolso si tu póliza lo permite.</p></details><details><summary>¿Cómo se paga?</summary><p>Con tarjeta, en efectivo o por Bizum, al terminar la sesión.</p></details></div></div></section>`
    },
    'cita.html': {
      titulo: 'Pedir cita', descripcion: 'Elige motivo, día y hora para tu cita.',
      cuerpo: `
<header class="cabeza"><div class="centro"><h1>Pedir cita</h1><p>Elige motivo, día y hora. Tardas menos de un minuto.</p></div></header>
<section class="banda"><div class="centro"><form class="cita" id="cita"><fieldset><legend>¿Qué te pasa?</legend><div class="opciones" id="motivos">${tratamientos.map(([id, t]) => `<button type="button" data-id="${id}" aria-pressed="false">${t}</button>`).join('')}<button type="button" data-id="otro" aria-pressed="false">No lo tengo claro</button></div></fieldset><fieldset><legend>¿Cuándo te viene bien?</legend><div class="agenda" id="agenda"></div></fieldset><fieldset><legend>Tus datos</legend><div class="par"><label class="campo">Nombre<input id="nombre" autocomplete="name" required></label><label class="campo">Teléfono<input type="tel" id="telefono" autocomplete="tel" required></label></div></fieldset><p id="estado" role="status"></p><button class="boton" id="pedir">Confirmar cita</button></form></div></section>`
    }
  }
});
