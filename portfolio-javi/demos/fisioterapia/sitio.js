{
  const b=document.querySelector('.abrir'),n=document.querySelector('.barra');
  b.addEventListener('click',()=>b.setAttribute('aria-expanded',n.classList.toggle('abierta')));
}
{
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
}