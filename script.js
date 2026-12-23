const LOGO=document.querySelector('.logo img').src;
/* =====================================================================
   SITE SETTINGS YOU WILL CHANGE OFTEN  (everything is right here, top of the file)
   ===================================================================== */

/* 1) LATEST DROP (footer: title, description and the WATCH NOW button)
   - title / desc : the two lines shown above the button
   - url          : the YouTube (or any https://) link. WATCH NOW opens it in a NEW tab/window.
   - km           : optional Khmer text for the same two lines (used when the visitor switches to KH).
                    Leave '' to show the English text in both languages.
   AUTO MODE (auto:true, v57): you do NOT need to edit anything for a new release. The card reads your YouTube channel (handle below)
   and shows the NEWEST upload: its real title, then  "BL4ZE C0AT 🐾 · date posted". It re-checks every 5 minutes while the page is open.
   If YouTube cannot be reached, it shows the newest video (with a d: date) from the BL4ZE C0AT lists further down, and only then the typed values below.
   For the most reliable updates add a YouTube key (YT_KEY, see YOUTUBE-LIVE-SETUP.txt). Set auto:false to type everything yourself instead.
   The small looping video above the title is made from the same url automatically (YouTube links only). Clicking it opens the video in a new tab, like WATCH NOW.
   If url is left '' the button does nothing (so you can prepare text first). */
const LATEST_DROP={
 auto:true,    /* true = the card follows your YouTube channel by itself (newest upload: title, channel name · date). false = it shows only what you type below. */
 handle:'@tgt.bl4zec0at', /* your YouTube channel handle (from your channel link) */
 channelId:'', /* optional: the channel ID that starts with UC... (more reliable than the handle). Leave '' if you do not know it. */
 channel:'BL4ZE C0AT 🐾', /* the name shown before the date, used when YouTube does not send one */
 d:'2026-11-15', /* upload date of the typed video below (YYYY-MM-DD). Only used as the last backup. */
 title:"ATEEZ(에이티즈) - 'Drip' Official MV REACTION BY BL4ZE C0AT🧥🔥",  /* same as the YouTube title */
 desc:'BL4ZE C0AT 🐾 · Official video',                                  /* who posted the video + · Official video */
 url:'https://youtu.be/MXAq2YuNKXU?si=lilJpEND544kH2Py',
 km:{title:'',desc:''},
 video:true,   /* true = show the small looping video above the title (muted, no controls, repeats forever, made from the same url). false = hide it. */
 loopStart:0,  /* the small video repeats only a part of the video: the second where the loop starts ... */
 loopEnd:7,    /* ... and the second where it ends (0 = play to the very end). Example: loopStart:30, loopEnd:45 repeats seconds 30-45. */
 zoom:1.2,     /* zoom into the video so no black edges show: 1 = no zoom, 1.2 = a little, 1.4 = more */
 thumb:true,   /* true = the rectangle shows the newest video's YouTube thumbnail. false = no thumbnail (empty rectangle until your own clip exists). */
 youtubeFallback:false, /* false = until your clip exists, the small rectangle stays an EMPTY dark space (clean). true = show the YouTube player there instead (it shows YouTube's buttons/title on top). */
 clip:'assets/latest-drop.mp4' /* >>> PUT YOUR 7-SECOND VIDEO HERE <<<  BEST WAY: your own short clip (the first 7 seconds, no sound), saved in the assets folder under this name.
    When this file exists it is played in a loop and nothing from YouTube is drawn over it (no title, no buttons, no logo).
    Until the file exists, the rectangle stays empty (see youtubeFallback above). Change the name here if you use another file.
    How to make it: cut the first 7 seconds of the video in any editor (CapCut, Premiere...) and export as MP4, small size (about 640 px wide, under 2 MB). */
};

/* 2) JOIN THE HOME (the box near the bottom of the home page)
   true  = recruiting is OPEN : the button says "Apply by email" and opens an email to EMAIL below
   false = recruiting is CLOSED: the button says "Not open yet" and cannot be clicked
   Just change true / false, save and upload again. */
const JOIN_OPEN=false;

/* 3) The email address that visitors write to (join button). Footer envelope icon uses the same address in index.html. */
const EMAIL='artivist.management@gmail.com';
/* ---------- CONTENT (edit here) ---------- */
/* member / artist profile card: 4:3 photo + personal background. Add a photo with img:'assets/xxx.jpg' on the member. */
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const MW=[[4,3,1,'0'],[7,3,1,'0'],[1,3,2,'-2vw'],[10,3,3,'2vw'],[4,3,4,'0'],[10,3,4,'-3vw']]; /* member photos on the artist page: [start column, width, row, shift]. 12 columns in total, so a photo that starts at column 10 reaches the right edge. */
const mwall=a=>{const mem=a.members||[];return `<div class="mwall${mem.length===1?' one':''}">${mem.map((m,i)=>{const L=mem.length===1?[5,4,1,'0']:MW[i%MW.length];return `<a class="mt rv" href="#/artist/${a.id}/${slug(m.v[0])}" aria-label="${esc(m.v[0])}" style="--c:${L[0]};--s:${L[1]};--r:${L[2]};--y:${L[3]};transition-delay:${(i*.1).toFixed(1)}s"><span class="mti"><span class="mpicw">${safeSrc(m.img)?`<img src="${esc(safeSrc(m.img))}" alt="">`:ph()}</span><span class="lab tl">${esc(m.v[0])}</span>${m.v[6]&&m.v[6][0]!=='['?`<span class="lab br">${esc(m.v[6])}</span>`:''}</span></a>`}).join('')}</div>`};
/* artist Project page: category menu + cards. Real data later: add projects:[{t:'Title',c:'Group Project',url:'https://...'}] to an act in ACTS. */
const PCATS=['Group Project','Collaboration','Relay Dance','Duo Dance','Solo Project'];
/* each artist can set its own menu with pcats:[...]; otherwise the default PCATS above is used */
const pcatsOf=a=>a.pcats||PCATS;
/* a.soon = categories that have no content yet; they show a "Coming soon" message instead of placeholder cards */
const pitems=a=>a.projects||pcatsOf(a).filter(c=>!(a.soon||[]).includes(c)).map(c=>({c}));
const empty=(c,h=tr('empty.soon'),m=tr('empty.msg'),eb)=>`<div class="empty" style="grid-column:1/-1"><svg viewBox="0 0 100 160" aria-hidden="true"><path fill="currentColor" d="M50 0 56 62 92 40 66 76 100 80 66 84 92 120 56 98 50 160 44 98 8 120 34 84 0 80 34 76 8 40 44 62Z"/></svg><p class="eyebrow">${eb?esc(eb):c==='ALL'?tr('empty.projects'):esc(pc(c))}</p><h3>${h}</h3><p>${m}</p></div>`;
/* YouTube cards: if a project's url is a YouTube link, the card picture becomes that video's own thumbnail (with a play button). Other links keep the placeholder. */
const ytId=u=>{const m=/^https:\/\/(?:youtu\.be\/|(?:www\.|m\.)?youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/))([\w-]{11})/i.exec(u||'');return m?m[1]:''};
const yt=u=>{const id=ytId(u);return id?`<div class="ph yt"><img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="" loading="lazy" decoding="async"></div>`:ph()};
/* if a YouTube picture is missing (some videos have no big version), try the smaller ones, then fall back to the grey placeholder */
addEventListener('error',ev=>{const i=ev.target;if(!i||i.tagName!=='IMG'||!i.closest||!(i.closest('.ph.yt')||i.classList.contains('fld-th')))return;const m=/\/vi\/([^/]+)\/(maxresdefault|sddefault|hqdefault)\.jpg/.exec(i.src);if(!m||m[2]==='hqdefault'){i.remove();return}i.src='https://i.ytimg.com/vi/'+m[1]+'/'+(m[2]==='maxresdefault'?'sddefault':'hqdefault')+'.jpg'},true);
/* NEWEST FIRST (like YouTube): every video list is shown from the newest to the oldest. Give each video its upload date as d:'YYYY-MM-DD' (copy it from YouTube: the date under the video). Videos with no d keep the order you wrote them and come after the dated ones. */
const byNew=l=>l.map((p,i)=>[p,i]).sort((a,b)=>{const x=String(a[0].d||''),y=String(b[0].d||'');return x&&y?(x<y?1:x>y?-1:a[1]-b[1]):x?-1:y?1:a[1]-b[1]}).map(a=>a[0]);
/* one video card. lead = small label before "Watch on YouTube" (the category). Opens the link in a new tab. */
const wlabel=u=>safeUrl(u)?tr('watch.on',{p:(/youtu/i.test(u)?'YouTube':/facebook|fb\.watch|fb\.com/i.test(u)?'Facebook':tr('watch.link'))}):'[Add official link]';
const vcard=(p,lead)=>`<a class="card" ${safeUrl(p.url)?`href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener noreferrer"`:'href="#" data-ph'}>${yt(p.url)}<h3>${esc(p.t||'[Title]')}</h3><span class="meta">${lead?esc(lead)+' · ':''}${wlabel(p.url)}</span></a>`;
/* time since upload, like YouTube ("4 days ago"). Needs d:'YYYY-MM-DD' on the video. */
const ago=d=>{const t=Date.parse(d||'');if(!t)return'';const dy=Math.floor((Date.now()-t)/864e5);if(dy<0)return'';if(dy<1)return tr('ago.today');const f=(n,k)=>tr('ago.'+k+(n===1?'1':'n'),{n});return dy<7?f(dy,'d'):dy<30?f(Math.floor(dy/7),'w'):dy<365?f(Math.floor(dy/30),'m'):f(Math.floor(dy/365),'y')};
/* YouTube-style video card (Video Reaction and Vlogs): picture with the length badge, round channel picture, 2-line title, channel name, views and time ago. Optional per video: dur:'8:01', views:'551'. Optional per artist: avatar:'assets/xxx.jpg'. */
/* v69 AUTO "DAYS AGO" (like YouTube): counts the days from the upload date to TODAY every time the page opens (and every 2 minutes while it is open),
   so "10 days ago" turns into "11 days ago" by itself. The full date ("Dec 10, 2026") stays as the small hover / long-press tooltip. */
