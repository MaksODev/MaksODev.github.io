const paths={
 home:'M3 10.5 12 3l9 7.5M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5M9 21v-6h6v6',
 apps:'M3.5 3.5h6v6h-6zM14.5 3.5h6v6h-6zM3.5 14.5h6v6h-6zM14.5 14.5h6v6h-6z',
 users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.13a4 4 0 0 1 0 7.75M22 21v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
 chart:'M3 3v16a2 2 0 0 0 2 2h16M8 17v-5M13 17V8M18 17v-8',
 file:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',
 mail:'M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM22 7l-10 6L2 7',
 plus:'M12 5v14M5 12h14',
 cross:'M18 6 6 18M6 6l12 12',
 next:'m9 6 6 6-6 6',
 back:'m15 6-6 6 6 6',
 down:'m6 9 6 6 6-6',
 check:'m20 6-11 11-5-5',
 arrow:'M5 12h14M13 6l6 6-6 6',
 trend:'M22 7l-8.5 8.5-5-5L2 17M16 7h6v6',
 search:'M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0M21 21l-4.35-4.35',
 filter:'M4 5h16l-6.5 7.5V19l-3 1.5v-8L4 5z',
 send:'M22 2 11 13M22 2l-7 20-4-9-9-4z',
 edit:'M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z',
 shield:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',
 pulse:'M22 12h-4l-3 9L9 3l-3 9H2',
 calendar:'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
 stars:'m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3zM5 3v4M3 5h4M19 17v4M17 19h4',
 pie:'M21.2 15.9A10 10 0 1 1 8 2.8M22 12A10 10 0 0 0 12 2v10z',
 wallet:'M21 12V7H5a2 2 0 0 1 0-4h14v4M3 5v14a2 2 0 0 0 2 2h16v-5M18 12a2 2 0 0 0 0 4h4v-4Z',
 clip:'m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48',
 eye:'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 reset:'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5',
 download:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
 copy:'M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2zM4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2',
 dots:'M5 12h.01M12 12h.01M19 12h.01',
 repeat:'m17 2 4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3',
 trash:'M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6',
 tasks:'m3 7 2 2 4-4M3 17l2 2 4-4M13 6h8M13 12h8M13 18h8',
 clients:'M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM8 2v4M16 2v4M13 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0M8 16c.7-2.7 5.3-2.7 6 0',
 chat:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM8 9h8M8 13h5',
 finance:'M3 21h18M6 18v-8M10 18v-8M14 18v-8M18 18v-8M3 9l9-6 9 6H3z',
 library:'M3.5 4h4v16h-4zM9.5 4h4v16h-4zM15.8 4.7l3.9-1 3.4 14.6-3.9 1z',
 inbox:'M22 12h-6l-2 3h-4l-2-3H2M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z',
 bell:'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0',
 profile:'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 ticket:'M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2zM13 5v2M13 11v2M13 17v2'
};
const isEn=()=>{const q=new URLSearchParams(location.search);return q.has('en')||q.get('lang')==='en'};
const caseUrl=()=>(new URLSearchParams(location.search).has('root')?'../../':'../')+(isEn()?'bcs-en.html':'bcs.html');
const caseBar=()=>`<a class="case-back" href="${caseUrl()}" data-case-back>← К кейсу</a><span>Интерактивный прототип · Ребалансировка портфеля</span><button type="button" data-do="reset">Начать заново ↻</button>`;
const I=(k,w=18)=>k==='dots'?`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><circle cx="5" cy="12" r="1.65"/><circle cx="12" cy="12" r="1.65"/><circle cx="19" cy="12" r="1.65"/></svg>`:`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]||paths.file}"/></svg>`;
const icon=k=>`<span class="icon">${I(k)}</span>`, dot=(c='var(--sea)')=>`<i class="dot" style="background:${c}"></i>`;
const badge=(s,c='')=>`<span class="pill ${c}">${s}</span>`;
const btn=(k,label,c='')=>`<span class="btn ${c}">${I(k,17)}${label}</span>`;
const tabs=(a,j=0)=>`<div class="tabs">${a.map((s,i)=>`<div class="${i===j?'on':''}">${s}</div>`).join('')}</div>`;
const row=(a,b,c='')=>`<div class="row ${c}">${[a,b].map(x=>x.startsWith("<")?x:`<span>${x}</span>`).join("")}</div>`;
const line=(k,s)=>`<span class="line">${I(k)}${s}</span>`;
const panel=(s,c='')=>`<div class="card ${c}">${s}</div>`;
const header=(name,sub,actions)=>`<div class="top"><div><h1>${name}</h1><p>${sub}</p></div><div class="flex">${actions}</div></div>`;
const colors=['#4d858c','#9ccdc2','#e8bd8d','#2f555e','#9db8cf','#d99c8c','#b8c5c0'];
const compactMoney=v=>{
 const a=Math.abs(v),sign=v<0?'−':'';
 if(a>=1e6){const n=a/1e6,s=n>=100?Math.round(n).toString():n.toFixed(2).replace(/\.?0+$/,'').replace('.',',');return sign+s+' млн'}
 if(a>=1e3)return sign+Math.round(a/1e3).toLocaleString('ru-RU')+' тыс.';
 return sign+Math.round(a).toLocaleString('ru-RU');
};
// Reserve space for both rounded ends of even the smallest segment.
function segments(weights,w){
 const trim=10/(2*Math.PI*52)*100+300/(w*Math.PI*2*52/120);
 const min=trim+.04;
 let remaining=100, total=weights.reduce((a,b)=>a+b,0),x=0;
 for(const n of [...weights].sort((a,b)=>a-b)){
  if(n*remaining>=min*total)break;
  remaining-=min;total-=n;
 }
 return weights.map(n=>{
  const size=Math.max(min,n*remaining/total);
  const arc={dash:weights.length===1?100:size-trim,off:weights.length===1?0:x+trim/2};
  x+=size;return arc;
 });
}
function ring(values,label,sub,w=132){
 let x=0;
 const live=values.map((n,i)=>[Math.max(0,Number(n)||0),i]).filter(([n])=>n>0);
 const layout=segments(live.map(([n])=>n),w);
 const arcs=live.map(([n,i],j)=>{
  const {dash,off}=layout[j];
  const a=`<circle cx="60" cy="60" r="52" pathLength="100" stroke="${colors[i%colors.length]}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${Math.max(.01,dash)} 100" stroke-dashoffset="${-off}" data-n="${n}" data-x="${x}" transform="rotate(-90 60 60)"/>`;
  x+=n;return a}).join('');
 return `<div class="ring"><svg width="${w}" height="${w}" viewBox="0 0 120 120" fill="none" aria-hidden="true">${arcs}</svg><div><b>${label}</b><small>${sub}</small></div></div>`;
}
function syncRings(){
 document.querySelectorAll('.ring svg').forEach(svg=>{
  const cs=[...svg.querySelectorAll('circle[data-n]')];if(!cs.length)return;
  const w=svg.getBoundingClientRect().width;if(!w)return;
  const layout=segments(cs.map(c=>+c.dataset.n),w);
  cs.forEach((c,j)=>{
   const {dash,off}=layout[j];
   c.setAttribute('stroke-dasharray',Math.max(.01,dash)+' 100');c.setAttribute('stroke-dashoffset',-off);
  });
 });
}
const mini=(p,color='var(--sea)')=>`<div class="mini"><div style="width:${p}%;background:${color}"></div></div>`;
const email='e.aleksandrova@example.com';