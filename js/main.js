(() => {
 const root=document.getElementById('ts-test');
 if(!root || root.classList.contains('ts98')) return;
 const github='https://github.com/SoulofMajin';
 const paths=[
 '<path fill="#aaa" d="M5 18h14v4H5zM2 2h20v16H2z"/><path fill="#fff" d="M3 17V3h18" /><path fill="#163679" d="M5 5h14v10H5z"/><path stroke="#66ffff" d="M7 8l3 2-3 2m4 0h5"/><path stroke="lime" d="M17 16h2"/>',
 '<path fill="#ffc346" d="M1 5h9l2 3h10v13H1z"/><path fill="white" d="M4 10V4h15v12H4z"/><path fill="#ffdf63" d="M1 21l3-11h19l-3 11z"/><path stroke="#fff9bd" d="M3 20l2-9h17"/>',
 '<path fill="#fff" d="M4 1h12l5 5v17H4z"/><path fill="#aaa" d="M16 1v6h5"/><path stroke="#2455ad" d="M7 9h11M7 12h11M7 15h8M7 18h6"/><path stroke="#ff5742" stroke-width="3" d="M2 19L13 5"/>',
 '<path fill="#ffd551" d="M1 8h22v14H1z"/><path fill="#fff" d="M4 15V2h16v13"/><path stroke="blue" d="M7 5h9M7 8h8"/><path fill="#fff399" d="M1 8l11 8 11-8v14H1z"/><path d="M1 22l8-8m6 0 8 8"/>',
 '<path fill="#ddd" d="M1 4h22v16H1z"/><path stroke="#000080" stroke-width="3" d="M2 6h20"/><path stroke="#555" d="M4 10h16M4 14h16M4 18h16"/><path stroke-width="3" stroke="teal" d="M8 9v3m8 0v4m-5 0v3"/>'
 ];
 paths.push('<path fill="white" d="M3 1h13l5 5v17H3z"/><path fill="#eee" d="M16 1v6h5"/><path fill="#e43724" d="M1 10h21v10H1z"/><text x="3" y="18" stroke="none" fill="white" font-size="8" font-weight="bold">PDF</text>');
 const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="0.75" stroke-linejoin="round">'+paths[i]+'</svg>';
 const apps=['Mon profil','Mes projets','Mon parcours','Contact','Affichage','Mon CV'];
 const link=(url,label)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+label+' ↗</a>';
 const launch=i=>'<button data-app="'+i+'">'+icon(i)+apps[i]+'</button>';
 const base=new URL('../cv/',document.currentScript?.src || 'https://soulofmajin.github.io/portfolio/js/main.js');
 const pdf=lang=>new URL('CV_SimonT_2026_'+lang+'.pdf',base).href;
 const email='simon.thomas@etu.toulouse-inp.fr';
 const linkedin='https://www.linkedin.com/in/simon-thomas-8b5b74386';
 const panel=(name,body,expanded=false)=>'<details '+(expanded?'open':'')+'><summary>'+name+'</summary><div>'+body+'</div></details>';
 const contents=[
 '<div class="intro">'+icon(0)+'<div><small>ENSEEIHT · TOULOUSE</small><h1>Simon Thomas</h1></div></div>'+
 '<p>J’étudie l’informatique et les télécommunications à l’ENSEEIHT, après une prépa scientifique à La Réunion. J’aime apprendre en équipe et comprendre comment un logiciel passe de la conception à la livraison.</p>'+
 '<div class="links">'+launch(1)+launch(2)+launch(5)+launch(3)+'</div>'+
 panel('Compétences et langues','<strong>Programmation</strong><br>Python, Java, C, OCaml, Ada et SQL. Notions de Rust.<p><strong>Langues</strong><br>Anglais professionnel, espagnol scolaire et notions de japonais.</p>')+
 panel('Loisirs et voyages','J’aime le basket-ball, la cuisine et la musique.<p>J’ai voyagé en Espagne, en Andorre, en Angleterre, en Afrique du Sud, à Maurice et à Madagascar.</p>'),
 '<h2>Mes projets</h2>'+
 panel('Gestion d’une flotte d’hélicoptères','<small>JUIN – JUILLET 2026</small><p>J’ai contribué à la conception de l’architecture logicielle et développé une application pour gérer une flotte d’hélicoptères. J’ai ainsi suivi le projet jusqu’à sa livraison.</p>',true)+
 panel('Modélisation physique','<small>JUILLET 2025 · BÉNÉVOLAT</small><p>À partir d’un problème physique lié à des modèles d’hélicoptères, j’ai reformulé la question pour pouvoir la résoudre par le calcul informatique.</p>')+
 panel('Bureau XP · Ce portfolio','J’ai organisé mon portfolio comme un bureau des années 2000. Les fenêtres se déplacent et se redimensionnent. Le navigateur mémorise la position des raccourcis.<p>HTML · CSS · JavaScript · Odoo · GitHub Pages</p>'+link(github+'/portfolio/tree/test-odoo','Voir le code source'),true),
 '<h2>Mon parcours</h2>'+
 panel('Formation','<strong>2025–2026 · ENSEEIHT, Toulouse</strong><br>Première année du cycle ingénieur en informatique et télécommunications.<p><strong>2022–2025 · Lycée Leconte de Lisle</strong><br>Classes préparatoires MP2I et MPI à La Réunion.</p><strong>2022 · Lycée Marguerite Jauzelon</strong><br>Baccalauréat général, spécialités mathématiques et numérique et sciences informatiques, à La Réunion (ancien lycée Bellepierre).',true)+
 panel('Expériences','<strong>Juin – juillet 2026 · Développeur</strong><br>Architecture logicielle et développement d’une application de gestion de flotte d’hélicoptères.<p><strong>Juillet 2025 · Assistant en modélisation bénévole</strong><br>Modélisation informatique d’un problème physique. Cette expérience m’a appris à prendre du recul sur un problème en apparence simple.</p><strong>Juin 2019 · Stage en montage vidéo chez Zoorit</strong><br>Montage et sous-titrage de publicités. J’ai découvert comment une équipe coordonne son travail et les outils qu’elle utilise pour communiquer.',true),
 '<h2>Contact</h2><p>Simon Thomas · ENSEEIHT, Toulouse</p><p><a href="mailto:'+email+'">'+email+'</a></p><p>'+link(linkedin,'LinkedIn · Simon Thomas')+'</p><p>'+link(github,'GitHub · SoulofMajin')+'</p>'+launch(5),
 '<h2>Fond d’écran</h2><p><button data-color="plaine">Colline verdoyante</button></p>'+['Sarcelle','Bleu marine','Prune','Ardoise'].map((s,i)=>'<button data-color="'+['#008080','#153769','#64395b','#38465b'][i]+'">'+s+'</button>').join(' '),
 '<h2>Mon CV</h2><p>Simon Thomas · 2026 · Permis B</p>'+['FR','EN'].map(lang=>'<div class="pdfrow">'+icon(5)+'<div><strong>'+(lang==='FR'?'Français':'English')+'</strong><br>'+link(pdf(lang),'Ouvrir le PDF')+' · <a href="'+pdf(lang)+'" download>Télécharger</a></div></div>').join('')
 ];
 root.className='ts98';
 root.innerHTML='<div class="area"><div class="shortcuts">'+apps.map((_,i)=>launch(i)).join('')+'</div></div><div class="launch" hidden>'+apps.map((_,i)=>launch(i)).join('')+'</div><div class="bar"><button class="start" aria-expanded="false">'+icon(0)+'démarrer</button><div class="tasks"></div><time></time></div>';
 const find=s=>root.querySelector(s), area=find('.area'),menu=find('.launch'),start=find('.start');
 let z=1;
 const windows=new Map();
 function fit(w,x=w.offsetLeft,y=w.offsetTop){
   w.style.left=Math.max(0,Math.min(x,area.clientWidth-w.offsetWidth))+'px';
   w.style.top=Math.max(0,Math.min(y,area.clientHeight-w.offsetHeight))+'px';
 }
 const shortcuts=[...area.querySelectorAll('.shortcuts button')];
 const key='ts-xp-shortcuts-v1';
 let positions={};
 try{positions=JSON.parse(localStorage.getItem(key))||{}}catch{}
 function arrange(){
   const rows=Math.max(1,Math.floor((area.clientHeight-12)/94));
   shortcuts.forEach((b,i)=>{
     const pos=positions[i];
     fit(b,pos?pos[0]*(area.clientWidth-b.offsetWidth):4+106*Math.floor(i/rows),
           pos?pos[1]*(area.clientHeight-b.offsetHeight):12+94*(i%rows));
   });
 }
 function save(){
   try{localStorage.setItem(key,JSON.stringify(positions))}catch{}
 }
 shortcuts.forEach((b,i)=>{
   let moved=false;
   b.onpointerdown=e=>{
     if(e.button||!e.isPrimary)return;
     moved=false;
     const x=b.offsetLeft,y=b.offsetTop;
     b.setPointerCapture(e.pointerId);
     b.onpointermove=p=>{
       const dx=p.clientX-e.clientX,dy=p.clientY-e.clientY;
       if(!moved&&Math.hypot(dx,dy)<6)return;
       moved=true;b.classList.add('moving');fit(b,x+dx,y+dy);
     };
     b.onlostpointercapture=()=>{
       b.onpointermove=null;b.classList.remove('moving');
       if(!moved)return;
       positions[i]=[b.offsetLeft/Math.max(1,area.clientWidth-b.offsetWidth),
                     b.offsetTop/Math.max(1,area.clientHeight-b.offsetHeight)];
       save();
     };
   };
   b.onclick=e=>{if(moved&&e.detail)e.stopPropagation()};
 });
 const popup=document.createElement('div');
 popup.className='xp-popup';popup.hidden=true;root.append(popup);
 function dismiss(){popup.hidden=true}
 document.addEventListener('pointerdown',e=>{if(!popup.contains(e.target))dismiss()},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')dismiss()});
 area.oncontextmenu=e=>{
   if(e.target.closest('.paper'))return;
   e.preventDefault();
   menu.hidden=true;start.setAttribute('aria-expanded','false');
   const shortcut=e.target.closest('.shortcuts button'),w=e.target.closest('.win');
   popup.replaceChildren();
   function option(label,action){
     const item=document.createElement('button');item.textContent=label;
     item.onclick=()=>{dismiss();action()};popup.append(item);
   }
   if(w){
     focus(w);
     w.querySelectorAll('.title button').forEach(b=>option(b.getAttribute('aria-label'),()=>b.click()));
   }else{
     if(shortcut)option('Ouvrir — '+apps[shortcut.dataset.app],()=>openApp(+shortcut.dataset.app));
     option('Réorganiser les icônes',()=>{positions={};save();arrange()});
     option('Afficher le bureau',()=>windows.forEach(v=>hide(v)));
     option('Propriétés d’affichage',()=>openApp(4));
   }
   popup.hidden=false;
   const r=root.getBoundingClientRect();
   fit(popup,e.clientX-r.left,e.clientY-r.top);
   popup.firstChild.focus({preventScroll:true});
 };
 function grips(w){
   for(const dir of ['n','s','e','w','ne','nw','se','sw']){
     const grip=document.createElement('div');
     grip.className='xp-grip '+dir;w.append(grip);
     grip.onpointerdown=e=>{
       if(e.button||!e.isPrimary)return;
       e.preventDefault();grip.setPointerCapture(e.pointerId);
       const x=w.offsetLeft,y=w.offsetTop,r=x+w.offsetWidth,b=y+w.offsetHeight;
       const clamp=(n,min,max)=>Math.max(min,Math.min(n,max));
       const minW=Math.min(260,r-x),minH=Math.min(145,b-y);
       grip.onpointermove=p=>{
         const dx=p.clientX-e.clientX,dy=p.clientY-e.clientY;
         const left=dir.includes('w')?clamp(x+dx,0,r-minW):x;
         const top=dir.includes('n')?clamp(y+dy,0,b-minH):y;
         const right=dir.includes('e')?clamp(r+dx,x+minW,area.clientWidth):r;
         const bottom=dir.includes('s')?clamp(b+dy,y+minH,area.clientHeight):b;
         Object.assign(w.style,{left:left+'px',top:top+'px',width:right-left+'px',height:bottom-top+'px'});
       };
       grip.onlostpointercapture=()=>grip.onpointermove=null;
     };
   }
 }
 arrange();
 function focus(w){
   w.hidden=false; w.style.zIndex=++z;
   for(const v of windows.values()){
     v.classList.toggle('active',v===w);
     v.task.setAttribute('aria-pressed',v===w);
   }
 }
 function hide(w,close=false){
   w.hidden=true;
   w.classList.remove('active');w.task.setAttribute('aria-pressed','false');
   if(close){windows.delete(w.id);w.task.remove();w.remove()}
   const top=[...windows.values()].filter(v=>!v.hidden).sort((a,b)=>b.style.zIndex-a.style.zIndex)[0];
   if(top)focus(top);
 }
 function openApp(i){
   const id='ts-app-'+i;
   if(windows.has(id)){const v=windows.get(id);focus(v);if(!v.classList.contains("full"))fit(v);return}
   const w=document.createElement('div');
   w.id=id;w.className='win';w.setAttribute('role','region');w.setAttribute('aria-label',apps[i]);
   w.innerHTML='<div class="title">'+icon(i)+'<b>'+apps[i]+'</b><button aria-label="Réduire">−</button><button aria-label="Agrandir">□</button><button aria-label="Fermer">×</button></div><div class="paper">'+contents[i]+'</div>';
   area.append(w);grips(w);
   const t=w.firstChild,[min,max,exit]=t.querySelectorAll('button');
   w.task=document.createElement('button');w.task.innerHTML=icon(i)+'<span>'+apps[i]+'</span>';w.task.title=apps[i];
   find('.tasks').append(w.task);
   const offset=windows.size*28;
   windows.set(id,w);focus(w);
   fit(w,(area.clientWidth-w.offsetWidth)/2+offset,(area.clientHeight-w.offsetHeight)/2+offset);
   w.task.onclick=()=>w.classList.contains('active')?hide(w):openApp(i);
   min.onclick=()=>hide(w);exit.onclick=()=>hide(w,true);
   max.onclick=()=>{const full=w.classList.toggle('full');max.setAttribute('aria-label',full?'Restaurer':'Agrandir');if(!full)fit(w)};
   t.ondblclick=e=>{if(!e.target.closest('button'))max.click()};
   w.onpointerdown=()=>focus(w);
   t.onpointerdown=e=>{
     if(e.button||e.target.closest('button')||w.classList.contains('full'))return;
     const x=e.clientX-w.offsetLeft,y=e.clientY-w.offsetTop;
     t.setPointerCapture(e.pointerId);
     t.onpointermove=p=>fit(w,p.clientX-x,p.clientY-y);
     t.onlostpointercapture=()=>t.onpointermove=null;
   };
 }
 root.addEventListener('click',async e=>{
   const a=e.target.closest('.pdfrow a[download]');
   if(!a || new URL(a.href).origin===location.origin)return;
   e.preventDefault();
   try{
     const response=await fetch(a.href,{credentials:'omit'});
     if(!response.ok)throw Error();
     const tmp=document.createElement('a');
     tmp.href=URL.createObjectURL(await response.blob());tmp.download=a.href.split('/').pop();tmp.click();
     setTimeout(()=>URL.revokeObjectURL(tmp.href),60000);
   }catch{location.assign(a.href)}
 });
 root.addEventListener('click',e=>{
   menu.hidden=!(e.target.closest('.start')&&menu.hidden);
   start.setAttribute('aria-expanded',!menu.hidden);
   const b=e.target.closest('button');
   if(b?.dataset.app)openApp(+b.dataset.app);
   if(b?.dataset.color)area.style.background=b.dataset.color==="plaine"?"":b.dataset.color;
 });
 root.onkeydown=e=>{if(e.key==='Escape'&&!menu.hidden)start.click()};
 new ResizeObserver(()=>{arrange();dismiss();windows.forEach(w=>{if(!w.hidden&&!w.classList.contains('full'))fit(w)})}).observe(area);
 function tick(){find('time').textContent=new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}
 tick();const timer=setInterval(()=>root.isConnected?tick():clearInterval(timer),10000);
 openApp(0);
})();
