const select = (selector) => document.querySelector(selector);
const specimen = select('.specimen');
const layers = {
  interface: ['Interface', 'SwiftUI turns app state into something you can see, touch, and use.'],
  logic: ['App logic', 'Shared state keeps views in sync as a garden grows or a recording changes.'],
  systems: ['Backend', 'APIs, geospatial queries, and real-time events keep data moving beyond the device.'],
};

specimen.addEventListener('click', (event) => {
  const button = event.target.closest('[data-layer-choice]');
  if (!button) return;
  const layer = button.dataset.layerChoice;
  const [title, description] = layers[layer];
  specimen.dataset.layer = layer;
  select('#layer-title').textContent = title;
  select('#layer-description').textContent = description;
  specimen.querySelectorAll('button').forEach((choice) => {
    choice.setAttribute('aria-pressed', String(choice === button));
  });
});

const projectArtwork = {
  swiftride: '<div class="ride-flow"><b>Route</b><i>→</i><b>Estimate</b><i>→</i><b>Book</b><i>→</i><b>Track</b></div>',
  plantnotes: '<div class="phone-sample"><small>PLANTNOTES</small><strong>My garden</strong><span>Monstera · Water today</span><span>Fiddle leaf fig · 3 days</span></div>',
  speakup: '<div class="audio-sample">' + Array.from({ length: 26 }, (_, i) => '<i style="--volume:' + (8 + Math.abs(Math.sin(i * 1.37) * Math.sin(i * .19)) * 72).toFixed(1) + '%"></i>').join('') + '</div>',
  ecobin: '<div class="map-sample"><b>01</b><b>02</b><b>03</b></div>',
  hookly: '<div class="editor-sample"><small>HOOKLY</small><strong>Ad editor</strong><div class="editor-track"><i></i><i></i><i></i></div></div>',
};

function artwork(project) {
  return `<div class="project-art art-${project.id}" aria-hidden="true">${projectArtwork[project.id]}</div>`;
}

const projectGrid = select('#work-grid');
projectGrid.innerHTML = projects.map((project) => `
  <article class="project" data-category="${project.category}">
    <a class="project-link" href="#projects/${project.id}">
      ${artwork(project)}
      <div class="project-top">
        <div><h3>${project.name}</h3><p class="meta project-type">${project.label}</p></div>
        <span class="project-cta" aria-hidden="true">Case study</span>
      </div>
      <p class="project-summary">${project.summary}</p>
    </a>
  </article>`).join('');

const filters = select('.filters');
function filterProjects(category) {
  filters.querySelectorAll('button').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  });
  const cards = [...projectGrid.children];
  cards.forEach((card) => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
  });
  const count = cards.filter((card) => !card.hidden).length;
  select('#project-count').textContent = `${count} of ${cards.length} projects`;
}
filterProjects('all');
filters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (button) filterProjects(button.dataset.filter);
});

const list = select('#cert-list');
const search = select('#cert-search');
const issuer = select('#cert-issuer');
[...new Set(certs.map((certificate) => certificate.issuer))].sort().forEach((name) => {
  issuer.add(new Option(name, name));
});

function showCredentials() {
  const term = search.value.trim().toLowerCase();
  const matching = certs.filter((certificate) => {
    const text = `${certificate.title} ${certificate.issuer} ${certificate.topic}`.toLowerCase();
    return (issuer.value === 'all' || issuer.value === certificate.issuer) && text.includes(term);
  });
  list.innerHTML = matching.map((certificate) => `
    <li><button type="button" data-credential="${certificate.id}">
      <span><strong>${certificate.title}</strong><small>${certificate.issuer} · ${certificate.year}</small></span>
      <span aria-hidden="true">View</span>
    </button></li>`).join('');
  select('#cert-count').textContent = matching.length
    ? `${matching.length} of ${certs.length} credentials`
    : 'No matching credentials. Try a different title or issuer.';
}
search.addEventListener('input', showCredentials);
issuer.addEventListener('change', showCredentials);
select('#cert-controls').addEventListener('submit', (event) => event.preventDefault());
showCredentials();

const detail = select('#detail');
const detailLabel = select('#detail-label');
const detailBody = select('#detail-body');
let activeProject = null;
let returnFocus = null;

function showDetail(label, content) {
  detailLabel.textContent = label;
  detailBody.innerHTML = `<div class="detail-content">${content}</div>`;
  if (!detail.open) {
    returnFocus = document.activeElement;
    detail.showModal();
  }
  detail.scrollTop = 0;
}

function syncProject() {
  const project = projects.find(({ id }) => location.hash === `#projects/${id}`);
  if (!project) {
    if (detail.open && activeProject) {
      activeProject = null;
      detail.close();
    }
    return;
  }
  activeProject = project.id;
  showDetail(project.label, `
    <h2 id="detail-title">${project.name}<span>.</span></h2>
    <p>${project.summary}</p>
    ${artwork(project)}
    <p class="meta">${project.stack.join(' / ')}</p>
    <section><h3>The idea</h3><p>${project.problem}</p></section>
    <section><h3>What I built</h3><p>${project.implementation}</p></section>
    <section><h3>What I learned</h3><p>${project.learning}</p></section>
    <p class="annotation">${project.status}</p>
    <a class="pill" href="${project.url}" target="_blank" rel="noopener">${project.category === 'design' ? 'Open prototype' : 'Explore the code'}</a>
    ${project.demo ? `<a class="pill" href="${project.demo}" target="_blank" rel="noopener">Watch the app demo</a>` : ''}
  `);
}
window.addEventListener('hashchange', syncProject);
syncProject();

list.addEventListener('click', (event) => {
  const button = event.target.closest('[data-credential]');
  if (!button) return;
  const c = certs.find(({ id }) => id === button.dataset.credential);
  showDetail(`${c.issuer} / ${c.year}`, `
    <h2 id="detail-title">${c.title}</h2><p>${c.topic}</p>
    ${c.image ? `<img class="credential-image" src="assets/${c.image}" alt="">` : ''}
    ${c.note ? `<p>${c.note}</p>` : ''}
    ${c.credential ? `<p>Credential ID ${c.credential}</p>` : ''}
    <a class="pill" href="${c.file ? 'assets/' + c.file : linkedin + 'details/certifications/'}" target="_blank" rel="noopener">
      ${c.file ? 'Open certificate PDF' : 'View LinkedIn credentials'}
    </a>
  `);
});

detail.addEventListener('close', () => {
  if (activeProject) {
    history.replaceState(null, '', '#projects');
    activeProject = null;
  }
  if (returnFocus instanceof HTMLElement && returnFocus !== document.body && returnFocus.getClientRects().length) {
    returnFocus.focus({ preventScroll: true });
  }
});

const copyButton = select('#copy-email');
let copyReset;
copyButton.addEventListener('click', async () => {
  const status = select('#copy-status');
  try {
    await navigator.clipboard.writeText(select('.email').textContent);
    copyButton.textContent = 'Copied';
    status.textContent = 'Email address copied.';
  } catch {
    copyButton.textContent = 'Select email';
    status.textContent = 'Copy is unavailable. The email address has been selected.';
    const range = document.createRange();
    range.selectNodeContents(select('.email'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }
  clearTimeout(copyReset);
  copyReset = setTimeout(() => { copyButton.textContent = 'Copy email'; }, 2500);
});
