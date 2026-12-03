const LOGO=document.querySelector('.logo img').src;
/* ---------- CONTENT (edit here) ---------- */
/* member / artist profile card: 4:3 photo + personal background. Add a photo with img:'assets/xxx.jpg' on the member. */
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const MW=[[4,3,1,'0'],[7,3,1,'0'],[1,3,2,'-2vw'],[8,3,3,'2vw'],[4,3,4,'0'],[10,3,4,'-3vw']];
const mwall=a=>{const mem=a.members||[];return `<div class="mwall${mem.length===1?' one':''}">${mem.map((m,i)=>{const L=mem.length===1?[5,4,1,'0']:MW[i%MW.length];return `<a class="mt rv" href="#/artist/${a.id}/${slug(m.v[0])}" aria-label="${esc(m.v[0])}" style="--c:${L[0]};--s:${L[1]};--r:${L[2]};--y:${L[3]};transition-delay:${(i*.1).toFixed(1)}s"><span class="mti"><span class="mpicw">${safeSrc(m.img)?`<img src="${esc(safeSrc(m.img))}" alt="">`:ph()}</span><span class="lab tl">${esc(m.v[0])}</span>${m.v[6]&&m.v[6][0]!=='['?`<span class="lab br">${esc(m.v[6])}</span>`:''}</span></a>`}).join('')}</div>`};
/* artist Project page: category menu + cards. Real data later: add projects:[{t:'Title',c:'Group Project',url:'https://...'}] to an act in ACTS. */
const PCATS=['Group Project','Collaboration','Relay Dance','Duo Dance','Solo Project'];
/* each artist can set its own menu with pcats:[...]; otherwise the default PCATS above is used */
const pcatsOf=a=>a.pcats||PCATS;
/* a.soon = categories that have no content yet; they show a "Coming soon" message instead of placeholder cards */
const pitems=a=>a.projects||pcatsOf(a).filter(c=>!(a.soon||[]).includes(c)).map(c=>({c}));
const empty=(c,h=tr('empty.soon'),m=tr('empty.msg'))=>`<div class="empty" style="grid-column:1/-1"><svg viewBox="0 0 100 160" aria-hidden="true"><path fill="currentColor" d="M50 0 56 62 92 40 66 76 100 80 66 84 92 120 56 98 50 160 44 98 8 120 34 84 0 80 34 76 8 40 44 62Z"/></svg><p class="eyebrow">${c==='ALL'?tr('empty.projects'):esc(pc(c))}</p><h3>${h}</h3><p>${m}</p></div>`;
const pcards=(a,c)=>{const l=pitems(a).filter(p=>c==='ALL'||p.c===c);return l.length?l.map(p=>`<a class="card" ${safeUrl(p.url)?`href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener noreferrer"`:'href="#" data-ph'}>${ph()}<h3>${esc(p.t||'[Title]')}</h3><span class="meta">${esc(pc(p.c))} · ${safeUrl(p.url)?tr('watch.on',{p:(/youtu/i.test(p.url)?'YouTube':/facebook|fb\.watch|fb\.com/i.test(p.url)?'Facebook':tr('watch.link'))}):'[Add official link]'}</span></a>`).join(''):empty(c)};
const ptabs=a=>`<div class="ptabs" role="group" aria-label="${tr('pcats.aria')}">${['ALL',...pcatsOf(a)].map((c,i)=>`<button type="button" data-c="${c}" aria-pressed="${i===0}">${esc(pc(c))}</button>`).join('')}</div><div class="grid agrid" id="apg" data-id="${a.id}">${pcards(a,'ALL')}</div>`;
const MF=['Stage name','Nationality','Zodiac sign','MBTI type','Music inspiration group','Inspiration dancer','Representative emoji / animal'];
const mcard=(m,i,n,p)=>`<article class="mcard${p?'':' rv'}"><div class="mpic">${safeSrc(m.img)?`<img src="${esc(safeSrc(m.img))}" alt="${esc(m.v[0])}">`:ph()}</div><div class="mbody">${n?`<p class="mno">${tr('member')} ${String(i+1).padStart(2,'0')}</p>`:''}<h3>${esc(m.v[0])}</h3><p class="mh">${tr('mh')}</p><dl>${MF.map((l,k)=>`<div><dt>${trf('mf.'+k,l)}</dt><dd>${esc(m.v[k]||'[Add]')}</dd></div>`).join('')}</dl></div></article>`;
/* Social links shown under each artist's name. Order: YouTube, Facebook page, Instagram, TikTok.
   Replace each '#' with the official link (https://...). While a link is '#', the word shows but does nothing when clicked.
   An artist can have its own list by adding social:[['YouTube','https://...'],...] to its entry in ACTS. */
/* Contact form delivery (anti-spam):
   The form posts the normal way to FormSubmit.co (free) so ITS reCAPTCHA check runs on THEIR server - bots cannot skip it.
   First time ever: send one test message from the live site, then open the Gmail and click the 'Activate' link FormSubmit emails you.
   SITE_URL: after you know your website address, put it here (example 'https://artivist.com/'). Visitors then come back to the site
   after the check instead of staying on FormSubmit's thank-you page. Leave '' until then. */
const FORM_ACTION='https://formsubmit.co/artivist.management@gmail.com';
const SITE_URL='';
const BLACKLIST='crypto,bitcoin,casino,backlinks,seo services,loan offer,viagra,forex,investment opportunity,telegram,whatsapp me,click here,porn,xxx';
const SOCIALS=[['Facebook','https://www.facebook.com/share/19doLeDaVT/?mibextid=wwXIfr']]; /* add more later, e.g. ['YouTube','https://...'],['Instagram','https://...'],['TikTok','https://...'] */
const socialRow=a=>`<div class="hsoc" role="group" aria-label="${esc(tr('soc.group',{name:a.name}))}">${(a.social||SOCIALS).map(s=>`<a href="${esc(safeUrl(s[1])||'#')}" ${safeUrl(s[1])?'target="_blank" rel="noopener noreferrer"':'data-ph'} aria-label="${esc(tr('soc.on',{name:a.name,p:s[0]}))}">${esc(s[0])}</a>`).join('')}</div>`;
const ACTS=[
 {id:'bl4ze-c0at',name:'BL4ZE C0AT',tag:'Synchronized movement. One identity.',type:'group',
  pcats:['Group Project','Collaboration','Relay Dance'], /* Project menu for now. To bring back later, add 'Duo Dance' and 'Solo Project' at the end of this list. */
  soon:['Collaboration','Relay Dance'], /* categories with no content yet (they show "Coming soon"): remove a name from this list once you add its first project */
  bio:'[BL4ZE C0AT biography — add official text]. This page is built to carry the group\'s creative direction, members, covers and behind-the-scenes work.',
  members:[{img:'',v:['Somnyia','🇰🇭','♓️-♈️ CUSP','ENFP-T','TEEN TOP, BTS, ATEEZ','Xin Liu, Yeji, Noze','💧 / 🦉']},{img:'',v:['Pantherr','🇰🇭','♏️','ENTP-T','MÅNESKIN, ATEEZ, PLAVE, EVAN LEE','Michael Jackson, Jung Kook, Jimin, Mingi Song','🔥 / 🦊']},{img:'',v:['GO GO','🇰🇭','♌️','INFP-T','ATEEZ','Choi San, Bada Lee','🌪️ / 🦝']},{img:'',v:['Hongkai','🇰🇭','♏️','INFP-T','BTS, ATEEZ, TXT','Michael Jackson, Jimin, J-Hope, Soobin, Yunho','🛘 / 🦡']}]},
 {id:'suhan',name:'Suhan',tag:'One artist. One voice.',type:'solo',
  pcats:['Solo Project','Collaboration','Duo Dance'], soon:['Collaboration','Duo Dance'], /* these show "Coming soon" until you add a project */ /* Suhan's Project menu: All, Solo Project, Collaboration, Duo Dance */
  /* HOW TO ADD A CLICKABLE VIDEO: uncomment and fill in. c must match a menu name above exactly; url = the YouTube or Facebook link.
  projects:[
   {t:'Video title',c:'Solo Project',url:'https://www.youtube.com/watch?v=XXXX'},
   {t:'Video title',c:'Collaboration',url:'https://www.facebook.com/...'}
  ], */
  bio:'[Suhan biography — add official text]. This page is built for dance background, creative style, selected performances and personal storytelling.',
  members:[{img:'',v:['Suhan','[Add]','[Add]','[Add]','[Add]','[Add]','[Add]']}]}];
const PROJECTS=[
 {t:'[Project title]',a:'BL4ZE C0AT',c:'BL4ZE C0AT',d:'[Short description — add official details]',url:''},
 {t:'[Project title]',a:'Suhan',c:'Suhan',d:'[Short description — add official details]',url:''},
 {t:'[Collaboration title]',a:'BL4ZE C0AT × Suhan',c:'Collaborations',d:'[Short description — add official details]',url:''},
 {t:'[Performance or event]',a:'ARTIVIST',c:'Performances and Events',d:'[Date, venue and details — add when confirmed]',url:''}];
const NEWS=[{id:'official-introduction',cat:'ARTIVIST',date:'[Add publication date]',title:'A New Chapter Begins: Official Introduction',
 ex:'ARTIVIST introduces itself as an independent artist management team.',
 body:['We are proud to introduce ARTIVIST, an independent artist management team created to support artists, develop their talents, and help them grow throughout their creative journeys.','At ARTIVIST, we believe every artist has their own identity, story, and potential. Our mission is to provide a supportive environment where artists can express their creativity, improve their skills, explore new opportunities, and turn their ideas and dreams into reality.','More than just an artist management team, ARTIVIST aims to be a home where creativity is valued, talents are nurtured, and every artist has the opportunity to grow and achieve their goals.','Different artists, different stories, one home. Welcome to ARTIVIST.']}];
/* Friendly messages for sections that have no content yet. Edit the words here, or delete a line once the section has real content. */
const SOONMSG={
 performances:['Nothing here yet',"We don't have any performances or events to share right now. If that changes, you'll find them here. Thank you for your patience! 💗"],
 'video-reaction':['Nothing here yet',"We haven't shared any video reactions yet. If we do in the future, they will appear here. Thank you for stopping by! 💗"],
 vlogs:['Nothing here yet',"We aren't sharing any vlogs just yet. If we do in the future, you'll find them here. Thank you for your understanding! 💗"]};
const SECS=[['profile','Profile'],['project','Project'],['performances','Performances & Events'],['video-reaction','Video Reaction'],['vlogs','Vlogs']];
const VALUES=[['Identity','Every artist keeps their own name, voice and direction.'],['Growth','Skills, opportunities and confidence develop together.'],['Care','A supportive home comes before any schedule.'],['Collaboration','Artists lift each other. Success is shared.']];

/* ---------- language helpers (translations live in i18n.js) ---------- */
const pc=c=>trf('pcat.'+c,c);                 /* project category label */
const secName=s=>trf('sec.'+s[0],s[1]);        /* Profile / Project / ... label */
/* Long content (bios, news): shows the Khmer text only when the item has one under i18n:{km:{field:...}}.
   Otherwise the English original is shown, marked lang="en", with a small note — nothing is machine-translated. */
const LOC=(o,f)=>{const L=o.i18n&&o.i18n[LANG];return(LANG!=='en'&&L&&L[f]!=null)?{v:L[f],m:false}:{v:o[f],m:LANG!=='en'}};
const txt=(o,f)=>{const r=LOC(o,f);return r.m?`<span lang="en">${esc(r.v)}</span>`:esc(r.v)};
const unavail=o=>LOC(o,'bio').m?`<span class="trnote">${tr('note.unavail')}</span>`:'';
const nbody=n=>{const r=LOC(n,'body');return r.v.map(p=>`<p>${r.m?`<span lang="en">${p}</span>`:p}</p>`).join('')+(r.m?`<p class="trnote">${tr('note.unavail')}</p>`:'')};

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s),app=$('#app');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.getElementById('totop').addEventListener('click',()=>scrollTo({top:0,behavior:RM?'auto':'smooth'}));
const words=(t,s=0)=>t.split(' ').map((w,i)=>`<span class="wd"><span style="--i:${i};--s:${s}ms">${w}</span></span>`).join(' ');
const lines=(arr,s)=>arr.map((l,j)=>`<span style="display:block">${words(l,s+j*350)}</span>`).join('');
const ph=(c='')=>`<div class="ph ${c}"></div>`;
const STAR=(c)=>`<svg class="bigstar" viewBox="0 0 100 160" aria-hidden="true"><path fill="#fff" d="M50 0 56 62 92 40 66 76 100 80 66 84 92 120 56 98 50 160 44 98 8 120 34 84 0 80 34 76 8 40 44 62Z"/></svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* SECURITY: only https:// links and local assets/ files are ever put into href / src, so a typo or a bad link can never run code (no javascript: or data: links). */
const safeUrl=u=>/^https:\/\/[^\s"'<>]+$/i.test(u||'')?u:'';
const safeSrc=u=>/^assets\/[\w\-.\/]+$/.test(u||'')&&!/\.\./.test(u)?u:'';
let raf;
function particles(cv){
 if(RM||!cv)return;const x=cv.getContext('2d');let W,H,P=[];
 const n=matchMedia('(max-width:700px)').matches?28:70;
 const fit=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight};fit();addEventListener('resize',fit);
 for(let i=0;i<n;i++)P.push({x:Math.random(),y:Math.random(),v:.00004+Math.random()*.00012,r:Math.random()*1.4+.3});
 (function f(){x.clearRect(0,0,W,H);for(const p of P){p.y-=p.v*16;if(p.y<0){p.y=1;p.x=Math.random()}x.fillStyle=`rgba(255,255,255,${.15+p.r*.2})`;x.beginPath();x.arc(p.x*W,p.y*H,p.r,0,7);x.fill()}raf=requestAnimationFrame(f)})();
}
function parallax(){if(RM)return;const els=[...document.querySelectorAll('[data-px]')];if(!els.length)return;
 const f=()=>{const y=scrollY;els.forEach(e=>e.style.transform=`translateY(${y*e.dataset.px}px)`)};addEventListener('scroll',f,{passive:true});f()}

/* ---------- pages ---------- */
/* breadcrumb used on every inner page: ARTIST > Section (> Member). Every part except the last is a clickable link. */
const crumbHTML=(a,sec,mem)=>{const sp='<span aria-hidden="true">&rsaquo;</span>';
 const secs=SECS.find(x=>x[0]===sec),sl=(secs?secName(secs):tr('sec.profile')).toUpperCase();
 return `<nav class="crumb" aria-label="${tr('crumb.aria')}"><a href="#/artists/${a.id}">${esc(a.name).toUpperCase()}</a>${sp}${mem?`<a href="#/artists/${a.id}/${sec}">${sl}</a>${sp}<span class="cur" aria-current="page">${esc(mem).toUpperCase()}</span>`:`<span class="cur" aria-current="page">${sl}</span>`}</nav>`};
const hero=(title,sub,cls='')=>`<section class="hero ${cls}"><div class="stage"></div><div class="spot"></div><div class="spot b"></div>${STAR()}<canvas aria-hidden="true"></canvas><div class="w"><h1 class="big">${title}</h1>${sub}</div></section>`;
const P={
home:()=>hero(lines([tr('home.l1'),tr('home.l2'),tr('home.l3')],200),
 `<p class="rv vis" style="margin-top:28px;font-size:19px">${tr('home.sub')}</p>`)+
 `<div class="mq" aria-hidden="true"><div>${`<span>${tr('mq.1')}</span><span>${tr('mq.2')}</span><span>${tr('mq.3')}</span>`.repeat(6)}</div></div>${wall()}<section class="light"><div class="w split"><h2 class="mid rv">${tr('home.m1')}<br>${tr('home.m2')}</h2><div class="rv"><p>${tr('home.p')}</p><a class="btn k" href="#/about">${tr('home.story')}</a></div></div></section>
 <section><div class="w"><div class="join rv"><div><h2 class="mid">${tr('join.h')}</h2><p>${tr('join.p')}</p></div><span class="pill"><i></i>${tr('join.pill')}</span></div></div></section>
 `,
about:()=>hero(lines([tr('home.m1'),tr('home.m2')],100),'',' ')+
 `<section class="light"><div class="w split"><h2 class="mid rv">${tr('about.story')}</h2><div class="rv"><p>${tr('about.s1')}</p><p>${tr('about.s2')}</p><p>${tr('about.s3')}</p></div></div></section>
 <section><div class="w split"><div class="rv"><h2 class="mid">${tr('about.mission')}</h2><p style="margin-top:20px">${tr('about.mission.p')}</p></div><div class="rv"><h2 class="mid">${tr('about.vision')}</h2><p style="margin-top:20px">${tr('about.vision.p')}</p></div></div></section>
 <section style="padding-top:0"><div class="w"><h2 class="mid rv" style="margin-bottom:36px">${tr('about.values')}</h2><div class="vals">${VALUES.map((v,i)=>`<div class="rv"><h3>${trf('val.'+i+'.t',v[0])}</h3><p>${trf('val.'+i+'.d',v[1])}</p></div>`).join('')}</div></div></section>
 <section class="light"><div class="w split"><h2 class="mid rv">${tr('about.dev')}</h2><div class="rv"><p>${tr('about.dev.p')}</p><p class="meta">[Replace with ARTIVIST's own development approach when ready.]</p></div></div></section>`,

artist:id=>{const a=ACTS.find(x=>x.id===id);if(!a)return P.nf();const mem=a.members||[];
 const links=(a.social||SOCIALS).map(s=>`<a href="${esc(safeUrl(s[1])||'#')}" ${safeUrl(s[1])?'target="_blank" rel="noopener noreferrer"':'data-ph'}>${esc(s[0])}</a>`).join('');
 return `<section class="ahero">${safeSrc(a.hero)?`<img src="${esc(safeSrc(a.hero))}" alt="${esc(a.name)}">`:ph()}</section>
 <section class="ainfo"><div class="w"><h1 class="big">${words(esc(a.name))}</h1><p class="adesc">${txt(a,'bio')}${unavail(a)}</p><div class="alinks">${links}</div></div></section>
 <section class="awall"><div class="w">${mwall(a)}</div></section>
 `},
member:(id,ms)=>{const a=ACTS.find(x=>x.id===id);if(!a)return P.nf();const mem=a.members||[],i=mem.findIndex(m=>slug(m.v[0])===ms);if(i<0)return P.nf();const m=mem[i],g=a.type==='group';
 const crumb=crumbHTML(a,'profile',g?m.v[0]:'');
 /* bottom: one button for EVERY member, in order; the member you are viewing is highlighted */
 const allm=mem.length>1?`<div class="btns mpsw" role="navigation" aria-label="${tr('mem.all')}">${mem.map((x,k)=>`<a class="btn g" href="#/artist/${a.id}/${slug(x.v[0])}"${k===i?' aria-current="page"':''}>${esc(x.v[0]).toUpperCase()}</a>`).join('')}</div>`:'';
 return `<section class="mpage w"><div class="mpback">${crumb}</div>
 <div class="mpgrid"><div class="mppic">${safeSrc(m.img)?`<img src="${esc(safeSrc(m.img))}" alt="${esc(m.v[0])}">`:ph()}</div>
 <div class="mbody mpinfo">${g?`<p class="mno">${tr('member')} ${String(i+1).padStart(2,'0')}</p>`:''}<h1 class="big">${words(esc(m.v[0]))}</h1><p class="mh">${tr('mh')}</p><dl>${MF.map((l,k)=>`<div><dt>${trf('mf.'+k,l)}</dt><dd>${esc(m.v[k]||'[Add]')}</dd></div>`).join('')}</dl></div></div>
 ${allm}</section>`},
act:(id,sec)=>{const a=ACTS.find(x=>x.id===id);if(!a)return P.nf();const g=a.type==='group';
 /* page buttons: Profile · Project · Performances & Events · Video Reaction · Vlogs (same names as the menu) */
 const nav=cur=>`<section class="pnav"><div class="w"><div class="btns" role="navigation" aria-label="${esc(tr('pages.aria',{name:a.name}))}">${SECS.map(s=>`<a class="btn g" href="#/artists/${a.id}/${s[0]}"${s[0]===cur?' aria-current="page"':''}>${esc(secName(s)).toUpperCase()}</a>`).join('')}</div></div></section>`;
 const s=SECS.find(x=>x[0]===sec);
 if(s&&s[0]!=='profile')return `<section class="mhead w"><div class="mpback">${crumbHTML(a,s[0])}</div><h1 class="big">${words(esc(secName(s)))}</h1>${s[0]==='project'?ptabs(a):`<div class="grid" style="margin-top:50px">${SOONMSG[s[0]]?empty(secName(s),trf('soon.h',SOONMSG[s[0]][0]),trf('soon.'+s[0],SOONMSG[s[0]][1])):[1,2,3].map(()=>`<a class="card" href="#" data-ph>${ph()}<h3>[Title]</h3><span class="meta">[Add official link]</span></a>`).join('')}</div>`}</section>`+nav(s[0]);
 /* Top banner = picture only (no text on it). Add a photo with hero:'assets/yourfile.jpg' on the artist in ACTS.
    Until then the animated dark background shows. The breadcrumb stays at the top of the banner; the name, tagline and social links sit just below it. */
 const banner=`<section class="hero abanner" aria-label="${esc(a.name)}"><div class="stage"></div><div class="spot"></div><div class="spot b"></div>${STAR()}<canvas aria-hidden="true"></canvas>${safeSrc(a.hero)?`<img class="bimg" src="${esc(safeSrc(a.hero))}" alt="${esc(a.name)}">`:''}<div class="w herocrumb">${crumbHTML(a,'profile')}</div></section>`;
 const intro=`<section class="aintro"><div class="w"><h1 class="big">${words(esc(a.name))}</h1><p class="atag">${txt(a,'tag')}</p>${socialRow(a)}</div></section>`;
 return banner+intro+
 `<section class="${g?'':'light'}"><div class="w split"><h2 class="mid rv">${g?tr('act.group'):tr('act.artist')}</h2><div class="rv"><p>${txt(a,'bio')}${unavail(a)}</p></div></div></section>
 ${g?`<section style="padding-top:0"><div class="w"><h2 class="mid rv" style="margin-bottom:30px">${tr('act.members')}</h2>${mwall(a)}</div></section>`:`<section><div class="w"><h2 class="mid rv" style="margin-bottom:30px">${tr('act.meet',{name:'<span class="nm">'+esc(a.name)+'</span>'})}</h2>${mwall(a)}</div></section>`}
 `+nav('profile')},
projects:()=>`<section class="mhead w"><h1 class="big">${words(tr('proj.h'))}</h1><div class="tabs" role="group" aria-label="${tr('filter')}">${['All','BL4ZE C0AT','Suhan','Collaborations','Performances and Events'].map((c,i)=>`<button aria-pressed="${i==0}" data-c="${c}">${trf('pf.'+c,c)}</button>`).join('')}</div><div class="grid" id="pg"></div></section>`,
news:()=>`<section class="mhead w"><h1 class="big">${words(tr('news.h'))}</h1><div class="grid" style="margin-top:50px">${newsCards()}</div><p class="meta" style="margin-top:36px">${tr('news.more')}</p></section>`,
article:id=>{const n=NEWS.find(x=>x.id===id);if(!n)return P.nf();return `<section class="pg w"><a class="meta" href="#/news">${tr('news.back')}</a><p class="meta" style="margin-top:30px">${n.cat} · ${n.date}</p><h1 class="mid" style="max-width:16ch;margin-bottom:40px">${txt(n,'title')}</h1><div style="max-width:60ch">${nbody(n)}</div></section>`},
contact:sent=>`<section class="mhead w"><h1 class="big">${words(tr('contact.h'))}</h1><p style="margin:24px 0 50px">${tr('contact.p')}</p>
 ${sent?`<div class="ok" role="status"><h3 style="font-size:1.4rem;margin-bottom:10px">${tr('f.ok.h')}</h3><p>${tr('f.ok.p')}</p></div>`:`<form id="cf" novalidate method="POST" action="${FORM_ACTION}"><input type="hidden" name="_template" value="table"><input type="hidden" name="_subject" value="ARTIVIST website message"><input type="hidden" name="_blacklist" value="${esc(BLACKLIST)}">${SITE_URL?`<input type="hidden" name="_next" value="${esc(SITE_URL)}#/contact/sent">`:''}<div><label for="n">${tr('f.name')}</label><input id="n" name="name" autocomplete="name" required maxlength="100"><div class="er"></div></div>
 <div><label for="e">${tr('f.email')}</label><input id="e" name="email" type="email" autocomplete="email" required maxlength="254"><div class="er"></div></div>
  <div style="position:absolute;left:-9999px" aria-hidden="true"><input name="_honey" tabindex="-1" autocomplete="off"></div>
 <div><label for="m">${tr('f.message')}</label><textarea id="m" name="message" rows="6" required minlength="10" maxlength="1500"></textarea><div class="er"></div></div>
 <div><button class="btn" type="submit">${tr('f.send')}</button></div><div id="fs" role="status"></div></form>`}
 <p class="meta" style="margin-top:40px"><a href="mailto:artivist.management@gmail.com">artivist.management@gmail.com</a><br><a href="https://www.facebook.com/share/19doLeDaVT/?mibextid=wwXIfr" target="_blank" rel="noopener">Facebook · ARTIVIST</a></p></section>`,
nf:()=>`<section class="pg w"><h1 class="mid">${tr('nf.h')}</h1><p style="margin-top:20px"><a class="btn" href="#/">${tr('nf.btn')}</a></p></section>`};
/* artist tile wall (home): one tile per act in ACTS. Add `img:'assets/xxx.jpg'` to an act to replace the placeholder. */
const WALL=[[38,'4/5','flex-end','0'],[27,'1/1','flex-start','1.5vw'],[22,'3/4','flex-end','0'],[26,'1/1','flex-start','3vw']];
function wall(){return `<section class="wallsec"><div class="w"><div class="wall" aria-label="${tr('wall.aria')}">${ACTS.map((a,i)=>{const L=WALL[i%WALL.length];return `<div class="wt rv" style="--w:${L[0]}%;--ar:${L[1]};--al:${L[2]};--my:${L[3]};transition-delay:${(i*.12).toFixed(2)}s"><a class="tile" href="#/artist/${a.id}" data-t="${esc(a.name)}" data-r="${a.type==='group'?tr('type.group'):tr('type.solo')}" aria-label="${esc(a.name)}">${safeSrc(a.img)?`<img src="${esc(safeSrc(a.img))}" alt="">`:ph()}</a></div>`}).join('')}<div class="wtag" aria-hidden="true"><b></b><span></span></div></div></div></section>`}
function newsCards(){return NEWS.map(n=>`<a class="card" href="#/news/${n.id}">${ph()}<p class="meta">${n.cat} · ${n.date}</p><h3>${txt(n,'title')}</h3><p>${txt(n,'ex')}</p></a>`).join('')}

/* ---------- after-render ---------- */
function after(){
 cancelAnimationFrame(raf);particles(document.querySelector('canvas'));parallax();document.querySelectorAll('.act.group>div').forEach(d=>d.insertAdjacentHTML('beforeend','<div class="chips">'+'<i>[Member]</i>'.repeat(4)+'</div>'));
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.15});
 document.querySelectorAll('.rv:not(.vis)').forEach(e=>io.observe(e));
 const wl=document.querySelector('.wall');if(wl){const tag=wl.querySelector('.wtag'),tb=tag.querySelector('b'),ts=tag.querySelector('span'),wts=[...wl.querySelectorAll('.wt')],HV=matchMedia('(hover:hover)');let rf2;
  const mv=(x,y)=>{tag.style.transform=`translate3d(${x+16}px,${y+16}px,0)`};
  const on=i=>{wl.dataset.h=i;wts.forEach((w,k)=>{w.classList.toggle('hv',k===i);w.style.setProperty('--sx',k<i?'-6%':k>i?'6%':'0')});const t=wts[i].firstElementChild;tb.textContent=t.dataset.t;ts.textContent=t.dataset.r;wl.classList.add('tg')};
  const off=()=>{delete wl.dataset.h;wl.classList.remove('tg');wts.forEach(w=>{w.classList.remove('hv');w.style.removeProperty('--sx')})};
  wts.forEach((w,i)=>{const t=w.firstElementChild;t.addEventListener('mouseenter',()=>{if(HV.matches)on(i)});t.addEventListener('mouseleave',off);
   t.addEventListener('focus',()=>{on(i);const r=t.getBoundingClientRect(),q=wl.getBoundingClientRect();mv(r.left-q.left+r.width/2,r.top-q.top+r.height/2)});t.addEventListener('blur',off)});
  wl.addEventListener('mousemove',e=>{if(!wl.classList.contains('tg'))return;const q=wl.getBoundingClientRect();cancelAnimationFrame(rf2);rf2=requestAnimationFrame(()=>mv(e.clientX-q.left,e.clientY-q.top))})}
 const mw=document.querySelector('.mwall');if(mw){const ts=[...mw.querySelectorAll('.mt')],HV=matchMedia('(hover:hover)');
  const on=t=>{const cx=r=>r.left+r.width/2,hc=cx(t.getBoundingClientRect());mw.dataset.h=1;ts.forEach(o=>{o.classList.toggle('hv',o===t);o.style.setProperty('--sx',o===t?'0px':(cx(o.getBoundingClientRect())<hc?'-16px':'16px'))})};
  const off=()=>{delete mw.dataset.h;ts.forEach(o=>{o.classList.remove('hv');o.style.removeProperty('--sx')})};
  ts.forEach(t=>{t.addEventListener('mouseenter',()=>{if(HV.matches)on(t)});t.addEventListener('mouseleave',off);t.addEventListener('focus',()=>on(t));t.addEventListener('blur',off)})}
 const pt=document.querySelector('.ptabs');if(pt){const ag=$('#apg'),ac=ACTS.find(x=>x.id===ag.dataset.id);
  pt.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;pt.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));ag.innerHTML=pcards(ac,b.dataset.c);ag.classList.remove('in');void ag.offsetWidth;ag.classList.add('in')});
  ag.addEventListener('click',e=>{if(e.target.closest('[data-ph]'))e.preventDefault()})}
 document.querySelectorAll('.pnav').forEach(n=>{const p=n.previousElementSibling;if(p&&!p.classList.contains('light'))p.style.paddingBottom='0'});
 document.querySelectorAll('.btns a[aria-current]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:RM?'auto':'smooth'})}));
 document.querySelectorAll('[data-ph]').forEach(a=>a.addEventListener('click',e=>{if(a.getAttribute('href')==='#')e.preventDefault()}));
 const pg=$('#pg');if(pg){const draw=c=>{const l=PROJECTS.filter(p=>c==='All'||p.c===c);pg.innerHTML=l.length?l.map(p=>`<a class="card" ${safeUrl(p.url)?`href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener noreferrer"`:'href="#" data-ph'}>${ph()}<p class="meta">${p.a} · ${trf('pf.'+p.c,p.c)}</p><h3>${p.t}</h3><p>${p.d}</p></a>`).join(''):'<div class="empty">'+tr('proj.none')+'</div>';pg.querySelectorAll('[data-ph]').forEach(a=>a.onclick=e=>e.preventDefault())};draw('All');
  document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw(b.dataset.c)})}
 const f=$('#cf');if(f){f.dataset.t=Date.now();f.onsubmit=ev=>{ev.preventDefault();let ok=true;
  f.querySelectorAll('input,select,textarea').forEach(i=>{if(i.type==='hidden'||i.name==='_honey')return;let m='';if(!i.value.trim())m=tr('err.required');else if(i.type==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value))m=tr('err.email');else if(i.name==='message'&&i.value.trim().length<10)m=tr('err.min');
   i.setAttribute('aria-invalid',!!m);i.parentNode.querySelector('.er').textContent=m;if(m)ok=false});
  if(!ok){f.querySelector('[aria-invalid=true]').focus();return}
  const fs=$('#fs'),bad=k=>{fs.innerHTML='<div class="er">'+tr(k)+'</div>'};
  /* soft anti-spam limits (the real bot check is FormSubmit's reCAPTCHA on their server) */
  if(f.querySelector('[name=_honey]').value)return;                                  /* bot filled the hidden trap field */
  if(Date.now()-f.dataset.t<3000)return bad('f.slow');                                /* people take more than 3 seconds to write a message */
  if((f.message.value.match(/https?:\/\/|www\./gi)||[]).length>2)return bad('f.links'); /* spam is usually full of links */
  let log=[];try{log=JSON.parse(localStorage.getItem('av_cf')||'[]').filter(x=>Date.now()-x<864e5)}catch(e){}
  if(log.length&&Date.now()-log[log.length-1]<6e4||log.length>=3)return bad('f.limit');  /* 1 per minute, 3 per day per browser */
  try{log.push(Date.now());localStorage.setItem('av_cf',JSON.stringify(log))}catch(e){}
  f._subject.value='ARTIVIST website message from '+f.name.value.slice(0,60).replace(/[\r\n]+/g,' ');
  f.querySelector('button[type=submit]').disabled=true;fs.textContent=tr('f.sending');
  f.submit()}}
}
/* ---------- router ---------- */
let first=true;
function route(inst){const h=location.hash.replace(/^#\/?/,'').split('/');let html,t='ARTIVIST';
 const [a,b]=h;
 if(!a)html=P.home();else if(a==='about')html=P.about(),t=tr('title.about');else if(a==='artists'&&b)html=P.act(b,h[2]),t=tr('title.artists');else if(a==='artist'&&b)html=h[2]?P.member(b,h[2]):P.artist(b),t=tr('title.artists');
 else if(a==='projects')html=P.projects(),t=tr('title.projects');else if(a==='contact')html=P.contact(b==='sent'),t=tr('title.contact');else html=P.nf();
 const go=()=>{document.body.style.overflow='';app.innerHTML=html;{const el=h[2]&&document.getElementById(h[2]);el?el.scrollIntoView():scrollTo(0,0)}document.title=(t==='ARTIVIST'?tr('title.home'):t+' — ARTIVIST');
  document.querySelectorAll('nav a.l').forEach(l=>l.classList.toggle('on',('#/'+h.join('/')).replace('#/artist/','#/artists/').startsWith(l.getAttribute('href'))));after();$('#nav').classList.remove('open');$('.burger').setAttribute('aria-expanded',false);closeSubs()};
 if(first||RM||inst){first=false;go();return}
 const w=$('#wipe');w.className='in';setTimeout(()=>{go();w.className='out';setTimeout(()=>{w.className='';w.style.transform=''},520)},520)}
const buildDD=()=>document.querySelectorAll('.dd[data-id]').forEach(d=>d.innerHTML=SECS.map(s=>`<a href="#/artists/${d.dataset.id}/${s[0]}">${esc(secName(s))}</a>`).join(''));buildDD();addEventListener('hashchange',()=>route());
$('.burger').onclick=e=>{const o=$('#nav').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o);if(!o)closeSubs()};
/* mobile: tapping BL4ZE C0AT / SUHAN opens its sub-menu instead of navigating */
const mob=matchMedia('(max-width:860px)');
function closeSubs(){document.querySelectorAll('nav li.has').forEach(li=>{li.classList.remove('open');li.firstElementChild.setAttribute('aria-expanded',false)})}
document.querySelectorAll('nav li.has>a.l').forEach(a=>{a.setAttribute('aria-expanded',false);a.addEventListener('click',e=>{
 if(!mob.matches)return;e.preventDefault();const li=a.parentNode,o=!li.classList.contains('open');
 closeSubs();li.classList.toggle('open',o);a.setAttribute('aria-expanded',o)})});

