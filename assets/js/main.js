/**
 * praful.fit — main.js
 * =====================
 * Modular vanilla JavaScript for a static, GitHub Pages-ready site.
 *
 * Modules (called on DOMContentLoaded):
 *   - initNavbar()          Scroll-triggered background + active link state
 *   - initMobileMenu()      Hamburger toggle, ESC close, focus trap
 *   - initSmoothScroll()    Offset-aware smooth scrolling for anchor links
 *   - initRevealObserver()  Intersection Observer for .reveal elements
 *
 * Future modules (added each milestone):
 *   - initCounters()        Animated stat counters
 *   - initGallery()         Transformation grid stagger
 *   - initForm()            Contact form validation + Formspree submit
 */

'use strict';

/* ============================================================
   UTILITY HELPERS
============================================================ */

/**
 * Shorthand querySelector
 * @param {string} selector
 * @param {Element|Document} [root=document]
 * @returns {Element|null}
 */
const qs = (selector, root = document) => root.querySelector(selector);

/**
 * Shorthand querySelectorAll (returns Array)
 * @param {string} selector
 * @param {Element|Document} [root=document]
 * @returns {Element[]}
 */
const qsa = (selector, root = document) => [...root.querySelectorAll(selector)];

/**
 * Get navbar height for scroll offset calculations
 * @returns {number}
 */
const getNavbarHeight = () => {
  const navbar = qs('#navbar');
  return navbar ? navbar.offsetHeight : 72;
};


/* ============================================================
   MODULE 1: NAVBAR
   - Adds `.is-scrolled` class when page scrolled > threshold
   - Updates active link based on viewport position
============================================================ */
function initNavbar() {
  const navbar = qs('#navbar');
  if (!navbar) return;

  const SCROLL_THRESHOLD = 80;
  const navLinks = qsa('.navbar__link');

  /**
   * Toggle scrolled class on navbar
   */
  function handleScroll() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }

    updateActiveLink();
  }

  /**
   * Highlight the nav link whose section is currently in viewport
   */
  function updateActiveLink() {
    const scrollPos = window.scrollY + getNavbarHeight() + 40;

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;

      const section = qs(href);
      if (!section) return;

      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
        navLinks.forEach((l) => l.removeAttribute('aria-current'));
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  // Throttled scroll listener using requestAnimationFrame
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // Run on init
  handleScroll();
}


/* ============================================================
   MODULE 2: MOBILE MENU
   - Toggle open/close with hamburger button
   - Close on ESC, on link click, on outside click
   - Focus trap when menu is open
   - ARIA state management
============================================================ */
function initMobileMenu() {
  const hamburger  = qs('#hamburger-btn');
  const mobileMenu = qs('#mobile-menu');
  const mobileLinks = qsa('.mobile-menu__link, .mobile-menu__cta', mobileMenu);

  if (!hamburger || !mobileMenu) return;

  let isOpen = false;

  /**
   * Open the mobile menu
   */
  function openMenu() {
    isOpen = true;
    hamburger.classList.add('is-active');
    mobileMenu.classList.add('is-open');
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Close navigation menu');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Move focus into menu
    const firstLink = qs('.mobile-menu__link', mobileMenu);
    if (firstLink) {
      setTimeout(() => firstLink.focus(), 100);
    }
  }

  /**
   * Close the mobile menu
   */
  function closeMenu() {
    isOpen = false;
    hamburger.classList.remove('is-active');
    mobileMenu.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation menu');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    hamburger.focus();
  }

  /**
   * Toggle menu
   */
  function toggleMenu() {
    isOpen ? closeMenu() : openMenu();
  }

  /**
   * Simple focus trap within the mobile menu
   * @param {KeyboardEvent} e
   */
  function trapFocus(e) {
    if (!isOpen || e.key !== 'Tab') return;

    const focusable = qsa(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      mobileMenu
    );

    if (!focusable.length) return;

    const first = focusable[0];
    const last  = focusable[focusable.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  // Hamburger click
  hamburger.addEventListener('click', toggleMenu);

  // Close on nav link or CTA click
  mobileLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Close on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) closeMenu();
    trapFocus(e);
  });

  // Close on outside click (click on overlay area)
  mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) closeMenu();
  });
}