const agoL=d=>{if(!d)return'';const a=/^\d{4}-\d\d-\d\d$/.test(d)?d:(Date.parse(d)?ymd(Date.parse(d)):'');if(!a)return'';const U=s=>Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10)),dy=Math.round((U(ymd(Date.now()))-U(a))/864e5);if(dy<0)return'';if(dy<1)return tr('agol.today');const f=(n,k)=>tr('agol.'+k+(n===1?'1':'n'),{n});return dy<30?f(dy,'d'):dy<365?f(Math.floor(dy/30),'m'):f(Math.floor(dy/365),'y')}; /* days up to 29, then months, then years (no weeks: Dec 10 -> "11 days ago") */
const PLAYI='<svg class="ycp" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.8v8.4L10 6z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>';
const ycm=(ch,v,d)=>{const g=ydate(d),k=v!==''&&v!=null?kfmt(v):'';return `<span class="ycn">${esc(ch)}</span>${k?`<span class="ycv">${esc(k)} ${esc(tr('vs.views'))}</span>`:''}${g?`<span class="ycw" title="${esc(g)}">${esc(agoL(d)||g)}</span>`:''}`}; /* v69: shows "10 days ago" (tooltip = the full date) */ /* BL4ZE C0AT 🐾 · Dec 10, 2026 */
const ycard=(a,p)=>{const ini=a.name.split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase(),av=safeSrc(a.avatar),ch=a.channel||a.name;return `<a class="card yc" data-v="${ytId(p.url)}" data-d="${esc(p.d||'')}" data-views="${esc(p.views||'')}" data-ch="${esc(ch)}" ${safeUrl(p.url)?`href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener noreferrer"`:'href="#" data-ph'}><div class="yct">${yt(p.url)}${p.dur?`<span class="ycd">${esc(p.dur)}</span>`:''}</div><div class="ycr"><span class="yca">${av?`<img src="${esc(av)}" alt="" loading="lazy">`:esc(ini)}</span><div class="yctx"><h3>${esc(p.t||'[Title]')}</h3><span class="ycm">${ycm(ch,'',p.d)}</span></div></div></a>`};
/* ---- live YouTube numbers (only when YT_KEY is filled in) ---- */
const kfmt=n=>{n=+n;if(!isFinite(n))return'';const f=(v,s)=>(v<10?v.toFixed(1).replace(/\.0$/,''):Math.round(v))+s;return n<1e3?String(n):n<1e6?f(n/1e3,'K'):n<1e9?f(n/1e6,'M'):f(n/1e9,'B')};
const isoDur=s=>{const m=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(s||'');if(!m||!(m[1]||m[2]||m[3]))return'';const h=+m[1]||0,mi=+m[2]||0,se=+m[3]||0,p=x=>String(x).padStart(2,'0');return h?`${h}:${p(mi)}:${p(se)}`:`${mi}:${p(se)}`};
const YTC={};
/* v62 FAST NO-KEY VIEW COUNTS: asks a free public service (returnyoutubedislikeapi.com) for the video's current view count.
   It answers in under a second and does not need an account or a key, so Popular works even when the mirror sites below are down.
   It only gives the view number (no title / date), so the title and date keep coming from your typed list or from the mirrors. */
/* v69 SAFE MERGE: every free source writes through putV(). A video's views only ever go UP, so putV keeps the HIGHEST number it has been given.
   That way a source that is behind (the returnyoutubedislikeapi.com numbers are cached and can be days old) can never replace a fresher number. */
const putV=(id,o)=>{const a=YTC[id]||{},v=Math.max(+o.v||0,+a.v||0);YTC[id]={...a,...o,t:Date.now(),v:v||undefined}};
const rydOne=async id=>{try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),6e3),r=await fetch('https://returnyoutubedislikeapi.com/votes?videoId='+encodeURIComponent(id),{signal:ac.signal});clearTimeout(tm);if(!r.ok)return;const j=await r.json();if(j&&j.viewCount!=null&&!j.deleted)putV(id,{v:j.viewCount})}catch(e){}};
/* v69 LIVE NO-KEY SOURCE: yt.lemnoslife.com is a free copy of the official YouTube Data API that needs no key. It reads YouTube directly, so its numbers are live
   (the date and title come with it). All the videos are asked in ONE request. If it is down, the other sources below still work. */
const lemAll=async ids=>{try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),8e3),r=await fetch('https://yt.lemnoslife.com/noKey/videos?part=snippet,statistics&id='+ids.map(encodeURIComponent).join(','),{signal:ac.signal});clearTimeout(tm);if(!r.ok)return;const j=await r.json();(j.items||[]).forEach(v=>putV(v.id,{v:v.statistics&&v.statistics.viewCount,pub:v.snippet&&v.snippet.publishedAt,title:v.snippet&&v.snippet.title,ch:v.snippet&&v.snippet.channelTitle}))}catch(e){}};
const freeOne=async id=>{for(const h of FREE_MIRRORS){try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),6e3),r=await fetch(h+'/api/v1/videos/'+encodeURIComponent(id)+'?fields=title,author,viewCount,published,lengthSeconds',{signal:ac.signal});clearTimeout(tm);if(!r.ok)continue;const j=await r.json();if(j&&j.viewCount!=null){const L=+j.lengthSeconds||0,p=x=>String(x).padStart(2,'0');YTC[id]={t:Date.now(),v:j.viewCount,dur:L?(L>=3600?Math.floor(L/3600)+':'+p(Math.floor(L%3600/60))+':'+p(L%60):Math.floor(L/60)+':'+p(L%60)):'',pub:j.published?new Date(j.published*1e3).toISOString():'',title:j.title,ch:j.author};return}}catch(e){}}};
const ytLive=async root=>{const cards=[...(root||document).querySelectorAll('.card.yc[data-v],.card.pj[data-v]')].filter(c=>c.dataset.v);if(!cards.length)return;const ids=[...new Set(cards.map(c=>c.dataset.v))],now=Date.now(),need=ids.filter(i=>!YTC[i]||now-YTC[i].t>1e5);
 if(!YT_KEY){await Promise.all([lemAll(need),...need.map(rydOne)]);await Promise.all(need.filter(i=>!YTC[i]).map(freeOne))} /* v69: live source + cached source together (highest number wins), the old mirror sites only if both failed */else try{for(let i=0;i<need.length;i+=50){const q=need.slice(i,i+50),r=await fetch('https://www.googleapis.com/youtube/v3/videos?part=statistics,contentDetails,snippet&fields=items(id,statistics/viewCount,contentDetails/duration,snippet/publishedAt,snippet/title,snippet/channelTitle)&id='+q.join(',')+'&key='+encodeURIComponent(YT_KEY));if(!r.ok)throw new Error('YouTube API '+r.status);const j=await r.json();(j.items||[]).forEach(v=>{YTC[v.id]={t:now,v:v.statistics&&v.statistics.viewCount,dur:isoDur(v.contentDetails&&v.contentDetails.duration),pub:v.snippet&&v.snippet.publishedAt,title:v.snippet&&v.snippet.title,ch:v.snippet&&v.snippet.channelTitle}})}}catch(e){console.warn('Live YouTube numbers unavailable:',e.message);return}
 cards.forEach(c=>{const d=YTC[c.dataset.v];if(!d)return;if(c.classList.contains('pj')){const h=c.querySelector('h3'),m=c.querySelector('.meta');if(h&&d.title)h.textContent=d.title;if(m&&d.pub)m.textContent=[c.dataset.lbl,pdate(d.pub.slice(0,10))].filter(Boolean).join(' · ');return} /* project cards: live title + real posted date */
  const th=c.querySelector('.yct');let b=c.querySelector('.ycd');if(d.dur&&th){if(!b){b=document.createElement('span');b.className='ycd';th.appendChild(b)}b.textContent=d.dur}
  const h3=c.querySelector('h3');if(h3&&d.title)h3.textContent=d.title; /* live title */
  if(d.v!=null&&d.v!=='')c.dataset.views=d.v; /* real view count, used by the Popular filter */
  if(d.pub&&Date.parse(d.pub))c.dataset.d=ymd(Date.parse(d.pub)); /* real posted date, used by Latest / Oldest */
  const m=c.querySelector('.ycm');if(m&&(d.pub||d.v!=null))m.innerHTML=ycm(d.ch||c.dataset.ch,d.v,d.pub||c.dataset.d) /* live channel name and real upload date */});
 document.querySelectorAll('.agrid[data-sort]').forEach(g=>applySort(g))};
setInterval(()=>{if(!document.hidden)ytLive(document)},12e4);

/* sec = which page the tabs belong to: 'project' uses a.projects, 'performances' uses a.perfs */
/* ---------- PROJECT section: comeback cards (list) + project page (detail) ----------
   List  = #/artists/<id>/project             : one card per project (YouTube picture, date, category, counts)
   Page  = #/artists/<id>/project/<slug>      : main video, more videos, poster + group photo, members, collaboration guests
   Every field below is OPTIONAL; a section with nothing to show is simply left out (poster / group photo show the grey placeholder until you add the file). */