/* ---------- language switching (one button: KH <-> EN) ---------- */
/* static text in index.html: data-i18n = text, data-i18n-aria = aria-label, data-i18n-title = title */
function applyStatic(){document.documentElement.lang=LANG;
 document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=tr(e.dataset.i18n));
 document.querySelectorAll('[data-i18n-aria]').forEach(e=>e.setAttribute('aria-label',tr(e.dataset.i18nAria)));
 document.querySelectorAll('[data-i18n-title]').forEach(e=>e.setAttribute('title',tr(e.dataset.i18nTitle)));
 const md=document.getElementById('metaDesc');if(md)md.content=tr('desc');
 /* ONE switch button that always offers the OTHER language: on English it reads "KH", on Khmer it reads "EN" */
 const lb=document.getElementById('langBtn');if(lb){const to=LANG==='en'?'km':'en';lb.dataset.lang=to;lb.lang=to;if(!lb.firstElementChild)lb.innerHTML='<span class="ll"></span>';lb.firstElementChild.textContent=to==='km'?'KH':'EN';lb.setAttribute('aria-label',tr('lang.to.'+to))}}
/* Khmer has no capitals, italics or letter-spacing, so any element that holds Khmer text gets the class "kh"
   and style.css switches those effects off for it (and gives it Khmer-friendly size and line-height). */