/* ============================================================
   MODULE 3: SMOOTH SCROLL
   - Intercepts all anchor links (#section)
   - Accounts for fixed navbar height offset
   - Works across desktop and mobile
============================================================ */
function initSmoothScroll() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;

    const target = qs(targetId);
    if (!target) return;

    e.preventDefault();

    const navHeight = getNavbarHeight();
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({
      top: targetTop,
      behavior: 'smooth',
    });

    // Update URL without jump
    history.pushState(null, '', targetId);

    // Shift focus to section for accessibility
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });
}


/* ============================================================
   MODULE 4: INTERSECTION OBSERVER (Reveal Animations)
   - Observes all elements with class `.reveal`
   - Adds `.is-visible` when they enter the viewport
   - One-shot: once revealed, stops observing
============================================================ */
function initRevealObserver() {
  const revealEls = qsa('.reveal');
  if (!revealEls.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px', /* Trigger slightly before fully in view */
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Reveal once only
      }
    });
  }, observerOptions);

  revealEls.forEach((el) => observer.observe(el));
}


/* ============================================================
   MODULE 5: COUNTER ANIMATION
   - Triggered when .stats-item enters viewport via IO
   - Animates from 0 to data-target using easeOutQuart
   - Supports decimal values via data-decimals attribute
   - Runs once only; data-animated flag prevents re-run
============================================================ */
function initCounters() {
  const counterEls = qsa('.stats-item__number[data-target]');
  if (!counterEls.length) return;

  /**
   * Ease out quart — fast start, slow end
   * @param {number} t  normalised time 0-1
   * @returns {number}
   */
  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  /**
   * Animate a single counter element
   * @param {Element} el
   */
  function animateCounter(el) {
    if (el.dataset.animated) return;
    el.dataset.animated = 'true';

    const target   = parseFloat(el.dataset.target);
    const suffix   = el.dataset.suffix   || '';
    const decimals = parseInt(el.dataset.decimals, 10) || 0;
    const duration = 1800; // ms
    let startTime  = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed  = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value    = easeOutQuart(progress) * target;

      el.textContent = value.toFixed(decimals) + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toFixed(decimals) + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  counterEls.forEach((el) => observer.observe(el));
}


/* ============================================================
   MODULE 6: TRANSFORMATIONS — FILTER + LIGHTBOX + STORY MODAL
   - Dynamic cards are rendered by transformations.js first
   - Filter buttons toggle gallery cards by data-category
   - Lightbox opens when the image overlay (+) is clicked
   - Story modal opens when "View Story →" CTA is clicked
   - Keyboard: ESC closes both, ← → navigates lightbox
   - Click on backdrop closes the active modal
============================================================ */
function initTransformations() {
  const filterBtns = qsa('.tf-filter-btn');
  const grid       = qs('#tf-grid');

  // ---- Lightbox elements ----
  const lightbox   = qs('#lightbox');
  const lbImg      = qs('#lightbox-img');
  const lbCaption  = qs('#lightbox-caption');
  const lbClose    = qs('#lightbox-close');
  const lbPrev     = qs('#lightbox-prev');
  const lbNext     = qs('#lightbox-next');
  const lbBackdrop = qs('#lightbox-backdrop');

  // ---- Story modal elements ----
  const storyModal     = qs('#story-modal');
  const smClose        = qs('#story-modal-close');
  const smBackdrop     = qs('#story-modal-backdrop');
  const smImg          = qs('#story-modal-img');
  const smGoal         = qs('#story-modal-goal');
  const smDuration     = qs('#story-modal-duration');
  const smResult       = qs('#story-modal-result');
  const smText         = qs('#story-modal-text');

  if (!filterBtns.length || !lightbox || !grid) return;

  // ---- Live card list (re-queried after render) ----
  function getCards() {
    return qsa('.tf-card', grid);
  }

  function getVisibleCards() {
    return getCards().filter((c) => !c.classList.contains('is-hidden'));
  }

  // ---- Filter ----
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');

      getCards().forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // ---- Lightbox ----
  let activeCards = [];
  let currentIdx  = 0;

  function openLightbox(card) {
    activeCards = getVisibleCards();
    currentIdx  = activeCards.indexOf(card);
    showSlide(currentIdx);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function showSlide(idx) {
    const card  = activeCards[idx];
    const img   = qs('.tf-card__img', card);
    const goal  = qs('.tf-card__goal', card);
    const dur   = qs('.tf-card__duration', card);
    const res   = qs('.tf-card__result', card);

    lbImg.src = img.src.replace('w=600', 'w=1400').replace('q=75', 'q=85');
    lbImg.alt = img.alt;
    lbCaption.textContent = `${goal.textContent}  ·  ${dur.textContent}  ·  ${res.textContent}`;

    lbPrev.style.display = activeCards.length > 1 ? 'flex' : 'none';
    lbNext.style.display = activeCards.length > 1 ? 'flex' : 'none';
  }

  function navigate(dir) {
    currentIdx = (currentIdx + dir + activeCards.length) % activeCards.length;
    showSlide(currentIdx);
  }

  lbClose.addEventListener('click', closeLightbox);
  lbBackdrop.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => navigate(-1));
  lbNext.addEventListener('click', () => navigate(1));

  // ---- Story Modal ----
  function openStoryModal(data) {
    if (!storyModal) return;
    smImg.src       = data.image.replace('w=600', 'w=900').replace('q=75', 'q=85');
    smImg.alt       = data.alt;
    smGoal.textContent     = data.goal;
    smDuration.textContent = data.duration;
    smResult.textContent   = data.result;
    smText.textContent     = data.story;

    storyModal.classList.add('is-open');
    storyModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    smClose.focus();
  }

  function closeStoryModal() {
    if (!storyModal) return;
    storyModal.classList.remove('is-open');
    storyModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (smClose)    smClose.addEventListener('click', closeStoryModal);
  if (smBackdrop) smBackdrop.addEventListener('click', closeStoryModal);

  // ---- Delegate click events on the grid ----
  grid.addEventListener('click', (e) => {
    // View Story CTA — stop propagation so card overlay doesn't open
    const ctaBtn = e.target.closest('.tf-card__story-cta');
    if (ctaBtn) {
      e.stopPropagation();
      const id   = ctaBtn.dataset.id;
      const data = (window.transformations || []).find((t) => t.id === id);
      if (data) openStoryModal(data);
      return;
    }

    // Image overlay — open lightbox
    const overlay = e.target.closest('.tf-card__overlay');
    if (overlay) {
      const card = overlay.closest('.tf-card');
      if (card) openLightbox(card);
      return;
    }

    // Full card keyboard / click for accessibility (but NOT the info strip area)
    const card = e.target.closest('.tf-card');
    if (card && !e.target.closest('.tf-card__info')) {
      openLightbox(card);
    }
  });

  // Keyboard on individual cards (Enter/Space opens lightbox unless focus is on CTA)
  grid.addEventListener('keydown', (e) => {
    const card = e.target.closest('.tf-card');
    if (!card) return;

    // If the focused element is the story CTA, let Enter/Space trigger natively
    if (e.target.classList.contains('tf-card__story-cta')) return;

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(card);
    }
  });

  // ---- Global keyboard shortcuts ----
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (storyModal && storyModal.classList.contains('is-open')) {
        closeStoryModal();
        return;
      }
      if (lightbox.classList.contains('is-open')) closeLightbox();
    }
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'ArrowLeft')  navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
  });

  // ---- Story modal CTA closes modal + scrolls to contact ----
  const smCta = qs('#story-modal-cta');
  if (smCta) {
    smCta.addEventListener('click', () => {
      closeStoryModal();
    });
  }
}