const pslug=p=>p.id||slug(p.t||'');
const PMO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const pdate=d=>/^\d{4}-\d{2}-\d{2}$/.test(d||'')?PMO[+d.slice(5,7)-1]+' '+d.slice(0,4):'';
const IC={play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
 img:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2v8.6l3.5-3.5 3 3 4-4.5L19 15.2V7H5zm3.5 1.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z"/></svg>',
 arr:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 zoom:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 l:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 r:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'};
/* NEW badge: shown when the project has new:true, or when its date d is less than 45 days old. Write new:false to hide it. */
const pnew=p=>p.new===true||(p.new!==false&&!!p.d&&Date.now()-Date.parse(p.d)<45*864e5&&Date.now()>=Date.parse(p.d));
/* The small line under a project card = LABEL · DATE.  Group Project / Solo Project show the channel name (BL4ZE C0AT 🐾, INHYEOL); every other category shows its own name (Collaboration, Relay Dance, Duo Dance, Performances, Events). */
const pjlabel=(a,p)=>/^(Group|Solo) Project$/.test(p.c)?(a.channel||a.name):pc(p.c);
const pjcard=(a,p,sec='project')=>{const vo=p.c==='Relay Dance',nv=1+(p.videos||[]).length,np=2+(a.members||[]).length+(p.guests||[]).length;
 return `<a class="card pj" data-v="${ytId(p.url)}" data-lbl="${esc(pjlabel(a,p))}" href="#/artists/${a.id}/${sec}/${esc(pslug(p))}"><div class="pjc">${yt(p.url)}${pnew(p)?`<span class="pjnew">${tr('pj.new')}</span>`:''}<span class="pjv">${tr('pj.view')}</span><span class="pjar">${IC.arr}</span><div class="pjbd"><span>${IC.play}${nv}</span>${vo?'':`<span>${IC.img}${np}</span>`}</div></div><h3>${esc(p.t)}</h3><span class="meta">${[esc(pjlabel(a,p)),pdate(p.d)].filter(Boolean).join(' · ')}</span></a>`};
/* sec = which page the tabs belong to: 'project' uses a.projects, 'performances' uses a.perfs. n = how many project cards to show before "Show more" */
const pcards=(a,c,sec='project',n=6)=>{const perf=sec==='performances',l=byNew((perf?(a.perfs||[]):pitems(a)).filter(p=>c==='ALL'||p.c===c));
 if(!l.length)return perf?empty(c,trf('soon.h',SOONMSG.performances[0]),trf('soon.performances',SOONMSG.performances[1]),c==='ALL'?secName(SECS[2]):pc(c)):empty(c);
 let y='',h='';
 l.slice(0,n).forEach(p=>{if(!p.t){h+=pjhold(a,p,sec);return}const yy=(p.d||'').slice(0,4);if(yy&&yy!==y){if(y)h+=`<h4 class="pjyr">${yy}</h4>`;y=yy}h+=pjcard(a,p,sec)});
 if(l.length>n)h+=`<div class="pjmore"><button type="button" class="btn g" data-more data-n="${n}">${tr('pj.more')}</button></div>`;
 return h};
/* an empty project slot (no title yet): same card look as a real project, shows the grey placeholder */
const pjhold=(a,p,sec='project')=>{const vo=p.c==='Relay Dance',np=2+(a.members||[]).length;
 return `<a class="card pj" data-lbl="${esc(pjlabel(a,p))}" href="#/artists/${a.id}/${sec}/sample-${slug(p.c)}"><div class="pjc">${ph()}<span class="pjv">${tr('pj.view')}</span><span class="pjar">${IC.arr}</span><div class="pjbd"><span>${IC.play}3</span>${vo?'':`<span>${IC.img}${np}</span>`}</div></div><h3>[Title]</h3><span class="meta">${esc(pc(p.c))} · [Add official link]</span></a>`};
/* one photo tile (poster, group photo, member, guest). A tile with no picture shows the site's grey placeholder. Click / Enter opens the big viewer. */
const pjph=(src,l,r,cls)=>`<div class="pjph ${cls}" tabindex="0" role="button" aria-label="${esc(tr('pj.zoom',{n:l}))}" data-z="${esc(src)}" data-l="${esc(l)}" data-r="${r}">${src?`<img src="${esc(src)}" alt="" loading="lazy" decoding="async">`:ph()}<span class="pjn">${esc(l)}</span><span class="pjz">${IC.zoom}</span></div>`;
const pdetail=(a,key,sec='project')=>{let p=(sec==='performances'?(a.perfs||[]):pitems(a)).find(x=>x.t&&pslug(x)===key);
 /* a SAMPLE card (no title yet) opens a SAMPLE project page, so the whole layout can be reviewed */
 if(!p&&/^sample-/.test(key)){const q=(sec==='performances'?(a.perfs||[]):pitems(a)).find(x=>!x.t&&'sample-'+slug(x.c)===key);if(q)p={...q,t:'[Title]',url:'',d:'',videos:[{t:'',url:''},{t:'',url:''}]}}
 if(!p)return '';
 const vo=p.c==='Relay Dance',u=safeUrl(p.url),mem=a.members||[],g=a.type==='group',sp=!g&&p.c==='Solo Project',vids=p.videos||[],gs=(p.guests||[]).map(x=>typeof x==='string'?{n:x}:x);
 const lead=u?`href="${esc(u)}" target="_blank" rel="noopener noreferrer"`:'href="#" data-ph';
 const chips=!vids.length?[]:[vids.length?['pj-mv',tr('pj.videos')]:0,vo?0:['pj-pg',tr(sp?'pj.posters':'pj.poster')],vo?0:sp?(gs.length?['pj-mm',tr('pj.collab')]:0):(!mem.length?0:['pj-mm',tr(g?'pj.members':'pj.artist')])].filter(Boolean);
 let h=`<section class="mhead w pjpage"><div class="mpback">${crumbHTML(a,sec,p.t)}</div>
 <div class="pjmain"><a class="pjvid" ${lead} aria-label="${esc(p.t)}">${yt(p.url)}</a>
 <h1 class="pjh">${esc(p.t)}</h1><p class="meta pjd">${[pdate(p.d),esc(pc(p.c))].filter(Boolean).join(' · ')}</p>
 <div class="btns pjbtn"><a class="btn pjwatch" ${lead}>${esc(wlabel(p.url)).toUpperCase()}</a>${chips.length?`<div class="hsoc pjchips">${chips.map(c=>`<a href="#" role="button" data-j="${c[0]}">${esc(c[1])}</a>`).join('')}</div>`:''}</div></div>`;
 if(vids.length)h+=`<p class="pjk" id="pj-mv">${tr('pj.morev')}</p><div class="pjmv">${vids.map(v=>{const vu=safeUrl(v.url);return `<a class="pjv2" ${vu?`href="${esc(vu)}" target="_blank" rel="noopener noreferrer"`:'href="#" data-ph'}><div class="pjt">${yt(v.url)}${v.v==='v'?'<b>9:16</b>':''}</div><p class="pjvt">${esc(v.t||'[Title]')}${v.v==='v'?' ('+tr('pj.vertical')+')':''}</p></a>`}).join('')}</div>`;
 if(vo)return h+'</section>';
 if(!sp)h+=`<p class="pjk" id="pj-pg">${tr('pj.pg')}</p><div class="pjrail" id="pjrl">${pjph(safeSrc(p.poster),tr('pj.poster'),'45','pjpo')}${pjph(safeSrc(p.group),tr('pj.group'),'169','pjgr')}</div><div class="pjdots" id="pjdt"><i class="on"></i><i></i></div><p class="meta pjhint">${tr('pj.hint')}</p>`;
 else{const ps=(p.posters||(p.poster?[p.poster]:[])).slice(0,24),n=ps.length||4; /* INHYEOL's Solo Project category only: a row of posters (4 per row on a laptop, 2 on a phone; more wrap to the next row), no group photo */
  h+=`<p class="pjk" id="pj-pg">${tr('pj.posters')}</p><div class="pjmem pjpos">${Array.from({length:n},(_,i)=>pjph(safeSrc(ps[i]),tr('pj.poster')+(n>1?' '+(i+1):''),'45','pjm')).join('')}</div>`}
 if(!sp&&mem.length){const mt=mem.map(m=>pjph(safeSrc(m.img),m.v[0],'45','pjm')).join(''),gt=gs.map(x=>pjph(safeSrc(x.img),x.n,'45','pjm')).join('');
  h+=`<p class="pjk" id="pj-mm">${tr('pj.members')}${gs.length?' · '+(mem.length+gs.length):''}</p>`;
  if(!g&&p.c==='Duo Dance'&&gs.length) /* Duo Dance only: the artist and the collaboration guests sit side by side in one row, each under its own heading */
   h+=`<div class="pjduo"><div style="--n:${mem.length}"><p class="pjk s">${esc(a.name)}</p><div class="pjmem">${mt}</div></div><div style="--n:${gs.length}"><p class="pjk s">${tr('pj.collab')}</p><div class="pjmem">${gt}</div></div></div>`;
  else{h+=`${gs.length?`<p class="pjk s">${esc(a.name)}</p>`:''}<div class="pjmem">${mt}</div>`;
   if(gs.length)h+=`<p class="pjk s">${tr('pj.collab')}</p><div class="pjmem">${gt}</div>`}}
 else if(sp&&gs.length)h+=`<p class="pjk" id="pj-mm">${tr('pj.collab')}</p><div class="pjmem">${gs.map(x=>pjph(safeSrc(x.img),x.n,'45','pjm')).join('')}</div>`;
 return h+'</section>'};
/* big photo viewer (one box for the whole site, made the first time it is needed) */
let zl=[],zi=0,zLast=null,PJY=0;
document.addEventListener('click',e=>{if(e.target.closest('a.pj'))PJY=scrollY}); /* remember where the list was, so BACK returns to the same place */
function showZ(i){const el=zl[zi=i],src=el.dataset.z,l=el.dataset.l,f=$('#lbp');f.className='r'+el.dataset.r;
 f.innerHTML=(src?`<img src="${esc(src)}" alt="${esc(l)}">`:ph())+`<figcaption>${esc(l)}</figcaption>`;
 $('#lbc').textContent=zl.length>1?(i+1)+' / '+zl.length:'';$('#lbprev').hidden=$('#lbnext').hidden=zl.length<2}
function stepZ(d){if(zl.length>1)showZ((zi+d+zl.length)%zl.length)}
function hideZ(){const lb=$('#lb');if(!lb||!lb.classList.contains('on'))return;lb.classList.remove('on');document.body.style.overflow='';zLast&&zLast.isConnected&&zLast.focus({preventScroll:true})}
function closeZ(){if(history.state&&history.state.lb)history.back();else hideZ()} /* the viewer added one history step, so closing it takes that step back */
function lbInit(){let lb=$('#lb');
 if(!lb){document.body.insertAdjacentHTML('beforeend',`<div class="lb" id="lb" role="dialog" aria-modal="true"><small id="lbc"></small><button type="button" class="lx" id="lbx">${IC.x}</button><button type="button" class="ln lp" id="lbprev">${IC.l}</button><figure id="lbp"></figure><button type="button" class="ln lr" id="lbnext">${IC.r}</button></div>`);lb=$('#lb');
  lb.addEventListener('click',e=>{if(lb._s)return;if(e.target.closest('#lbprev'))stepZ(-1);else if(e.target.closest('#lbnext'))stepZ(1);else closeZ()});
  let x0=null;lb.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50){lb._s=1;setTimeout(()=>{lb._s=0},350);stepZ(dx<0?1:-1)}});
  addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;
   if(e.key==='Escape')closeZ();else if(e.key==='ArrowRight')stepZ(1);else if(e.key==='ArrowLeft')stepZ(-1);
   else if(e.key==='Tab'){const b=[...lb.querySelectorAll('button:not([hidden])')],i=b.indexOf(document.activeElement);e.preventDefault();b[(i+(e.shiftKey?-1:1)+b.length)%b.length].focus()}});
  addEventListener('popstate',()=>{if(!(history.state&&history.state.lb))hideZ()})}
 lb.setAttribute('aria-label',tr('pj.viewer'));$('#lbx').setAttribute('aria-label',tr('pj.close'));$('#lbprev').setAttribute('aria-label',tr('pj.prev'));$('#lbnext').setAttribute('aria-label',tr('pj.next'))}
function openZ(el){lbInit();const rail=el.closest('.pjrail')||el.closest('.pjpos'),root=rail||el.closest('.pjpage');zl=[...root.querySelectorAll(rail?'[data-z]':'.pjmem [data-z]')];zLast=el;showZ(Math.max(0,zl.indexOf(el)));
 const lb=$('#lb');if(!lb.classList.contains('on')){history.pushState({lb:1},'');lb.classList.add('on');document.body.style.overflow='hidden'}$('#lbx').focus()}
