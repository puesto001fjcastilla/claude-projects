{
  const b=document.querySelector('.abrir'),n=document.querySelector('.barra');
  b.addEventListener('click',()=>b.setAttribute('aria-expanded',n.classList.toggle('abierta')));
}
{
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
}