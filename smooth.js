/* Smooth mouse-wheel scrolling (laptop / desktop). Touch screens keep their normal native scrolling.
   Turned off for people who ask their device to reduce motion. No design changes. */
(()=>{
 if(!window.Lenis||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const locked=()=>[document.documentElement,document.body].some(e=>/hidden|clip/.test(getComputedStyle(e).overflowY))||!!document.querySelector('.lb.on,#intro:not([hidden])');
 const lenis=new Lenis({
  lerp:.1,               /* lower = longer glide, higher = snappier */
  wheelMultiplier:1,
  autoRaf:true,
  allowNestedScroll:true, /* menus and boxes that scroll on their own still do */
  virtualScroll:()=>!locked()
 });
 /* changing page: drop any leftover glide so the new page doesn't keep moving */
 addEventListener('hashchange',()=>{lenis.stop();lenis.start()});
 addEventListener('click',e=>{if(e.target.closest('a[href^="#"],[data-l],#totop')){lenis.stop();lenis.start()}},true);
})();

/* Cursor dot that follows the mouse. Laptop and big screens with a real mouse only; the normal arrow stays. */
(()=>{
 const mq=matchMedia('(min-width:1000px) and (hover:hover) and (pointer:fine)'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const d=document.createElement('div');d.id='cdot';d.setAttribute('aria-hidden','true');document.body.appendChild(d);
 let x=0,y=0,tx=0,ty=0,raf=0;
 const draw=()=>{const k=calm?1:.28;x+=(tx-x)*k;y+=(ty-y)*k;d.style.translate=x+'px '+y+'px';raf=Math.abs(tx-x)+Math.abs(ty-y)>.1?requestAnimationFrame(draw):0};
 addEventListener('pointermove',e=>{
  if(!mq.matches||e.pointerType!=='mouse'){d.classList.remove('show');return}
  tx=e.clientX;ty=e.clientY;
  if(!d.classList.contains('show')){x=tx;y=ty;d.classList.add('show')}
  d.classList.toggle('big',!!e.target.closest('a,button,[role=button],summary,input,textarea,select,label'));
  if(!raf)raf=requestAnimationFrame(draw);
 },{passive:true});
 /* hide when the mouse leaves the window or goes into a video player */
 document.addEventListener('pointerout',e=>{if(!e.relatedTarget||e.relatedTarget.tagName==='IFRAME')d.classList.remove('show')});
})();