/* ============================================================
   MODULE 7: TESTIMONIALS SLIDER
   - Responsive: 3 cards desktop, 2 tablet, 1 mobile
   - Auto-advances every 6 s; pauses on hover
   - Manual prev/next arrows + dot navigation
   - Touch swipe support (no external lib)
   - Keyboard-accessible
============================================================ */
function initTestimonials() {
  const wrapper = qs('#tsl-wrapper');
  const track   = qs('#tsl-track');
  const prevBtn = qs('#tsl-prev');
  const nextBtn = qs('#tsl-next');
  const dots    = qsa('.tsl-dot');
  const slides  = qsa('.tsl-card', track);

  if (!wrapper || !track || !slides.length) return;

  const AUTOPLAY_DELAY = 6000;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentIndex = 0;
  let autoplayTimer = null;
  let touchStartX   = 0;
  let touchDeltaX   = 0;

  /** How many cards are visible at this viewport width */
  function getVisibleCount() {
    const w = window.innerWidth;
    if (w >= 1100) return 3;
    if (w >= 640)  return 2;
    return 1;
  }

  /** Total number of "pages" */
  function maxIndex() {
    return slides.length - getVisibleCount();
  }

  /** Move track to a specific index */
  function goTo(idx) {
    const total     = maxIndex();
    currentIndex    = Math.max(0, Math.min(idx, total));

    // Width of one card including gap
    const cardWidth = slides[0].offsetWidth;
    const gap       = parseInt(getComputedStyle(track).gap, 10) || 32;
    const offset    = currentIndex * (cardWidth + gap);

    track.style.transform = `translateX(-${offset}px)`;

    // Update dots
    dots.forEach((dot, i) => {
      const active = i === currentIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });

    // Update ARIA on slides
    slides.forEach((slide, i) => {
      const vis = i >= currentIndex && i < currentIndex + getVisibleCount();
      slide.setAttribute('aria-hidden', String(!vis));
    });
  }

  function next() { goTo(currentIndex + 1 > maxIndex() ? 0 : currentIndex + 1); }
  function prev() { goTo(currentIndex - 1 < 0 ? maxIndex() : currentIndex - 1); }

  // ---- Autoplay ----
  function startAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(next, AUTOPLAY_DELAY);
  }

  function stopAutoplay() {
    clearInterval(autoplayTimer);
  }

  // ---- Controls ----
  prevBtn.addEventListener('click', () => { prev(); startAutoplay(); });
  nextBtn.addEventListener('click', () => { next(); startAutoplay(); });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goTo(parseInt(dot.dataset.index, 10));
      startAutoplay();
    });
    dot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        goTo(parseInt(dot.dataset.index, 10));
        startAutoplay();
      }
    });
  });

  // ---- Pause on hover ----
  wrapper.addEventListener('mouseenter', stopAutoplay);
  wrapper.addEventListener('mouseleave', startAutoplay);

  // ---- Touch swipe ----
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchDeltaX = 0;
  }, { passive: true });

  track.addEventListener('touchmove', (e) => {
    touchDeltaX = e.touches[0].clientX - touchStartX;
  }, { passive: true });

  track.addEventListener('touchend', () => {
    if (Math.abs(touchDeltaX) > 50) {
      touchDeltaX < 0 ? next() : prev();
      startAutoplay();
    }
    touchDeltaX = 0;
  });

  // ---- Keyboard arrows ----
  wrapper.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  { prev(); startAutoplay(); }
    if (e.key === 'ArrowRight') { next(); startAutoplay(); }
  });

  // ---- Re-calculate on resize (debounced) ----
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => goTo(currentIndex), 150);
  });

  // ---- Init ----
  goTo(0);
  if (!prefersReducedMotion) {
    startAutoplay();
  }
}


