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
 paths.push(paths[1]+'<circle cx="15" cy="13" r="5" fill="#bcefff" stroke-width="2"/><path d="M18 17l5 6" stroke-width="3"/>','<path fill="#101010" d="M1 3h22v18H1z"/><path stroke="white" d="M2 5h20M5 10l4 3-4 3m6 0h6"/>');
 apps.push('Explorateur','Terminal');contents.push('','');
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
   const step=Math.min(94,Math.floor((area.clientHeight-8)/Math.ceil(shortcuts.length/Math.max(1,Math.floor(area.clientWidth/106)))));
   const rows=Math.max(1,Math.floor((area.clientHeight-6)/step));
   shortcuts.forEach((b,i)=>{
     const pos=positions[i];
     fit(b,pos?pos[0]*(area.clientWidth-b.offsetWidth):4+106*Math.floor(i/rows),
           pos?pos[1]*(area.clientHeight-b.offsetHeight):8+step*(i%rows));
   });
 }
 function save(){
   try{localStorage.setItem(key,JSON.stringify(positions))}catch{}
 }
 const selected=new Set();
 function select(list){
   selected.clear();
   list.forEach(b=>selected.add(b));
   shortcuts.forEach(b=>b.setAttribute('aria-pressed',selected.has(b)));
 }
 const rect=document.createElement('div');rect.className='marquee';rect.hidden=true;area.append(rect);
 area.addEventListener('pointerdown',e=>{
   if(e.button||!e.isPrimary||e.target.closest('button,.win'))return;
   const box=area.getBoundingClientRect(),initial=e.ctrlKey||e.metaKey?[...selected]:[];
   select(initial);
   area.setPointerCapture(e.pointerId);
   area.onpointermove=p=>{
     const x=Math.min(e.clientX,p.clientX),y=Math.min(e.clientY,p.clientY);
     const width=Math.abs(p.clientX-e.clientX),height=Math.abs(p.clientY-e.clientY);
     rect.hidden=false;
     Object.assign(rect.style,{left:x-box.left+'px',top:y-box.top+'px',width:width+'px',height:height+'px'});
     select(initial.concat(shortcuts.filter(b=>{
       const r=b.getBoundingClientRect();
       return r.right>x&&r.left<x+width&&r.bottom>y&&r.top<y+height;
     })));
   };
   area.onlostpointercapture=p=>{if(p.target===area){rect.hidden=true;area.onpointermove=null}};
 });
 shortcuts.forEach((b,i)=>{
   let moved=false,touch=false;
   b.onpointerdown=e=>{
     if(e.button||!e.isPrimary)return;
     moved=false;touch=e.pointerType!=='mouse';
     if(e.ctrlKey||e.metaKey||e.shiftKey){
       select(selected.has(b)?[...selected].filter(v=>v!==b):[...selected,b]);return;
     }
     if(!selected.has(b))select([b]);
     const group=[...selected].map(v=>({v,x:v.offsetLeft,y:v.offsetTop}));
     b.setPointerCapture(e.pointerId);
     b.onpointermove=p=>{
       let dx=p.clientX-e.clientX,dy=p.clientY-e.clientY;
       if(!moved&&Math.hypot(dx,dy)<5)return;
       moved=true;
       for(const {v,x,y} of group){
         dx=Math.max(-x,Math.min(dx,area.clientWidth-x-v.offsetWidth));
         dy=Math.max(-y,Math.min(dy,area.clientHeight-y-v.offsetHeight));
       }
       for(const {v,x,y} of group){v.classList.add('moving');fit(v,x+dx,y+dy)}
     };
     b.onlostpointercapture=()=>{
       b.onpointermove=null;
       if(!moved)return;
       for(const {v} of group){
         v.classList.remove('moving');
         positions[v.dataset.app]=[v.offsetLeft/Math.max(1,area.clientWidth-v.offsetWidth),v.offsetTop/Math.max(1,area.clientHeight-v.offsetHeight)];
       }
       save();
     };
   };
   b.onclick=e=>{
     if(!e.detail)return;
     if(moved||e.ctrlKey||e.shiftKey||e.metaKey||(!touch&&e.detail!==2))e.stopPropagation();
     if(!moved&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey)select([b]);
   };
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
     if(selected.size>1&&(!shortcut||selected.has(shortcut)))option("Ouvrir la sélection",()=>selected.forEach(v=>openApp(+v.dataset.app)));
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
 const prefs={theme:'Luna',background:'plaine',login:true,boot:true,recent:[]};
 try{Object.assign(prefs,JSON.parse(localStorage.getItem('tsXP2')))}catch{}
 function persist(){try{localStorage.setItem('tsXP2',JSON.stringify(prefs))}catch{}}
 function apply(){
   root.dataset.theme=prefs.theme;
   area.style.background=prefs.background==='plaine'?'':prefs.background;
   persist();
 }
 apply();
 const avatar='<span class="avatar">ST</span>';
 function buildMenu(){
   const list=ids=>ids.map(launch).join('');
   menu.innerHTML='<div class="user">'+avatar+'Simon Thomas</div><div class="columns"><div>'+list([6,7,5])+'<hr><strong>Récents</strong>'+list(prefs.recent.filter(n=>Number.isInteger(n)&&n>=0&&n<8))+
   (prefs.recent.length?'':'<p>Aucune ouverture</p>')+'</div><div>'+list([0,1,2,3,4])+'</div></div><button class="session">Changer de session</button>';
   menu.querySelector('.session').onclick=()=>welcome(false,true);
 }
 buildMenu();
 function welcome(boot,login){
   cal.hidden=true;dismiss();start.setAttribute('aria-expanded','false');const screen=document.createElement('div');screen.className='welcome';
   root.append(screen);area.inert=true;find('.bar').inert=true;menu.hidden=true;
   let timer;
   function enter(){
     clearTimeout(timer);screen.remove();area.inert=false;find('.bar').inert=false;
     openApp(0);
   }
   function choose(){
     clearTimeout(timer);
     if(!login)return enter();
     screen.classList.add('signin');
     screen.innerHTML='<div class="brand">Simon <em>xp</em><small>Portfolio personnel</small></div><div class="account"><button>'+avatar+'Simon Thomas →</button><label><input type="checkbox"> Ne plus afficher cet écran</label></div>';
     screen.querySelector('input').checked=!prefs.login;
     screen.querySelector('input').onchange=e=>{prefs.login=!e.target.checked;persist()};
     screen.querySelector('button').onclick=enter;
     screen.querySelector('button').focus({preventScroll:true});
   }
   if(!boot)return choose();
   screen.innerHTML='<div class="brand">Simon <em>xp</em><small>Édition portfolio</small></div><progress aria-label="Démarrage"></progress><button>Passer</button>';
   screen.querySelector('button').onclick=choose;
   timer=setTimeout(choose,matchMedia('(prefers-reduced-motion: reduce)').matches?100:1400);
 }
 function settings(el){
   el.insertAdjacentHTML('afterbegin','<h2>Apparence</h2><p><label>Thème XP <select><option>Luna</option><option>Argent</option><option>Olive</option></select></label></p>');
   const theme=el.querySelector('select');theme.value=prefs.theme;
   theme.onchange=()=>{prefs.theme=theme.value;apply()};
   for(const [key,label] of [['boot','Écran de démarrage'],['login','Écran de connexion']]){
     const row=document.createElement('p');row.innerHTML='<label><input type="checkbox"> '+label+'</label>';
     const input=row.querySelector('input');input.checked=prefs[key];input.onchange=()=>{prefs[key]=input.checked;persist()};el.append(row);
   }
 }
 const clock=find('time'),cal=document.createElement('div');cal.className='calendar';cal.hidden=true;root.append(cal);
 clock.tabIndex=0;clock.setAttribute('role','button');clock.setAttribute('aria-label','Calendrier');
 let month;
 function calendar(){
   const today=new Date(),y=month.getFullYear(),m=month.getMonth();
   cal.innerHTML='<div><button aria-label="Mois précédent">‹</button><b>'+month.toLocaleDateString('fr-FR',{month:'long',year:'numeric'})+'</b><button aria-label="Mois suivant">›</button></div><section></section><button>Aujourd’hui</button>';
   const grid=cal.querySelector('section');
   grid.innerHTML='L M M J V S D'.split(' ').map(s=>'<b>'+s+'</b>').join('')+'<span></span>'.repeat((month.getDay()+6)%7);
   for(let i=1;i<=new Date(y,m+1,0).getDate();i++){
     const d=document.createElement('span');d.textContent=i;
     if(today.toDateString()===new Date(y,m,i).toDateString())d.className='today';
     grid.append(d);
   }
   cal.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{month=i===2?new Date(today.getFullYear(),today.getMonth(),1):new Date(y,m+(i?1:-1),1);calendar()});
 }
 clock.onclick=()=>{const d=new Date();month=new Date(d.getFullYear(),d.getMonth(),1);calendar();cal.hidden=!cal.hidden};
 clock.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();clock.click()}};
 document.addEventListener('pointerdown',e=>{
   if(!cal.contains(e.target)&&!clock.contains(e.target))cal.hidden=true;
   if(!menu.contains(e.target)&&!start.contains(e.target)){menu.hidden=true;start.setAttribute('aria-expanded','false')}
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape')cal.hidden=true});
 // Les deux applications parcourent uniquement les données du portfolio.
 const folders={Bureau:{Documents:'Documents',Projets:'Projets',Parcours:'Parcours',Profil:0,Contact:3},
 Documents:{'CV_FR.pdf':'FR','CV_EN.pdf':'EN'},Projets:{Flotte:[1,0],Modelisation:[1,1],Portfolio:[1,2]},
 Parcours:{Formation:[2,0],Experiences:[2,1]}};
 function visit(file){
   if(['FR','EN'].includes(file)){window.open(pdf(file),'_blank','noopener');return}
   const [id,index]=Array.isArray(file)?file:[file];
   openApp(id);
   if(index!==undefined){
     const el=find('#ts-app-'+id+' .paper');
     const d=el.querySelectorAll('details')[index];d.open=true;
     fit(el.parentNode);el.scrollTop+=d.getBoundingClientRect().top-el.getBoundingClientRect().top-10;
   }
 }
 const locationName=f=>'C:\\Bureau'+(f==='Bureau'?'':'\\'+f);
 function explorer(el){
   let history=['Bureau'],at=0;
   function go(folder){history=history.slice(0,at+1);history.push(folder);at++;render()}
   function render(){
     const folder=history[at];
     el.innerHTML='<div class="xpnav"><button aria-label="Précédent">←</button><button aria-label="Suivant">→</button><button aria-label="Dossier parent">↑</button><code>'+locationName(folder)+'</code></div><div class="files"></div>';
     const [back,next,up]=el.querySelectorAll('button');
     back.disabled=!at;next.disabled=at===history.length-1;up.disabled=folder==='Bureau';
     back.onclick=()=>{at--;render()};next.onclick=()=>{at++;render()};up.onclick=()=>go('Bureau');
     for(const [name,file] of Object.entries(folders[folder])){
       const dir=Object.hasOwn(folders,file);
       const b=document.createElement('button');
       b.innerHTML=icon(dir?1:Array.isArray(file)?2:typeof file==='string'?5:file)+name;
       b.onclick=()=>dir?go(file):visit(file);
       el.querySelector('.files').append(b);
     }
   }
   render();
 }
 function terminal(el,w){
   el.innerHTML='<div class="output" role="log"></div><form><span></span><input aria-label="Commande" autocomplete="off" spellcheck="false"></form>';
   const [out,form]=el.children,input=form.querySelector('input'),prompt=form.firstChild;
   let cwd='Bureau',history=[],at=0;
   const commands=['help','dir','cd','open','whoami','skills','projects','education','experience','contact','cv','github','cls','exit'];
   function print(line){out.append(document.createTextNode(line+'\n'))}
   print('Simon XP — Terminal du portfolio\nTapez help pour afficher les commandes.');
   function ready(){prompt.textContent=locationName(cwd)+'>';el.scrollTop=el.scrollHeight}
   ready();input.focus({preventScroll:true});
   const names=()=>Object.keys(folders[cwd]);
   input.onkeydown=e=>{
     if(e.key==='ArrowUp'||e.key==='ArrowDown'){
       e.preventDefault();at=Math.max(0,Math.min(history.length,at+(e.key==='ArrowUp'?-1:1)));input.value=history[at]||'';
     }
     if(e.key==='Tab'&&!e.shiftKey&&input.value){
       const parts=input.value.split(' '),prefix=parts.pop();
       const matches=(parts.length?names():commands).filter(v=>v.toLowerCase().startsWith(prefix.toLowerCase()));
       if(matches.length===1){e.preventDefault();input.value=[...parts,matches[0]].join(' ')}
     }
   };
   form.onsubmit=e=>{
     e.preventDefault();const raw=input.value.trim();input.value='';if(!raw)return;
     history.push(raw);at=history.length;print(prompt.textContent+raw);
     const [cmd,arg='']=raw.toLowerCase().split(/\s+/);
     const file=folders[cwd][names().find(n=>n.toLowerCase()===arg)];
     switch(cmd){
       case 'help':print('dir · lister les fichiers\ncd Dossier · entrer | cd .. · remonter\nopen Nom · ouvrir un élément\nwhoami · skills · projects · education\nexperience · contact · cv [fr/en] · github\ncls · effacer | exit · fermer');break;
       case 'dir':print(names().join('   '));break;
       case 'cd':case 'open':
         if(arg==='..'||arg==='/')cwd='Bureau';
         else if(Object.hasOwn(folders,file))cwd=file;
         else if(cmd==='open'&&file!==undefined)visit(file);
         else print('Élément introuvable. Tapez dir.');break;
       case 'whoami':print('Simon Thomas · ENSEEIHT · Toulouse');break;
       case 'skills':print('Python, Java, C, OCaml, Ada, SQL · Notions de Rust');break;
       case 'projects':visit(1);break;
       case 'education':visit([2,0]);break;
       case 'experience':visit([2,1]);break;
       case 'contact':visit(3);break;
       case 'github':window.open(github,'_blank','noopener');break;
       case 'cv':visit(['fr','en'].includes(arg)?arg.toUpperCase():5);break;
       case 'cls':out.replaceChildren();break;
       case 'exit':hide(w,true);return;
       default:print('Commande inconnue. Tapez help.');
     }
     ready();
   };
 }

 function openApp(i){
   prefs.recent=[i,...prefs.recent.filter(n=>n!==i)].slice(0,3);persist();buildMenu();

   const id='ts-app-'+i;
   if(windows.has(id)){const v=windows.get(id);focus(v);if(!v.classList.contains('full'))fit(v);if(i===7)v.querySelector('input').focus({preventScroll:true});return}
   const w=document.createElement('div');
   w.id=id;w.className='win';w.setAttribute('role','region');w.setAttribute('aria-label',apps[i]);
   w.innerHTML='<div class="title">'+icon(i)+'<b>'+apps[i]+'</b><button aria-label="Réduire">−</button><button aria-label="Agrandir">□</button><button aria-label="Fermer">×</button></div><div class="paper">'+contents[i]+'</div>';
   area.append(w);grips(w);
   const paper=w.querySelector('.paper');
   if(i===4)settings(paper);
   if(i===6)explorer(paper);
   if(i===7)terminal(paper,w);
   paper.addEventListener('toggle',()=>{if(!w.hidden&&!w.classList.contains('full'))fit(w)},true);
   const t=w.firstChild,[min,max,exit]=t.querySelectorAll('button');
   w.task=document.createElement('button');w.task.innerHTML=icon(i)+'<span>'+apps[i]+'</span>';w.task.title=apps[i];
   find('.tasks').append(w.task);
   const offset=(windows.size%5)*22;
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
   if(b?.dataset.color){prefs.background=b.dataset.color;apply()}
 });
 root.onkeydown=e=>{
   if(e.key==='Escape'){select([]);if(!menu.hidden)start.click()}
   if(e.key==='Enter'&&e.target.closest('.shortcuts')&&selected.size>1){
     e.preventDefault();selected.forEach(v=>openApp(+v.dataset.app));
   }
 };
 new ResizeObserver(()=>{arrange();dismiss();windows.forEach(w=>{if(!w.hidden&&!w.classList.contains('full'))fit(w)})}).observe(area);
 function tick(){find('time').textContent=new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}
 tick();const timer=setInterval(()=>root.isConnected?tick():clearInterval(timer),10000);
 welcome(prefs.boot,prefs.login);
})();