/* project page behaviour: jump buttons, photo viewer, poster/group rail (drag with the mouse, swipe on touch) */
function pjInit(pj){lbInit();
 pj.addEventListener('click',e=>{const j=e.target.closest('[data-j]');if(j){e.preventDefault();const t=document.getElementById(j.dataset.j);t&&t.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});return}
  const z=e.target.closest('[data-z]');if(z&&!pj._m)openZ(z)});
 pj.addEventListener('keydown',e=>{const z=e.target.closest&&e.target.closest('[data-z]');if(z&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openZ(z)}});
 const rl=pj.querySelector('#pjrl');if(!rl)return;const dots=[...pj.querySelectorAll('#pjdt i')],dt=pj.querySelector('#pjdt');
 const hint=pj.querySelector('.pjhint'),chk=()=>{const fit=rl.scrollWidth<=rl.clientWidth+4;dt.hidden=fit;if(hint)hint.hidden=fit};
 rl.addEventListener('scroll',()=>{const i=rl.scrollLeft+rl.clientWidth>=rl.scrollWidth-4||rl.scrollLeft>rl.children[0].offsetWidth/2?1:0;dots.forEach((d,j)=>d.classList.toggle('on',j===i))},{passive:true});
 chk();if(window.ResizeObserver)new ResizeObserver(chk).observe(rl);else addEventListener('resize',chk);
 rl.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;const x0=e.clientX,l0=rl.scrollLeft;let m=0;
  const mv=v=>{const dx=v.clientX-x0;if(!m&&Math.abs(dx)>5){m=1;rl.classList.add('dg')}if(m)rl.scrollLeft=l0-dx};
  const up=()=>{removeEventListener('pointermove',mv);rl.classList.remove('dg');if(m){pj._m=1;setTimeout(()=>{pj._m=0},50);const t1=Math.min(rl.scrollWidth-rl.clientWidth,rl.children[1].offsetLeft-rl.children[0].offsetLeft);rl.scrollTo({left:rl.scrollLeft>t1/2?t1:0,behavior:'smooth'})}};
  addEventListener('pointermove',mv);addEventListener('pointerup',up,{once:true})})}
/* Video Reaction and Vlogs pages: a simple grid of video cards (a.reactions / a.vlogs), or the "Nothing here yet" message when the list is empty */
/* ---- Video Reaction / Vlogs: LATEST - POPULAR - OLDEST pills ---- */
const parseViews=v=>{const m=String(v||'').replace(/,/g,'').trim().match(/^([\d.]+)\s*([kmb])?/i);return m?parseFloat(m[1])*({k:1e3,m:1e6,b:1e9}[(m[2]||'').toLowerCase()]||1):0};
function applySort(g,anim){if(!g)return;const mode=g.dataset.sort||'latest',cs=[...g.children].filter(c=>c.classList.contains('yc')&&c.dataset.v),dd=c=>c.dataset.d||'';
 const rank=mode==='oldest'?(a,b)=>(dd(a)||'9999').localeCompare(dd(b)||'9999'):mode==='popular'?(a,b)=>parseViews(b.dataset.views)-parseViews(a.dataset.views)||dd(b).localeCompare(dd(a)):(a,b)=>dd(b).localeCompare(dd(a));
 const sorted=cs.slice().sort(rank);
 if(sorted.some((c,i)=>c!==cs[i])||anim){[...sorted,...[...g.children].filter(c=>!sorted.includes(c))].forEach(c=>g.appendChild(c));
  if(anim){g.classList.remove('vsfx');void g.offsetWidth;g.classList.add('vsfx')}}}
const vsort=n=>n>0?`<div class="vsort ptabs" role="group" aria-label="${esc(tr('vs.aria'))}">${[['latest','vs.latest'],['oldest','vs.oldest']].map(([k,t],i)=>`<button type="button" data-s="${k}" aria-pressed="${i===0}">${esc(tr(t))}</button>`).join('')}</div>`:'';
const vgrid=(a,sec)=>{const l=byNew(sec==='vlogs'?(a.vlogs||[]):(a.reactions||[]));return vsort(l.length)+`<div class="grid agrid in" data-sort="latest"${a.id==='bl4ze-c0at'?` data-auto="${sec==='vlogs'?'vlogs':'reactions'}"`:''}>${l.length?l.map(p=>ycard(a,p)).join(''):empty(secName(SECS.find(x=>x[0]===sec)),trf('soon.h',SOONMSG[sec][0]),trf('soon.'+sec,SOONMSG[sec][1]))}</div>`};
/* menu on Performances & Events. Add 'Workshops' (etc.) here, or give one artist its own list with perfcats:[...] */
const PERFCATS=['Performances','Events'];
const ptabs=(a,sec='project')=>{const cats=sec==='performances'?(a.perfcats||PERFCATS):pcatsOf(a);return `<div class="ptabs" role="group" aria-label="${tr(sec==='performances'?'pcats.aria.performances':'pcats.aria')}">${['ALL',...cats].map((c,i)=>`<button type="button" data-c="${c}" aria-pressed="${i===0}" aria-label="${esc(pc(c))}"><span class="lf">${esc(pc(c))}</span><span class="ls">${esc(trf('pcs.'+c,pc(c)))}</span></button>`).join('')}</div><div class="grid agrid" id="apg" data-id="${a.id}" data-sec="${sec}">${pcards(a,'ALL',sec)}</div>`};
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
const FREE_MIRRORS=['https://yewtu.be','https://inv.nadeko.net','https://invidious.nerdvpn.net','https://invidious.privacyredirect.com']; /* NO-KEY MODE: when YT_KEY below is empty, the site asks these free public YouTube mirror services for the real title, channel, views and date. They are run by volunteers, so one may be down: the site tries them one by one and falls back to what you typed. A YT_KEY is more reliable. */
const YT_KEY=''; /* LIVE YOUTUBE NUMBERS (optional). Paste your YouTube Data API key between the quotes and every YouTube-style card (Video Reaction, Vlogs) shows the real views, the real video length and the real upload time, refreshed automatically. Steps are in YOUTUBE-LIVE-SETUP.txt. Empty = the cards use the dur / views you typed (or show nothing). */
const FORM_ACTION='https://formsubmit.co/artivist.management@gmail.com';
const SITE_URL='';
const BLACKLIST='crypto,bitcoin,casino,backlinks,seo services,loan offer,viagra,forex,investment opportunity,telegram,whatsapp me,click here,porn,xxx';
const SOCIALS=[['Facebook','https://www.facebook.com/share/19doLeDaVT/?mibextid=wwXIfr']]; /* add more later, e.g. ['YouTube','https://...'],['Instagram','https://...'],['TikTok','https://...'] */
const socialRow=a=>`<div class="hsoc" role="group" aria-label="${esc(tr('soc.group',{name:a.name}))}">${(a.social||SOCIALS).map(s=>`<a href="${esc(safeUrl(s[1])||'#')}" ${safeUrl(s[1])?'target="_blank" rel="noopener noreferrer"':'data-ph'} aria-label="${esc(tr('soc.on',{name:a.name,p:s[0]}))}">${esc(s[0])}</a>`).join('')}</div>`;
const ACTS=[
 {id:'bl4ze-c0at',name:'BL4ZE C0AT',tag:'Synchronized movement. One identity.',type:'group',
  img:'assets/bl4ze-group.jpg', /* HOME PAGE tile photo (the group photo). To change it, replace this file or point to another one. */
  avatar:'assets/bl4ze-avatar.jpg', channel:'BL4ZE C0AT 🐾', /* the round channel picture and the channel name shown on the YouTube-style cards (Video Reaction, Vlogs). The name may have an emoji, like on YouTube. No avatar = initials. No channel = the artist name. */
  /* The OLD banner is kept and hidden. To go back to it, delete the line below and remove the // at the start of the next line. */
  hero:'assets/bl4ze-banner-new.jpg',
  hero4:true,   // phones: show the 4-panel photo as a 2x2 grid so all 4 members are visible (only for photos made of 4 panels)
  // hero:'assets/bl4ze-banner.jpg',
  /* BANNER PHOTO at the top of this artist's page (the animation stays on top of it). SAMPLE PHOTO for now: replace the file assets/bl4ze-banner.jpg with your official group photo (same name), or point to another file. Remove this line to go back to the animation only. Best: wide photo (about 2000 px wide), JPG under 800 KB. */
  social:[['YouTube','https://youtube.com/@tgt.bl4zec0at?si=5Wq8GDT1xWffliVm'],['Facebook','https://www.facebook.com/share/19k1u8ykYB/?mibextid=wwXIfr'],['Instagram','https://www.instagram.com/tgt.bl4zec0at?vrfl=MWU5MHhiYWVoaHVrNg%3D%3D'],['TikTok','https://www.tiktok.com/@wearebl4zec0at?_r=1&_t=ZS-9AW3DuJ1cy0']], /* BL4ZE C0AT social links, shown under the tagline */
  heroPos:'50% 35%', /* which part of the photo stays visible when the screen crops it: '50% 0%' = top, '50% 50%' = middle, '50% 100%' = bottom */
  w:46.5,   /* width of the home-page photo in %. 46.5 = 1.5 x INHYEOL's 31, which makes the 3:2 photo exactly as tall as INHYEOL's square one. If you change ar, keep width = ratio x 27. */
  ar:'3/2', /* shape of the home-page photo: '3/2' = wide rectangle. Other choices: '4/3', '16/10', '1/1' (square), '4/5' (tall). INHYEOL keeps the original shape. */
  pcats:['Group Project','Collaboration','Relay Dance'], /* Project menu for now. To bring back later, add 'Duo Dance' and 'Solo Project' at the end of this list. */
  soon:['Collaboration','Relay Dance'], /* categories with no content yet (they show "Coming soon"): remove a name from this list once you add its first project */
  /* PROJECT VIDEOS: each item becomes a clickable card that opens the YouTube video in a new tab. c must match a menu name above exactly.
     t = the card title (copy the exact YouTube title). To add another video, copy the whole {...} line and add a comma after the previous one.
     d = upload date 'YYYY-MM-DD' (optional but needed for the newest-first order): add d:'2026-12-04' inside the {...}.
     EXTRA (all optional) to fill the project's own page:
       id:'one-shot'                     the address of the page (otherwise made from the title)
       videos:[{t:'Dance practice',url:'https://youtu.be/XXXXXXXXXXX'},{t:'Fancam',url:'https://youtu.be/XXXXXXXXXXX',v:'v'}]   more videos (v:'v' = vertical 9:16)
       poster:'assets/projects/one-shot-poster.jpg', group:'assets/projects/one-shot-group.jpg'   pictures (until added, the grey placeholder shows)
       posters:['assets/projects/a.jpg','assets/projects/b.jpg','assets/projects/c.jpg','assets/projects/d.jpg']   only for the 'Solo Project' category of a solo artist: a row of posters instead of poster + group photo (4 per row, more wrap down), and no ARTIST section. Other categories keep poster + group photo.
       guests:[{n:'Guest name',img:'assets/projects/guest1.jpg'}, 'Name only']   shows "COLLABORATION WITH" under the members
       new:true / new:false              force the NEW badge on / off (otherwise it shows for 45 days after d)
     The members shown on the page are the ones in members:[...] below. */
  projects:[
   {t:'[KPOP IN PUBLIC] B.A.P (비에이피) - One Shot (원샷)',c:'Group Project',url:'https://youtu.be/xbfz71d0PFc?si=sKGsaUPQ4vYX-Afo',
    /* SAMPLE pictures so you can test the poster + group slider. Replace the 2 files in assets/projects/ with the official photos (same file names), or delete this line to get the grey placeholder back. */
    poster:'assets/projects/one-shot-poster.jpg',group:'assets/projects/one-shot-group.jpg'}
  ],
  /* PERFORMANCES & EVENTS page (menu: ALL, Performances, Events). Nothing yet. To add one, remove the // and fill it in; c is 'Performances' or 'Events'.
     Each one gets the same card and own page as a project, so it accepts the same optional fields (id, d, videos, poster, group, guests, new).
  perfs:[
   {t:'Title of the performance or event',c:'Performances',d:'2026-12-04',url:'https://youtu.be/XXXXXXXXXXX'}
  ], */
  /* VIDEO REACTION page: one {...} per video, each opens on YouTube. Optional extras shown like on YouTube: dur:'8:01' (length badge) The date ("4d ago") is read live from YouTube, so d is only used to put the newest video first. */
  reactions:[
   {d:'2026-11-05',t:"PLAVE 'Star Trace' MV REACTION BY BL4ZE C0AT🧥🔥",url:'https://youtu.be/QpqfSwfc3-4?si=lyO8OOhT3ZMlEAIm'},
   {d:'2026-11-08',t:"TEEN TOP (틴탑) ‘DON’T STOP’ MV REACTION BY BL4ZE C0AT🧥🔥",url:'https://youtu.be/6wJeyXsOEKM?si=UeE_0Hz5Mgs68eCu'},
   {d:'2026-11-15',t:"ATEEZ(에이티즈) - 'Drip' Official MV REACTION BY BL4ZE C0AT🧥🔥",url:'https://youtu.be/MXAq2YuNKXU?si=40qm91n-xNvjfs4t'},
   /* The website replaces this title with the live YouTube title; the typed one is only used if YouTube cannot be reached. */
   {d:'2026-12-10',t:"ATEEZ(에이티즈) - 'UP' Official MV | Reaction by BL4ZE C0AT 🧥🔥",url:'https://youtu.be/Kf3X2E-LgfE?si=bP1yFuEoKceVVu0Z'}
  ],
  /* VLOGS page: same idea. */
  vlogs:[
   {d:'2026-04-23',t:'[KPOP EVENT VLOG] ATEEZ (Yun-Hwa) Birthday 🎂 Event in Cambodia',url:'https://youtu.be/FzWCJkRmE6A?si=E9toyfB-koKSu2_0'}
  ],
  bio:'Born from a shared passion for dance, BL4ZE C0AT brings together individuality, creativity, and raw energy. Different styles, one identity making every move and every performance uniquely ours.',
  members:[{img:'assets/members/somnyia.jpg',v:['Somnyia','🇰🇭','♓️-♈️ CUSP','ENFP-T','TEEN TOP, BTS, ATEEZ','Xin Liu, Yeji, Noze','💧 / 🦉']},{img:'assets/members/pantherr.jpg',v:['Pantherr','🇰🇭','♏️','ENTP-T','MÅNESKIN, ATEEZ, PLAVE, EVAN LEE','Michael Jackson, Jung Kook, Jimin, Mingi Song','🔥 / 🦊']},{img:'assets/members/go-go.jpg',v:['GO GO','🇰🇭','♌️','INFP-T','ATEEZ','Choi San, Bada Lee','🌪️ / 🦝']},{img:'assets/members/hongkai.jpg',v:['Hongkai','🇰🇭','♏️','INFP-T','BTS, ATEEZ, TXT','Michael Jackson, Jimin, J-Hope, Soobin, Yunho','🛘 / 🦡']}]},
 {id:'inhyeol',name:'INHYEOL',tag:'One artist. One voice.',type:'solo',
  w:31, /* width of the home-page photo in %. Bigger number = bigger photo. If you change it, set BL4ZE C0AT's w to 1.5 x this so both photos stay the same height. */
  img:'assets/inhyeol-photo.jpg', /* INHYEOL's photo on the home page */
  avatar:'', /* small round picture next to video titles in VIDEO REACTION and VLOGS. Example: 'assets/inhyeol-avatar.jpg'. Empty = initials. */
  hero:'assets/sample-banner.jpg', /* TEMPORARY sample photo (same one BL4ZE C0AT used to have) so you can compare the look. To use INHYEOL's own photo, change this to 'assets/inhyeol-banner.jpg' (that file is still in the assets folder). */
  heroPos:'50% 35%',
  social:[['YouTube','https://youtube.com/@suhan_zipp?si=yqv2ioDiEOOaY7TP'],['Facebook','https://www.facebook.com/share/1K3NrBs1zz/?mibextid=wwXIfr']], /* INHYEOL's social links. To add more later, add for example ,['Instagram','https://www.instagram.com/...'] or ,['TikTok','https://www.tiktok.com/@...'] before the last ]. */
  pcats:['Solo Project','Collaboration','Duo Dance'], soon:['Collaboration','Duo Dance'], /* these show "Coming soon" until you add a project */ /* INHYEOL's Project menu: All, Solo Project, Collaboration, Duo Dance */
  /* HOW TO ADD A CLICKABLE VIDEO: uncomment and fill in. c must match a menu name above exactly; url = the YouTube or Facebook link.
  projects:[
   {t:'Video title',c:'Solo Project',url:'https://www.youtube.com/watch?v=XXXX'},
   {t:'Video title',c:'Collaboration',url:'https://www.facebook.com/...'}
  ], */
  /* PERFORMANCES & EVENTS page (menu: ALL, Performances, Events). Nothing yet. To add one, remove the // and fill it in; c is 'Performances' or 'Events'. Same card and own page as a project (same optional fields).
   perfs:[
    {t:'Title of the performance or event',c:'Performances',d:'2026-12-04',url:'https://youtu.be/XXXXXXXXXXX'}
   ], */
   bio:'INHYEOL is a Khmer vocalist and rapper from Phnom Penh, Cambodia. Alongside singing and rap, the artist also brings dance and modeling to the stage.', /* short bio written from the artist profile card: replace it with the official biography whenever you like */
  members:[{img:'assets/inhyeol-photo.jpg',v:['INHYEOL','🇰🇭','♍️','ISFJ','NCT 127','Taeyong (NCT 127)','✴️ / 🐻‍❄️']}]}]; /* from the artist profile card: Khmer, Virgo, ISFJ, inspired by Taeyong (NCT 127) and Freddie Mercury, rep emoji ✴️, mascot polar bear */
