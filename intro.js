const it=document.getElementById('intro');
const snd=document.getElementById('snd'); // v11: the intro sound
function play(){t0=performance.now();it.classList.remove('go');void it.offsetWidth;it.classList.add('go');
  // v11: restart the sound from 0:00 together with the animation.
  // .catch() keeps things quiet if the browser blocks sound before the first click/tap.
  snd.currentTime=0;snd.play().catch(()=>{});
  /* tell the main site when the intro has fully finished (logo wipe ends ~6.6s, then a short hold) */
  setTimeout(()=>{try{parent.postMessage('artivist-intro-done',location.protocol==='file:'?'*':location.origin)}catch(e){}},7400)}
document.getElementById('replay').onclick=play;
if(/[?&]rec/.test(location.search))document.getElementById('replay').style.display='none';
addEventListener('load',()=>setTimeout(play,300));
// v29: the 360 view is calculated exactly (3D rotation + perspective) and drawn as a crisp 2D vector every frame,
// so the zoomed-in star keeps razor sharp edges (the old 3D layer was a low-resolution picture stretched up).
const tiltEl=document.querySelector('.tilt'),starPath=document.querySelector('.star path'),swEl=document.querySelector('.sw');
const ORIG=starPath.getAttribute('d'),PTS=ORIG.replace(/[MZ]/g,' ').trim().split(/\s+/).map(Number);
const V=[];for(let i=0;i<PTS.length;i+=2)V.push([PTS[i]-61,PTS[i+1]-129]);
const rad=d=>d*Math.PI/180;
function mul(a,b){const r=[[0,0,0],[0,0,0],[0,0,0]];for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)r[i][j]+=a[i][k]*b[k][j];return r}
const RX=a=>{const c=Math.cos(rad(a)),s=Math.sin(rad(a));return[[1,0,0],[0,c,-s],[0,s,c]]};
const RY=a=>{const c=Math.cos(rad(a)),s=Math.sin(rad(a));return[[c,0,s],[0,1,0],[-s,0,c]]};
const RZ=a=>{const c=Math.cos(rad(a)),s=Math.sin(rad(a));return[[c,-s,0],[s,c,0],[0,0,1]]};
/* v30: FASTER + SMOOTHER spin. Same window as before (3.0s to 4.0s, so the sound and the shine still line up),
   but now TWO full turns instead of one (about 2x the speed). The speed ramps up and down with soft smoothstep curves
   and stays constant in the middle, calculated exactly every frame (no sampled keyframes). It reads the same clock as the tilt,
   so the two can never drift apart. */
const SPIN_START=3.8,SPIN_DUR=0.4,SPIN_TURNS=1,RAMP=.2; /* v31: one full 360 in just 300ms (3.35s to 3.65s, centred where the old spin peaked) */
const SPIN_TAB=(function(){const N=2000,t=[0];let a=0;const sm=x=>x*x*(3-2*x);
  for(let i=1;i<=N;i++){const u=(i-.5)/N,w=u<RAMP?sm(u/RAMP):u>1-RAMP?sm((1-u)/RAMP):1;a+=w;t.push(a)}
  return t.map(v=>v/a)})();
function spinAt(sec){const u=(sec-SPIN_START)/SPIN_DUR;if(u<=0)return 0;if(u>=1)return 360*SPIN_TURNS;
  const x=u*(SPIN_TAB.length-1),i=Math.floor(x),f=x-i;return 360*SPIN_TURNS*(SPIN_TAB[i]+(SPIN_TAB[i+1]-SPIN_TAB[i])*f)}
let t0=performance.now();
function clockSec(){const an=tiltEl.getAnimations().find(a=>a.animationName==='clk');
  if(an&&an.currentTime!=null)return an.currentTime/1000;
  return (performance.now()-t0)/1000}
/* v34: spin is 400ms (3.8s to 4.2s). Zoom-in takes only 0.15s (2.4s to 2.55s), and the zoom-out starts the moment
   the spin ends (4.2s) and takes only 0.1s. All calculated every frame from smooth curves (no sampled keyframes).
   Tilt follows the same fast timing. Glow around the star follows the zoom exactly like before. */
const ZIN0=2.4,ZIN1=2.55,ZOUT0=4.2,ZOUT1=4.3,SC_PEAK=2.5,SC_MID=2.1,TILT_MAX=55;
const sm3=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
function herm(t,t0,t1,y0,y1,v0,v1){const h=t1-t0,u=(t-t0)/h,u2=u*u,u3=u2*u;
  return (2*u3-3*u2+1)*y0+(u3-2*u2+u)*h*v0+(-2*u3+3*u2)*y1+(u3-u2)*h*v1}
function scaleAt(t){
  if(t<=ZIN0)return 1;
  if(t<ZIN1)return herm(t,ZIN0,ZIN1,1,SC_MID,0,.5);          /* fast zoom in, leaves with a gentle drift speed */
  if(t<ZOUT0)return herm(t,ZIN1,ZOUT0,SC_MID,SC_PEAK,.5,0);  /* slow drift while the star spins */
  if(t<ZOUT1)return SC_PEAK+(1-SC_PEAK)*sm3((t-ZOUT0)/(ZOUT1-ZOUT0)); /* fast zoom out right after the spin */
  return 1}
function tiltAt(t){return t<ZOUT0?TILT_MAX*sm3((t-ZIN0)/(ZIN1-ZIN0)):TILT_MAX*(1-sm3((t-ZOUT0)/(ZOUT1-ZOUT0)))}
const GB=[[1,0],[1.0718,.026],[1.2541,.092],[1.4975,.181],[1.7526,.274],[1.9699,.353],[2.1,.4],[2.3281,.483],[2.5,.52]];
const GA=[[1,0],[1.0718,.046],[1.2541,.162],[1.4975,.317],[1.7526,.479],[1.9699,.617],[2.1,.7],[2.2269,.781],[2.3281,.845],[2.5,.85]];
function lerpTab(T,x){if(x<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(x<=T[i][0]){const f=(x-T[i-1][0])/(T[i][0]-T[i-1][0]);return T[i-1][1]+(T[i][1]-T[i-1][1])*f}return T[T.length-1][1]}
function renderStar(){
  const ck=clockSec(),sc=scaleAt(ck),tl=tiltAt(ck),sp=spinAt(ck);
  swEl.style.transform=sc===1?'':'scale('+sc.toFixed(4)+')';
  swEl.style.filter=sc===1?'':'drop-shadow(0 0 calc(var(--sh)*'+lerpTab(GB,sc).toFixed(3)+') rgba(255,255,255,'+lerpTab(GA,sc).toFixed(3)+'))';
  if(Math.abs(tl)<1e-6&&Math.abs(sp%360)<1e-6){if(starPath.getAttribute('d')!==ORIG)starPath.setAttribute('d',ORIG);return}
  const M=mul(mul(mul(RZ(-54),RX(tl)),RZ(54)),RY(sp)),D=900*122/swEl.offsetWidth;
  let d='';V.forEach(([x,y],i)=>{const X=M[0][0]*x+M[0][1]*y,Y=M[1][0]*x+M[1][1]*y,Z=M[2][0]*x+M[2][1]*y,f=D/(D-Z);
    d+=(i?'L':'M')+(61+X*f).toFixed(3)+' '+(129+Y*f).toFixed(3)});
  starPath.setAttribute('d',d+'Z')}
(function loop(){renderStar();requestAnimationFrame(loop)})();
