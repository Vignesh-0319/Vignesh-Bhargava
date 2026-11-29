window.portfolioMotion = (() => {
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const finePointer = matchMedia('(pointer: fine)');
 const world = document.querySelector('.world');
 const flare = document.querySelector('.page-flare');
 const canvas = document.querySelector('#atmosphere');
 const ctx = canvas.getContext('2d');
 const cardSelector = '.project-card, .featured-cert, .portrait-wrap, .achievement-grid article, .contact-links > a';
 const views = Array.from(document.querySelectorAll('.view'));
 let cardObserver, activeView;
 let particleFrame = 0, width = 0, height = 0, frameTime = 0;
 let cursor = null;
 let dust = [];

 // Preserve the original heading and its line structure for assistive technology.
 function prepareHeading(heading) {
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  const label = heading.cloneNode(true);
  label.querySelectorAll('br').forEach(line => line.replaceWith(' '));
  if (heading.id === 'hero-title') label.firstElementChild.after(' ');
  heading.setAttribute('aria-label', label.textContent.trim());
  let order = 0;

  for (const node of nodes) {
   const fragment = document.createDocumentFragment();
   for (const text of node.textContent.split(/(\s+)/)) {
    if (!text) continue;
    if (/^\s+$/.test(text)) {
     fragment.append(text);
     continue;
    }
    const word = document.createElement('span');
    word.className = 'motion-word';
    word.setAttribute('aria-hidden', 'true');
    for (const letter of text) {
     const glyph = document.createElement('span');
     glyph.className = 'motion-glyph';
     glyph.style.setProperty('--letter', order++);
     glyph.textContent = letter;
     word.append(glyph);
    }
    fragment.append(word);
   }
   node.replaceWith(fragment);
  }
 }

 views.forEach(view => prepareHeading(view.querySelector('h1')));

 if ('IntersectionObserver' in window) {
  cardObserver = new IntersectionObserver(entries => {
   let index = 0;
   for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const card = entry.target;
    cardObserver.unobserve(card);
    if (reduced.matches) continue;
    card.style.setProperty('--card-delay', index++ * 64 + 'ms');
    card.classList.add('motion-card-in');
   }
  }, { threshold: .12 });
 }

 function revealCards(view) {
  cardObserver?.disconnect();
  if (reduced.matches) return;
  for (const card of view.querySelectorAll(cardSelector)) {
   card.classList.remove('motion-card-in');
   cardObserver?.observe(card);
  }
 }

 function enter(view, { initial, flare: sweep }) {
  activeView?.classList.remove('motion-entrance');
  activeView = view;
  flare.classList.remove('is-sweeping');
  if (!reduced.matches) {
   // Flush the previous animation so this reveal starts from the beginning.
   void view.offsetWidth;
   view.classList.add('motion-entrance');
   if (!initial && sweep) flare.classList.add('is-sweeping');
  }
  revealCards(view);
 }

 function measureDust() {
  if (!ctx) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const count = Math.min(135, Math.max(34, Math.round(width * height / 9400)));
  dust = Array.from({ length: count }, () => ({
   x: Math.random() * width,
   y: Math.random() * height,
   size: .42 + Math.random() * 1.02,
   drift: 2 + Math.random() * 8,
   offsetX: 0,
   offsetY: 0,
   phase: Math.random() * Math.PI * 2,
   warmth: Math.random() > .5,
  }));
 }

 function paintDust(now) {
  particleFrame = requestAnimationFrame(paintDust);
  const elapsed = now - frameTime;
  if (elapsed < 33) return;
  frameTime = now;
  const delta = Math.min(elapsed / 1000, .065);
  const follow = 1 - Math.exp(-9 * delta);
  const reach = 155;
  ctx.clearRect(0, 0, width, height);
  for (const speck of dust) {
   speck.y -= speck.drift * delta;
   speck.x += speck.drift * delta * .48;
   if (speck.y < -3) speck.y = height + 3;
   if (speck.x > width + 3) speck.x = -3;
   let pushX = 0, pushY = 0, influence = 0;
   if (cursor) {
    const dx = speck.x - cursor.x;
    const dy = speck.y - cursor.y;
    const distance = Math.hypot(dx, dy);
    if (distance < reach) {
     influence = (1 - distance / reach) ** 2;
     const push = 66 * influence / Math.max(10, distance);
     pushX = dx * push;
     pushY = dy * push;
    }
   }
   speck.offsetX += (pushX - speck.offsetX) * follow;
   speck.offsetY += (pushY - speck.offsetY) * follow;
   ctx.globalAlpha = .24 + .35 * (.5 + Math.sin(now * .001 + speck.phase) * .5) + influence * .32;
   ctx.fillStyle = speck.warmth ? '#ffdbc9' : '#dabadd';
   ctx.beginPath();
   ctx.arc(speck.x + speck.offsetX, speck.y + speck.offsetY, speck.size * (1 + .35 * influence), 0, Math.PI * 2);
   ctx.fill();
  }
  ctx.globalAlpha = 1;
 }

 function syncDust() {
  cancelAnimationFrame(particleFrame);
  particleFrame = 0;
  if (!ctx || reduced.matches || document.hidden) return;
  measureDust();
  frameTime = performance.now();
  particleFrame = requestAnimationFrame(paintDust);
 }

 document.addEventListener('visibilitychange', syncDust);
 reduced.addEventListener('change', () => {
  syncDust();
  if (activeView) revealCards(activeView);
 });
 window.addEventListener('resize', () => { if (particleFrame) measureDust(); }, { passive: true });
 syncDust();

 let pointerFrame = 0;
 let lastCard;
 let pointerEvent;
 document.addEventListener('pointermove', event => {
  if (reduced.matches || event.pointerType === 'touch') return;
  cursor = { x: event.clientX, y: event.clientY };
  if (!finePointer.matches || event.pointerType !== 'mouse') return;
  pointerEvent = event;
  if (pointerFrame) return;
  pointerFrame = requestAnimationFrame(() => {
   pointerFrame = 0;
   const { clientX, clientY, target } = pointerEvent;
   world.style.setProperty('--light-x', (clientX / innerWidth - .5) * 34 + 'px');
   world.style.setProperty('--light-y', (clientY / innerHeight - .5) * 24 + 'px');
   const card = target.closest(cardSelector);
   if (lastCard && lastCard !== card) {
    lastCard.style.removeProperty('--glint-x');
    lastCard.style.removeProperty('--glint-y');
   }
   lastCard = card;
   if (!card) return;
   const bounds = card.getBoundingClientRect();
   card.style.setProperty('--glint-x', (clientX - bounds.left) / bounds.width * 100 + '%');
   card.style.setProperty('--glint-y', (clientY - bounds.top) / bounds.height * 100 + '%');
  });
 }, { passive: true });
 document.addEventListener('pointerout', event => { if (!event.relatedTarget) cursor = null; });
 window.addEventListener('blur', () => { cursor = null; });

 return { enter, revealCards, reduced };
})();
