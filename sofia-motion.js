/* Sofia archive interaction polish */
(()=> {
 const grid=document.getElementById('grid'),modal=document.getElementById('modal'),sheet=document.querySelector('.sheet');
 if(!grid||!modal||!sheet)return;
 const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let observer=null;
 const reveal=()=>{
  const cards=[...grid.querySelectorAll('.paper')];
  if(observer)observer.disconnect();
  if(reduce||!('IntersectionObserver'in window)){cards.forEach(c=>c.classList.add('is-visible'));return}
  observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}})
  },{rootMargin:'0px 0px -5% 0px',threshold:.08});
  cards.forEach((card,i)=>{card.style.transitionDelay=Math.min(i%6,5)*55+'ms';observer.observe(card)});
 };
 new MutationObserver(reveal).observe(grid,{childList:true});
 reveal();
 const focusable='button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
 let previousOverflow='';
 const lock=()=>{
  previousOverflow=document.body.style.overflow;
  document.body.style.overflow='hidden';
 };
 const unlock=()=>{document.body.style.overflow=previousOverflow};
 new MutationObserver(()=>{
  if(modal.classList.contains('show'))lock();else unlock();
 }).observe(modal,{attributes:true,attributeFilter:['class']});
 document.addEventListener('keydown',e=>{
  if(!modal.classList.contains('show')||e.key!=='Tab')return;
  const list=[...modal.querySelectorAll(focusable)].filter(el=>el.offsetParent!==null);
  if(!list.length){e.preventDefault();return}
  const first=list[0],last=list[list.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
 });
})();
