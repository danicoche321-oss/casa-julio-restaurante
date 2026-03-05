/* ============================================================
   CASA JULIO – Restaurant Website · JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- NAVBAR SCROLL ---- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- HAMBURGER MOBILE MENU ---- */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on nav link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
      document.body.style.overflow = '';
    });
  });

  /* ---- HERO SCROLL CTA ---- */
  const heroScroll = document.getElementById('heroScroll');
  if (heroScroll) {
    heroScroll.addEventListener('click', () => {
      document.getElementById('nosotros')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ---- MENU TABS ---- */
  const tabs   = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.tab);
      if (target) target.classList.add('active');
    });
  });

  /* ---- REVIEWS SLIDER ---- */
  const cards    = Array.from(document.querySelectorAll('.review-card'));
  const dotsWrap = document.getElementById('sliderDots');
  const prevBtn  = document.getElementById('prevReview');
  const nextBtn  = document.getElementById('nextReview');
  const VISIBLE  = 3; // How many cards to show at once
  let current    = 0;

  function buildDots() {
    const count = Math.ceil(cards.length / VISIBLE);
    dotsWrap.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('div');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }
  }

  function goTo(page) {
    const pages = Math.ceil(cards.length / VISIBLE);
    current = ((page % pages) + pages) % pages;
    const start = current * VISIBLE;
    cards.forEach((c, i) => c.classList.toggle('visible', i >= start && i < start + VISIBLE));
    dotsWrap.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
  }

  prevBtn?.addEventListener('click', () => goTo(current - 1));
  nextBtn?.addEventListener('click', () => goTo(current + 1));

  buildDots();
  goTo(0);

  // Auto-advance slider every 5s
  let autoSlide = setInterval(() => goTo(current + 1), 5000);
  [prevBtn, nextBtn].forEach(btn => btn?.addEventListener('click', () => {
    clearInterval(autoSlide);
    autoSlide = setInterval(() => goTo(current + 1), 5000);
  }));

  /* ---- PERSONAS COUNTER ---- */
  const persCount = document.getElementById('persCount');
  let personas = 2;

  document.getElementById('persLess')?.addEventListener('click', () => {
    if (personas > 1) { personas--; persCount.textContent = personas; }
  });
  document.getElementById('persMore')?.addEventListener('click', () => {
    if (personas < 20) { personas++; persCount.textContent = personas; }
  });

  /* ---- FORM SUBMISSION ---- */
  const form        = document.getElementById('reservaForm');
  const formSuccess = document.getElementById('formSuccess');
  const submitBtn   = document.getElementById('submitReserva');

  // Set min date to today
  const fechaInput = document.getElementById('fecha');
  if (fechaInput) {
    const today = new Date().toISOString().split('T')[0];
    fechaInput.setAttribute('min', today);
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    submitBtn.textContent = 'Enviando…';
    submitBtn.disabled = true;

    // Simulate async send (demo)
    setTimeout(() => {
      form.querySelectorAll('input, select, textarea').forEach(el => el.value = '');
      personas = 2;
      if (persCount) persCount.textContent = '2';
      submitBtn.textContent = '✓ Enviado';
      formSuccess?.classList.add('visible');

      setTimeout(() => {
        submitBtn.textContent = 'Confirmar Reserva';
        submitBtn.disabled = false;
        formSuccess?.classList.remove('visible');
      }, 5000);
    }, 1200);
  });

  /* ---- ANIMATED STATS COUNTER ---- */
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsTriggered = false;

  function animateStats() {
    statNumbers.forEach(el => {
      const target  = parseInt(el.dataset.target, 10);
      const duration = 1800;
      const step     = 16;
      const steps    = Math.floor(duration / step);
      let count = 0;

      const ease = (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

      const timer = setInterval(() => {
        count++;
        const progress = ease(count / steps);
        el.textContent = Math.round(progress * target).toLocaleString('es-ES');
        if (count >= steps) {
          el.textContent = target.toLocaleString('es-ES');
          clearInterval(timer);
        }
      }, step);
    });
  }

  /* ---- INTERSECTION OBSERVER (reveal + stats) ---- */
  const revealEls = document.querySelectorAll('.reveal');
  const statsBand = document.querySelector('.stats-band');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));

  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !statsTriggered) {
      statsTriggered = true;
      animateStats();
    }
  }, { threshold: 0.4 });

  if (statsBand) statsObserver.observe(statsBand);

  /* ---- ADD REVEAL CLASSES DYNAMICALLY ---- */
  const revealTargets = document.querySelectorAll(
    '.about-text, .about-visual, .highlight-item, .specialty-card, ' +
    '.tapa-row, .dish-item, .review-card, .contact-detail-item, ' +
    '.gallery-item, .menu-intro-card, .menu-cols, .tapas-grid'
  );

  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    if (i % 3 === 1) el.classList.add('reveal-delay-1');
    if (i % 3 === 2) el.classList.add('reveal-delay-2');
    observer.observe(el);
  });

  /* ---- ACTIVE NAV LINK ON SCROLL ---- */
  const sections = document.querySelectorAll('section[id], div[id="contacto"]');
  const navItems = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navItems.forEach(link => {
          link.classList.toggle('active-link', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => sectionObserver.observe(s));

  /* ---- GALLERY LIGHTBOX (simple) ---- */
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;

      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.92);
        display:flex;align-items:center;justify-content:center;cursor:zoom-out;
        animation:fadePanel 0.3s ease;
      `;
      const clone = document.createElement('img');
      clone.src = img.src;
      clone.alt = img.alt;
      clone.style.cssText = 'max-width:90vw;max-height:88vh;border-radius:12px;object-fit:contain;box-shadow:0 30px 80px rgba(0,0,0,0.6);';
      overlay.appendChild(clone);
      document.body.appendChild(overlay);
      document.body.style.overflow = 'hidden';

      overlay.addEventListener('click', () => {
        overlay.remove();
        document.body.style.overflow = '';
      });
    });
  });

  /* ---- ACTIVE LINK STYLE ---- */
  const style = document.createElement('style');
  style.textContent = '.nav-link.active-link { color: var(--gold-light) !important; }';
  document.head.appendChild(style);

});
