const $ = s => document.querySelector(s);
const github = 'https://github.com/Vignesh-0319/';
const linkedin = 'https://www.linkedin.com/in/vignesh-bhargava2006/';
const projects = [
 {id:'swiftride',name:'SwiftRide',category:'backend',label:'BACKEND / REAL-TIME SYSTEMS',tagline:'The engine behind the ride.',stack:['Node.js','Express','MongoDB','Socket.IO','JWT'],summary:'A ride-booking backend connecting authentication, trip management, and real-time updates.',problem:'Bring the core stages of a ride into one API: sign in, find a route, estimate a fare, book a trip, and manage its lifecycle.',implementation:'Built Express routes for authentication and ride management, MongoDB models and geospatial queries, and Socket.IO event handling. JWT authentication and request validation protect the API boundary.',learning:'Working across persistent trip state and real-time events made the lifecycle of a ride as important as any individual endpoint.',status:'Backend project. The visual above is a portfolio illustration of the experience, not a deployed passenger app.',url:github+'SwiftRide'},
 {id:'plantnotes',name:'PlantNotes',category:'ios',label:'IOS / EVERYDAY UTILITIES',tagline:'A little care, every day.',stack:['Swift','SwiftUI','Observation'],summary:'A native plant-care app for keeping watering routines, favorites, and care notes together.',problem:'Make a small collection of plants easy to manage without turning plant care into another complicated task.',implementation:'Built views for adding plants, searching by name or room, editing watering intervals, and keeping care notes. A shared Observation store synchronizes the list, detail, and garden summary views.',learning:'Designed state changes so logging a watering resets the plant’s counter and immediately updates the garden summary.',status:'Native iOS project. The artwork is an interface recreation; see the demo for the app itself.',url:github+'PlantNotes',demo:'https://youtube.com/shorts/rJ5QC1g4a5w'},
 {id:'speakup',name:'SpeakUp',category:'ios',label:'IOS / AUDIO EXPERIENCE',tagline:'Make room for your voice.',stack:['SwiftUI','AVFoundation','SwiftData','Swift Charts'],summary:'A speaking-practice prototype with local audio recording, a live waveform, and progress exploration.',problem:'Create a welcoming practice flow from choosing a conversation scenario to speaking or typing a response.',implementation:'Used AVFoundation to record AAC audio locally and calculate root-mean-square amplitude from microphone buffers. Built a waveform and a Swift Charts dashboard backed by SwiftData.',learning:'Connected live audio buffers to a responsive UI while separating recording state from presentation.',status:'Prototype. Progress charts use sample confidence scores; automated speech evaluation is not claimed.',url:github+'SpeakUp'},
 {id:'ecobin',name:'EcoBin',category:'ios',label:'IOS / LOCATION & NETWORKING',tagline:'Small actions. Closer to home.',stack:['SwiftUI','MapKit','Core Location','URLSession'],summary:'A recycling-map prototype exploring nearby bins, category filters, and location-based check-ins.',problem:'Help people understand nearby recycling options and whether they are close enough to check in.',implementation:'Built a MapKit interface with sample bin locations and fill levels. Core Location updates eligibility within 25 meters. A protocol-based API client supports async/await, typed JSON decoding, HTTP errors, and multipart photo uploads.',learning:'Made permission, loading, and error states part of the experience instead of treating the happy path as the whole product.',status:'Prototype using sample map data. Network capabilities are implemented separately from the sample experience.',url:github+'EcoBin'},
 {id:'hookly',name:'Hookly',category:'design',label:'PRODUCT DESIGN / PROTOTYPE',tagline:'From an idea to an interface.',stack:['Figma','Interaction design','Prototyping'],summary:'An interactive product-design exploration for creating and managing social advertising.',problem:'Explore a clear journey from signing in to creating an ad and managing existing work.',implementation:'Designed and refined connected screens, navigation, profile preferences, and the ad-management experience, with attention to layout consistency and dark-mode readability.',learning:'Iterating across a complete flow revealed issues that isolated screens could not: navigation gaps, inconsistent alignment, and difficult-to-read states.',status:'Interactive design prototype, not a production advertising platform.',url:'https://www.figma.com/make/xjAyjaj0ShJAlOoV390fcW/Hookly-By-Vega-?p=f'}
];
const certs = [
 {id:'oracle-dev',title:'Oracle Cloud Infrastructure 2025 Certified Developer Professional',issuer:'Oracle',year:'2025',topic:'Cloud development',file:'Oracle_Developer.pdf',image:'oracle-developer.jpg',featured:true,initial:'O',color:'#e16f54',note:'Issued September 2, 2025 · Valid through September 2, 2027.'},
 {id:'oracle-devops',title:'Oracle Cloud Infrastructure 2025 Certified DevOps Professional',issuer:'Oracle',year:'2025',topic:'Cloud · DevOps',file:'Oracle_DevOps.pdf',image:'oracle-devops.jpg',featured:true,initial:'O',color:'#e16f54',note:'Issued September 2, 2025 · Valid through September 2, 2027.'},
 {id:'azure',title:'Azure Fundamentals',issuer:'Microsoft',year:'2024',topic:'Cloud fundamentals',initial:'M',color:'#64b4e1'},
 {id:'ibm',title:'Web Development Fundamentals',issuer:'IBM',year:'2024',topic:'Web development',initial:'IBM',color:'#7c9ef5'},
 {id:'dmi',title:'Social Media Marketing in Practice Specialization',issuer:'Digital Marketing Institute',year:'2025',topic:'Marketing · Social media',initial:'D',color:'#c19df3',credential:'CK7Z59T1CWLJ'},
 {id:'ml',title:'Machine Learning & Image Processing',issuer:'thingQbator / NASSCOM',year:'2026',topic:'Machine learning · Image processing',initial:'N',color:'#e5c96c'},
 {id:'orchestra',title:'Orchestra',issuer:'HackerRank',year:'2026',topic:'Technical learning',initial:'H',color:'#87cfa3'},
 {id:'python',title:'Basics of Python',issuer:'Infosys Springboard',year:'2026',topic:'Python · Programming',initial:'I',color:'#71b6de'},
 {id:'digital-finance',title:'Digital Transformation in Financial Services',issuer:'Copenhagen Business School',year:'2025',topic:'Finance · Digital transformation',initial:'C',color:'#a5b8d5',credential:'2GLZHCKPGNO6'},
 {id:'finance',title:'Finance for Everyone',issuer:'McMaster University',year:'2024',topic:'Finance',initial:'M',color:'#e7b579',credential:'1ZFB9SKVY1S9'},
 {id:'climate',title:'Natural Disaster and Climate Change Risk Assessment',issuer:'Inter-American Development Bank',year:'2024',topic:'Climate · Risk assessment',initial:'IDB',color:'#84c5bf',credential:'XWGXR3PAODJ6'}
];
function art(id){
 const label='<span class="preview-note">INTERFACE RECREATION</span>';
 const contents={
 swiftride:'<div class="map-pattern"></div><div class="map-park"></div><div class="map-route"></div><span class="map-pin start"></span><span class="map-pin end"></span><span class="map-car">↗</span><span class="project-art-label">SWIFTRIDE</span><div class="ride-card"><div class="ride-mark">SwiftRide <span>●</span></div><h3>Your next move.</h3><p class="ride-location">○ Campus → City centre</p><div class="ride-fare"><span>YOUR RIDE</span><b>Let’s go ↗</b></div></div>',
 plantnotes:'<div class="plant-blob"></div><div class="plant-word">Plant<br>Notes<span>ROOM TO GROW.</span></div><div class="phone"><div class="phone-time">9:41</div><div class="phone-title">My garden 🌱</div><div class="phone-sub">A little care goes a long way.</div><div class="plant-summary"><div><b>06</b>plants</div><div><b>02</b>need water</div></div><div class="plant-item"><span class="leaf-icon">☘</span><div>Monstera<small>Living room</small></div></div><div class="plant-item"><span class="leaf-icon">♧</span><div>Fiddle leaf fig<small>Bedroom</small></div></div><div class="plant-water">Watering, made simple.</div></div>',
 speakup:'<div class="speak-circle"></div><div class="speak-label">SpeakUp<small>YOUR VOICE. YOUR PACE.</small></div><div class="waveform">'+Array.from({length:30},(_,i)=>'<i style="--h:'+(14+Math.abs(Math.sin(i*2.1))*58)+'px;--d:'+i*.08+'s"></i>').join('')+'</div><span class="speak-button">●</span>',
 ecobin:'<div class="map-pattern"></div><div class="bin-info"><h3>EcoBin.</h3><p>A cleaner world starts nearby.</p></div><span class="bin-pin">♻</span><div class="bin-level"><span>PLASTIC & PAPER</span><i></i><small>Find your next small action ↗</small></div>',
 hookly:'<div class="hookly-word">Hookly<span>IDEAS THAT CONNECT.</span></div><div class="hookly-stack"><b>YOUR NEXT CAMPAIGN ↗</b><div class="hookly-photo"><p>Make<br>them look.</p><span>CREATE SOMETHING GREAT</span></div></div>'};
 return '<div class="project-art art-'+id+'" aria-hidden="true">'+contents[id]+label+'</div>';
}
function renderProjects(filter='all'){
 $('#projects-grid').innerHTML=projects.filter(p=>filter==='all'||p.category===filter).map((p,i)=>`<article class="project-card ${['swiftride','plantnotes'].includes(p.id)?'featured':''}"><a href="#projects/${p.id}" class="project-open" aria-label="Explore ${p.name} case study">${art(p.id)}<div class="project-info"><div><p class="project-category">${p.label}</p><h2>${p.name}<span>↗</span></h2><p>${p.tagline}</p></div><span class="project-index">0${projects.indexOf(p)+1}</span></div></a></article>`).join('');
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
$('#featured-certificates').innerHTML=certs.filter(c=>c.featured).map(c=>`<article class="featured-cert"><span class="oracle-word">ORACLE</span><span class="cert-ghost" aria-hidden="true">O</span><p class="mono">CERTIFIED PROFESSIONAL / ${c.year}</p><h2>${c.id==='oracle-dev'?'Cloud Developer':'Cloud DevOps'}<br><span>Professional.</span></h2><p>Oracle Cloud Infrastructure</p><button data-cert="${c.id}">View credential <span>↗</span></button></article>`).join('');
for(const issuer of [...new Set(certs.map(c=>c.issuer))].sort()){$('#certificate-issuer').add(new Option(issuer,issuer))}
function renderCerts(){let q=$('#certificate-search').value.toLowerCase().trim(),issuer=$('#certificate-issuer').value;let list=certs.filter(c=>(issuer==='all'||c.issuer===issuer)&&[c.title,c.issuer,c.topic,c.year].join(' ').toLowerCase().includes(q));$('#certificate-count').textContent=`${String(list.length).padStart(2,'0')} CREDENTIALS`;$('#cert-empty').hidden=!!list.length;$('#certificate-list').innerHTML=list.map(c=>`<button class="certificate-row" data-cert="${c.id}"><span class="issuer-icon" style="--color:${c.color}">${c.initial}</span><span><strong>${c.title}</strong><small>${c.issuer} <span>·</span> ${c.year} <span>·</span> ${c.topic}</small></span><span class="row-arrow">↗</span></button>`).join('')}
$('#certificate-search').addEventListener('input',renderCerts);$('#certificate-issuer').addEventListener('change',renderCerts);renderCerts();
let opener=null;
function showDialog(dialog){opener=document.activeElement;if(!dialog.open)dialog.showModal();document.body.style.overflow='hidden';dialog.scrollTop=0}
function closeDialog(dialog){dialog.close();document.body.style.overflow='';opener?.focus()}
document.addEventListener('click',e=>{const c=e.target.closest('[data-cert]');if(c){const item=certs.find(x=>x.id===c.dataset.cert);$('#credential-content').innerHTML=`${item.image?`<img class="credential-preview" src="assets/${item.image}" alt="${item.title} certificate" loading="lazy">`:""}<span class="issuer-icon" style="--color:${item.color}">${item.initial}</span><p class="eyebrow">${item.issuer} / ${item.year}</p><h2 id="credential-title">${item.title}</h2><p>${item.topic}</p>${item.note?`<p class="credential-note">${item.note}</p>`:''}${item.credential?`<p class="credential-note">Credential ID: ${item.credential}</p>`:''}<div class="case-links">${item.file?`<a class="button" href="assets/${item.file}" target="_blank" rel="noopener">Open certificate PDF ↗</a>`:`<a class="button outline" href="${linkedin}details/certifications/" target="_blank" rel="noopener">View LinkedIn credentials ↗</a>`}</div>${!item.file?'<p class="case-note">Listed in my learning archive. A certificate file is not hosted here.</p>':''}`;showDialog($('#credential-dialog'))}if(e.target.closest('[data-close-dialog]')){const d=e.target.closest('dialog');if(d.id==='case-dialog')location.hash='projects';else closeDialog(d)}});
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
  if (page !== 'home') stopIntro();
  window.portfolioMotion.enter(view, { initial, flare: !id });
 }

 const p=page==='projects'&&projects.find(x=>x.id===id);if(p){$('#case-category').textContent=p.label;$('#case-content').innerHTML=`<div class="case-hero">${art(p.id)}</div><div class="case-body"><h2 id="case-title">${p.name}<span>↗</span></h2><p class="case-subtitle">${p.summary}</p><div class="case-stack">${p.stack.map(t=>'<span>'+t+'</span>').join('')}</div><div class="case-details"><div><h3>The idea</h3><p>${p.problem}</p></div><div><h3>What I built</h3><p>${p.implementation}</p></div><div><h3>What I learned</h3><p>${p.learning}</p></div></div><div class="case-links"><a class="button" href="${p.url}" target="_blank" rel="noopener">${p.category==='design'?'Open prototype':'Explore the code'} ↗</a>${p.demo?`<a class="button outline" href="${p.demo}" target="_blank" rel="noopener">Watch demo ↗</a>`:''}</div><p class="case-note">${p.status}</p></div>`;showDialog($('#case-dialog'))}else if($('#case-dialog').open)closeDialog($('#case-dialog'));if($('#credential-dialog').open)closeDialog($('#credential-dialog'));
}
window.addEventListener('hashchange',route);
document.addEventListener('keydown',e=>{if(e.key==='/'&&currentRoute==='certificates'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)&&!document.querySelector('dialog[open]')){e.preventDefault();$('#certificate-search').focus()}});
let toastTimer;function toast(t){$('#toast').textContent=t;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),2600)}
$('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('bhargava.vignesh@gmail.com');toast('Email address copied.')}catch{toast('Email: bhargava.vignesh@gmail.com')}});
function clock(){$('#local-time').textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())+' IST'}clock();setInterval(clock,30000);
let audioContext,soundOn=false;function sound(freq=90,duration=.25){if(!soundOn)return;audioContext??=new(window.AudioContext||window.webkitAudioContext)();audioContext.resume();const o=audioContext.createOscillator(),g=audioContext.createGain();o.type='sine';o.frequency.setValueAtTime(freq,audioContext.currentTime);o.frequency.exponentialRampToValueAtTime(freq*.6,audioContext.currentTime+duration);g.gain.setValueAtTime(.045,audioContext.currentTime);g.gain.exponentialRampToValueAtTime(.0001,audioContext.currentTime+duration);o.connect(g);g.connect(audioContext.destination);o.start();o.stop(audioContext.currentTime+duration)}
$('#sound-toggle').addEventListener('click',()=>{soundOn=!soundOn;const film=$('#intro video');if(film)film.muted=!soundOn;$('#sound-toggle').setAttribute('aria-pressed',soundOn);$('#sound-label').textContent=soundOn?'Sound on':'Sound off';sound(230)});document.querySelector('.dock').addEventListener('click',()=>sound(180,.14));
let introCleanup, introTimer, autoIntro, introController;
const intro = $('#intro');

