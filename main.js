/* ============================================================
   ECOLOGIC — main.js
   Lenis smooth scroll · GSAP + ScrollTrigger reveals ·
   Growth Line signature draw · Split-text hero · counters ·
   Swiper reels · GLightbox gallery · client accordion
   ============================================================ */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Lenis smooth scroll ---------------- */
  let lenis;
  if (!reduceMotion && window.Lenis) {
    lenis = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    });
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }

  /* ---------------- GSAP setup ---------------- */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    /* ---- Nav: hide on scroll down, show on scroll up ---- */
    const nav = document.querySelector('.nav');
    let lastY = 0;
    ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate(self) {
        const y = self.scroll();
        if (y > lastY && y > 200) {
          gsap.to(nav, { yPercent: -120, duration: .4, ease: 'power2.out' });
        } else {
          gsap.to(nav, { yPercent: 0, duration: .4, ease: 'power2.out' });
        }
        lastY = y;
      }
    });

    /* ---- Hero: brand logo entrance (first thing seen) + split-line title ---- */
    const rows = document.querySelectorAll('.hero-title .row > span');
    gsap.set('.hero-brand-logo, .hero-brand-word', { opacity: 0 });
    gsap.set('.hero-brand-logo', { scale: .6, transformOrigin: '50% 50%' });
    gsap.set('.hero-brand-word', { letterSpacing: '.5em' });
    const heroTl = gsap.timeline({ delay: .15 });
    heroTl
      .to('.hero-brand-logo', { opacity: 1, scale: 1, duration: 1, ease: 'back.out(1.6)' }, 0)
      .to('.hero-brand-word', { opacity: 1, letterSpacing: '.28em', duration: 1, ease: 'power2.out' }, .1)
      .to('.hero-brand-logo', {
        filter: 'drop-shadow(0 0 26px rgba(111,220,140,.85)) drop-shadow(0 0 55px rgba(111,220,140,.4))',
        duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: 1
      }, .2);
    if (rows.length) {
      gsap.set(rows, { yPercent: 110, opacity: 0 });
      heroTl
        .to(rows, {
          yPercent: 0, opacity: 1, duration: 1.1, ease: 'expo.out',
          stagger: .12
        }, .35)
        .from('.hero-eyebrow-row', { opacity: 0, y: -14, duration: .8, ease: 'power2.out' }, .35)
        .from('.hero-side p, .hero-ctas', { opacity: 0, y: 20, duration: .9, ease: 'power2.out', stagger: .1 }, .65)
        .from('.scroll-cue', { opacity: 0, duration: 1 }, .9);
    }

    /* ---- Hero cinematic exit on scroll ---- */
    gsap.timeline({
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .6 }
    })
    .to('.hero-fallback, .hero-bg video', { scale: 1.12, filter: 'blur(2px)', ease: 'none' }, 0)
    .to('.hero-content', { opacity: 0, y: -60, ease: 'none' }, 0)
    .to('.hero-overlay', { opacity: 1, ease: 'none' }, 0);

    /* ---- Leaves: gentle wind drift (idle) + scroll parallax, site-wide ---- */
    document.querySelectorAll('.leaf-img').forEach((leaf) => {
      const speed = parseFloat(leaf.dataset.speed || .4);
      const baseRot = parseFloat(leaf.dataset.rot || 0);
      gsap.set(leaf, { rotate: baseRot });

      // idle wind-drift loop — extremely soft float + rotation wobble
      const dur = 5 + Math.random()*3;
      gsap.to(leaf, {
        y: '+=18', x: '+=10', rotate: baseRot + (Math.random()>.5?6:-6),
        duration: dur, ease: 'sine.inOut', repeat: -1, yoyo: true,
        delay: Math.random()*2
      });

      // scroll parallax relative to the section it lives in
      const section = leaf.closest('section') || leaf.parentElement;
      gsap.to(leaf, {
        yPercent: 30 * speed,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });

    /* ---- Growth line: draws itself down the page ---- */
    const growthPath = document.getElementById('growthPath');
    if (growthPath) {
      const len = growthPath.getTotalLength();
      growthPath.style.strokeDasharray = len;
      growthPath.style.strokeDashoffset = len;
      ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: .3,
        onUpdate(self) {
          growthPath.style.strokeDashoffset = len * (1 - self.progress);
        }
      });
    }

    /* ---- Generic reveal-on-scroll ----
       gsap.set hides the element only now that GSAP is confirmed loaded,
       so there is never a state where content is invisible without JS. */
    gsap.utils.toArray('.reveal').forEach((el) => {
      gsap.set(el, { opacity: 0, y: 34 });
      gsap.to(el, {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });

    /* ---- Section eyebrow / heading micro-stagger ---- */
    document.querySelectorAll('.section-head').forEach((head) => {
      const items = [head.querySelector('.eyebrow'), head.querySelector('h2'), head.querySelector('p')].filter(Boolean);
      gsap.from(items, {
        opacity: 0, y: 26, duration: .9, ease: 'power3.out', stagger: .12,
        scrollTrigger: { trigger: head, start: 'top 85%', once: true }
      });
    });

    /* ---- Gallery items: masked reveal ---- */
    gsap.utils.toArray('.g-item').forEach((item, i) => {
      gsap.fromTo(item,
        { clipPath: 'inset(12% 12% 12% 12%)', opacity: 0 },
        {
          clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.1, ease: 'power3.out',
          delay: (i % 3) * .06,
          scrollTrigger: { trigger: item, start: 'top 92%', once: true }
        }
      );
    });

    /* ---- Numbers: animated counters ---- */
    document.querySelectorAll('[data-counter]').forEach((el) => {
      const target = parseFloat(el.dataset.target || '0');
      const suffix = el.dataset.suffix || '';
      const counter = { val: 0 };
      ScrollTrigger.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter() {
          gsap.to(counter, {
            val: target, duration: 1.6, ease: 'power2.out',
            onUpdate() {
              el.textContent = (target % 1 === 0 ? Math.round(counter.val) : counter.val.toFixed(1)) + suffix;
            }
          });
        }
      });
    });

    /* ---- Diff cards subtle stagger ---- */
    gsap.from('.diff-card', {
      opacity: 0, y: 30, duration: .8, ease: 'power3.out', stagger: .06,
      scrollTrigger: { trigger: '.diff-grid', start: 'top 88%', once: true }
    });

    /* ---- CTA final headline reveal ---- */
    gsap.from('.cta-final h2', {
      opacity: 0, y: 40, duration: 1.1, ease: 'power3.out',
      scrollTrigger: { trigger: '.cta-final', start: 'top 75%', once: true }
    });
  }

  /* ---------------- Marquee infinite scroll ---------------- */
  const track = document.querySelector('.marquee-track');
  if (track && window.gsap) {
    gsap.to(track, { xPercent: -50, duration: 22, ease: 'none', repeat: -1 });
  }

  /* ---------------- Reels: native scroll carousel (no external library) ---------------- */
  const reelsTrack = document.querySelector('.reels-swiper');
  if (reelsTrack) {
    reelsTrack.style.cursor = 'grab';
    const scrollByCard = (dir) => {
      const card = reelsTrack.querySelector('.swiper-slide');
      const step = card ? card.getBoundingClientRect().width + 20 : 280;
      reelsTrack.scrollBy({ left: dir * step, behavior: 'smooth' });
    };
    document.querySelector('.reels-prev')?.addEventListener('click', () => scrollByCard(-1));
    document.querySelector('.reels-next')?.addEventListener('click', () => scrollByCard(1));

    // drag-to-scroll with mouse (touch works natively via overflow-x)
    let isDown = false, startX = 0, startScroll = 0;
    reelsTrack.addEventListener('mousedown', (e) => {
      isDown = true; reelsTrack.style.cursor = 'grabbing';
      startX = e.pageX; startScroll = reelsTrack.scrollLeft;
    });
    window.addEventListener('mouseup', () => { isDown = false; reelsTrack.style.cursor = 'grab'; });
    reelsTrack.addEventListener('mouseleave', () => { isDown = false; reelsTrack.style.cursor = 'grab'; });
    reelsTrack.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      reelsTrack.scrollLeft = startScroll - (e.pageX - startX);
    });
  }

  /* ---------------- Portfolio filter pills ---------------- */
  const pills = document.querySelectorAll('.pill');
  const galleryItems = document.querySelectorAll('.g-item');
  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      const filter = pill.dataset.filter;
      galleryItems.forEach((item) => {
        const show = filter === 'todos' || item.dataset.cat === filter;
        item.classList.toggle('is-hidden', !show);
        if (window.gsap && show) {
          gsap.fromTo(item, { opacity: 0, scale: .96 }, { opacity: 1, scale: 1, duration: .5, ease: 'power2.out' });
        }
      });
    });
  });

  /* ---------------- GLightbox: portfolio gallery ---------------- */
  if (window.GLightbox) {
    GLightbox({ selector: '[data-glightbox]', touchNavigation: true, loop: true, zoomable: true });
  }

  /* ---------------- Microinteractions: tilt + cursor glow on cards ---------------- */
  if (window.gsap && !reduceMotion && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      gsap.set(card, { transformPerspective: 800 });
      const qx = gsap.quickTo(card, 'rotationY', { duration: .5, ease: 'power3.out' });
      const qy = gsap.quickTo(card, 'rotationX', { duration: .5, ease: 'power3.out' });
      const qs = gsap.quickTo(card, 'y', { duration: .4, ease: 'power3.out' });
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        qx((px - .5) * 8);
        qy((.5 - py) * 8);
        card.style.setProperty('--mx', (px * 100) + '%');
        card.style.setProperty('--my', (py * 100) + '%');
      });
      card.addEventListener('mouseenter', () => qs(-4));
      card.addEventListener('mouseleave', () => { qx(0); qy(0); qs(0); });
    });
  }

  /* ---------------- Reel tiles: open video in elegant modal ---------------- */
  const modal = document.getElementById('videoModal');
  const modalPlayer = document.getElementById('videoModalPlayer');
  const modalTag = document.getElementById('videoModalTag');
  const modalTitle = document.getElementById('videoModalTitle');

  function openVideoModal(src, tag, title) {
    if (!modal || !modalPlayer) return;
    modalPlayer.src = src;
    modalTag.textContent = tag || '';
    modalTitle.textContent = title || '';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalPlayer.play().catch(() => {});
    if (lenis) lenis.stop();
  }
  function closeVideoModal() {
    if (!modal || !modalPlayer) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    modalPlayer.pause();
    modalPlayer.removeAttribute('src');
    modalPlayer.load();
    if (lenis) lenis.start();
  }
  document.querySelectorAll('.reel-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      openVideoModal(tile.dataset.video, tile.dataset.tag, tile.dataset.title);
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeVideoModal);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) closeVideoModal();
  });


  /* ---------------- Mobile nav toggle (simple) ---------------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.style.display === 'flex';
      navLinks.style.cssText = open
        ? ''
        : 'display:flex; position:fixed; inset:0; flex-direction:column; align-items:center; justify-content:center; gap:34px; background:#0a0d0a; font-size:22px; z-index:99;';
      navToggle.textContent = open ? '☰' : '✕';
    });
    navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
      navLinks.style.cssText = '';
      navToggle.textContent = '☰';
    }));
  }

})();
