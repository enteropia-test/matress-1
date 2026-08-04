// ========================================================
// Interio — landing page interactions
// ========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------
     1. Active nav link (based on current page)
  --------------------------------------------------- */
  const navLinks = document.querySelectorAll('.nav a');
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    if (link.dataset.page === currentPage) link.classList.add('active');
  });

  /* ---------------------------------------------------
     2. Sticky header — solid background after scrolling
  --------------------------------------------------- */
  const header = document.getElementById('site-header');
  const HEADER_THRESHOLD = 40;

  const onScrollHeader = () => {
    if (window.scrollY > HEADER_THRESHOLD) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* ---------------------------------------------------
     3. Mobile nav toggle
  --------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const nav = document.querySelector('.nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      nav.classList.toggle('nav-open');
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        nav.classList.remove('nav-open');
      });
    });
  }

  /* ---------------------------------------------------
     4. Scroll-reveal animations (IntersectionObserver)
  --------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------------------------------------------------
     5. Animated stat counter ("500+ Happy Clients")
  --------------------------------------------------- */
  const counterEl = document.querySelector('.counter');

  if (counterEl) {
    const target = parseInt(counterEl.dataset.target, 10) || 0;
    const duration = 1400;
    let started = false;

    const animateCounter = () => {
      if (started) return;
      started = true;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        counterEl.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter();
            counterObserver.disconnect();
          }
        });
      }, { threshold: 0.6 });
      counterObserver.observe(counterEl);
    } else {
      counterEl.textContent = target;
    }
  }

  /* ---------------------------------------------------
     6. Subtle parallax on hero image
  --------------------------------------------------- */
  const heroParallax = document.getElementById('heroParallax');
  const heroSection = document.querySelector('.hero');

  if (heroParallax && heroSection) {
    const onScrollParallax = () => {
      const rect = heroSection.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const offset = window.scrollY * 0.15;
      heroParallax.style.transform = `translateY(${offset}px) scale(1.08)`;
    };
    onScrollParallax();
    window.addEventListener('scroll', onScrollParallax, { passive: true });
  }

  /* ---------------------------------------------------
     7. Back-to-top button
  --------------------------------------------------- */
  const backToTop = document.getElementById('backToTop');

  if (backToTop) {
    const onScrollBackToTop = () => {
      if (window.scrollY > 600) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    };
    onScrollBackToTop();
    window.addEventListener('scroll', onScrollBackToTop, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
