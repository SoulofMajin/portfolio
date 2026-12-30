(() => {
 const base=new URL('../cv/',document.currentScript?.src || 'https://soulofmajin.github.io/portfolio/js/main.js');
 const prefs={theme:'Luna',background:'plaine',lang:"fr",recruiter:false,boot:true,recent:[]};
 try{Object.assign(prefs,JSON.parse(localStorage.getItem('tsXP2')))}catch{}
 function persist(){try{localStorage.setItem('tsXP2',JSON.stringify(prefs))}catch{}}
 mount(false);
 function mount(refresh){
 const en=prefs.lang==='en';
 const events=new AbortController();
 const listen=(type,fn,capture=false)=>document.addEventListener(type,fn,{capture,signal:events.signal});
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
 const apps=[(en?'My profile':'Mon profil'),(en?'Projects':'Mes projets'),(en?'Background':'Mon parcours'),'Contact',(en?'Display':'Affichage'),(en?'My CV':'Mon CV')];
 const link=(url,label)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+label+'</a>';
 const launch=i=>'<button data-app="'+i+'">'+icon(i)+apps[i]+'</button>';
 const pdf=lang=>new URL('CV_SimonT_2026_'+lang+'.pdf?v=2026e',base).href;
 const email='simon.thomas@etu.toulouse-inp.fr';
 const linkedin='https://www.linkedin.com/in/simon-thomas-8b5b74386';
 const panel=(name,body,expanded=false)=>'<details '+(expanded?'open':'')+'><summary>'+name+'</summary><div>'+body+'</div></details>';
 const favicon=document.createElement('link');
 favicon.rel='icon';
 favicon.href=new URL('../favicon.svg',base).href;
 document.head.append(favicon);
 const job=en?"I reviewed client expectations and clarified the requirements for a report. I helped design the software architecture and developed a helicopter fleet management application.":"J’ai analysé les attentes du client et clarifié les spécifications en vue de rédiger un rapport. J’ai contribué à l’architecture logicielle et développé une application de gestion de flotte d’hélicoptères.";
 const groups=[
   [en?'Programming':'Programmation', ['Python','C','OCaml','Java','SQL','Ada','Rust'].map((name,i)=>{
     const level=[3,3,3,2,2,1,1][i];
     return [name,(en?['Intermediate','Good','Advanced']:['Moyen','Bon','Très bon'])[level-1],level/3];
   })],
   [en?'Languages':'Langues',[[en?'English':'Anglais','B2',.75],[en?'Spanish':'Espagnol',en?'School level':'Scolaire',.5],[en?'Japanese':'Japonais',en?'Beginner':'Notions',.25]]]
 ];
 const tools=[[en?'Project management':'Gestion de projet','Odoo'],[en?'Version control':'Gestion de versions','Git Bash, GitHub'],[en?'Error monitoring':'Suivi des erreurs','Sentry'],['Infrastructure',en?'Docker, Virtualization':'Docker, Virtualisation'],[en?'Assisted development':'Développement assisté',en?'AI agent orchestration':'Pilotage d’agents IA']];
 const skills=groups.map(([title,rows])=>'<p><strong>'+title+'</strong></p>'+rows.map(([name,label,value])=>
   '<div style="display:flex;align-items:center;gap:6px;margin:6px 0">'+name+'<progress style="width:0;flex:1;accent-color:#00857d" aria-label="'+name+'" value="'+value+'" max="1"></progress>'+label+'</div>').join('')).join('')+
   tools.map(([title,name])=>'<p><strong>'+title+'</strong><br>'+name+'</p>').join('');
 const skillText=groups.flatMap(([,rows])=>rows.map(([name,label])=>name+' — '+label)).concat(tools.map(row=>row.join(' — '))).join('\n');
 const contents=[
 '<div class="intro">'+icon(0)+'<div><small>ENSEEIHT — TOULOUSE</small><h1>Simon Thomas</h1></div></div>'+
 (en?'<p>I study computer science and telecommunications at ENSEEIHT after preparatory studies on Réunion Island. I enjoy learning with a team and following software from design to delivery.</p>':'<p>J’étudie l’informatique et les télécommunications à l’ENSEEIHT, après une prépa scientifique à La Réunion. J’aime apprendre en équipe et comprendre comment un logiciel passe de la conception à la livraison.</p>')+
 '<div class="links">'+launch(1)+launch(2)+launch(5)+launch(3)+'</div>'+
 panel(en?'Skills and languages':'Compétences et langues',skills)+
 panel((en?'Interests and travel':'Loisirs et voyages'),(en?'I enjoy basketball, cooking and music.<p>I have travelled to Spain, Andorra, England, South Africa, Mauritius and Madagascar.</p>':'J’aime le basket-ball, la cuisine et la musique.<p>J’ai voyagé en Espagne, en Andorre, en Angleterre, en Afrique du Sud, à Maurice et à Madagascar.</p>')),
 (en?'<h2>Projects</h2>':'<h2>Mes projets</h2>')+
 panel('GridMind — Q-learning &amp; Deep Q-learning',
 (en?'<small>RECONSTRUCTION — PYTHON — PYTORCH</small><p>From finding a cake to competing for territory, I compare tabular Q-learning and a PyTorch DQN with five-ply minimax. Players can cross their own territory without scoring again. The duel ends only when every square is colored.</p>':'<small>PROJET RECONSTRUIT — PYTHON — PYTORCH</small><p>Du gâteau à trouver au duel de territoire, je compare le Q-learning tabulaire et un DQN PyTorch à un minimax qui anticipe cinq coups. Chaque joueur peut retraverser ses cases sans marquer de point. Le duel se termine uniquement quand toutes les cases sont coloriées.</p>')+
 link(new URL('../gridmind/',base).href,en?'Play the demo (FR)':'Jouer à GridMind')+' — '+link(github+'/GridMind','GitHub')+' — '+link(new URL('../gridmind/GridMind.zip',base).href,en?'Source code (ZIP)':'Code source (ZIP)'),true)+
 panel(en?'Berlekamp switching game':'Jeu de Berlekamp et codes correcteurs',
 (en?'<small>TIPE — OCAML — CODING THEORY</small><p>Each switch flips a row or column of lights. I used the covering radius of a binary code to study the hardest starting boards. On a 3 × 3 grid, optimal play leaves at most two lights on. An independent check covers all 512 boards.</p>':'<small>TIPE — OCAML — THÉORIE DES CODES</small><p>Chaque interrupteur inverse une ligne ou une colonne d’ampoules. J’ai étudié les plateaux les plus difficiles grâce au rayon de recouvrement d’un code binaire. Sur une grille 3 × 3, on peut toujours ramener le nombre d’ampoules allumées à deux ou moins. Un test indépendant vérifie les 512 configurations.</p>')+
 link(github+'/Berlekamp',en?'Code and tests':'Code et tests')+' — '+link('https://raw.githubusercontent.com/SoulofMajin/Berlekamp/main/presentation.pdf',en?'Slides (French PDF)':'Diaporama PDF'),true)+
 panel(en?'Procedural landscapes and animal simulation':'Génération procédurale et simulation animale',
 en?'<small>TEAM PROJECT — JAVA — SWING — PRIVATE REPOSITORY</small><p>Our team built a terrain generator with two ways to divide a map into biomes, Voronoi regions and flood fill. The simulation tracks animal populations as individuals move, feed and reproduce. I contributed to the 2D animal prototype.</p>':'<small>PROJET COLLECTIF — JAVA — SWING — DÉPÔT PRIVÉ</small><p>Notre équipe a développé un générateur de paysages. On peut comparer deux méthodes de découpage en biomes, les diagrammes de Voronoï et le remplissage par propagation. J’ai contribué au prototype 2D avec animaux. La simulation permet de suivre les effectifs par espèce au fil des déplacements, des repas et des naissances.</p>',true)+
 panel((en?'XP desktop — This portfolio':'Bureau XP — Ce portfolio'),(en?'I built this portfolio as an early 2000s desktop. You can move and resize windows, and your browser remembers where you leave shortcuts.<p>HTML — CSS — JavaScript, Odoo, GitHub Pages</p>':'J’ai organisé mon portfolio comme un bureau des années 2000. Les fenêtres se déplacent et se redimensionnent. Le navigateur mémorise la position des raccourcis.<p>HTML — CSS — JavaScript, Odoo, GitHub Pages</p>')+link(github+'/portfolio/tree/test-odoo',(en?'View source code':'Voir le code source')),true)+
 panel(en?'Helicopter fleet management':'Gestion d’une flotte d’hélicoptères','<small>'+(en?'INTERNSHIP — JUNE – JULY 2026':'STAGE — JUIN – JUILLET 2026')+'</small><p>'+job+'</p>',true)+
 panel((en?'Physical modelling':'Modélisation physique'),(en?'<small>JULY 2025 — VOLUNTEERING</small><p>I translated a physics problem involving helicopter models into a form that could be solved computationally.</p>':'<small>JUILLET 2025 — BÉNÉVOLAT</small><p>À partir d’un problème physique lié à des modèles d’hélicoptères, j’ai reformulé la question pour pouvoir la résoudre par le calcul informatique.</p>')),
 (en?'<h2>Background</h2>':'<h2>Mon parcours</h2>')+
 panel((en?'Education':'Formation'),(en?'<strong>2025–2027 — ENSEEIHT, Toulouse</strong><br>First and second years of the engineering programme in computer science and telecommunications.<p><strong>2022–2025 — Lycée Leconte de Lisle</strong><br>MP2I and MPI preparatory classes on Réunion Island.</p><strong>2022 — Lycée Marguerite Jauzelon</strong><br>French baccalaureate in mathematics and computer science on Réunion Island (formerly Lycée Bellepierre).':'<strong>2025–2027 — ENSEEIHT, Toulouse</strong><br>1re et 2e années du cycle ingénieur en informatique et télécommunications.<p><strong>2022–2025 — Lycée Leconte de Lisle</strong><br>Classes préparatoires MP2I et MPI à La Réunion.</p><strong>2022 — Lycée Marguerite Jauzelon</strong><br>Baccalauréat général, spécialités mathématiques et numérique et sciences informatiques, à La Réunion (ancien lycée Bellepierre).'),true)+
 panel(en?'Experience':'Expériences','<strong>'+(en?'June – July 2026 — Software development internship':'Juin – juillet 2026 — Stage en développement logiciel')+'</strong><p>'+job+'</p>'+(en?'<strong>July 2025 — Volunteer modelling assistant</strong><p>I modelled a physics problem involving helicopters for numerical analysis.</p>':'<strong>Juillet 2025 — Assistant en modélisation bénévole</strong><p>J’ai reformulé un problème physique lié aux hélicoptères pour le résoudre par le calcul numérique.</p>'),true)+
 panel(en?'Personal and team projects':'Projets personnels et collectifs','<p>GridMind — Berlekamp — '+(en?'Animal simulation — XP desktop':'Simulation animale — Bureau XP')+'</p>',true),
 '<h2>Contact</h2><p>Simon Thomas — ENSEEIHT, Toulouse</p><p><a href="mailto:'+email+'">'+email+'</a></p><p>'+link(linkedin,'LinkedIn — Simon Thomas')+'</p><p>'+link(github,'GitHub — Simon Thomas')+'</p>'+launch(5),
 (en?'<h2>Wallpaper</h2><p><button data-color="plaine">Green hills</button></p>':'<h2>Fond d’écran</h2><p><button data-color="plaine">Colline verdoyante</button></p>')+[(en?'Teal':'Sarcelle'),(en?'Navy':'Bleu marine'),(en?'Plum':'Prune'),(en?'Slate':'Ardoise')].map((s,i)=>'<button data-color="'+['#008080','#153769','#64395b','#38465b'][i]+'">'+s+'</button>').join(' '),
 (en?'<h2>My CV</h2><p>Simon Thomas — Engineering student</p>':'<h2>Mon CV</h2><p>Simon Thomas — Élève ingénieur</p>')+['FR','EN'].map(lang=>'<div class="pdfrow">'+icon(5)+'<div><strong>'+(lang==='FR'?'Français':'English')+'</strong><br>'+link(pdf(lang),(en?'Open PDF':'Ouvrir le PDF'))+' — <a href="'+pdf(lang)+(en?'" download>Download</a></div></div>':'" download>Télécharger</a></div></div>')).join('')
 ];
 paths.push(paths[1]+'<circle cx="15" cy="13" r="5" fill="#bcefff" stroke-width="2"/><path d="M18 17l5 6" stroke-width="3"/>','<path fill="#101010" d="M1 3h22v18H1z"/><path stroke="white" d="M2 5h20M5 10l4 3-4 3m6 0h6"/>');
 apps.push((en?'Explorer':'Explorateur'),'Terminal');contents.push('','');
 root.lang=en?'en':'fr';
 paths.push('<path fill="#d2e7fa" d="M4 5h16l-2 17H6z"/><path fill="#fff" d="M3 3h18v3H3z"/><path stroke="#168545" stroke-width="2" d="M9 12l3-4 4 7H8l1-2"/>');
 apps.push(en?'Recycle Bin':'Corbeille');
 contents.push('<div class="missing"><strong>×</strong><h2>'+(en?'ERROR 404':'ERREUR 404')+'</h2><p>'+(en?'File not found. Even the bin is empty.':'Fichier introuvable. Même la corbeille est vide.')+'</p><button>OK</button></div>');
 // Keep app IDs stable for saved shortcuts and the recent apps menu.
 const pppTitle='PPP Career Project';
 const pppURL=file=>new URL('../ppp/'+file,base).href;
 const docLink=(file,label)=>link(pppURL(file),label);
 const folderTitle=en?'Software engineering in healthcare':'Ingénierie logicielle en santé';
 const pppBody='<p><strong>'+folderTitle+'</strong><br>'+
   (en?'I want to work on hospital software, then explore AI in medical imaging. Documents are in French unless marked EN.':'Je souhaite développer des logiciels hospitaliers, puis explorer les usages de l’IA en imagerie médicale.')+'</p>'+
   '<p>'+docLink('soutenance.pptx',en?'Presentation (PowerPoint)':'Soutenance (PowerPoint)')+' / '+docLink('soutenance.pdf',en?'Read the 7 slides (PDF)':'Lire les 7 diapositives (PDF)')+'</p>'+
   panel(en?'Internship and career research':'Stage et enquête métier',
     docLink('bilan-stage.pdf',en?'Internship review, summer 2026':'Bilan de stage, été 2026')+'<p>'+docLink('metiers.pdf',en?'Three roles and six sources':'Trois métiers et six sources')+'</p>'+
     (en?'Toulouse and Réunion Island. My conversations with professionals remain private.':'Toulouse et La Réunion. Je garde mes échanges avec les professionnels confidentiels.'),true)+
   panel(en?'CVs and sample applications':'CV et exemples de candidatures',
     link(pdf('FR'),'CV français')+' / '+link(pdf('EN'),'English CV')+
     '<p><b>Numih France, Toulouse</b><br>'+(en?'Speculative internship application':'Candidature spontanée en stage')+'<br>'+docLink('lettre-numih.pdf','Lettre FR')+' / '+docLink('letter-numih.pdf','Cover letter EN')+'</p>'+
     '<p><b>GCS TESIS, Le Port</b><br>'+docLink('lettre-tesis.pdf',en?'Internship proposal based on the AI expert vacancy':'Proposition de stage inspirée de l’offre d’expert IA')+'</p>',true)+
   panel(en?'International mobility':'Mobilité internationale',
     docLink('mobilite.pdf',en?'Study plan and three preferences':'Projet de mobilité et trois vœux')+
     '<p>'+(en?'Taiwan and Thailand. Decisions expected in late January or early February 2027.':'Taïwan et Thaïlande. Réponses attendues fin janvier ou début février 2027.')+'</p>',true);
 paths.push(paths[1]+'<path fill="#2063af" d="M10 13h11v8H10z"/><path stroke="white" fill="none" stroke-width="1.2" d="M13 20v-5h3a1.4 1.4 0 0 1 0 3h-3"/>');
 apps.push(pppTitle);
 contents.push('<h2>'+pppTitle+'</h2>'+pppBody);
 root.className='ts98';
 root.innerHTML='<div class="area"><div class="shortcuts">'+apps.map((_,i)=>launch(i)).join('')+'</div></div><div class="launch" hidden>'+apps.map((_,i)=>launch(i)).join('')+'</div><div class="bar"><button class="start" aria-expanded="false">'+icon(0)+(en?'start</button><div class="tasks"></div><time></time></div>':'démarrer</button><div class="tasks"></div><time></time></div>');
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
     if(i===8&&!pos&&area.clientWidth>500){fit(b,area.clientWidth-112,area.clientHeight-100);return}
     fit(b,pos?pos[0]*(area.clientWidth-b.offsetWidth):4+106*Math.floor((i===9?8:i===8?9:i)/rows),
           pos?pos[1]*(area.clientHeight-b.offsetHeight):8+step*((i===9?8:i===8?9:i)%rows));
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
 listen('pointerdown',e=>{if(!popup.contains(e.target))dismiss()},true);
 listen('keydown',e=>{if(e.key==='Escape')dismiss()});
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
     if(selected.size>1&&(!shortcut||selected.has(shortcut)))option((en?"Open selection":"Ouvrir la sélection"),()=>selected.forEach(v=>openApp(+v.dataset.app)));
     if(shortcut)option((en?'Open — ':'Ouvrir — ')+apps[shortcut.dataset.app],()=>openApp(+shortcut.dataset.app));
     option((en?'Arrange icons':'Réorganiser les icônes'),()=>{positions={};save();arrange()});
     option((en?'Show desktop':'Afficher le bureau'),()=>windows.forEach(v=>hide(v)));
     option((en?'Display settings':'Propriétés d’affichage'),()=>openApp(4));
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
 function apply(){
   root.dataset.theme=prefs.theme;
   area.style.background=prefs.background==='plaine'?'':prefs.background;
   persist();
 }
 apply();
 const modeLabel=en?'Recruiter view':'Mode recruteur';
 contents[0]+='<p><button class="directView">'+modeLabel+'</button></p>';
 const languageLabel=en?'Language':'Langue';
 const language='<label>'+languageLabel+' <select class="language"><option value="fr">Français</option><option value="en">English</option></select></label>';
 function bindLanguage(el){
   const select=el.querySelector('.language');
   select.value=root.lang;
   select.onchange=()=>{
     prefs.lang=select.value;persist();
     observer.disconnect();events.abort();clearInterval(timer);
     const next=root.cloneNode(false);next.className='';root.replaceWith(next);
     mount(true);
   };
 }
 const resume=document.createElement('div');
 resume.className='resume';resume.hidden=true;root.append(resume);
 function showResume(enabled){
   prefs.recruiter=enabled;persist();
   menu.hidden=true;cal.hidden=true;dismiss();start.setAttribute('aria-expanded','false');
   area.inert=enabled;find('.bar').inert=enabled;
   resume.hidden=!enabled;
   if(!enabled){
     if(!windows.size)openApp(0);
     return;
   }
   const section=(i,title)=>'<section><h2>'+title+'</h2>'+contents[i].replace(/^<h2>.*?<\/h2>/,'')+'</section>';
   resume.innerHTML='<div class="sheet"><div class="toolbar"><button class="back">← '+(en?'XP desktop':'Bureau XP')+'</button>'+language+'</div>'+
     '<div class="identity"><small>ENSEEIHT — TOULOUSE</small><h1>Simon Thomas</h1><strong>'+(en?'Engineering student in computer science and telecommunications':'Élève ingénieur en informatique et télécommunications')+'</strong><p><a href="mailto:'+email+'">'+email+'</a> — '+link(linkedin,'LinkedIn')+' — '+link(github,'GitHub')+'</p>'+
     [en?'EN':'FR',en?'FR':'EN'].map(l=>'<a class="doc" target="_blank" rel="noopener" href="'+pdf(l)+'">CV '+l+' — PDF</a>').join('')+'</div>'+
     '<div class="summary">'+contents[0].slice(contents[0].indexOf('<p>'))+'</div>'+
     section(9,pppTitle)+section(2,apps[2])+section(1,apps[1])+'</div>';
   resume.querySelector('.links').remove();
   resume.querySelector('.directView').parentNode.remove();
   resume.querySelectorAll('details').forEach(d=>d.open=true);
   resume.querySelector('.back').onclick=()=>showResume(false);
   bindLanguage(resume);resume.scrollTop=0;
   resume.querySelector('.back').focus({preventScroll:true});
 }
 const avatar='<span class="avatar">ST</span>';
 function buildMenu(){
   const list=ids=>ids.map(launch).join('');
   menu.innerHTML='<div class="user">'+avatar+'Simon Thomas</div><div class="columns"><div>'+list([9,6,7,5])+(en?'<hr><strong>Recent</strong>':'<hr><strong>Récents</strong>')+list(prefs.recent.filter(n=>Number.isInteger(n)&&n>=0&&n<8))+
   (prefs.recent.length?'':(en?'<p>No recent apps</p>':'<p>Aucune ouverture</p>'))+'</div><div>'+list([0,1,2,3,4,8])+'</div></div><button class="session">'+modeLabel+'</button>';
   menu.querySelector('.session').onclick=()=>showResume(true);
 }
 buildMenu();
 function welcome(boot){
   cal.hidden=true;dismiss();start.setAttribute('aria-expanded','false');const screen=document.createElement('div');screen.className='welcome';
   root.append(screen);area.inert=true;find('.bar').inert=true;menu.hidden=true;
   let timer;
   function enter(){
     clearTimeout(timer);screen.remove();area.inert=false;find('.bar').inert=false;
     openApp(0);
   }
     if(!boot)return enter();
   screen.innerHTML=(en?'<div class="brand">Simon <em>xp</em><small>Portfolio edition</small></div><progress aria-label="Starting up"></progress><button>Skip</button>':'<div class="brand">Simon <em>xp</em><small>Édition portfolio</small></div><progress aria-label="Démarrage"></progress><button>Passer</button>');
   screen.querySelector('button').onclick=enter;
   timer=setTimeout(enter,matchMedia('(prefers-reduced-motion: reduce)').matches?100:1400);
 }
 function settings(el){
   el.insertAdjacentHTML('afterbegin',(en?'<h2>Appearance</h2><p><label>XP theme <select><option>Luna</option><option value="Argent">Silver</option><option>Olive</option></select></label></p>':'<h2>Apparence</h2><p><label>Thème XP <select><option>Luna</option><option value="Argent">Argent</option><option>Olive</option></select></label></p>'));
   const theme=el.querySelector('select');
   el.insertAdjacentHTML('afterbegin','<div class="controls">'+language+'<button class="recruit">'+modeLabel+'</button></div>');
   bindLanguage(el);el.querySelector('.recruit').onclick=()=>showResume(true);
   theme.value=prefs.theme;
   theme.onchange=()=>{prefs.theme=theme.value;apply()};
   for(const [key,label] of [['boot',(en?'Startup screen':'Écran de démarrage')],]){
     const row=document.createElement('p');row.innerHTML='<label><input type="checkbox"> '+label+'</label>';
     const input=row.querySelector('input');input.checked=prefs[key];input.onchange=()=>{prefs[key]=input.checked;persist()};el.append(row);
   }
 }
 const clock=find('time'),cal=document.createElement('div');cal.className='calendar';cal.hidden=true;root.append(cal);
 clock.tabIndex=0;clock.setAttribute('role','button');clock.setAttribute('aria-label',(en?'Calendar':'Calendrier'));
 let month;
 function calendar(){
   const today=new Date(),y=month.getFullYear(),m=month.getMonth();
   cal.innerHTML=(en?'<div><button aria-label="Previous month">‹</button><b>':'<div><button aria-label="Mois précédent">‹</button><b>')+month.toLocaleDateString((en?'en-GB':'fr-FR'),{month:'long',year:'numeric'})+(en?'</b><button aria-label="Next month">›</button></div><section></section><button>Today</button>':'</b><button aria-label="Mois suivant">›</button></div><section></section><button>Aujourd’hui</button>');
   const grid=cal.querySelector('section');
   grid.innerHTML=(en?'M T W T F S S':'L M M J V S D').split(' ').map(s=>'<b>'+s+'</b>').join('')+'<span></span>'.repeat((month.getDay()+6)%7);
   for(let i=1;i<=new Date(y,m+1,0).getDate();i++){
     const d=document.createElement('span');d.textContent=i;
     if(today.toDateString()===new Date(y,m,i).toDateString())d.className='today';
     grid.append(d);
   }
   cal.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{month=i===2?new Date(today.getFullYear(),today.getMonth(),1):new Date(y,m+(i?1:-1),1);calendar()});
 }
 clock.onclick=()=>{const d=new Date();month=new Date(d.getFullYear(),d.getMonth(),1);calendar();cal.hidden=!cal.hidden};
 clock.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();clock.click()}};
 listen('pointerdown',e=>{
   if(!cal.contains(e.target)&&!clock.contains(e.target))cal.hidden=true;
   if(!menu.contains(e.target)&&!start.contains(e.target)){menu.hidden=true;start.setAttribute('aria-expanded','false')}
 });
 listen('keydown',e=>{if(e.key==='Escape')cal.hidden=true});
 // Les deux applications parcourent uniquement les données du portfolio.
 const folders=en?{Desktop:{Documents:'Documents',Projects:'Projects',Background:'Background',Profile:0,Contact:3},
 Documents:{'CV_FR.pdf':'FR','CV_EN.pdf':'EN'},Projects:{GridMind:[1,0],Berlekamp:[1,1],Terrain:[1,2],Portfolio:[1,3],Fleet:[1,4],Modelling:[1,5]},
 Background:{Education:[2,0],Experience:[2,1]}}:{Bureau:{Documents:'Documents',Projets:'Projets',Parcours:'Parcours',Profil:0,Contact:3},
 Documents:{'CV_FR.pdf':'FR','CV_EN.pdf':'EN'},Projets:{GridMind:[1,0],Berlekamp:[1,1],Terrain:[1,2],Portfolio:[1,3],Flotte:[1,4],Modelisation:[1,5]},
 Parcours:{Formation:[2,0],Experiences:[2,1]}};
 folders[en?'Desktop':'Bureau'][pppTitle]=9;
 folders.Documents[pppTitle]=9;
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
 const home=en?'Desktop':'Bureau';
 const locationName=f=>'C:\\'+home+(f===home?'':'\\'+f);
 function explorer(el){
   let history=[home],at=0;
   function go(folder){history=history.slice(0,at+1);history.push(folder);at++;render()}
   function render(){
     const folder=history[at];
     el.innerHTML=(en?'<div class="xpnav"><button aria-label="Back">←</button><button aria-label="Forward">→</button><button aria-label="Up one level">↑</button><code>':'<div class="xpnav"><button aria-label="Précédent">←</button><button aria-label="Suivant">→</button><button aria-label="Dossier parent">↑</button><code>')+locationName(folder)+'</code></div><div class="files"></div>';
     const [back,next,up]=el.querySelectorAll('button');
     back.disabled=!at;next.disabled=at===history.length-1;up.disabled=folder===home;
     back.onclick=()=>{at--;render()};next.onclick=()=>{at++;render()};up.onclick=()=>go(home);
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
   el.innerHTML=(en?'<div class="output" role="log"></div><form><span></span><input aria-label="Command" autocomplete="off" spellcheck="false"></form>':'<div class="output" role="log"></div><form><span></span><input aria-label="Commande" autocomplete="off" spellcheck="false"></form>');
   const [out,form]=el.children,input=form.querySelector('input'),prompt=form.firstChild;
   let cwd=home,history=[],at=0;
   const commands=['help','dir','cd','open','whoami','skills','ppp','projects','gridmind','berlekamp','education','experience','contact','cv','github','cls','exit'];
   function print(line){out.append(document.createTextNode(line+'\n'))}
   print((en?'Simon XP — Portfolio terminal\nType help to list commands.':'Simon XP — Terminal du portfolio\nTapez help pour afficher les commandes.'));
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
       case 'help':print((en?'dir — list files\ncd Folder — enter | cd .. — go up\nopen Name — open an item\nwhoami — skills — ppp — projects — gridmind — berlekamp — education\nexperience — contact — cv [fr/en] — github\ncls — clear | exit — close':'dir — lister les fichiers\ncd Dossier — entrer | cd .. — remonter\nopen Nom — ouvrir un élément\nwhoami — skills — ppp — projects — gridmind — berlekamp — education\nexperience — contact — cv [fr/en] — github\ncls — effacer | exit — fermer'));break;
       case 'dir':print(names().join('   '));break;
       case 'cd':case 'open':
         if(arg==='..'||arg==='/')cwd=home;
         else if(Object.hasOwn(folders,file))cwd=file;
         else if(cmd==='open'&&file!==undefined)visit(file);
         else print((en?'Item not found. Type dir.':'Élément introuvable. Tapez dir.'));break;
       case 'whoami':print('Simon Thomas — ENSEEIHT — Toulouse');break;
       case 'skills':print(skillText);break;
       case 'gridmind':visit([1,0]);break;
       case 'berlekamp':visit([1,1]);break;
       case 'projects':visit(1);break;
       case 'education':visit([2,0]);break;
       case 'experience':visit([2,1]);break;
       case 'contact':visit(3);break;
       case 'ppp':openApp(9);break;
       case 'github':window.open(github,'_blank','noopener');break;
       case 'cv':visit(['fr','en'].includes(arg)?arg.toUpperCase():5);break;
       case 'cls':out.replaceChildren();break;
       case 'exit':hide(w,true);return;
       default:print((en?'Unknown command. Type help.':'Commande inconnue. Tapez help.'));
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
   w.innerHTML='<div class="title">'+icon(i)+'<b>'+apps[i]+(en?'</b><button aria-label="Minimise">−</button><button aria-label="Maximise">□</button><button aria-label="Close">×</button></div><div class="paper">':'</b><button aria-label="Réduire">−</button><button aria-label="Agrandir">□</button><button aria-label="Fermer">×</button></div><div class="paper">')+contents[i]+'</div>';
   area.append(w);grips(w);
   const paper=w.querySelector('.paper');
   if(i===0)paper.querySelector('.directView').onclick=()=>showResume(true);
   if(i===8)paper.querySelector('button').onclick=()=>hide(w,true);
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
   max.onclick=()=>{const full=w.classList.toggle('full');max.setAttribute('aria-label',full?(en?'Restore':'Restaurer'):(en?'Maximise':'Agrandir'));if(!full)fit(w)};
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
 const observer=new ResizeObserver(()=>{arrange();dismiss();windows.forEach(w=>{if(!w.hidden&&!w.classList.contains('full'))fit(w)})});observer.observe(area);
 function tick(){find('time').textContent=new Date().toLocaleTimeString((en?'en-GB':'fr-FR'),{hour:'2-digit',minute:'2-digit'})}
 tick();const timer=setInterval(()=>root.isConnected?tick():clearInterval(timer),10000);
 if(!refresh&&new URLSearchParams(location.search).get('ppp')==='1')openApp(9);
 else if(prefs.recruiter)showResume(true);
 else if(refresh)openApp(4);
 else welcome(prefs.boot);
 }
})();