/* ---------- SAMPLE CONTENT (for review) ----------
   SHOW_SAMPLES = true  : every menu (Project categories, Performances & Events, Video Reaction, Vlogs) shows grey SAMPLE cards
                          ([Title] / [Add official link] / "Placeholder image") wherever there is no real video yet, so the whole layout can be reviewed.
                          Your real videos stay and are shown first. The "Coming soon / Nothing here yet" messages are not shown.
   SHOW_SAMPLES = false : only real content is shown; empty sections show "Coming soon / Nothing here yet" (the normal live-site look). */
const SHOW_SAMPLES=true;
if(SHOW_SAMPLES)ACTS.forEach(a=>{
 if(a.id==='bl4ze-c0at')a.pcats=PCATS.slice(); /* the full Project menu: Group Project, Collaboration, Relay Dance, Duo Dance, Solo Project */
 a.soon=[];
 const real=a.projects||[];a.projects=[...real,...pcatsOf(a).filter(c=>!real.some(p=>p.c===c)).map(c=>({c}))];
 if(!(a.perfs||[]).length)a.perfs=(a.perfcats||PERFCATS).map(c=>({c}));
 const pad=(l,n)=>{l=l||[];return l.length?l:Array.from({length:n},()=>({t:'',url:''}))};
 a.reactions=pad(a.reactions,3);a.vlogs=pad(a.vlogs,3)});
const PROJECTS=[
 {t:'[Project title]',a:'BL4ZE C0AT',c:'BL4ZE C0AT',d:'[Short description — add official details]',url:''},
 {t:'[Project title]',a:'INHYEOL',c:'INHYEOL',d:'[Short description — add official details]',url:''},
 {t:'[Collaboration title]',a:'BL4ZE C0AT × INHYEOL',c:'Collaborations',d:'[Short description — add official details]',url:''},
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

/* Korean artist bios */
ACTS.forEach(a=>{const k={'bl4ze-c0at':'춤을 향한 같은 열정에서 탄생한 BL4ZE C0AT은 개성과 창의성, 그리고 강렬한 에너지를 하나로 모읍니다. 서로 다른 스타일, 하나의 정체성으로 모든 동작과 무대를 우리만의 것으로 만듭니다.',
 'inhyeol':'INHYEOL은 캄보디아 프놈펜 출신의 크메르 보컬리스트이자 래퍼입니다. 노래와 랩뿐 아니라 댄스와 모델 활동도 무대에서 선보입니다.'}[a.id];if(k)a.i18n=Object.assign({},a.i18n,{ko:{bio:k}})});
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
/* "Join the home" button: open = clickable email link, closed = plain pill (see JOIN_OPEN at the top) */
const joinPill=()=>JOIN_OPEN?`<a class="pill open" href="mailto:${EMAIL}?subject=${encodeURIComponent('Join ARTIVIST')}"><i></i>${tr('join.pill.open')}</a>`:`<span class="pill"><i></i>${tr('join.pill')}</span>`;
/* Footer "Latest drop": fills the title, description and WATCH NOW link from LATEST_DROP (top of this file) */
/* ---- LIVE UPLOADS of the channel: used by the Latest Drop card AND to add new videos to Video Reaction / Vlogs by themselves ---- */
const RECENT_KEY='av_recent';
async function recentApi(){const L=LATEST_DROP,K=encodeURIComponent(YT_KEY),G='https://www.googleapis.com/youtube/v3/';
 const j1=await fetch(G+'channels?part=contentDetails&'+(L.channelId?'id='+encodeURIComponent(L.channelId):'forHandle='+encodeURIComponent(L.handle))+'&fields=items(contentDetails/relatedPlaylists/uploads)&key='+K);
 if(!j1.ok)throw new Error('YouTube API '+j1.status);
 const it=((await j1.json()).items||[])[0],up=it&&it.contentDetails&&it.contentDetails.relatedPlaylists&&it.contentDetails.relatedPlaylists.uploads;if(!up)return[];
 const j2=await fetch(G+'playlistItems?part=snippet,contentDetails&maxResults=30&playlistId='+encodeURIComponent(up)+'&fields=items(snippet(title,videoOwnerChannelTitle),contentDetails(videoId,videoPublishedAt))&key='+K);
 if(!j2.ok)throw new Error('YouTube API '+j2.status);
 return((await j2.json()).items||[]).map(x=>({id:x.contentDetails&&x.contentDetails.videoId,t:x.snippet&&x.snippet.title,ch:x.snippet&&x.snippet.videoOwnerChannelTitle,p:Date.parse(x.contentDetails&&x.contentDetails.videoPublishedAt)}))
  .filter(x=>x.id&&x.t&&x.p&&x.p<=Date.now()&&!/^(Private|Deleted) video$/.test(x.t)).sort((a,b)=>b.p-a.p).map(x=>({id:x.id,title:x.t,ch:x.ch,d:ymd(x.p)}))}
let _ucid='';
async function recentMirror(){const L=LATEST_DROP;
 for(const h of FREE_MIRRORS){try{
  const get=async p=>{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),6e3);try{const r=await fetch(h+p,{signal:ac.signal});if(!r.ok)throw new Error(r.status);return await r.json()}finally{clearTimeout(tm)}};
  let id=L.channelId||_ucid;if(!id){const j=await get('/api/v1/resolveurl?url='+encodeURIComponent('https://www.youtube.com/'+L.handle));id=j&&j.ucid;if(!id)continue;_ucid=id}
  const j=await get('/api/v1/channels/'+encodeURIComponent(id)+'/latest'),l=(Array.isArray(j)?j:(j&&j.videos)||[]).filter(x=>x&&x.videoId&&x.title&&x.published&&!x.isUpcoming&&!x.premiereTimestamp&&x.published*1e3<=Date.now()).sort((a,b)=>b.published-a.published);
  if(l.length)return l.map(x=>({id:x.videoId,title:x.title,ch:x.author,d:ymd(x.published*1e3)}))}catch(e){}}
 return[]}
