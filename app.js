const $ = s => document.querySelector(s);
const github = 'https://github.com/Vignesh-0319/';
const linkedin = 'https://www.linkedin.com/in/vignesh-bhargava2006/';
const projects = [
 {
  id:'forge',name:'Forge',category:'backend',label:'FULL STACK / TEAM MATCHING',
  tagline:'Find a hackathon team that needs your skills.',
  stack:['Next.js','TypeScript','Supabase','PostgreSQL','pgvector'],
  summary:'Forge helps students find teammates for hackathons and side projects. We built it as a team of two and reached 100+ registered users.',
  problem:'A team might list React, Python and Figma even if it already has two frontend developers. How can a student tell which skills the team still needs?',
  implementation:'I built tools for finding and applying to teams. My matching algorithm ranks potential teammates by the skills the team still needs, their experience and their availability.',
  learning:'I learned to recalculate matches as people join. Once a team has a frontend developer, a designer might be the best fit for its last spot.',
  status:'Our two-person team placed in the top 35 out of 1,200+ teams at CodeSprint 2026.',
  url:'https://github.com/gauravu82274927/Forge',live:'https://www.teamforge.page/'
 },
 {
  id:'swiftride',name:'SwiftRide',category:'backend',label:'FULL STACK / REAL-TIME SYSTEMS',
  tagline:'Book a ride and follow it in real time.',
  stack:['React','TanStack Start','Express','MongoDB','Socket.IO','JWT'],
  summary:'A full-stack ride-booking app with OTP sign-in, fare estimates, and real-time trip updates.',
  problem:'Bring route selection, fare estimates, and ride booking into a single passenger flow.',
  implementation:'Built the React and TanStack Start web app, Express APIs, MongoDB ride models and geospatial queries, and Socket.IO events. The interactive rainy homepage leads into the booking flow.',
  learning:'Working across persistent trip state and real-time events made the lifecycle of a ride as important as any individual endpoint.',
  status:'The artwork above is a portfolio illustration.',
  url:github+'Swift-Ride',live:'https://project-8did2.vercel.app/'
 },
 {
  id:'foody',name:'Foody',category:'ios',label:'IOS / CAMPUS MEAL DISCOVERY',
  tagline:'Find lunch near campus within your budget.',
  stack:['Swift','SwiftUI','Python','SQLite'],
  summary:'A native iOS prototype for finding meals near campus and comparing student feedback.',
  problem:'Help students find nearby meals within a budget and see what others paid and whether the food was filling.',
  implementation:'Built a SwiftUI app for choosing a campus, setting a per-person budget, and browsing meals. A Python API stores votes and dish discussions in SQLite.',
  learning:'Showing reported spend and whether a dish was filling alongside votes gives students more context for a lunch decision.',
  status:'Prototype. The demo uses sample restaurant listings and starter votes.',
  url:github+'Foody',demo:'https://www.youtube.com/shorts/b4obJeiXv-I'
 },
 {id:'plantnotes',name:'PlantNotes',category:'ios',label:'IOS / EVERYDAY UTILITIES',tagline:'A little care, every day.',stack:['Swift','SwiftUI','Observation'],summary:'A native plant-care app for keeping watering routines, favorites, and care notes together.',problem:'Make a small collection of plants easy to manage without turning plant care into another complicated task.',implementation:'Built views for adding plants, searching by name or room, editing watering intervals, and keeping care notes. A shared Observation store synchronizes the list, detail, and garden summary views.',learning:'Designed state changes so logging a watering resets the plant’s counter and immediately updates the garden summary.',status:'Native iOS project. The artwork is an interface recreation; see the demo for the app itself.',url:github+'PlantNotes',demo:'https://youtube.com/shorts/rJ5QC1g4a5w'},
 {id:'speakup',name:'SpeakUp',category:'ios',label:'IOS / AUDIO EXPERIENCE',tagline:'Make room for your voice.',stack:['SwiftUI','AVFoundation','SwiftData','Swift Charts'],summary:'A speaking-practice prototype with local audio recording, a live waveform, and progress exploration.',problem:'Create a welcoming practice flow from choosing a conversation scenario to speaking or typing a response.',implementation:'Used AVFoundation to record AAC audio locally and calculate root-mean-square amplitude from microphone buffers. Built a waveform and a Swift Charts dashboard backed by SwiftData.',learning:'Connected live audio buffers to a responsive UI while separating recording state from presentation.',status:'Prototype. Progress charts use sample confidence scores; automated speech evaluation is not claimed.',url:github+'SpeakUp'},
 {id:'ecobin',name:'EcoBin',category:'ios',label:'IOS / LOCATION & NETWORKING',tagline:'Small actions. Closer to home.',stack:['SwiftUI','MapKit','Core Location','URLSession'],summary:'A recycling-map prototype exploring nearby bins, category filters, and location-based check-ins.',problem:'Help people understand nearby recycling options and whether they are close enough to check in.',implementation:'Built a MapKit interface with sample bin locations and fill levels. Core Location updates eligibility within 25 meters. A protocol-based API client supports async/await, typed JSON decoding, HTTP errors, and multipart photo uploads.',learning:'Made permission, loading, and error states part of the experience instead of treating the happy path as the whole product.',status:'Prototype using sample map data. Network capabilities are implemented separately from the sample experience.',url:github+'EcoBin'},
 {id:'hookly',name:'Hookly',category:'design',label:'PRODUCT DESIGN / PROTOTYPE',tagline:'From an idea to an interface.',stack:['Figma','Interaction design','Prototyping'],summary:'An interactive product-design exploration for creating and managing social advertising.',problem:'Explore a clear journey from signing in to creating an ad and managing existing work.',implementation:'Designed and refined connected screens, navigation, profile preferences, and the ad-management experience, with attention to layout consistency and dark-mode readability.',learning:'Iterating across a complete flow revealed issues that isolated screens could not: navigation gaps, inconsistent alignment, and difficult-to-read states.',status:'Interactive design prototype, not a production advertising platform.',url:'https://www.figma.com/make/xjAyjaj0ShJAlOoV390fcW/Hookly-By-Vega-?p=f'}
];
const certs = [
 {id:'agentic-ai-fundamentals',title:'Agentic AI Fundamentals',issuer:'FutureSkills Prime',year:'2026',topic:'Agentic AI',file:'agentic-ai-fundamentals.pdf',image:'agentic-ai-fundamentals.jpg',initial:'FP',color:'#77b5e9',credential:'26041223329',note:'Certificate of Participation · Issued December 4, 2026.'},
 {id:'advanced-agentic-ai-systems',title:'Advanced Agentic AI Systems',issuer:'FutureSkills Prime',year:'2026',topic:'Agentic AI',file:'advanced-agentic-ai-systems.pdf',image:'advanced-agentic-ai-systems.jpg',initial:'FP',color:'#77b5e9',credential:'26041223751',note:'Certificate of Participation · Issued December 4, 2026.'},
 {id:'oracle-dev',title:'Oracle Cloud Infrastructure 2025 Certified Developer Professional',issuer:'Oracle',year:'2025',topic:'Cloud development',file:'Oracle_Developer.pdf',image:'oracle-developer.jpg',featured:true,initial:'O',color:'#e16f54',note:'Issued September 2, 2025 · Valid through September 2, 2027.'},
 {id:'oracle-devops',title:'Oracle Cloud Infrastructure 2025 Certified DevOps Professional',issuer:'Oracle',year:'2025',topic:'Cloud · DevOps',file:'Oracle_DevOps.pdf',image:'oracle-devops.jpg',featured:true,initial:'O',color:'#e16f54',note:'Issued September 2, 2025 · Valid through September 2, 2027.'},
 {id:'azure',title:'Azure Fundamentals',issuer:'Microsoft',year:'2024',topic:'Cloud fundamentals',initial:'M',color:'#64b4e1'},
 {id:'ibm',title:'Web Development Fundamentals',issuer:'IBM SkillsBuild',year:'2025',note:'Issued September 3, 2025.',url:'https://www.credly.com/badges/8a1ca762-1b2a-4450-99fc-65ee8b3cd8bd',topic:'Web development',initial:'IBM',color:'#7c9ef5'},
 {id:'dmi',title:'Social Media Marketing in Practice Specialization',issuer:'Digital Marketing Institute',year:'2025',topic:'Marketing · Social media',initial:'D',color:'#c19df3',credential:'CK7Z59T1CWLJ'},
 {id:'ml',title:'Machine Learning & Image Processing',issuer:'thingQbator / NASSCOM',year:'2026',topic:'Machine learning · Image processing',initial:'N',color:'#e5c96c'},
 {id:'orchestra',title:'Orchestra',issuer:'HackerRank',year:'2026',topic:'Technical learning',initial:'H',color:'#87cfa3'},
 {id:'python',title:'Basics of Python',issuer:'Infosys Springboard',year:'2026',topic:'Python · Programming',initial:'I',color:'#71b6de'},
 {id:'digital-finance',title:'Digital Transformation in Financial Services',issuer:'Copenhagen Business School',year:'2025',topic:'Finance · Digital transformation',initial:'C',color:'#a5b8d5',credential:'2GLZHCKPGNO6'},
 {id:'finance',title:'Finance for Everyone',issuer:'McMaster University',year:'2024',topic:'Finance',initial:'M',color:'#e7b579',credential:'1ZFB9SKVY1S9'},
 {id:'climate',title:'Natural Disaster and Climate Change Risk Assessment',issuer:'Inter-American Development Bank',year:'2024',topic:'Climate · Risk assessment',initial:'IDB',color:'#84c5bf',credential:'XWGXR3PAODJ6'}
];
function art(id){
 if(id==='foody'){
  return `<div class="project-art art-foody">
   <img src="assets/foody-budget.jpg" alt="Foody campus meal list filtered to a ₹150 lunch budget" width="482" height="900" loading="lazy">
   <img src="assets/foody-verdicts.jpg" alt="Foody dish page showing sample student votes and reported spend" width="482" height="900" loading="lazy">
  </div>`;
 }
 const label='<span class="preview-note">INTERFACE RECREATION</span>';
 const contents={
 forge:`<div class="forge-heading"><strong>Forge<span>.</span></strong><span>team-finder</span></div>
  <div class="forge-keys">
   <span><b>{ }</b>Frontend</span>
   <span><b>&gt;_</b>Backend</span>
   <span><svg viewBox="0 0 24 24"><path d="m3 3 15 4 3 8-6 6-8-3zM3 3l8 8m2 8 6-6"/><circle cx="12" cy="12" r="2"/></svg>Design</span>
   <span><svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/></svg>AI / ML</span>
  </div>`,
 swiftride:'<div class="map-pattern"></div><div class="map-park"></div><div class="map-route"></div><span class="map-pin start"></span><span class="map-pin end"></span><span class="map-car">↗</span><span class="project-art-label">SWIFTRIDE</span><div class="ride-card"><div class="ride-mark">SwiftRide <span>●</span></div><h3>Your next move.</h3><p class="ride-location">○ Campus → City centre</p><div class="ride-fare"><span>YOUR RIDE</span><b>Let’s go ↗</b></div></div>',
 plantnotes:'<div class="plant-blob"></div><div class="plant-word">Plant<br>Notes<span>ROOM TO GROW.</span></div><div class="phone"><div class="phone-time">9:41</div><div class="phone-title">My garden 🌱</div><div class="phone-sub">A little care goes a long way.</div><div class="plant-summary"><div><b>06</b>plants</div><div><b>02</b>need water</div></div><div class="plant-item"><span class="leaf-icon">☘</span><div>Monstera<small>Living room</small></div></div><div class="plant-item"><span class="leaf-icon">♧</span><div>Fiddle leaf fig<small>Bedroom</small></div></div><div class="plant-water">Watering, made simple.</div></div>',
 speakup:'<div class="speak-circle"></div><div class="speak-label">SpeakUp<small>YOUR VOICE. YOUR PACE.</small></div><div class="waveform">'+Array.from({length:30},(_,i)=>'<i style="--h:'+(14+Math.abs(Math.sin(i*2.1))*58)+'px;--d:'+i*.08+'s"></i>').join('')+'</div><span class="speak-button">●</span>',
 ecobin:'<div class="map-pattern"></div><div class="bin-info"><h3>EcoBin.</h3><p>A cleaner world starts nearby.</p></div><span class="bin-pin">♻</span><div class="bin-level"><span>PLASTIC & PAPER</span><i></i><small>Find your next small action ↗</small></div>',
 hookly:'<div class="hookly-word">Hookly<span>IDEAS THAT CONNECT.</span></div><div class="hookly-stack"><b>YOUR NEXT CAMPAIGN ↗</b><div class="hookly-photo"><p>Make<br>them look.</p><span>CREATE SOMETHING GREAT</span></div></div>'};
 return '<div class="project-art art-'+id+'" aria-hidden="true">'+contents[id]+label+'</div>';
}
function renderProjects(filter='all'){
 $('#projects-grid').innerHTML=projects.filter(p=>filter==='all'||p.category===filter).map((p,i)=>`<article class="project-card ${['forge','swiftride','foody'].includes(p.id)||(filter==='all'&&p.id==='plantnotes')?'featured':''}"><a href="#projects/${p.id}" class="project-open" aria-label="Explore ${p.name} case study">${art(p.id)}<div class="project-info"><div><p class="project-category">${p.label}</p><h2>${p.name}<span>↗</span></h2><p>${p.tagline}</p></div><span class="project-index">0${projects.indexOf(p)+1}</span></div></a></article>`).join('');
}
document.querySelectorAll('[data-project-filter]').forEach(button => {
 button.addEventListener('click', () => {
  if (button.getAttribute('aria-pressed') === 'true') return;
  document.querySelectorAll('[data-project-filter]').forEach(filter => {
   filter.classList.toggle('active', filter === button);
   filter.setAttribute('aria-pressed', String(filter === button));
  });
  renderProjects(button.dataset.projectFilter);
  window.portfolioMotion.revealCards($('#projects-view'));
 });
});
renderProjects();
$('[data-project-filter="all"] span').textContent=String(projects.length).padStart(2,'0');
$('#featured-certificates').innerHTML=certs.filter(c=>c.featured).map(c=>`<article class="featured-cert"><span class="oracle-word">ORACLE</span><span class="cert-ghost" aria-hidden="true">O</span><p class="mono">CERTIFIED PROFESSIONAL / ${c.year}</p><h2>${c.id==='oracle-dev'?'Cloud Developer':'Cloud DevOps'}<br><span>Professional.</span></h2><p>Oracle Cloud Infrastructure</p><button data-cert="${c.id}">View credential <span>↗</span></button></article>`).join('');
for(const issuer of [...new Set(certs.map(c=>c.issuer))].sort()){$('#certificate-issuer').add(new Option(issuer,issuer))}
function renderCerts(){let q=$('#certificate-search').value.toLowerCase().trim(),issuer=$('#certificate-issuer').value;let list=certs.filter(c=>(issuer==='all'||c.issuer===issuer)&&[c.title,c.issuer,c.topic,c.year].join(' ').toLowerCase().includes(q));$('#certificate-count').textContent=`${String(list.length).padStart(2,'0')} CREDENTIALS`;$('#cert-empty').hidden=!!list.length;$('#certificate-list').innerHTML=list.map(c=>`<button class="certificate-row" data-cert="${c.id}"><span class="issuer-icon" style="--color:${c.color}">${c.initial}</span><span><strong>${c.title}</strong><small>${c.issuer} <span>·</span> ${c.year} <span>·</span> ${c.topic}</small></span><span class="row-arrow">↗</span></button>`).join('')}
$('#certificate-search').addEventListener('input',renderCerts);$('#certificate-issuer').addEventListener('change',renderCerts);renderCerts();
let opener=null;
function showDialog(dialog){opener=document.activeElement;if(!dialog.open)dialog.showModal();document.body.style.overflow='hidden';dialog.scrollTop=0}
function closeDialog(dialog){dialog.close();document.body.style.overflow='';opener?.focus()}
document.addEventListener('click',e=>{const c=e.target.closest('[data-cert]');if(c){const item=certs.find(x=>x.id===c.dataset.cert);$('#credential-content').innerHTML=`${item.image?`<img class="credential-preview" src="assets/${item.image}" alt="${item.title} certificate" loading="lazy">`:""}<span class="issuer-icon" style="--color:${item.color}">${item.initial}</span><p class="eyebrow">${item.issuer} / ${item.year}</p><h2 id="credential-title">${item.title}</h2><p>${item.topic}</p>${item.note?`<p class="credential-note">${item.note}</p>`:''}${item.credential?`<p class="credential-note">Credential ID: ${item.credential}</p>`:''}<div class="case-links">${item.file?`<a class="button" href="assets/${item.file}" target="_blank" rel="noopener">Open certificate PDF ↗</a>`:item.url?`<a class="button" href="${item.url}" target="_blank" rel="noopener">View badge on Credly ↗</a>`:`<a class="button outline" href="${linkedin}details/certifications/" target="_blank" rel="noopener">View LinkedIn credentials ↗</a>`}</div>${!item.file&&!item.url?'<p class="case-note">Listed in my learning archive. A certificate file is not hosted here.</p>':''}`;showDialog($('#credential-dialog'))}if(e.target.closest('[data-close-dialog]')){const d=e.target.closest('dialog');if(d.id==='case-dialog')location.hash='projects';else closeDialog(d)}});
document.querySelectorAll('dialog').forEach(d=>{d.addEventListener('cancel',e=>{if(d.id==='case-dialog'){e.preventDefault();location.hash='projects'}else document.body.style.overflow=''});d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){if(d.id==='case-dialog')location.hash='projects';else closeDialog(d)}}})});
let currentRoute='';
function route() {
 const [raw,id]=location.hash.slice(1).split('/');
 const page=['projects','certificates','about','contact'].includes(raw)?raw:'home';
 if (currentRoute !== page) {
  const initial = !currentRoute;
  const view = $('#'+page+'-view');
  document.querySelectorAll('.view').forEach(panel => { panel.hidden = panel !== view; });
  document.body.classList.toggle('in-page', page !== 'home');
  document.body.dataset.page = page;
  document.querySelectorAll('.dock a').forEach(link => {
   const active = link.hash === '#'+page;
   link.classList.toggle('active', active);
   if (active) link.setAttribute('aria-current','page');
   else link.removeAttribute('aria-current');
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
  currentRoute = page;
  document.title = page === 'home'
   ? 'Vignesh Bhargava — iOS & Backend Developer'
   : page[0].toUpperCase()+page.slice(1)+' — Vignesh Bhargava';
  window.portfolioMotion.enter(view, { initial, flare: !id });
 }

 const p=page==='projects'&&projects.find(x=>x.id===id);if(p){$('#case-category').textContent=p.label;$('#case-content').innerHTML=`<div class="case-hero">${art(p.id)}</div><div class="case-body"><h2 id="case-title">${p.name}<span>↗</span></h2><p class="case-subtitle">${p.summary}</p><div class="case-stack">${p.stack.map(t=>'<span>'+t+'</span>').join('')}</div><div class="case-details"><div><h3>The idea</h3><p>${p.problem}</p></div><div><h3>What I built</h3><p>${p.implementation}</p></div><div><h3>What I learned</h3><p>${p.learning}</p></div></div><div class="case-links"><a class="button" href="${p.url}" target="_blank" rel="noopener">${p.category==='design'?'Open prototype':'Explore the code'} ↗</a>${p.live?`<a class="button outline" href="${p.live}" target="_blank" rel="noopener">Open live app</a>`:''}${p.demo?`<a class="button outline" href="${p.demo}" target="_blank" rel="noopener">Watch demo ↗</a>`:''}</div><p class="case-note">${p.status}</p></div>`;showDialog($('#case-dialog'))}else if($('#case-dialog').open)closeDialog($('#case-dialog'));if($('#credential-dialog').open)closeDialog($('#credential-dialog'));
}
window.addEventListener('hashchange',route);
document.addEventListener('keydown',e=>{if(e.key==='/'&&currentRoute==='certificates'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)&&!document.querySelector('dialog[open]')){e.preventDefault();$('#certificate-search').focus()}});
let toastTimer;function toast(t){$('#toast').textContent=t;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),2600)}
$('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('bhargava.vignesh@gmail.com');toast('Email address copied.')}catch{toast('Email: bhargava.vignesh@gmail.com')}});
function clock(){$('#local-time').textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())+' IST'}clock();setInterval(clock,30000);
const AudioContextType = window.AudioContext || window.webkitAudioContext;
let navigationAudio;

async function playNavigationSound() {
 if (!AudioContextType) return;
 try {
  navigationAudio ??= new AudioContextType();
  if (navigationAudio.state !== 'running') await navigationAudio.resume();

  const start = navigationAudio.currentTime;
  const end = start + .14;
  const oscillator = navigationAudio.createOscillator();
  const gain = navigationAudio.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(180, start);
  oscillator.frequency.exponentialRampToValueAtTime(108, end);
  gain.gain.setValueAtTime(.045, start);
  gain.gain.exponentialRampToValueAtTime(.0001, end);
  oscillator.connect(gain);
  gain.connect(navigationAudio.destination);
  oscillator.start(start);
  oscillator.stop(end);
 } catch {
  // Navigation still works when a browser or device denies audio.
 }
}

document.querySelector('.dock').addEventListener('click', event => {
 if (event.target.closest('a')) void playNavigationSound();
});

route();
