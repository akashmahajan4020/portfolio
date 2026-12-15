/* ==========================================================================
   Akash Mahajan — Portfolio Interactive Engine
   GSAP 3 + ScrollTrigger · Anime.js · Lenis · Canvas · EmailJS
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Set dynamic footer year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------------
     1. Toast Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMessage');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMsg) return;
    toastMsg.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* ------------------------------------------------------------------------
     2. Preloader Sequence (Anime.js + GSAP Hero Entrance)
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloaderBar');
  const preloaderCount = document.getElementById('preloaderCount');
  const preloaderStatus = document.getElementById('preloaderStatus');

  function runHeroEntrance() {
    if (prefersReducedMotion || typeof gsap === 'undefined') return;
    gsap.from('.reveal-hero', {
      y: 28,
      opacity: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });
  }

  function finishPreloader() {
    if (!preloader || preloader.classList.contains('done')) return;
    preloader.classList.add('done');
    runHeroEntrance();
  }

  if (preloader) {
    if (prefersReducedMotion || typeof anime === 'undefined') {
      finishPreloader();
    } else {
      const progress = { val: 0 };
      const statuses = ['Booting runtime...', 'Loading APIs & AI...', 'Ready to ship.'];

      anime({
        targets: '.logo-stroke',
        strokeDashoffset: [anime.setDashoffset, 0],
        easing: 'easeInOutSine',
        duration: 750,
        delay: anime.stagger(120)
      });

      anime({
        targets: progress,
        val: 100,
        duration: 900,
        easing: 'easeOutExpo',
        update: () => {
          const pct = Math.round(progress.val);
          if (preloaderBar) preloaderBar.style.width = `${pct}%`;
          if (preloaderCount) preloaderCount.textContent = `${pct}%`;
          if (preloaderStatus) {
            if (pct > 70) preloaderStatus.textContent = statuses[2];
            else if (pct > 30) preloaderStatus.textContent = statuses[1];
            else preloaderStatus.textContent = statuses[0];
          }
        },
        complete: () => {
          setTimeout(finishPreloader, 120);
        }
      });

      // Safety fallback
      setTimeout(finishPreloader, 1800);
    }
  } else {
    runHeroEntrance();
  }

  /* ------------------------------------------------------------------------
     3. Ambient Particle Constellation Canvas
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('bg-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const mouse = { x: -9999, y: -9999 };
    const nodeCount = Math.min(54, Math.max(22, Math.floor((width * height) / 28000)));
    const nodes = [];

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8
      });
    }

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    if (hasFinePointer) {
      window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      });
    }

    function drawCanvas() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dist / 135) * 0.08})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const mdx = n.x - mouse.x;
        const mdy = n.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 160) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(237, 108, 60, ${(1 - mdist / 160) * 0.3})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      requestAnimationFrame(drawCanvas);
    }

    requestAnimationFrame(drawCanvas);
  }

  /* ------------------------------------------------------------------------
     4. Lenis Smooth Scroll + GSAP ScrollTrigger Sync
     ------------------------------------------------------------------------ */
  let lenis = null;
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  if (typeof Lenis !== 'undefined' && !prefersReducedMotion) {
    lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      prevent: (node) =>
        Boolean(
          node &&
            node.closest &&
            node.closest('.modal-backdrop, .modal-container, .mobile-drawer, .lightbox')
        )
    });

    if (typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  /* ------------------------------------------------------------------------
     5. Navbar, Scroll Progress & Active Section Tracking
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const hamburger = document.getElementById('hamburger');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) scrollProgress.style.width = `${pct}%`;
    if (navbar) navbar.classList.toggle('scrolled', scrollTop > 40);

    let currentId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (scrollTop >= top) currentId = sec.id;
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // Anchor smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      if (mobileDrawer && mobileDrawer.classList.contains('open')) {
        toggleMobileMenu(false);
      }

      if (lenis) {
        lenis.scrollTo(targetEl, { offset: -80 });
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  function toggleMobileMenu(forceState) {
    if (!hamburger || !mobileDrawer) return;
    const isOpen = typeof forceState === 'boolean' ? forceState : !mobileDrawer.classList.contains('open');
    hamburger.classList.toggle('active', isOpen);
    mobileDrawer.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('modal-open', isOpen);
  }

  if (hamburger) {
    hamburger.addEventListener('click', () => toggleMobileMenu());
  }

  /* ------------------------------------------------------------------------
     6. Custom Magnetic Cursor & Card Spotlight
     ------------------------------------------------------------------------ */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  if (hasFinePointer && cursorDot && cursorRing && !prefersReducedMotion) {
    let cx = -100, cy = -100;
    let rx = -100, ry = -100;
    let visible = false;

    window.addEventListener('mousemove', (e) => {
      cx = e.clientX;
      cy = e.clientY;
      if (!visible) {
        visible = true;
        cursorDot.style.opacity = '1';
        cursorRing.style.opacity = '1';
      }
      cursorDot.style.left = `${cx}px`;
      cursorDot.style.top = `${cy}px`;
    });

    function animateCursor() {
      rx += (cx - rx) * 0.18;
      ry += (cy - ry) * 0.18;
      cursorRing.style.left = `${rx}px`;
      cursorRing.style.top = `${ry}px`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    const interactiveSelector = 'a, button, .project-card, .cs-shot, input, textarea';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveSelector)) cursorRing.classList.add('active');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveSelector)) cursorRing.classList.remove('active');
    });
  }

  // Magnetic pull on buttons
  if (hasFinePointer && typeof gsap !== 'undefined' && !prefersReducedMotion) {
    document.querySelectorAll('.magnetic').forEach((el) => {
      const strength = Number(el.dataset.strength || 15);
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * strength;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * strength;
        gsap.to(el, { x, y, duration: 0.25, ease: 'power2.out' });
      });
      el.addEventListener('mouseleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
      });
    });
  }

  // Spotlight radial glow tracking
  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.spotlight-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--sx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--sy', `${e.clientY - rect.top}px`);
  });

  /* ------------------------------------------------------------------------
     7. Interactive Hero Architecture Card (Tilt + Anime.js SVG Flow + Tabs)
     ------------------------------------------------------------------------ */
  const heroTiltCard = document.getElementById('heroTiltCard');
  if (heroTiltCard && hasFinePointer && !prefersReducedMotion) {
    heroTiltCard.addEventListener('mousemove', (e) => {
      const rect = heroTiltCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 9;
      const rotateX = (0.5 - y) * 9;
      heroTiltCard.style.setProperty('--mx', `${x * 100}%`);
      heroTiltCard.style.setProperty('--my', `${y * 100}%`);
      heroTiltCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    heroTiltCard.addEventListener('mouseleave', () => {
      heroTiltCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
  }

  if (typeof anime !== 'undefined' && !prefersReducedMotion) {
    anime({
      targets: '.packet-1',
      cx: [106, 164],
      opacity: [0.2, 1, 0.2],
      duration: 1400,
      loop: true,
      easing: 'easeInOutSine'
    });
    anime({
      targets: '.packet-2',
      cx: [256, 314],
      opacity: [0.2, 1, 0.2],
      duration: 1400,
      delay: 650,
      loop: true,
      easing: 'easeInOutSine'
    });
  }

  const archSnapshots = {
    api: {
      left: ['CLIENT', 'Next.js / App'],
      center: ['CORE API', 'Laravel / Node', 'JWT + RBAC'],
      right: ['SERVICES', 'Razorpay / AI'],
      code: `{
  "developer": "Akash Mahajan",
  "experience": "2.5+ years (Production)",
  "core_stack": ["Laravel", "Node.js", "Next.js", "WordPress"],
  "security": ["JWT", "API Keys", "RBAC", "Rate Limiting"],
  "payments": ["Razorpay", "Stripe", "Cashfree", "Webhooks"],
  "status": "200 OK — Ready to ship at scale"
}`
    },
    ai: {
      left: ['PAYLOAD', 'Product / Code'],
      center: ['AI ENGINE', 'Gemini · Groq', 'Claude AI'],
      right: ['OUTPUT', 'Auto-Fix / Copy'],
      code: `{
  "hr_mart_ai": {
    "models": ["Gemini AI", "Groq AI"],
    "tasks": ["Auto product approvals", "Description generation"]
  },
  "bm_coder_dev_ai": {
    "model": "Claude AI",
    "tasks": ["Auto error detection & fix", "Daily dev reports"]
  }
}`
    },
    cms: {
      left: ['ADMIN', 'WP ACF / Shopify'],
      center: ['STOREFRONT', 'Themes & Plugins', 'Custom CPTs'],
      right: ['GROWTH', 'Klaviyo / SEO'],
      code: `{
  "wordpress": ["Custom Themes", "Plugins", "ACF Modular Blocks", "CPTs"],
  "talin_co_in": "100% dynamic sections without touching code",
  "shopify": ["thelivingstyles.co.nz", "Catalogues", "Cart & Checkout"],
  "email_automation": "Klaviyo campaigns & customer lifecycle flows"
}`
    }
  };

  const archTabs = document.querySelectorAll('.arch-tab');
  const archCodeBlock = document.getElementById('archCodeBlock');

  archTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.arch;
      const snap = archSnapshots[key];
      if (!snap) return;

      archTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      document.getElementById('svgNodeLeft').textContent = snap.left[0];
      document.getElementById('svgSubLeft').textContent = snap.left[1];
      document.getElementById('svgNodeCenter').textContent = snap.center[0];
      document.getElementById('svgSubCenter').textContent = snap.center[1];
      document.getElementById('svgBadgeCenter').textContent = snap.center[2];
      document.getElementById('svgNodeRight').textContent = snap.right[0];
      document.getElementById('svgSubRight').textContent = snap.right[1];

      if (archCodeBlock) {
        archCodeBlock.textContent = snap.code;
        if (typeof anime !== 'undefined' && !prefersReducedMotion) {
          anime({
            targets: archCodeBlock,
            opacity: [0.35, 1],
            translateY: [6, 0],
            duration: 320,
            easing: 'easeOutQuad'
          });
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. ScrollTrigger Animations & Anime.js Counters
     ------------------------------------------------------------------------ */
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !prefersReducedMotion) {
    // Timeline vertical scrub bar
    const timelineProgress = document.getElementById('timelineProgress');
    if (timelineProgress) {
      gsap.to(timelineProgress, {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: '.timeline-wrapper',
          start: 'top 75%',
          end: 'bottom 65%',
          scrub: 0.4
        }
      });
    }

    // Staggered section reveals
    const revealGroups = [
      { selector: '.reveal-card', trigger: '.bento-grid' },
      { selector: '.reveal-exp', trigger: '.timeline-wrapper' },
      { selector: '.reveal-skill', trigger: '.skills-matrix' },
      { selector: '.reveal-edu', trigger: '.education-grid' }
    ];

    revealGroups.forEach(({ selector, trigger }) => {
      const items = document.querySelectorAll(selector);
      if (!items.length) return;
      gsap.from(items, {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger,
          start: 'top 82%',
          once: true
        }
      });
    });

    // Animated counters
    const counters = document.querySelectorAll('.counter');
    if (counters.length) {
      ScrollTrigger.create({
        trigger: '.metrics-grid',
        start: 'top 85%',
        once: true,
        onEnter: () => {
          counters.forEach((el) => {
            const target = parseFloat(el.dataset.target || '0');
            const decimals = parseInt(el.dataset.decimals || '0', 10);
            if (typeof anime !== 'undefined') {
              const obj = { val: 0 };
              anime({
                targets: obj,
                val: target,
                duration: 1400,
                easing: 'easeOutExpo',
                update: () => {
                  el.textContent = obj.val.toFixed(decimals);
                }
              });
            } else {
              el.textContent = target.toFixed(decimals);
            }
          });
        }
      });
    }
  } else {
    document.querySelectorAll('.counter').forEach((el) => {
      const target = parseFloat(el.dataset.target || '0');
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      el.textContent = target.toFixed(decimals);
    });
  }

  /* ------------------------------------------------------------------------
     9. Render Featured Projects & Filter System
     ------------------------------------------------------------------------ */
  const projectsGrid = document.getElementById('projectsGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  function getDomainLabel(url) {
    if (!url) return 'Internal / SaaS ERP';
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch {
      return url;
    }
  }

  function createProjectCardHTML(project) {
    const hasScreenshot = Array.isArray(project.galleryImages) && project.galleryImages.length > 0;
    const domain = getDomainLabel(project.liveUrl);

    const mediaHTML = hasScreenshot
      ? `<img src="${project.galleryImages[0]}" alt="${project.title} preview" loading="lazy">`
      : `<div class="project-mockup" style="--card-accent: ${project.accent}33; --card-accent-solid: ${project.accent};">
           <div class="mockup-top">
             <span class="mockup-domain">${domain}</span>
             <span class="live-dot" style="background:${project.accent}"></span>
           </div>
           <div class="mockup-center">
             <div class="mockup-icon-box"><i class="fas ${project.icon}"></i></div>
             <div class="mockup-bars"><span></span><span></span><span></span></div>
           </div>
           <div class="mockup-bottom">
             <span>${project.company}</span>
             <span>${project.period}</span>
           </div>
         </div>`;

    const techHTML = project.tech
      .slice(0, 4)
      .map((t) => `<span class="project-tag">${t}</span>`)
      .join('');

    const liveBtnHTML = project.liveUrl
      ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="proj-btn-live" onclick="event.stopPropagation()">
           Live <i class="fas fa-external-link-alt"></i>
         </a>`
      : `<span class="proj-btn-live" style="opacity:0.55;cursor:default;">Private ERP</span>`;

    return `
      <article class="project-card spotlight-card" data-project="${project.id}" tabindex="0" role="button" aria-label="View ${project.title} case study">
        <div class="project-thumb">
          ${mediaHTML}
          <span class="thumb-badge">${project.badge}</span>
          <div class="thumb-hover-cta">
            <span><i class="fas fa-expand-alt"></i> Inspect Case Study</span>
          </div>
        </div>
        <div class="project-body">
          <div class="project-meta-row font-mono">
            <span class="project-cat">${project.categoryLabel}</span>
            <span>${project.company}</span>
          </div>
          <h3>${project.title}</h3>
          <p class="project-desc">${project.description}</p>
          <div class="project-tags">${techHTML}</div>
          <div class="project-actions">
            <span class="proj-btn-detail">Case Study <i class="fas fa-arrow-right"></i></span>
            ${liveBtnHTML}
          </div>
        </div>
      </article>
    `;
  }

  function renderProjects(filter = 'all') {
    if (!projectsGrid || typeof projects === 'undefined') return;

    const list = Object.values(projects).filter((p) =>
      filter === 'all' ? true : p.category.includes(filter)
    );

    projectsGrid.innerHTML = list.map(createProjectCardHTML).join('');

    if (typeof anime !== 'undefined' && !prefersReducedMotion) {
      anime({
        targets: '#projectsGrid .project-card',
        opacity: [0, 1],
        translateY: [22, 0],
        scale: [0.97, 1],
        duration: 480,
        delay: anime.stagger(55),
        easing: 'easeOutCubic'
      });
    }
  }

  renderProjects('all');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter || 'all');
    });
  });

  /* ------------------------------------------------------------------------
     10. Case Study Modal, Resume Modal & Lightbox
     ------------------------------------------------------------------------ */
  const projectModal = document.getElementById('projectModal');
  const projectModalBody = document.getElementById('projectModalBody');
  const closeProjectModal = document.getElementById('closeProjectModal');

  const resumeModal = document.getElementById('resumeModal');
  const closeResumeModal = document.getElementById('closeResumeModal');
  const printResumeBtn = document.getElementById('printResumeBtn');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
    const scrollBox = modal.querySelector('.modal-container');
    if (scrollBox) {
      scrollBox.scrollTop = 0;
      scrollBox.setAttribute('tabindex', '-1');
      scrollBox.focus({ preventScroll: true });
    }
    if (lenis) lenis.stop();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.modal-backdrop.open, .lightbox.open')) {
      document.documentElement.classList.remove('modal-open');
      document.body.classList.remove('modal-open');
      if (lenis) lenis.start();
    }
  }

  function openProjectCaseStudy(projectId) {
    if (typeof projects === 'undefined') return;
    const p = projects[projectId];
    if (!p || !projectModalBody) return;

    const galleryHTML =
      p.galleryImages && p.galleryImages.length
        ? `<div class="cs-section-title">Product Screenshots</div>
           <div class="cs-gallery">
             ${p.galleryImages
               .map(
                 (img) => `
               <div class="cs-shot" data-src="${img}">
                 <img src="${img}" alt="${p.title} screenshot" loading="lazy">
               </div>`
               )
               .join('')}
           </div>`
        : '';

    const highlightsHTML =
      p.highlights && p.highlights.length
        ? `<div class="cs-section-title">Engineering Impact &amp; Ownership</div>
           <ul class="cs-highlights">
             ${p.highlights.map((h) => `<li>${h}</li>`).join('')}
           </ul>`
        : '';

    const featuresHTML = p.features
      .map(
        (f) => `
      <div class="cs-feature-box">
        <i class="fas ${f.icon}"></i>
        <h4>${f.title}</h4>
        <p>${f.text}</p>
      </div>`
      )
      .join('');

    const liveAction = p.liveUrl
      ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
           Visit Live Site <i class="fas fa-external-link-alt"></i>
         </a>`
      : '';

    projectModalBody.innerHTML = `
      <div class="cs-header">
        <span class="cs-kicker">${p.categoryLabel.toUpperCase()} • ${p.company.toUpperCase()} (${p.period})</span>
        <h2 id="modalTitle">${p.title}</h2>
        <div class="cs-subtitle">${p.subtitle}</div>
        <p class="cs-desc">${p.description}</p>
        <div class="cs-tags">
          ${p.tech.map((t) => `<span class="project-tag">${t}</span>`).join('')}
        </div>
      </div>

      ${galleryHTML}
      ${highlightsHTML}

      <div class="cs-section-title">Key Capabilities &amp; Architecture</div>
      <div class="cs-features">${featuresHTML}</div>

      <div class="cs-footer">
        <a href="project.html?project=${p.id}" class="btn btn-glass btn-sm">
          Open Full Page <i class="fas fa-arrow-right"></i>
        </a>
        ${liveAction}
      </div>
    `;

    openModal(projectModal);
  }

  if (projectsGrid) {
    projectsGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.project-card');
      if (!card) return;
      openProjectCaseStudy(card.dataset.project);
    });

    projectsGrid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.project-card');
        if (!card) return;
        e.preventDefault();
        openProjectCaseStudy(card.dataset.project);
      }
    });
  }

  // Screenshot Lightbox delegation
  document.addEventListener('click', (e) => {
    const shot = e.target.closest('.cs-shot');
    if (shot && lightbox && lightboxImg) {
      lightboxImg.src = shot.dataset.src;
      openModal(lightbox);
    }
  });

  if (closeProjectModal) {
    closeProjectModal.addEventListener('click', () => closeModal(projectModal));
  }
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeModal(projectModal);
    });
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', () => closeModal(lightbox));
  }
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeModal(lightbox);
    });
  }

  // Resume Modal triggers
  document.querySelectorAll('.open-resume-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (mobileDrawer && mobileDrawer.classList.contains('open')) {
        toggleMobileMenu(false);
      }
      openModal(resumeModal);
    });
  });

  if (closeResumeModal) {
    closeResumeModal.addEventListener('click', () => closeModal(resumeModal));
  }
  if (resumeModal) {
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) closeModal(resumeModal);
    });
  }
  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => window.print());
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (lightbox && lightbox.classList.contains('open')) closeModal(lightbox);
    else if (projectModal && projectModal.classList.contains('open')) closeModal(projectModal);
    else if (resumeModal && resumeModal.classList.contains('open')) closeModal(resumeModal);
  });

  /* ------------------------------------------------------------------------
     11. Copy Email & Contact Form (EmailJS)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email || 'akashmahajan4020@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch {
        showToast(email);
      }
    });
  });

  if (typeof emailjs !== 'undefined') {
    emailjs.init('QqKj9B1d6ivaKROlN');
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = document.getElementById('sendBtn');
      const btnText = document.getElementById('btnText');
      const btnIcon = document.getElementById('btnIcon');
      const loader = document.getElementById('loader');

      if (loader) loader.style.display = 'inline-block';
      if (btnIcon) btnIcon.style.display = 'none';
      if (btnText) btnText.textContent = 'Sending...';
      if (btn) btn.disabled = true;

      const params = {
        from_name: document.getElementById('name').value.trim(),
        from_email: document.getElementById('email').value.trim(),
        message: document.getElementById('message').value.trim()
      };

      if (typeof emailjs === 'undefined') {
        showToast('Email service unavailable right now. Please email directly.');
        if (loader) loader.style.display = 'none';
        if (btnIcon) btnIcon.style.display = 'inline-block';
        if (btnText) btnText.textContent = 'Send Message';
        if (btn) btn.disabled = false;
        return;
      }

      emailjs
        .send('service_4ftr7lc', 'template_tshg1uz', params)
        .then(() => {
          if (btnText) btnText.textContent = 'Message Sent!';
          showToast('Message delivered! Akash will reply soon.');
          contactForm.reset();
        })
        .catch((err) => {
          console.error('EmailJS error:', err);
          if (btnText) btnText.textContent = 'Failed — Try Email';
          showToast('Failed to send via form. Please copy email address.');
        })
        .finally(() => {
          setTimeout(() => {
            if (loader) loader.style.display = 'none';
            if (btnIcon) btnIcon.style.display = 'inline-block';
            if (btnText) btnText.textContent = 'Send Message';
            if (btn) btn.disabled = false;
          }, 2400);
        });
    });
  }
})();