/* ============================================================
   MODULE: FAQ ACCORDION
   - Accessible accordion
   - Only one item open at a time
   - Keyboard: Enter/Space to toggle, ArrowUp/ArrowDown to move
   - Smooth height transition using max-height
============================================================ */
function initFAQAccordion() {
  const accordion = qs('#faq-accordion');
  if (!accordion) return;

  const buttons = qsa('.accordion__button', accordion);

  function closeAll() {
    buttons.forEach((btn) => {
      const panel = qs('#' + btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', 'false');
      if (panel) {
        panel.style.maxHeight = null;
        panel.hidden = true;
      }
    });
  }

  function openButton(btn) {
    const panel = qs('#' + btn.getAttribute('aria-controls'));
    if (!panel) return;
    // close others
    closeAll();
    btn.setAttribute('aria-expanded', 'true');
    // allow CSS transition by setting explicit maxHeight
    panel.hidden = false;
    panel.style.maxHeight = panel.scrollHeight + 'px';
  }

  buttons.forEach((btn, idx) => {
    const panel = qs('#' + btn.getAttribute('aria-controls'));
    if (!panel) return;
    // Ensure panels start collapsed
    panel.style.maxHeight = null;
    panel.hidden = true;

    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        btn.setAttribute('aria-expanded', 'false');
        panel.style.maxHeight = null;
        panel.hidden = true;
      } else {
        openButton(btn);
      }
    });

    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = buttons[(idx + 1) % buttons.length];
        next.focus();
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = buttons[(idx - 1 + buttons.length) % buttons.length];
        prev.focus();
      }
    });
  });
}


