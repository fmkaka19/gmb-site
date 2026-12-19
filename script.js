/* RankPro SEO — Interactive Scripts */
(() => {
  'use strict';

  // Dynamic copyright year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Sticky header border on scroll
  const header = document.getElementById('siteHeader');
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Mobile navigation drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const iconOpen = document.getElementById('menuIconOpen');
  const iconClose = document.getElementById('menuIconClose');

  const setMenuState = (open) => {
    if (!menuToggle || !mobileNav) return;
    mobileNav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    if (iconOpen && iconClose) {
      iconOpen.style.display = open ? 'none' : 'block';
      iconClose.style.display = open ? 'block' : 'none';
    }
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('open');
      setMenuState(!isOpen);
    });
  }

  if (mobileNav) {
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('open')) {
      setMenuState(false);
    }
  });

  // FAQ Accordion
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));

  const syncFaqHeights = () => {
    faqItems.forEach((item) => {
      const answer = item.querySelector('.faq-answer');
      if (!answer) return;
      if (item.classList.contains('open')) {
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      } else {
        answer.style.maxHeight = '0px';
      }
    });
  };

  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
      syncFaqHeights();
    });
  });

  syncFaqHeights();
  window.addEventListener('resize', syncFaqHeights);

  // Subtle scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  // Audit Form validation & feedback
  const auditForm = document.getElementById('auditForm');
  const formStatus = document.getElementById('formStatus');

  if (auditForm && formStatus) {
    auditForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const businessName = auditForm.businessName.value.trim();
      const city = auditForm.city.value.trim();
      const email = auditForm.email.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!businessName || !city || !emailValid) {
        formStatus.textContent = 'Please enter your business name, city, and a valid email address.';
        formStatus.classList.add('visible');
        return;
      }

      formStatus.textContent = `Thanks! Your free GMB audit request for ${businessName} (${city}) is ready. We'll follow up at ${email} within 24 hours.`;
      formStatus.classList.add('visible');
      auditForm.reset();
    });
  }
})();