async function fetchRecent(){if(LATEST_DROP.auto===false)return[];
 try{const c=JSON.parse(localStorage.getItem(RECENT_KEY)||'null');if(c&&c.v&&c.v.length&&Date.now()-c.t<3e5)return c.v}catch(e){}
 let v=[];if(YT_KEY){try{v=await recentApi()}catch(e){console.warn('YouTube uploads (API):',e.message)}}
 if(!v.length)v=await recentMirror();
 if(v.length){try{localStorage.setItem(RECENT_KEY,JSON.stringify({t:Date.now(),v}))}catch(e){}}
 return v}
/* Video Reaction / Vlogs (BL4ZE C0AT): any NEW upload whose title matches is added to the page by itself, newest first. Change the words here if you title videos differently. */
const AUTO_SECTIONS={reactions:/react/i,vlogs:/vlog/i};
async function autoFill(root){if(LATEST_DROP.auto===false)return;const l=await fetchRecent();if(!l.length)return;
 const g=(root||document).querySelector('.agrid[data-auto]'),a=ACTS.find(x=>x.id==='bl4ze-c0at'),re=g&&AUTO_SECTIONS[g.dataset.auto];if(!g||!a||!re)return;
 const have=new Set([...g.querySelectorAll('.card.yc[data-v]')].map(c=>c.dataset.v));let add=false;
 l.filter(v=>re.test(v.title)&&!have.has(v.id)&&safeUrl('https://youtu.be/'+v.id)).forEach(v=>{g.insertAdjacentHTML('beforeend',ycard(a,{t:v.title,url:'https://youtu.be/'+v.id,d:v.d}));add=true});
 if(add){applySort(g);ytLive(g)}}
async function refreshLatest(){try{const v=(await fetchRecent())[0];if(v&&v.id&&safeUrl('https://youtu.be/'+v.id)){DROP={id:v.id,title:String(v.title),ch:v.ch?String(v.ch):'',d:v.d,url:'https://youtu.be/'+v.id};applyLatest()}autoFill(document)}catch(e){}}
/* LATEST DROP: live data (DROP) -> else newest dated video in the BL4ZE C0AT lists below -> else the typed LATEST_DROP values */
let DROP=null;
const ymd=ms=>new Date(ms+7*36e5).toISOString().slice(0,10); /* date as seen in Cambodia (UTC+7) */
const dropDate=d=>{const t=Date.parse(d||'');if(!t)return'';const o={day:'numeric',month:'short',year:'numeric',timeZone:'UTC'};try{return new Date(t).toLocaleDateString(LANG==='km'?'km-KH':LANG==='ko'?'ko-KR':'en-US',o)}catch(e){return String(d)}};
const ydate=d=>{if(!d)return'';if(/^\d{4}-\d\d-\d\d$/.test(d))return dropDate(d);const t=Date.parse(d);return t?dropDate(ymd(t)):''}; /* typed 'YYYY-MM-DD' or live YouTube time -> 'Dec 10, 2026' */
const dropFallback=()=>{const a=ACTS.find(x=>x.id==='bl4ze-c0at');if(!a)return null;
 const l=[...(a.projects||[]),...(a.reactions||[]),...(a.vlogs||[]),...(a.perfs||[])].filter(p=>p.d&&p.t&&ytId(p.url)).sort((x,y)=>x.d<y.d?1:x.d>y.d?-1:0);
 return l[0]?{id:ytId(l[0].url),title:l[0].t,url:l[0].url,d:l[0].d}:null};
function applyLatest(){const t=document.querySelector('.fld-t'),d=document.querySelector('.fld-d'),b=document.getElementById('watchBtn');if(!t||!d||!b)return;
 const L=LATEST_DROP,S=L.auto!==false?(DROP||dropFallback()):null,k=(!S&&LANG==='km'&&L.km)||{};
 const url=S?S.url:L.url,dt=dropDate(S?S.d:L.d),nm=(S&&S.ch)||L.channel||'';
 t.textContent=S?S.title:(k.title||L.title);
 d.textContent=(S||L.d)?[nm,dt].filter(Boolean).join(' · '):(k.desc||L.desc); /* Channel name · Date */
 if(safeUrl(url)){b.href=url;b.target='_blank';b.rel='noopener noreferrer';b.removeAttribute('data-ph')}
 else{b.href='#';b.removeAttribute('target');b.setAttribute('data-ph','')}
 /* small looping video. Two ways to fill it (see LATEST_DROP at the top):
    1) clip: a short video file of your own (best: nothing from YouTube is shown on top of it)
    2) otherwise the YouTube player is used (YouTube always draws a little of its own interface on top) */
 const v=document.getElementById('dropVideo'),clip=safeSrc(LATEST_DROP.clip),m=safeUrl(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/i);
 if(!v)return;if(!LATEST_DROP.video||(!m&&!clip)){v.hidden=true;v.innerHTML='';delete v.dataset.key;return}
 v.hidden=false;v.href=safeUrl(url)||'#';v.style.setProperty('--zoom',LATEST_DROP.zoom>0?LATEST_DROP.zoom:1);
 const key=(clip||'')+'|'+(m?m[1]:'')+'|'+LATEST_DROP.loopStart+'|'+LATEST_DROP.loopEnd;if(v.dataset.key===key)return;v.dataset.key=key;
 const mountYT=()=>{if(!m||!LATEST_DROP.youtubeFallback){return} /* no clip and no YouTube player: the rectangle keeps showing the thumbnail (or stays empty if there is none) */
  const id=m[1],q=new URLSearchParams({autoplay:1,mute:1,enablejsapi:1,controls:0,modestbranding:1,playsinline:1,rel:0,disablekb:1,fs:0,iv_load_policy:3});
  if(LATEST_DROP.loopStart>0)q.set('start',Math.floor(LATEST_DROP.loopStart));
  v.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?'+q+'" title="" tabindex="-1" aria-hidden="true" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin"></iframe>';
  /* LOOP: the page asks the YouTube player for its time and jumps back to loopStart a moment before loopEnd */
  const fr=v.firstElementChild,YT='https://www.youtube-nocookie.com';fr._say=o=>{try{fr.contentWindow.postMessage(JSON.stringify(o),YT)}catch(e){}};
  fr.addEventListener('load',()=>[0,500,1500,3000].forEach(t=>setTimeout(()=>fr._say({event:'listening',id:1,channel:'widget'}),t)));
  if(!window._dropLoop){window._dropLoop=1;addEventListener('message',e=>{if(e.origin!==YT)return;const f=document.querySelector('#dropVideo iframe');if(!f||e.source!==f.contentWindow||!(LATEST_DROP.loopEnd>0))return;
   let d;try{d=JSON.parse(e.data)}catch(x){return}const t=d&&d.info&&d.info.currentTime;
   if(typeof t==='number'&&t>=LATEST_DROP.loopEnd-.2&&Date.now()-(f._sk||0)>700){f._sk=Date.now();f._say({event:'command',func:'seekTo',args:[LATEST_DROP.loopStart||0,true]});f._say({event:'command',func:'playVideo',args:[]})}})}};
 /* THUMBNAIL: the video's own YouTube picture fills the rectangle (set thumb:false in LATEST_DROP to turn it off). A clip, if you add one, plays on top of it. */
 const th=m&&LATEST_DROP.thumb!==false?'<img class="fld-th" src="https://i.ytimg.com/vi/'+m[1]+'/maxresdefault.jpg" alt="" decoding="async">':'';
 v.innerHTML=th;
 if(clip){const vd=document.createElement('video');vd.muted=true;vd.loop=true;vd.autoplay=true;vd.playsInline=true;vd.preload='auto';vd.disablePictureInPicture=true;vd.tabIndex=-1;vd.setAttribute('aria-hidden','true');
  vd.addEventListener('error',()=>{vd.remove();if(!th)mountYT()});v.appendChild(vd);vd.src=clip;const pl=vd.play();if(pl&&pl.catch)pl.catch(()=>{})}
 else if(!th)mountYT()}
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
 `<p class="rv vis" style="margin-top:16px;font-size:19px">${tr('home.sub')}</p>`)+
 `<div class="mq" aria-hidden="true"><div>${`<span>${tr('mq.1')}</span><span>${tr('mq.2')}</span><span>${tr('mq.3')}</span>`.repeat(6)}</div></div>${wall()}<section class="light"><div class="w split"><h2 class="mid rv">${tr('home.m1')}<br>${tr('home.m2')}</h2><div class="rv"><p>${tr('home.p')}</p><a class="btn k" href="#/about">${tr('home.story')}</a></div></div></section>
 <section><div class="w"><div class="join rv"><div><h2 class="mid">${tr('join.h')}</h2><p>${tr(JOIN_OPEN?'join.p.open':'join.p')}</p></div>${joinPill()}</div></div></section>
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
 <div class="mbody mpinfo">${g?`<p class="mno">${tr('member')} ${String(i+1).padStart(2,'0')}</p>`:`<p class="mno">${tr('solo')}</p>`}<h1 class="big">${words(esc(m.v[0]))}</h1><p class="mh">${tr('mh')}</p><dl>${MF.map((l,k)=>`<div><dt>${trf('mf.'+k,l)}</dt><dd>${esc(m.v[k]||'[Add]')}</dd></div>`).join('')}</dl></div></div>
 ${allm}</section>`},
