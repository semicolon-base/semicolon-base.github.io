// Shared by the three home mockups. Reads the real sheet files.
const SHEETS=[
 {id:'newspaper-articles',short:'News articles',q:'news'},
 {id:'tv-pk',short:'Pakistani TV news',q:'news'},
 {id:'tv-intl',short:'TV news, other countries',q:'news'},
 {id:'parliament',short:'National Assembly debates',q:'record'},
 {id:'elections',short:'2024 election forms',q:'record',point:2024.1},
 {id:'law',short:'Court cases',q:'record'},
 {id:'textbooks',short:'School textbooks',q:'school'},
 {id:'archives',short:'Pakhtoon magazine',q:'print'},
 {id:'social-media',short:'Social media accounts',q:'online'}
];
// Question wording is a placeholder, except the news and school lines, which are the founder's.
const QS=[
 {k:'news',q:'What news are we getting?',col:'#9E2B25'},
 {k:'school',q:'What are students taught at school?',col:'#E0A93C'},
 {k:'record',q:'What is on the public record?',col:'#2B2A27'},
 {k:'online',q:'Who talks politics online?',col:'#3F6C8C'},
 {k:'print',q:'What was in print a century ago?',col:'#5E7A4E'}
];
const strip=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent};
function points(c){ // [[time in years, count, width in years]], summed over the sheet's lines
 if(!c||!c.series)return [];const m=new Map();
 c.series.forEach(s=>s.counts.forEach((n,i)=>{let t,w;
  if(c.firstYear){t=c.firstYear+i;w=1}else{const [a,b]=c.firstMonth.split('-').map(Number);t=a+(b-1+i)/12;w=1/12}
  const k=t.toFixed(4);m.set(k,[t,(m.get(k)?.[1]||0)+(n||0),w])}));
 return [...m.values()].sort((a,b)=>a[0]-b[0])}
function loadSheets(done){for(let i=SHEETS.length-1;i>=0;i--)if(["chughtai-library", "law"].includes(SHEETS[i].id))SHEETS.splice(i,1);(function next(k){if(k>=SHEETS.length)return done();const r=SHEETS[k],sc=document.createElement('script');window.SHEET=null;sc.src='../data/'+r.id+'.js';
 sc.onload=()=>{r.S=window.SHEET;r.pts=points(r.S&&r.S.coverage);r.unit=r.S&&r.S.coverage?r.S.coverage.unit:'';next(k+1)};sc.onerror=()=>next(k+1);document.head.appendChild(sc)})(0)}
