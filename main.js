/* ============================================================
   NOOR INTERIOR — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── NAV SCROLL ────────────────────────────────────────── */
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── HAMBURGER ─────────────────────────────────────────── */
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      hamburger.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      if (hamburger.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(4px, 4px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(4px, -4px)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }));
  }

  /* ── HERO REVEAL ───────────────────────────────────────── */
  const hero = document.querySelector('.hero');
  if (hero) {
    setTimeout(() => hero.classList.add('revealed'), 100);
    const heroBgImg = hero.querySelector('.hero-bg img');
    if (heroBgImg) {
      if (heroBgImg.complete) heroBgImg.classList.add('loaded');
      else heroBgImg.addEventListener('load', () => heroBgImg.classList.add('loaded'));
    }
  }

  /* ── SCROLL REVEAL ─────────────────────────────────────── */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

  /* ── DRAG SCROLL (portfolio track) ─────────────────────── */
  const tracks = document.querySelectorAll('.portfolio-track-wrap');
  tracks.forEach(track => {
    let isDown = false, startX, scrollLeft;
    track.addEventListener('mousedown', e => {
      isDown = true; track.classList.add('active');
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });
    track.addEventListener('mouseleave', () => { isDown = false; track.classList.remove('active'); });
    track.addEventListener('mouseup', () => { isDown = false; track.classList.remove('active'); });
    track.addEventListener('mousemove', e => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.5;
      track.scrollLeft = scrollLeft - walk;
    });
  });

  /* ── BEFORE/AFTER SLIDER ────────────────────────────────── */
  const sliders = document.querySelectorAll('.slider-wrap');
  sliders.forEach(wrap => {
    const after = wrap.querySelector('.slider-after');
    const handle = wrap.querySelector('.slider-handle');
    if (!after || !handle) return;
    let dragging = false;

    const setPosition = (x) => {
      const rect = wrap.getBoundingClientRect();
      const pct = Math.min(100, Math.max(0, ((x - rect.left) / rect.width) * 100));
      after.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      handle.style.left = pct + '%';
    };

    wrap.addEventListener('mousedown', e => { dragging = true; setPosition(e.clientX); });
    window.addEventListener('mousemove', e => { if (dragging) setPosition(e.clientX); });
    window.addEventListener('mouseup', () => { dragging = false; });

    wrap.addEventListener('touchstart', e => { dragging = true; setPosition(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('touchmove', e => { if (dragging) setPosition(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('touchend', () => { dragging = false; });

    setPosition(wrap.getBoundingClientRect().left + wrap.offsetWidth * 0.5);
  });

  /* ── LANGUAGE TOGGLE ────────────────────────────────────── */
  const langBtns = document.querySelectorAll('.nav-lang');
  let currentLang = localStorage.getItem('noor-lang') || 'en';
  applyLang(currentLang);

  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'ar' : 'en';
      localStorage.setItem('noor-lang', currentLang);
      applyLang(currentLang);
    });
  });

  function applyLang(lang) {
    document.body.classList.toggle('arabic', lang === 'ar');
    document.documentElement.lang = lang;
    langBtns.forEach(b => b.textContent = lang === 'en' ? 'عربي' : 'English');

    document.querySelectorAll('[data-en]').forEach(el => {
      el.textContent = lang === 'en' ? el.dataset.en : (el.dataset.ar || el.dataset.en);
    });
    document.querySelectorAll('[data-en-html]').forEach(el => {
      el.innerHTML = lang === 'en' ? el.dataset.enHtml : (el.dataset.arHtml || el.dataset.enHtml);
    });
    document.querySelectorAll('.lang-en').forEach(el => el.style.display = lang === 'en' ? '' : 'none');
    document.querySelectorAll('.lang-ar').forEach(el => el.style.display = lang === 'ar' ? '' : 'none');

    if (lang === 'ar') {
      document.querySelectorAll('.concept-quote, .about-chapter-title').forEach(el => {
        el.style.direction = 'rtl'; el.style.textAlign = 'right';
        el.style.borderLeft = 'none'; el.style.borderRight = '2px solid var(--gold)';
        el.style.paddingLeft = '0'; el.style.paddingRight = '2rem';
      });
    } else {
      document.querySelectorAll('.concept-quote, .about-chapter-title').forEach(el => {
        el.style.direction = ''; el.style.textAlign = '';
        el.style.borderLeft = ''; el.style.borderRight = '';
        el.style.paddingLeft = ''; el.style.paddingRight = '';
      });
    }
  }

  /* ── LOGO FALLBACK ──────────────────────────────────────── */
  document.querySelectorAll('.nav-logo').forEach(img => {
    img.addEventListener('error', () => {
      img.style.display = 'none';
      const fallback = img.nextElementSibling;
      if (fallback && fallback.classList.contains('nav-logo-text')) fallback.style.display = 'block';
    });
  });

  /* ── SMOOTH ANCHOR LINKS ────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

});