const KH=/[\u1780-\u17FF]/;
function markKhmer(){document.querySelectorAll('.kh').forEach(e=>e.classList.remove('kh'));if(LANG!=='km')return;
 document.querySelectorAll('body *').forEach(e=>{if(e instanceof SVGElement||/^(SCRIPT|STYLE|IFRAME|CANVAS)$/.test(e.tagName))return;
  if([...e.childNodes].some(n=>n.nodeType===3&&KH.test(n.nodeValue))||(/^H[1-6]$/.test(e.tagName)&&KH.test(e.textContent)))e.classList.add('kh')})}
new MutationObserver(markKhmer).observe(document.body,{childList:true,subtree:true,characterData:true});
let langBusy=false;
/* The switch is a short choreography instead of a hard cut:
   1) the button label rolls away + a thin light bar sweeps across the top, the page fades down
   2) the text is swapped while hidden (same scroll position, form values kept)
   3) the page, menu and footer fade back up one block after another, and the new label rolls in */
function setLang(l){if(!I18N[l]||l===LANG||langBusy)return;
 const swap=()=>{LANG=l;try{localStorage.setItem(LANG_KEY,l)}catch(e){}
  const y=scrollY,fm=document.getElementById('cf'),vals=fm?Object.fromEntries(new FormData(fm)):null; /* keep what the visitor already typed */
  document.body.classList.add('relang'); /* no replay of the entrance animations */
  applyStatic();buildDD();route(true); /* re-draws the current page in place: no reload, same address */
  if(vals){const f=document.getElementById('cf');if(f)for(const k in vals){const i=f.elements[k];if(i)i.value=vals[k]}}
  scrollTo(0,y);markKhmer()};
 if(RM){swap();requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.remove('relang')));return}
 langBusy=true;const B=document.body,lb=document.getElementById('langBtn'),ll=lb.firstElementChild,E='cubic-bezier(.22,1,.36,1)';
 const bar=document.createElement('div');bar.id='langbar';B.appendChild(bar);
 B.classList.add('lf-out');
 const outA=ll&&ll.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(-80%)',opacity:0}],{duration:200,easing:'ease-in',fill:'forwards'});
 lb.animate([{transform:'scale(1)'},{transform:'scale(.9)'},{transform:'scale(1)'}],{duration:520,easing:'cubic-bezier(.34,1.56,.64,1)'});
 setTimeout(()=>{
  swap();
  if(outA)outA.cancel();
  const ll2=lb.firstElementChild;
  if(ll2)ll2.animate([{transform:'translateY(80%)',opacity:0},{transform:'translateY(0)',opacity:1}],{duration:380,easing:E});
  const stag=(list,step,cap)=>list.forEach((e,i)=>e.style.setProperty('--i',Math.min(i*step,cap)));
  stag([...app.children],90,450);
  stag([...document.querySelectorAll('nav>ul>li')],55,300);
  stag([...document.querySelectorAll('footer .fgrid>*, footer .fbar')],70,350);
  B.classList.remove('lf-out');B.classList.add('lf-in');
  setTimeout(()=>{B.classList.remove('lf-in','relang');bar.remove();langBusy=false;
   document.querySelectorAll('[style*="--i"]').forEach(e=>e.style.removeProperty('--i'))},1250);
 },300)}
document.getElementById('langBtn').addEventListener('click',e=>setLang(e.currentTarget.dataset.lang));
applyStatic();

/* intro: once per session, skippable, none for reduced motion */
const intro=$('#intro');let seen=false;/* The intro plays once per visit (per browser tab). To see it on every page load while testing, delete the try{...} part below. */
try{seen=sessionStorage.getItem('av')}catch(e){}
const endIntro=()=>{intro.classList.add('out');try{sessionStorage.setItem('av',1)}catch(e){}
 /* when the fade finishes, remove the intro so its sound stops completely */
 setTimeout(()=>{intro.remove();document.documentElement.style.overflow=''},950)};
route();
/* the intro always plays in full (even if the visitor's device has reduced-motion on), until it finishes or SKIP is pressed */
if(seen)intro.remove();else{document.documentElement.style.overflow='hidden';$('#skip').onclick=endIntro;addEventListener('message',e=>{const fr=document.getElementById('introFrame');if(fr&&e.source===fr.contentWindow&&e.data==='artivist-intro-done')endIntro()});setTimeout(endIntro,15000) /* the intro tells us when it is done; 15s is only a safety net */;addEventListener('keydown',e=>{if(e.key==='Escape')endIntro()})}