act:(id,sec,item)=>{const a=ACTS.find(x=>x.id===id);if(!a)return P.nf();const g=a.type==='group';
 /* page buttons: Profile · Project · Performances & Events · Video Reaction · Vlogs (same names as the menu) */
 const nav=cur=>`<section class="pnav"><div class="w"><div class="btns" role="navigation" aria-label="${esc(tr('pages.aria',{name:a.name}))}">${SECS.map(s=>`<a class="btn g" href="#/artists/${a.id}/${s[0]}"${s[0]===cur?' aria-current="page"':''}>${esc(secName(s)).toUpperCase()}</a>`).join('')}</div></div></section>`;
 const s=SECS.find(x=>x[0]===sec);
 if(s&&(s[0]==='project'||s[0]==='performances')&&item){const d=pdetail(a,item,s[0]);if(d)return d+nav(s[0])}
 if(s&&s[0]!=='profile')return `<section class="mhead w"><div class="mpback">${crumbHTML(a,s[0])}</div><h1 class="big">${words(esc(secName(s)))}</h1>${s[0]==='project'||s[0]==='performances'?ptabs(a,s[0]):vgrid(a,s[0])}</section>`+nav(s[0]);
 /* Top banner = picture only (no text on it). Add a photo with hero:'assets/yourfile.jpg' on the artist in ACTS.
    Until then the animated dark background shows. The breadcrumb stays at the top of the banner; the name, tagline and social links sit just below it. */
 /* name + tagline + social links: ON the banner photo when the artist has a hero photo, otherwise in their own strip below the banner */
 const nameBlock=`<h1 class="big">${words(esc(a.name))}</h1><p class="atag">${txt(a,'tag')}</p>${socialRow(a)}`;
 const banner=`<section class="hero abanner${safeSrc(a.hero)?' has-img':''}" aria-label="${esc(a.name)}"><div class="stage"></div><div class="spot"></div><div class="spot b"></div>${STAR()}<canvas aria-hidden="true"></canvas>${safeSrc(a.hero)&&a.hero4?`<div class="hgrid" aria-hidden="true">${[0,1,2,3].map(i=>`<i style="background-image:url('${esc(safeSrc(a.hero))}');background-position:${(i*100/3).toFixed(2)}% 46%"></i>`).join('')}</div>`:''}${safeSrc(a.heroM)?`<img class="bimg-m" src="${esc(safeSrc(a.heroM))}" alt="${esc(a.name)}" style="object-position:50% 30%">`:''}${safeSrc(a.hero)?`<img class="bimg" src="${esc(safeSrc(a.hero))}" alt="${esc(a.name)}" style="object-position:${/^\d{1,3}%\s\d{1,3}%$/.test(a.heroPos||'')?a.heroPos:'50% 40%'}">`:''}<div class="w herocrumb">${crumbHTML(a,'profile')}</div>${safeSrc(a.hero)?`<div class="w bintro"><h1 class="big">${words(esc(a.name))}</h1></div>`:''}</section>`;
 const intro=safeSrc(a.hero)?`<section class="aintro aintro-photo"><div class="w"><p class="atag">${txt(a,'tag')}</p><p class="abio-m">${txt(a,'bio')}</p>${socialRow(a)}</div></section>`:`<section class="aintro"><div class="w">${nameBlock}</div></section>`;
 return banner+intro+
 `<section class="light bio-sec"><div class="w split"><h2 class="mid rv">${g?tr('act.group'):tr('act.artist')}</h2><div class="rv"><p>${txt(a,'bio')}${unavail(a)}</p></div></div></section>
 ${g?`<section style="padding-top:0"><div class="w"><h2 class="mid rv" style="margin-bottom:30px">${tr('act.members')}</h2>${mwall(a)}</div></section>`:`<section><div class="w"><h2 class="mid rv" style="margin-bottom:30px">${tr('act.meet',{name:'<span class="nm">'+esc(a.name)+'</span>'})}</h2>${mwall(a)}</div></section>`}
 `+nav('profile')},
projects:()=>`<section class="mhead w"><h1 class="big">${words(tr('proj.h'))}</h1><div class="tabs" role="group" aria-label="${tr('filter')}">${['All','BL4ZE C0AT','INHYEOL','Collaborations','Performances and Events'].map((c,i)=>`<button aria-pressed="${i==0}" data-c="${c}">${trf('pf.'+c,c)}</button>`).join('')}</div><div class="grid" id="pg"></div></section>`,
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
/* Artist wall: centre each glowing name on its photo by the VISIBLE letters (not the text box), so it stays centred with any font on any device */
function centerNames(root){try{const els=(root||document).querySelectorAll('.wback');if(!els.length)return;
 const cx=document.createElement('canvas').getContext('2d');
 els.forEach(el=>{const cs=getComputedStyle(el),fs=parseFloat(cs.fontSize);if(!fs)return;
  cx.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;if('letterSpacing' in cx)cx.letterSpacing=cs.letterSpacing;cx.textAlign='left';
  const m=cx.measureText(el.textContent.toUpperCase()),ink=(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2;
  const k=(m.width/2-ink)/fs;if(isFinite(k))el.style.setProperty('--nk',k.toFixed(4))})}catch(e){}}
if(document.fonts){document.fonts.ready.then(()=>centerNames(document));document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',()=>centerNames(document))}
function wall(){return `<section class="wallsec"><div class="w"><div class="wall" aria-label="${tr('wall.aria')}">${ACTS.map((a,i)=>{const L=WALL[i%WALL.length],AR=a.ar||L[1],W=a.w||L[0];return `<div class="wt rv" style="--w:${W}%;--ar:${AR};--al:${L[2]};--my:${L[3]};transition-delay:${(i*.12).toFixed(2)}s"><a class="tile" href="#/artist/${a.id}" data-t="${esc(a.name)}" data-r="${a.type==='group'?tr('type.group'):tr('type.solo')}" aria-label="${esc(a.name)}">${safeSrc(a.img)?`<img src="${esc(safeSrc(a.img))}" alt="">`:ph()}</a><span class="wback" aria-hidden="true">${esc(a.name)}</span></div>`}).join('')}<div class="wtag" aria-hidden="true"><b></b><span></span></div></div></div></section>`}
function newsCards(){return NEWS.map(n=>`<a class="card" href="#/news/${n.id}">${ph()}<p class="meta">${n.cat} · ${n.date}</p><h3>${txt(n,'title')}</h3><p>${txt(n,'ex')}</p></a>`).join('')}

/* ---------- after-render ---------- */
function after(){
 cancelAnimationFrame(raf);particles(document.querySelector('canvas'));parallax();document.querySelectorAll('.act.group>div').forEach(d=>d.insertAdjacentHTML('beforeend','<div class="chips">'+'<i>[Member]</i>'.repeat(4)+'</div>'));
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.15});
 document.querySelectorAll('.rv:not(.vis)').forEach(e=>io.observe(e));
 const wl=document.querySelector('.wall');if(wl){const tag=wl.querySelector('.wtag'),tb=tag.querySelector('b'),ts=tag.querySelector('span'),wts=[...wl.querySelectorAll('.wt')],HV=matchMedia('(hover:hover)');let rf2;
  const mv=(x,y)=>{tag.style.transform=`translate3d(${x+16}px,${y+16}px,0)`};
  const on=i=>{wl.dataset.h=i;wts.forEach((w,k)=>{w.classList.toggle('hv',k===i);w.style.setProperty('--sx',k<i?'-3%':k>i?'3%':'0')});const t=wts[i].firstElementChild;tb.textContent=t.dataset.t;ts.textContent=t.dataset.r;wl.classList.add('tg')};
  const off=()=>{delete wl.dataset.h;wl.classList.remove('tg');wts.forEach(w=>{w.classList.remove('hv');w.style.removeProperty('--sx')})};
  wts.forEach((w,i)=>{const t=w.firstElementChild;t.addEventListener('mouseenter',()=>{if(HV.matches)on(i)});t.addEventListener('mouseleave',off);
   t.addEventListener('focus',()=>{on(i);const r=t.getBoundingClientRect(),q=wl.getBoundingClientRect();mv(r.left-q.left+r.width/2,r.top-q.top+r.height/2)});t.addEventListener('blur',off)});
  wl.addEventListener('mousemove',e=>{if(!wl.classList.contains('tg'))return;const q=wl.getBoundingClientRect();cancelAnimationFrame(rf2);rf2=requestAnimationFrame(()=>mv(e.clientX-q.left,e.clientY-q.top))})}
 const mw=document.querySelector('.mwall');if(mw){const ts=[...mw.querySelectorAll('.mt')],HV=matchMedia('(hover:hover)');
  const on=t=>{const cx=r=>r.left+r.width/2,hc=cx(t.getBoundingClientRect());mw.dataset.h=1;ts.forEach(o=>{o.classList.toggle('hv',o===t);o.style.setProperty('--sx',o===t?'0px':(cx(o.getBoundingClientRect())<hc?'-16px':'16px'))})};
  const off=()=>{delete mw.dataset.h;ts.forEach(o=>{o.classList.remove('hv');o.style.removeProperty('--sx')})};
  ts.forEach(t=>{t.addEventListener('mouseenter',()=>{if(HV.matches)on(t)});t.addEventListener('mouseleave',off);t.addEventListener('focus',()=>on(t));t.addEventListener('blur',off)})}
 const vs=document.querySelector('.vsort');if(vs){const g=vs.nextElementSibling;
  /* gliding underline / white chip: same trick as the Project tabs (CSS variables --ix --iw --iy --ih) */
  const vp=()=>{const on=vs.querySelector('[aria-pressed=true]');if(!on)return;vs.style.setProperty('--ix',on.offsetLeft+'px');vs.style.setProperty('--iw',on.offsetWidth+'px');vs.style.setProperty('--iy',on.offsetTop+'px');vs.style.setProperty('--ih',on.offsetHeight+'px')};
  vp();if(window.ResizeObserver){const ro=new ResizeObserver(vp);ro.observe(vs);vs.querySelectorAll('button').forEach(x=>ro.observe(x))}else addEventListener('resize',vp);
  requestAnimationFrame(()=>requestAnimationFrame(()=>vs.classList.add('ready')));
  vs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.getAttribute('aria-pressed')==='true')return;vs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));vp();g.dataset.sort=b.dataset.s;applySort(g,true)})}
 const pt=document.querySelector('.ptabs:not(.vsort)');if(pt){const ag=$('#apg'),ac=ACTS.find(x=>x.id===ag.dataset.id);
  /* gliding bar / pill: copy the selected tab's position and size into CSS variables (the CSS does the moving) */
  const place=()=>{const on=pt.querySelector('[aria-pressed=true]');if(!on)return;
   pt.style.setProperty('--ix',on.offsetLeft+'px');pt.style.setProperty('--iw',on.offsetWidth+'px');
   pt.style.setProperty('--iy',on.offsetTop+'px');pt.style.setProperty('--ih',on.offsetHeight+'px');
   /* keep the selected chip fully visible inside the swipe row */
   const L=on.offsetLeft,R=L+on.offsetWidth;if(L<pt.scrollLeft+8)pt.scrollTo({left:L-8,behavior:'smooth'});else if(R>pt.scrollLeft+pt.clientWidth-40)pt.scrollTo({left:R-pt.clientWidth+40,behavior:'smooth'})};
  place();
  /* re-place whenever sizes change (rotate phone, resize window, fonts finish loading, language switch) */
  if(window.ResizeObserver){const ro=new ResizeObserver(place);ro.observe(pt);pt.querySelectorAll('button').forEach(x=>ro.observe(x))}
  else addEventListener('resize',place);
  /* turn the slide animation on only after the first placement, so the bar does not fly in when the page opens */
  requestAnimationFrame(()=>requestAnimationFrame(()=>pt.classList.add('ready')));
  let swapTimer;
  pt.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
   if(b.getAttribute('aria-pressed')==='true')return; /* same tab again: do nothing, so nothing flickers */
   pt.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
   place(); /* the bar starts gliding right now */
   /* step 1: old cards fade out */
   clearTimeout(swapTimer);ag.classList.remove('in');ag.classList.add('out');
   /* step 2 (after the fade): swap the cards, slide the box to its new height, fade the new cards in */
   swapTimer=setTimeout(()=>{
    const h0=ag.offsetHeight;ag.style.minHeight=h0+'px';
    ag.innerHTML=pcards(ac,b.dataset.c,ag.dataset.sec);
    ag.style.minHeight='0';const h1=ag.offsetHeight;ag.style.minHeight=h0+'px';void ag.offsetWidth;ag.style.minHeight=h1+'px';
    setTimeout(()=>{ag.style.minHeight=''},500);
    ag.classList.remove('out');void ag.offsetWidth;ag.classList.add('in')},RM?0:170)});
  ag.addEventListener('click',e=>{if(e.target.closest('[data-ph]'))e.preventDefault();const m=e.target.closest('[data-more]');if(m)ag.innerHTML=pcards(ac,pt.querySelector('[aria-pressed=true]').dataset.c,ag.dataset.sec,(+m.dataset.n||6)+6)})}
 const pjp=document.querySelector('.pjpage');if(pjp)pjInit(pjp);
 document.querySelectorAll('.pnav').forEach(n=>{const bt=n.querySelector('.btns'),cu=bt&&bt.querySelector('[aria-current]');if(cu)bt.scrollLeft=Math.max(0,cu.offsetLeft-(bt.clientWidth-cu.offsetWidth)/2); /* open with the current page tab in view */
  const p=n.previousElementSibling;if(p&&!p.classList.contains('light'))p.style.paddingBottom='0'});
 document.querySelectorAll('.btns a[aria-current]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:RM?'auto':'smooth'})}));
 document.querySelectorAll('[data-ph]').forEach(a=>a.addEventListener('click',e=>{if(a.getAttribute('href')==='#')e.preventDefault()}));
 /* member photo: tilts toward the mouse with a moving light + shine (mouse only, off when the device asks for less motion) */
 if(!RM&&matchMedia('(hover:hover) and (pointer:fine)').matches)document.querySelectorAll('.mppic').forEach(el=>{
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   el.style.transform=`perspective(900px) rotateY(${(x-.5)*14}deg) rotateX(${(.5-y)*14}deg) scale(1.025)`;el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%')});
  el.addEventListener('pointerleave',()=>{el.style.transform=''})});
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
 if(!a)html=P.home();else if(a==='about')html=P.about(),t=tr('title.about');else if(a==='artists'&&b)html=P.act(b,h[2],h[3]),t=tr('title.artists');else if(a==='artist'&&b)html=h[2]?P.member(b,h[2]):P.artist(b),t=tr('title.artists');
 else if(a==='projects')html=P.projects(),t=tr('title.projects');else if(a==='contact')html=P.contact(b==='sent'),t=tr('title.contact');else html=P.nf();
 const go=()=>{hideZ();document.body.style.overflow='';app.innerHTML=html;centerNames(app);ytLive(app);autoFill(app);{const el=h[2]&&document.getElementById(h[2]);let y=0;if(a==='artists'&&(h[2]==='project'||h[2]==='performances')){if(!h[3]){y=PJY;PJY=0}}else PJY=0;el?el.scrollIntoView():scrollTo(0,y)}document.title=(t==='ARTIVIST'?tr('title.home'):t+' — ARTIVIST');
  document.querySelectorAll('nav a.l').forEach(l=>l.classList.toggle('on',('#/'+h.join('/')).replace('#/artist/','#/artists/').startsWith(l.getAttribute('href'))));after();$('#nav').classList.remove('open');$('.burger').setAttribute('aria-expanded',false);closeSubs()};
 if(first||RM||inst){first=false;go();return}
 const w=$('#wipe');w.className='in';setTimeout(()=>{go();w.className='out';setTimeout(()=>{w.className='';w.style.transform=''},520)},520)}
