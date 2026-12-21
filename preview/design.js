(() => {
 const $=selector=>document.querySelector(selector);
 const all=selector=>[...document.querySelectorAll(selector)];
 const root=document.documentElement;
 const sheet=$('.sheet');
 if(!sheet){
   for(const group of all('.case-views')){
     const link=group.querySelector('.zoom'), img=link.querySelector('img');
     const buttons=group.querySelectorAll('button');
     for(const button of buttons)button.onclick=()=>{
       buttons.forEach(b=>b.setAttribute('aria-pressed',b===button));
       link.href=img.src=new URL('bcs-'+button.dataset.id+'.png',document.querySelector('script[src$="design.js"]').src).href;
       img.height=({portfolio:1521,create:1521,list:1746,metrics:1949})[button.dataset.id]||1395;
       img.alt=button.textContent;
       link.setAttribute('aria-label',(root.lang==='ru'?'Увеличить · ':'Enlarge · ')+img.alt);
     };
   }
   if(parent!==window && location.search==='?preview'){
     root.classList.add('embedded');
     const demo=$('a[href*="-demo/"],.opening-cover .button');
     if(demo) demo.target='_blank';
     document.addEventListener('keydown',e=>{
       if(!$('dialog[open]') && ['Escape','ArrowLeft','ArrowRight'].includes(e.key) && !e.target.closest('button,.listing,.mobile-strip')) parent.postMessage({key:e.key},'*');
     });
   }
   return;
 }
 const gallery=$('.collection');
 const tiles=all('.tile');
 const links=all('.open-case');
 const modes=all('.switch button');
 const resize=new ResizeObserver(entries=>{
   for(const {target,contentRect} of entries) target.parentElement.style.setProperty('--rows',Math.ceil(contentRect.height)+38);
 });
 links.forEach(a=>resize.observe(a));
 modes.forEach((button,i)=>button.onclick=()=>{
   gallery.classList.toggle('list',!!i);
   modes.forEach(b=>b.setAttribute('aria-pressed',b===button));
 });
 const nav=all('#menu a');
 const sections=nav.map(a=>$(a.hash));
 function highlight(){
   let current=sections.findLastIndex(section=>section.getBoundingClientRect().top<=innerHeight*.32);
   if(innerHeight+scrollY>=root.scrollHeight-4) current=nav.length-1;
   nav.forEach((a,i)=>i===Math.max(0,current)?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
 }
 highlight();
 window.addEventListener('scroll',highlight,{passive:true});
 const rail=$('.rail');
 let index=0;
 function open(i){
   index=(i+links.length)%links.length;
   const link=links[index];
   const old=$('.sheet iframe');
   const frame=old.cloneNode(false);
   frame.title=link.querySelector('h3').innerText;
   frame.src=link.href+'?preview';
   old.replaceWith(frame);
   rail.querySelector('span').textContent='0'+(index+1)+' / 0'+links.length;
   if(!sheet.open) sheet.showModal();
 }
 links.forEach((link,i)=>link.onclick=e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
   e.preventDefault();open(i);
 });
 rail.querySelectorAll('[data-dir]').forEach(btn=>btn.onclick=()=>open(index+Number(btn.dataset.dir)));
 rail.lastElementChild.onclick=()=>sheet.close();
 sheet.onclick=e=>{if(e.target===sheet)sheet.close()};
 sheet.onclose=()=>$('.sheet iframe').removeAttribute('src');
 function navigate(key){
   if(key==='Escape')sheet.close();
   if(key==='ArrowLeft')open(index-1);
   if(key==='ArrowRight')open(index+1);
 }
 sheet.onkeydown=e=>navigate(e.key);
 window.addEventListener('message',e=>{
   if(sheet.open && e.source===$('.sheet iframe').contentWindow)navigate(e.data?.key);
 });
 // Three axonometric studies. Each group can separate from its neighbours.
 const draw=$('.drawing');
 const group=(x,y,d)=>'<g style="--x:'+x+'px;--y:'+y+'px">'+d+'</g>';
 const stack=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const plate='<path d="M-67 0v7L0 41l67-34V0M0 34v7"/><path d="M-67 0 0-34 67 0 0 34Z"/>';
 const layers=stack(6,i=>group(0,10-5*i,
    '<g transform="translate(100 '+(114-i*12)+')" style="transform:none;translate:100px '+(114-i*12)+'px" '+(i===3?'fill="var(--signal)"':'')+'>'+plate+
    (i===5?'<ellipse rx="29" ry="14.5"/><path d="M-28 2h56M-26 5h52M-23 8h46M-18 11h36"/>':'')+'</g>'));
 const boxes=[[100,31],[59,56],[141,58],[100,89]].map(([x,y],i)=>group((x-100)*.29,(y-60)*.4,
   '<g style="translate:'+x+'px '+y+'px"><path d="M-38 0v40L0 59l38-19V0M0 19v40"/><path '+(i===2?'fill="var(--signal)"':'')+' d="M-38 0 0-19 38 0 0 19Z"/></g>')).join('');
 const sheets=stack(10,i=>group(12-i*3,i*2-8,
   '<g style="translate:'+(82-i*7)+'px '+(19+12*i)+'px"><path '+(i===4?'fill="var(--signal)"':'')+' d="M0 0l100 50v'+(98-i*10)+'L0 '+(98-i*10)+'Z"/></g>'));
 let k=0;
 function render(){draw.innerHTML='<svg aria-hidden="true" viewBox="0 0 200 178" stroke="#42413e" stroke-width="1" stroke-linejoin="round" fill="var(--paper)">'+[layers,boxes,sheets][k]+'</svg>'}
 draw.onclick=()=>{k=(k+1)%3;render()};
 render();
})();


