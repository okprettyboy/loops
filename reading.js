/* Burbuja "now reading": dice en que seccion vas; al tocarla abre el indice.
   Toma solo los h2 con id que esten dentro de <main>. */
{
const H=[...document.querySelectorAll('main h2[id]')];
if(H.length>1){
 const box=document.createElement('nav');box.id='nowR';box.setAttribute('aria-label','Reading position');
 const ul=document.createElement('ul');ul.id='nowRlist';
 H.forEach(h=>{const li=document.createElement('li'),a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;li.append(a);ul.append(li);});
 const b=document.createElement('button');b.type='button';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','nowRlist');
 const n=document.createElement('i');b.append('now reading · ',n);box.append(ul,b);document.body.append(box);
 const open=v=>{box.classList.toggle('open',v);b.setAttribute('aria-expanded',v);};
 b.onclick=()=>open(!box.classList.contains('open'));
 ul.onclick=()=>open(false);
 addEventListener('keydown',e=>{if(e.key==='Escape')open(false);});
 document.addEventListener('click',e=>{if(!box.contains(e.target))open(false);});
 let tick=false;
 const upd=()=>{tick=false;let c=-1;H.forEach((h,i)=>{if(h.getBoundingClientRect().top<innerHeight*.45)c=i;});
  const on=c>=0&&scrollY>140;box.classList.toggle('on',on);if(!on){open(false);return;}
  if(n.textContent!==H[c].textContent)n.textContent=H[c].textContent;
  ul.querySelectorAll('a').forEach((a,i)=>i===c?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));};
 addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd);}},{passive:true});
 addEventListener('resize',upd);upd();
}
}
