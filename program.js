// Keep the program in normal reading order. Only decorate the closest visible session.
const agenda = document.querySelector('#agenda');
const entries = [...agenda.querySelectorAll('li[data-period]')];
const dial = agenda.querySelector('.clock,.meter');
const photos = ['vehicles','sessions','sessions','panels','networking','vehicles','networking','sessions','panels','networking','sessions','panels','sessions','networking'];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let current, pending;
function update(){
  pending=false;
  const bounds=agenda.getBoundingClientRect();
  if(bounds.top>innerHeight || bounds.bottom<0)return;
  const line=innerHeight*.49;
  let distance=Infinity, next;
  entries.forEach(row=>{
    if(row.hidden)return;
    const box=row.getBoundingClientRect();
    const delta=Math.abs(box.top+box.height/2-line);
    if(delta<distance){distance=delta;next=row}
    const fraction=Math.min(1,Math.max(0,(line-box.top)/box.height));
    row.style.setProperty('--fill',reduceMotion.matches?0:fraction);
  });
  if(!next||current===next)return;
  current?.classList.remove('featured');
  current=next;
  next.classList.add('featured');
  const index=entries.indexOf(next);
  const time=next.querySelector('time');
  const [hour,minute]=time.dateTime.split(':').map(Number);
  dial.style.setProperty('--angle',((hour+minute/60)*30)+'deg');
  dial.style.setProperty('--photo','url("../assets/expect-'+photos[index]+'.jpg")');
  dial.querySelector('span').textContent=time.textContent;
  dial.querySelector('b').textContent=String(index+1).padStart(2,'0')+' / '+entries.length;
  if(!reduceMotion.matches && dial.matches('.meter'))dial.animate([{transform:'rotateX(-55deg)',opacity:.45},{transform:'rotateX(0)',opacity:1}],{duration:340});
}
function requestUpdate(){if(!pending){pending=true;requestAnimationFrame(update)}}
addEventListener('scroll',requestUpdate,{passive:true});
addEventListener('resize',requestUpdate);
agenda.querySelector('.nfs-road-filter').addEventListener('click',requestUpdate);
addEventListener('load',requestUpdate);
requestUpdate();
// Place the mobile indicator inside the session column so it releases after the final entry.
const compact=matchMedia('(max-width:900px)');
const home=dial.previousElementSibling;
function placeIndicator(){
  if(compact.matches)agenda.querySelector('.nfs-sched').before(dial);
  else home.after(dial);
  requestUpdate();
}
compact.addEventListener('change',placeIndicator);
placeIndicator();
