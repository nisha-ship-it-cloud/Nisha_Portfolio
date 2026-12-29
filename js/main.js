(function () {
  'use strict';

  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  };

  const closeMenu = () => {
    if (!navToggle || !navMenu) return;
    navToggle.classList.remove('is-open');
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-open');
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMenu();
      } else {
        navToggle.classList.add('is-open');
        navMenu.classList.add('is-open');
        navToggle.setAttribute('aria-expanded', 'true');
        navToggle.setAttribute('aria-label', 'Close menu');
        document.body.classList.add('nav-open');
      }
    });

    navMenu.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (!navMenu.classList.contains('is-open')) return;
      if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) {
        closeMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  const updateActiveLink = (id) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === '#' + id;
      link.classList.toggle('active', isActive);
      if (isActive) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  };

  const setupScrollSpy = () => {
    if (!sections.length) return;

    let ticking = false;
    const sync = () => {
      const scrollPos = window.scrollY + (header ? header.offsetHeight : 0) + 120;
      let current = sections[0].id;
      sections.forEach((section) => {
        if (section.offsetTop <= scrollPos) current = section.id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1].id;
      }
      updateActiveLink(current);
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(sync);
      },
      { passive: true }
    );
    sync();
  };

  const setupReveals = () => {
    const targets = document.querySelectorAll(
      '.section-header, .hero-copy, .hero-visual, .about-body, .value-card, .timeline-item, .skill-card, .project-card, .goals-intro, .goals-focus, .contact-info, .contact-form-wrap'
    );
    if (!targets.length) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    targets.forEach((el, index) => {
      el.classList.add('reveal');
      el.style.transitionDelay = Math.min(index % 4, 3) * 55 + 'ms';
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    targets.forEach((el) => observer.observe(el));
  };

  const setupPlaceholderLinks = () => {
    document.querySelectorAll('[data-placeholder="true"]').forEach((link) => {
      link.addEventListener('click', (event) => event.preventDefault());
    });
  };

  const setupPortraitFallback = () => {
    const portrait = document.querySelector('.portrait-img');
    if (!portrait) return;
    const fallback = 'assets/profile-placeholder.svg';
    const applyFallback = () => {
      if (portrait.dataset.fallbackApplied) return;
      portrait.dataset.fallbackApplied = 'true';
      portrait.src = fallback;
    };
    portrait.addEventListener('error', applyFallback);
    if (portrait.complete && portrait.naturalWidth === 0) applyFallback();
  };

  const setupForm = () => {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const feedback = document.getElementById('form-feedback');
    const fields = {
      name: document.getElementById('name'),
      email: document.getElementById('email'),
      subject: document.getElementById('subject'),
      message: document.getElementById('message')
    };
    const errors = {
      name: document.getElementById('err-name'),
      email: document.getElementById('err-email'),
      subject: document.getElementById('err-subject'),
      message: document.getElementById('err-message')
    };

    const validateField = (key) => {
      const input = fields[key];
      const errorEl = errors[key];
      if (!input || !errorEl) return true;
      const value = input.value.trim();
      let message = '';

      if (!value) {
        message = 'This field is required.';
      } else if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        message = 'Please enter a valid email address.';
      }

      errorEl.textContent = message;
      input.classList.toggle('has-error', Boolean(message));
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
      return !message;
    };

    Object.keys(fields).forEach((key) => {
      const input = fields[key];
      if (!input) return;
      input.addEventListener('blur', () => validateField(key));
      input.addEventListener('input', () => {
        if (input.classList.contains('has-error')) validateField(key);
        if (feedback) feedback.textContent = '';
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let valid = true;
      Object.keys(fields).forEach((key) => {
        if (!validateField(key)) valid = false;
      });

      if (!valid) {
        const firstError = Object.keys(fields).find((key) => fields[key].classList.contains('has-error'));
        if (firstError && fields[firstError]) fields[firstError].focus();
        if (feedback) feedback.textContent = 'Please fix the highlighted fields before sending.';
        return;
      }

      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const subject = fields.subject.value.trim();
      const messageBody = fields.message.value.trim();
      const subjectLine = `Portfolio inquiry: ${subject}`;
      const body = `Hello Nisha,\n\n${messageBody}\n\nFrom: ${name}\nEmail: ${email}`;
      const mailto = `mailto:nishalyadavy@gmail.com?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(body)}`;

      window.location.href = mailto;
      if (feedback) feedback.textContent = 'Opening your email app with the message ready to send.';
      form.reset();
      Object.keys(fields).forEach((key) => {
        if (errors[key]) errors[key].textContent = '';
        if (fields[key]) {
          fields[key].classList.remove('has-error');
          fields[key].removeAttribute('aria-invalid');
        }
      });
    });
  };

  const setupAnchorOffset = () => {
    const headerOffset = () => (header ? header.offsetHeight : 0) + 12;
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        if (link.hasAttribute('data-placeholder')) return;
        const id = link.getAttribute('href').slice(1);
        if (!id) return;
        const target = document.getElementById(id);
        if (!target) return;
        event.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - headerOffset();
        window.scrollTo({ top, behavior: 'smooth' });
        if (history.replaceState) history.replaceState(null, '', '#' + id);
      });
    });
  };

  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });
  setupAnchorOffset();
  setupScrollSpy();
  setupReveals();
  setupPlaceholderLinks();
  setupPortraitFallback();
  setupForm();
})();