const buildDD=()=>document.querySelectorAll('.dd[data-id]').forEach(d=>d.innerHTML=SECS.map(s=>`<a href="#/artists/${d.dataset.id}/${s[0]}">${esc(secName(s))}</a>`).join(''));buildDD();addEventListener('hashchange',()=>route());
$('.burger').onclick=e=>{const o=$('#nav').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o);if(!o)closeSubs()};
/* mobile: tapping BL4ZE C0AT / SUHAN opens its sub-menu instead of navigating */
const mob=matchMedia('(max-width:720px)');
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
 applyLatest();
 /* mark the current language (EN / KH / KR) in the top bar and the phone menu */
 document.querySelectorAll('[data-l]').forEach(b=>{const on=b.dataset.l===LANG;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);if(on)b.closest('.lgd').querySelector('.lgd-cur').textContent=b.textContent})}
/* Khmer has no capitals, italics or letter-spacing, so any element that holds Khmer text gets the class "kh"
   and style.css switches those effects off for it (and gives it Khmer-friendly size and line-height). */
const KH=/[\u1780-\u17FF]/;
function markKhmer(){document.querySelectorAll('.kh').forEach(e=>e.classList.remove('kh'));if(LANG!=='km')return;
 document.querySelectorAll('body *').forEach(e=>{if(e instanceof SVGElement||/^(SCRIPT|STYLE|IFRAME|CANVAS)$/.test(e.tagName))return;
  if([...e.childNodes].some(n=>n.nodeType===3&&KH.test(n.nodeValue))||(/^H[1-6]$/.test(e.tagName)&&KH.test(e.textContent)))e.classList.add('kh')})}
new MutationObserver(markKhmer).observe(document.body,{childList:true,subtree:true,characterData:true});
let langBusy=false;
/* Smooth language switch: the old page cross-fades straight into the new one (no blank gap).
   Scroll position, typed form text and the open phone menu are all kept. */
function setLang(l){if(!I18N[l]||l===LANG||langBusy)return;langBusy=true;
 const B=document.body,nav=$('#nav');
 const swap=async()=>{LANG=l;try{localStorage.setItem(LANG_KEY,l)}catch(e){}
  const y=scrollY,open=nav.classList.contains('open'),fm=document.getElementById('cf'),vals=fm?Object.fromEntries(new FormData(fm)):null;
  B.classList.add('relang');applyStatic();buildDD();route(true);
  if(open){nav.classList.add('open');$('.burger').setAttribute('aria-expanded',true)}
  if(vals){const f=document.getElementById('cf');if(f)for(const k in vals){const i=f.elements[k];if(i)i.value=vals[k]}}
  markKhmer();scrollTo({top:y,behavior:'instant'});
  /* wait (briefly) for fonts and on-screen pictures so nothing pops in after the fade */
  const imgs=[...document.images].filter(i=>{const r=i.getBoundingClientRect();return r.width&&r.bottom>0&&r.top<innerHeight});
  await Promise.race([Promise.all([document.fonts.ready,...imgs.map(i=>i.decode().catch(()=>{}))]),new Promise(r=>setTimeout(r,350))])};
 const done=()=>{B.classList.remove('relang');langBusy=false};
 if(RM){swap().finally(done);return}
 if(document.startViewTransition){document.startViewTransition(swap).finished.finally(done);return}
 /* older browsers: simple soft fade */
 const els=[app,$('footer')],fade=(a,b)=>els.map(e=>e.animate([{opacity:a},{opacity:b}],{duration:220,easing:'ease',fill:'forwards'}));
 const out=fade(1,0);out[0].finished.then(swap).finally(()=>{out.forEach(a=>a.cancel());fade(0,1).forEach(a=>a.finished.then(()=>a.cancel()));done()})}
document.querySelectorAll('[data-l]').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.l)));
applyStatic();
refreshLatest();setInterval(()=>{if(!document.hidden)refreshLatest()},3e5); /* Latest drop: check YouTube now, then every 5 minutes while the page is open */

/* intro: plays every time the website opens, no skip button */
const intro=$('#intro');let seen=false;
/* the intro plays EVERY time the website is opened (nothing is remembered), and it cannot be skipped */
const endIntro=()=>{intro.classList.add('out');try{sessionStorage.setItem('av',1)}catch(e){}
 /* when the fade finishes, remove the intro so its sound stops completely */
 setTimeout(()=>{intro.remove();document.documentElement.style.overflow=''},950)};
route();
/* the intro always plays in full (even if the visitor's device has reduced-motion on), until it finishes or SKIP is pressed */
if(seen)intro.remove();else{document.documentElement.style.overflow='hidden';addEventListener('message',e=>{const fr=document.getElementById('introFrame');if(fr&&e.source===fr.contentWindow&&e.data==='artivist-intro-done')endIntro()});setTimeout(endIntro,15000) /* the intro tells us when it is done; 15s is only a safety net */}
/* Esc closes the phone menu */
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){$('.burger').click();$('.burger').focus()}});
/* language drop-down (top bar and phone menu): tap to open; closes after a choice, a tap outside, or Esc */
const closeLang=()=>document.querySelectorAll('.lgd.open').forEach(d=>{d.classList.remove('open');d.querySelector('.lgd-t').setAttribute('aria-expanded',false)});
addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.lgd-t'),d=t&&t.parentNode,was=d&&d.classList.contains('open');closeLang();
 if(d&&!was){d.classList.add('open');t.setAttribute('aria-expanded',true)}},true);
addEventListener('keydown',e=>{const d=document.querySelector('.lgd.open');if(e.key==='Escape'&&d){e.stopImmediatePropagation();closeLang();d.querySelector('.lgd-t').focus()}},true);
