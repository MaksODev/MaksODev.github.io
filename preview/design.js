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
     const demo=$('.demo-launch .button');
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
   for(const {target,contentRect} of entries) target.style.setProperty('--rows',Math.ceil(contentRect.height)+38);
 });
 tiles.forEach(tile=>resize.observe(tile));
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

 const competency=$('.competency');
 if(competency){
   const options=[...competency.querySelectorAll('[data-competency]')];
   const panels=[...competency.querySelectorAll('[data-competency-cases]')];
   function select(option){
     const selected=option.dataset.competency;
     competency.dataset.active=selected;
     options.forEach(item=>{
       item.setAttribute('aria-pressed',String(item===option));
       item.setAttribute('aria-expanded',String(item===option));
     });
     panels.forEach(panel=>panel.hidden=panel.dataset.competencyCases!==selected);
   }
   options.forEach(option=>{
     option.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')select(option)});
     option.addEventListener('focus',()=>select(option));
     option.addEventListener('click',()=>select(option));
   });
   competency.querySelectorAll('[data-competency-point]').forEach(point=>{
     const option=options[Number(point.dataset.competencyPoint)];
     point.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')select(option)});
     point.addEventListener('click',()=>select(option));
   });
   function close(){
     delete competency.dataset.active;
     options.forEach(item=>{item.setAttribute('aria-pressed','false');item.setAttribute('aria-expanded','false')});
     panels.forEach(panel=>panel.hidden=true);
   }
   competency.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')close()});
   competency.addEventListener('keydown',e=>{if(e.key==='Escape'){close();e.stopPropagation()}});
   document.addEventListener('pointerdown',e=>{if(!competency.contains(e.target))close()});
 }

})();


