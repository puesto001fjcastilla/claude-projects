{
  const b=document.querySelector('.abrir'),n=document.querySelector('.barra');
  b.addEventListener('click',()=>b.setAttribute('aria-expanded',n.classList.toggle('abierta')));
}
{
  const $=id=>document.getElementById(id);
  const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const leer=v=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(v||''))return null;const [a,m,d]=v.split('-').map(Number);return new Date(a,m-1,d)};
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
}