function stopIntro({ reveal = false } = {}) {
 const wasVisible = !intro.hidden;
 clearTimeout(autoIntro);
 clearTimeout(introTimer);
 introController?.abort();
 introController = null;
 introCleanup?.();
 introCleanup = null;
 intro.hidden = true;
 intro.classList.remove('name-visible','exiting');
 intro.setAttribute('aria-hidden','true');
 if (wasVisible && reveal && currentRoute === 'home') {
  window.portfolioMotion.enter($('#home-view'), { initial: false, flare: true });
 }
}

async function playIntro() {
 stopIntro();
 if (window.portfolioMotion.reduced.matches) {
  toast('Reduced motion is enabled. Enjoy the still scene.');
  return;
 }
 const controller = new AbortController();
 introController = controller;
 $('.intro-progress>span').style.width = '0%';
 intro.hidden = false;
 intro.setAttribute('aria-hidden','false');
 try {
  const cleanup = await window.playPortfolioIntro($('#intro-canvas'), {
   signal: controller.signal,
   soundEnabled: soundOn,
   progress: value => { $('.intro-progress>span').style.width = value * 100 + '%'; },
   impact: () => { sound(65,.5); intro.classList.add('name-visible'); },
   done: () => {
    intro.classList.add('exiting');
    window.portfolioMotion.enter($('#home-view'), { initial: false, flare: true });
    introTimer = setTimeout(stopIntro, 720);
   },
  });
  if (controller.signal.aborted) cleanup();
  else introCleanup = cleanup;
 } catch (error) {
  if (controller.signal.aborted) return;
  stopIntro({ reveal: true });
  console.warn('Cinematic unavailable; static experience active.', error);
 }
}

$('#replay-intro').addEventListener('click', playIntro);
$('#skip-intro').addEventListener('click', () => {
 stopIntro({ reveal: true });
 $('#replay-intro').focus();
});
document.addEventListener('keydown', event => {
 if (event.key === 'Escape' && !intro.hidden) stopIntro({ reveal: true });
});
window.portfolioMotion.reduced.addEventListener('change', event => {
 if (event.matches) stopIntro();
});
route();
try {
 if (currentRoute === 'home' && !sessionStorage.getItem('vb-drift-film-v1') && !window.portfolioMotion.reduced.matches) {
  sessionStorage.setItem('vb-drift-film-v1','1');
  autoIntro = setTimeout(playIntro, 500);
 }
} catch {}