/* ============================================================
   MODULE: CONTACT FORM
   - Client-side validation
   - Prevent default submit and show success notice
   - `submitToService(formData)` isolates integration (edit this to add Formspree)
============================================================ */
function initForm() {
  const form = qs('#contact-form');
  if (!form) return;

  const notice = qs('#form-notice');

  // Simple phone validation: allow digits, spaces, +, -, parentheses
  function validPhone(value) {
    if (!value) return false;
    const cleaned = value.replace(/[ \-()]/g, '');
    return /^\+?\d{7,15}$/.test(cleaned);
  }

  // Integration point: edit this function to post to Formspree or similar
  function submitToService(formData) {
    // Example: return fetch('https://formspree.io/f/xxxx', { method: 'POST', body: formData });
    return Promise.resolve({ ok: true });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Constraint validation API for basic checks
    if (!form.checkValidity()) {
      notice.textContent = 'Please complete the required fields correctly.';
      notice.style.color = 'var(--clr-red)';
      return;
    }

    const email = qs('#email', form).value.trim();
    const phone = qs('#phone', form).value.trim();

    // Extra validations
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      notice.textContent = 'Please enter a valid email address.';
      notice.style.color = 'var(--clr-red)';
      qs('#email', form).focus();
      return;
    }

    if (!validPhone(phone)) {
      notice.textContent = 'Please enter a valid phone number.';
      notice.style.color = 'var(--clr-red)';
      qs('#phone', form).focus();
      return;
    }

    // Build FormData for easy swap to Formspree later
    const formData = new FormData(form);

    // Disable submit while sending
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.setAttribute('aria-busy', 'true');

    submitToService(formData)
      .then((res) => {
        // For now always treat as success
        notice.textContent = 'Thank you! Form integration will be connected before launch.';
        notice.style.color = 'var(--clr-text)';
        form.reset();
        // focus first input for accessibility
        qs('#fullName', form).focus();
      })
      .catch(() => {
        notice.textContent = 'An error occurred. Please try again later.';
        notice.style.color = 'var(--clr-red)';
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.removeAttribute('aria-busy');
      });
  });
}


/* ============================================================
   INIT — Run all modules on DOMContentLoaded
============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initCounters();

  // Render data-driven sections BEFORE initRevealObserver()
  // so all dynamic .reveal elements are in the DOM when the IO starts.

  // Transformation cards
  if (typeof window.renderTransformations === 'function') {
    window.renderTransformations();
  }
  initTransformations();

  // Testimonial cards
  if (typeof window.renderTestimonials === 'function') {
    window.renderTestimonials();
  }
  initTestimonials();

  // Observe all .reveal elements (static + dynamic)
  initRevealObserver();

  // New modules for this milestone
  initFAQAccordion();
  initForm();

  // Initialise Lucide icon set (loaded via CDN, may be deferred)
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  } else {
    window.addEventListener('load', () => {
      if (typeof lucide !== 'undefined') lucide.createIcons();
    });
  }

  // Future modules will be registered here each milestone:
  // initForm();
});
