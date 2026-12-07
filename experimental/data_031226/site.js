// One header and one footer for every page of the data site.
// It adds: the wordmark as the way home with "/ data" after it, a trail of crumbs beside it,
// the Data pipeline button and a link to semicolon.pk on the right, and a line of links at the foot of the page.
// On this Mac only, the foot also holds a switcher for trial themes (see themes.py).
// It also holds the list of explore pages, so a sheet can point at its own.
// A page needs only: <script src="site.js"></script> after its header.
(function(){
const ROOT=new URL('.',document.currentScript.src);
const U=p=>new URL(p,ROOT).href;
// short names of the data sheets, as the home page writes them
const NAME={'tv-pk':'Pakistani TV news','newspaper-articles':'News articles','akhbar-front-pages':'Daily newspaper front pages',
 'parliament':'National Assembly debates','elections':'2024 election forms','law':'Court cases','textbooks':'School textbooks',
 'archives':'Pakhtoon magazine','urdu-books':'Urdu books','chughtai-library':'Chughtai Public Library','tv-dramas':'Pakistani TV dramas',
 'social-media':'Social media accounts','tv-intl':'TV news, other countries'};
// the explore pages: sheet id -> page, picture, and the two lines that describe it
const EX={
 'tv-pk':['explore.html','tv','What was said on TV news','Search 61,700 hours of transcripts across ten channels to track mentions over time and jump straight to the clip.'],
 'newspaper-articles':['explore-news.html','news','What the papers wrote','Search 4.1 million articles across eight news sites by keyword, compare outlets over time, and open the original stories.'],
 'akhbar-front-pages':['explore-frontpages.html','frontpages','One day, every front page','Pick any date to compare front pages from up to 47 Pakistani dailies side by side.'],
 'parliament':['explore-parliament.html','parliament','79 years of debates','Search 4,789 sittings from 1947 to 2026 to see when topics came up and inspect the scanned parliamentary record.'],
 'textbooks':['explore-textbooks.html','textbooks','What each grade was taught','Search 545,000 textbook pages by grade, subject, and decade, and view the OCR text next to the scanned page.'],
 'tv-dramas':['explore-dramas.html','dramas','What dramas say','Search Urdu dialogue across 24,900 episodes of 715 dramas to compare channels and jump straight to the scene.'],
 'elections':['explore-elections.html','elections','The result form of any seat','Look up any 2024 constituency or city to inspect the scanned Form 48 alongside the extracted vote counts.']};
const explorer=id=>EX[id]?{href:U(EX[id][0]),img:U('img/explore-index/'+EX[id][1]+'.jpg'),head:EX[id][2],line:EX[id][3]}:null;
window.SITE={url:U,name:id=>NAME[id]||'',explorer};

const file=(location.pathname.split('/').pop()||'index.html').toLowerCase();
const d=(new URLSearchParams(location.search).get('d')||'').replace(/[^a-z0-9_-]/gi,'');
const exOf=Object.keys(EX).find(id=>EX[id][0]===file);
let here='',crumbs=[];
if(file==='store.html'){here='store';crumbs=[['Data pipeline']]}
else if(file==='sheets.html'){crumbs=[['All data sheets']]}
else if(file==='sheet.html'&&d){crumbs=NAME[d]?[[NAME[d]]]:/^tv-/.test(d)?[[NAME['tv-pk'],'sheet.html?d=tv-pk'],['']]:[['']]} // a TV analysis sheet sits under TV news
else if(exOf){crumbs=[[NAME[exOf],'sheet.html?d='+exOf],['Explore']]}

const css=document.createElement('style');
css.textContent=`
.top.sc{display:flex;align-items:center!important;justify-content:space-between;gap:10px 18px;flex-wrap:wrap}
.sc-l,.sc-r{display:flex;align-items:center;gap:10px 16px;flex-wrap:wrap;min-width:0}
.sc-l{align-items:baseline;gap:4px 11px}
.sc-l .wm{text-decoration:none;flex:none}
@font-face{font-family:Franklin;src:url(${U("fonts/franklin-italic.woff2")}) format("woff2");font-weight:100 900;font-style:italic}
.sc-l .wm i{font-style:normal}
.sc-path{display:flex;align-items:baseline;flex-wrap:wrap;gap:3px 9px;margin:0;padding:0;list-style:none;min-width:0;font:500 16px/1.25 "Iosevka Charon",ui-monospace,monospace;letter-spacing:.01em;color:rgba(34,33,30,.62)}
.sc-path li{display:flex;align-items:baseline;gap:9px;min-width:0}
.sc-path li:before{content:"/";color:#9E2B25;font-weight:700}
.sc-path a{color:inherit;text-decoration:none;border-bottom:1px solid transparent}
.sc-path a:hover{color:#22211E;border-bottom-color:#E3AC3B}
.sc-path .d{color:#22211E;font-weight:700}
.sc-path [aria-current]{color:#22211E}
.sc-nav{display:flex;gap:6px}
.sc-nav a{display:inline-flex;align-items:center;gap:7px;font:600 13px/1 var(--lbl,var(--mono,InterTight,Inter,sans-serif));text-decoration:none!important;color:#F4DEAC!important;background:#22211E;border-radius:2px;padding:9px 13px}
.sc-nav a:hover{background:#7E211C;color:#FDF8EF!important}
.sc-nav a.pk{background:rgba(34,33,30,.08);color:#22211E!important}
.sc-nav a.pk:hover{background:rgba(34,33,30,.16);color:#22211E!important}
.sc-nav svg{width:11px;height:11px;stroke:currentColor;stroke-width:1.9;fill:none}
.sc-foot{max-width:1340px;margin:0 auto;padding:0 28px 44px;display:flex;flex-wrap:wrap;gap:6px 18px;font:500 12.5px/1.4 var(--lbl,var(--mono,InterTight,Inter,sans-serif));color:rgba(34,33,30,.5)}
.sc-foot a{color:inherit;text-decoration:none;border-bottom:1px solid rgba(34,33,30,.22)}
.sc-foot a:hover{color:#22211E;border-bottom-color:#E3AC3B}
.sc-foot [aria-current]{color:#22211E;border-bottom-color:transparent}
.sc-th{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;flex-basis:100%;margin-top:10px}
.sc-th button{font:inherit;color:inherit;background:none;border:0;border-bottom:1px solid rgba(34,33,30,.22);padding:0;margin-left:10px;cursor:pointer}
.sc-th button:hover{border-bottom-color:#E3AC3B}
.sc-th button[aria-pressed=true]{color:#22211E;font-weight:700;border-bottom-color:transparent}
@media(max-width:640px){.sc-nav a{padding:8px 10px;font-size:12.5px}.sc-foot{padding:0 16px 36px}.sc-path{font-size:14px;gap:2px 7px}.sc-path li{gap:7px}}
@media print{.sc-nav,.sc-foot{display:none}}`;
document.head.appendChild(css);
if(!document.querySelector('link[href*="Iosevka+Charon"]')){const f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Iosevka+Charon:wght@400;500;700&display=swap';document.head.appendChild(f)}

const ARROW='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5"/></svg>';
const OUT='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4.5 3H9v4.5"/></svg>';
const PK='https://semicolon.pk/'; // the main site
const top=document.querySelector('.top');
if(top){
 top.classList.add('sc');
 // the wordmark always leads home
 let wm=top.querySelector('.wm');
 if(wm&&wm.tagName!=='A'){const a=document.createElement('a');a.className=wm.className;a.innerHTML=wm.innerHTML;wm.replaceWith(a);wm=a}
 if(wm){wm.href=U('index.html');wm.setAttribute('aria-label','semicolon data, home')}
 const l=document.createElement('span');l.className='sc-l';const r=document.createElement('span');r.className='sc-r';
 if(wm)l.appendChild(wm);
 // the path: "/ data" is the home of this site, and the crumbs carry on from it
 const ol=document.createElement('ol');ol.className='sc-path';ol.setAttribute('aria-label','You are here');
 ol.innerHTML=`<li>${crumbs.length?`<a class="d" href="${U('index.html')}">data</a>`:`<span class="d" aria-current="page">data</span>`}</li>`+
  crumbs.map((c,i)=>`<li>${c[1]&&i<crumbs.length-1?`<a href="${U(c[1])}">${c[0]}</a>`:`<span aria-current="page">${c[0]}</span>`}</li>`).join('');
 l.appendChild(ol);
 // a sheet with no short name takes its own title once the sheet has loaded
 if(file==='sheet.html'&&d&&!NAME[d]){let n=0;const t=setInterval(()=>{const S=window.SHEET;if(S&&S.title){ol.lastChild.firstChild.textContent=String(S.title).replace(/<[^>]+>/g,'');clearInterval(t)}else if(++n>40)clearInterval(t)},150)}
 // what the page already shows on the right stays only on a sheet (its kind and family)
 const old=top.querySelector('.tr');if(old){if(file==='sheet.html')r.appendChild(old);else old.remove()}
 const nav=document.createElement('nav');nav.className='sc-nav';nav.setAttribute('aria-label','Site');
 nav.innerHTML=[['store','Data pipeline','store.html']].filter(n=>n[0]!==here).map(n=>`<a href="${U(n[2])}">${n[1]} ${ARROW}</a>`).join('')+`<a class="pk" href="${PK}">semicolon.pk ${OUT}</a>`;
 r.appendChild(nav);
 [...top.childNodes].forEach(n=>n.remove());top.appendChild(l);top.appendChild(r)}

const foot=document.createElement('footer');foot.className='sc-foot';
foot.innerHTML=[['Home','index.html'],['Data pipeline','store.html'],['All data sheets','sheets.html']]
 .map(([t,h])=>h===file?`<span aria-current="page">${t}</span>`:`<a href="${U(h)}">${t}</a>`).join('')+`<a href="${PK}">semicolon.pk \u2197</a>`;
// trial themes, for looking only. The switcher shows on this Mac, where serve.py does the recolouring.
if(false){
 const now=(document.cookie.match(/(?:^|;\s*)theme=([a-z]+)/)||[])[1]||'';
 const th=document.createElement('span');th.className='sc-th';
 th.innerHTML='<span>Trial themes:</span>'+[['','Original'],['ledger','Ledger'],['tiles','Dark tiles'],['dusk','Dusk'],['espresso','Espresso'],['blueprint','Blueprint'],['terminal','Terminal']]
  .map(([k,n])=>`<button type="button" data-th="${k}" aria-pressed="${k===now}">${n}</button>`).join('');
 th.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  document.cookie='theme='+b.dataset.th+';path=/;max-age='+(b.dataset.th?31536000:0)+';SameSite=Lax';location.reload()});
 foot.appendChild(th)}
(document.readyState==='loading'?f=>addEventListener('DOMContentLoaded',f):f=>f())(()=>document.body.appendChild(foot));
})();
