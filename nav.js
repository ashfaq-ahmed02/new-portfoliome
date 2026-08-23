// ---- page switching ----
  const pages = document.querySelectorAll('.page');
  const navLinks = document.querySelectorAll('.nav-link, .logo');
  function showPage(name, anchor){
    pages.forEach(p => p.classList.toggle('active', p.id === 'page-' + name));
    navLinks.forEach(l => {
      if(l.classList.contains('nav-link')){
        l.classList.toggle('active', l.dataset.page === name && !l.dataset.anchor);
      }
    });
    const idw = document.getElementById('idcardWrap');
    if(idw) idw.style.display = (name === 'home') ? '' : 'none';
    window.scrollTo({top:0, behavior:'instant'});
    if(anchor){
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
      }, 50);
    }
  }
  navLinks.forEach(link => {
    link.addEventListener('click', function(e){
      e.preventDefault();
      showPage(this.dataset.page, this.dataset.anchor);
      const nav = document.getElementById('siteNav');
      const toggle = document.getElementById('navToggle');
      nav.classList.remove('open');
      toggle.classList.remove('open');
    });
  });

  // ---- mobile nav toggle ----
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('siteNav');
  toggle.addEventListener('click', function(){
    const isOpen = nav.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // ---- terminal typing effect ----
  const lines = [
    { html: '<span class="prompt">$</span> whoami', pause: 500 },
    { html: '<span class="term-out">→ </span><span class="term-name">Ashfaq Ahmed M</span>', pause: 550 },
    { html: '<span class="prompt">$</span> cat role.txt', pause: 500 },
    { html: '<span class="term-out">→ CSE student · Software Dev · Network Security · UI/UX</span>', pause: 550 },
    { html: '<span class="prompt">$</span> echo $STATUS', pause: 450 },
    { html: '<span class="term-out">→ building, breaking, and designing things — on repeat.</span>', pause: 0 },
  ];
  const el = document.getElementById('termBody');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function typeLine(html, cb){
    const div = document.createElement('div');
    div.className = 'term-line';
    el.appendChild(div);
    if (reduceMotion){ div.innerHTML = html; cb(); return; }
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    const full = tmp.textContent;
    let i = 0;
    const speed = 18;
    function step(){
      div.textContent = full.slice(0, i);
      i++;
      if (i <= full.length){ setTimeout(step, speed); }
      else { div.innerHTML = html; cb(); }
    }
    step();
  }
  function run(idx){
    if (idx >= lines.length){
      const cursor = document.createElement('span');
      cursor.className = 'cursor';
      el.appendChild(cursor);
      return;
    }
    typeLine(lines[idx].html, () => { setTimeout(() => run(idx + 1), lines[idx].pause); });
  }
  run(0);

  // ---- gallery lightbox (with prev/next + counter + note) ----
  const grid = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxNote = document.getElementById('lightboxNote');
  const lightboxCount = document.getElementById('lightboxCount');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  const figs = grid ? Array.from(grid.querySelectorAll('figure')) : [];
  let currentIndex = 0;

  function openLightboxAt(i){
    if(!figs.length) return;
    currentIndex = (i + figs.length) % figs.length;
    const fig = figs[currentIndex];
    lightboxImg.src = fig.dataset.full;
    lightboxImg.alt = fig.querySelector('img').alt;
    lightboxNote.textContent = fig.querySelector('figcaption')?.textContent || '';
    lightboxCount.textContent = (currentIndex + 1) + ' / ' + figs.length;
    lightbox.classList.add('open');
  }

  figs.forEach((fig, i) => {
    fig.addEventListener('click', () => openLightboxAt(i));
  });

  function closeLightbox(){ lightbox.classList.remove('open'); lightboxImg.src=''; }
  if(closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if(prevBtn) prevBtn.addEventListener('click', () => openLightboxAt(currentIndex - 1));
  if(nextBtn) nextBtn.addEventListener('click', () => openLightboxAt(currentIndex + 1));
  if(lightbox){
    lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLightbox(); });
  }
  document.addEventListener('keydown', (e) => {
    if(!lightbox || !lightbox.classList.contains('open')) return;
    if(e.key === 'Escape') closeLightbox();
    if(e.key === 'ArrowLeft') openLightboxAt(currentIndex - 1);
    if(e.key === 'ArrowRight') openLightboxAt(currentIndex + 1);
  });

  // ---- scroll reveal (fires elements in as they enter view; works across page switches too) ----
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  function observeReveals(root){
    root.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }
  observeReveals(document);

  // re-check reveals whenever a page becomes active (elements above the fold need to fire immediately)
  const pageObserver = new MutationObserver(() => {
    document.querySelectorAll('.page.active .reveal:not(.in-view)').forEach(el => revealObserver.observe(el));
  });
  pages.forEach(p => pageObserver.observe(p, { attributes:true, attributeFilter:['class'] }));

  // ---- hero: cursor-reactive glow ----
  const heroEl = document.querySelector('.hero');
  if (heroEl && !reduceMotion){
    heroEl.addEventListener('pointermove', (e) => {
      const rect = heroEl.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width) * 100;
      const my = ((e.clientY - rect.top) / rect.height) * 100;
      heroEl.style.setProperty('--mx', mx + '%');
      heroEl.style.setProperty('--my', my + '%');
    });
  }

  // ---- logo loop: seamless infinite marquee, ported from the LogoLoop React component ----
  (function initLogoLoop(){
    const root = document.getElementById('logoLoop');
    const track = document.getElementById('logoLoopTrack');
    const firstList = document.getElementById('logoLoopList');
    if(!root || !track || !firstList) return;

    const SPEED = 46;          // px/s
    const SMOOTH_TAU = 0.25;   // easing time constant, matches the original hook
    const COPY_HEADROOM = 2;

    if(reduceMotion){
      root.setAttribute('data-reduced', '');
      return;
    }

    let seqWidth = 0;
    let offset = 0;
    let velocity = 0;
    let lastTimestamp = null;
    let hovered = false;
    let rafId = null;

    function measureAndClone(){
      // clear any previously-added clones, keep the authored list only
      Array.from(track.children).forEach((child, i) => { if(i > 0) child.remove(); });

      seqWidth = Math.ceil(firstList.getBoundingClientRect().width);
      if(seqWidth <= 0) return;

      const containerWidth = root.clientWidth || 0;
      const copiesNeeded = Math.max(2, Math.ceil(containerWidth / seqWidth) + COPY_HEADROOM);

      for(let i = 1; i < copiesNeeded; i++){
        const clone = firstList.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        clone.removeAttribute('id');
        track.appendChild(clone);
      }
      offset = ((offset % seqWidth) + seqWidth) % seqWidth;
      track.style.transform = `translate3d(${-offset}px,0,0)`;
    }

    function animate(timestamp){
      if(lastTimestamp === null) lastTimestamp = timestamp;
      const dt = Math.max(0, timestamp - lastTimestamp) / 1000;
      lastTimestamp = timestamp;

      const target = hovered ? 0 : SPEED;
      const easing = 1 - Math.exp(-dt / SMOOTH_TAU);
      velocity += (target - velocity) * easing;

      if(seqWidth > 0){
        let next = offset + velocity * dt;
        next = ((next % seqWidth) + seqWidth) % seqWidth;
        offset = next;
        track.style.transform = `translate3d(${-offset}px,0,0)`;
      }
      rafId = requestAnimationFrame(animate);
    }

    root.addEventListener('mouseenter', () => { hovered = true; });
    root.addEventListener('mouseleave', () => { hovered = false; });

    measureAndClone();
    window.addEventListener('resize', () => { measureAndClone(); });

    const images = firstList.querySelectorAll('img');
    let remaining = images.length;
    if(remaining === 0){
      rafId = requestAnimationFrame(animate);
    } else {
      images.forEach(img => {
        const done = () => { remaining -= 1; if(remaining === 0){ measureAndClone(); if(!rafId) rafId = requestAnimationFrame(animate); } };
        if(img.complete) done();
        else { img.addEventListener('load', done, {once:true}); img.addEventListener('error', done, {once:true}); }
      });
      // start animating immediately too, in case images are slow — measurement will correct itself on load
      rafId = requestAnimationFrame(animate);
    }
  })();

  // ---- ID card badge: draggable "lanyard" with a stretchy SVG rope, 2D spring physics ----
  (function initIdCard(){
    const wrap = document.getElementById('idcardWrap');
    const card = document.getElementById('idcard');
    const clip = document.getElementById('idcardClip');
    const ropePath = document.getElementById('idcardRopePath');
    if(!wrap || !card || !clip || !ropePath) return;

    // anchor points, in the wrap's own 300x460 coordinate space (matches the SVG viewBox)
    const MOUNT = { x: 160, y: 6 };
    const REST  = { x: 0, y: 0 };   // resting offset of the clip/card from its laid-out position (top:170,left:150)
    const CLIP_BASE = { x: 160, y: 165 };

    let pos = { x: REST.x, y: REST.y };   // current offset
    let vel = { x: 0, y: 0 };
    let dragging = false;
    let dragStart = { x: 0, y: 0 };
    let posStart = { x: 0, y: 0 };
    let lastMove = { x: 0, y: 0, t: 0 };
    let flick = { x: 0, y: 0 };

    const STIFFNESS = 0.09;
    const DAMPING = 0.82;
    const MAX_REACH = 265;     // soft-max travel distance in wrap units
    const TAPER_START = 180;   // where rubber-banding kicks in

    function rubberBand(dist){
      if(dist <= TAPER_START) return dist;
      const over = dist - TAPER_START;
      const room = MAX_REACH - TAPER_START;
      const damped = room * (1 - 1 / (1 + over / room));
      return TAPER_START + damped;
    }

    function clientToWrap(clientX, clientY){
      const rect = wrap.getBoundingClientRect();
      const scaleX = 320 / rect.width;
      const scaleY = 480 / rect.height;
      return { x: (clientX - rect.left) * scaleX, y: (clientY - rect.top) * scaleY };
    }

    function pointerXY(e){
      const t = e.touches ? e.touches[0] : e;
      return clientToWrap(t.clientX, t.clientY);
    }

    function applyTransform(){
      card.style.setProperty('--dx', pos.x + 'px');
      card.style.setProperty('--dy', pos.y + 'px');
      clip.style.setProperty('--dx', pos.x + 'px');
      clip.style.setProperty('--dy', pos.y + 'px');

      const angle = Math.max(-40, Math.min(40, pos.x * 0.12 + vel.x * 0.6));
      card.style.setProperty('--angle', angle + 'deg');

      const clipX = CLIP_BASE.x + pos.x;
      const clipY = CLIP_BASE.y + pos.y;
      // control point bows the rope naturally with the direction of pull
      const ctrlX = MOUNT.x + (clipX - MOUNT.x) * 0.5 + pos.x * 0.15;
      const ctrlY = MOUNT.y + (clipY - MOUNT.y) * 0.42;
      ropePath.setAttribute('d', `M${MOUNT.x},${MOUNT.y} Q${ctrlX},${ctrlY} ${clipX},${clipY}`);

      const dist = Math.hypot(pos.x, pos.y);
      wrap.classList.toggle('stretched', dist > TAPER_START * 0.6);
    }

    function onDown(e){
      dragging = true;
      vel = { x: 0, y: 0 };
      const p = pointerXY(e);
      dragStart = p;
      posStart = { x: pos.x, y: pos.y };
      lastMove = { x: p.x, y: p.y, t: performance.now() };
      flick = { x: 0, y: 0 };
      card.classList.add('dragging');
      document.body.style.cursor = 'grabbing';
      e.preventDefault && e.preventDefault();
    }

    function onMove(e){
      if(!dragging) return;
      const p = pointerXY(e);
      const rawX = posStart.x + (p.x - dragStart.x);
      const rawY = posStart.y + (p.y - dragStart.y);
      const dist = Math.hypot(rawX, rawY) || 1;
      const bandedDist = rubberBand(dist);
      const scale = bandedDist / dist;
      pos.x = rawX * scale;
      pos.y = rawY * scale;

      const now = performance.now();
      const dt = Math.max(now - lastMove.t, 1);
      flick.x = ((p.x - lastMove.x) / dt) * 16;
      flick.y = ((p.y - lastMove.y) / dt) * 16;
      lastMove = { x: p.x, y: p.y, t: now };

      applyTransform();
    }

    function onUp(){
      if(!dragging) return;
      dragging = false;
      vel.x = flick.x;
      vel.y = flick.y;
      card.classList.remove('dragging');
      document.body.style.cursor = 'auto';
    }

    card.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    card.addEventListener('touchstart', onDown, {passive:false});
    window.addEventListener('touchmove', onMove, {passive:false});
    window.addEventListener('touchend', onUp);

    if(reduceMotion){
      applyTransform();
      return;
    }

    // idle ambient sway target, changes slowly so it never looks robotic
    let swayTarget = { x: 0, y: 0 };
    setInterval(() => {
      swayTarget = { x: (Math.random() * 40) - 20, y: (Math.random() * 14) - 4 };
    }, 3800);

    function tick(){
      if(!dragging){
        const target = swayTarget;
        const fx = (target.x - pos.x) * STIFFNESS;
        const fy = (target.y - pos.y) * STIFFNESS;
        vel.x = (vel.x + fx) * DAMPING;
        vel.y = (vel.y + fy) * DAMPING;
        pos.x += vel.x;
        pos.y += vel.y;
        applyTransform();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();