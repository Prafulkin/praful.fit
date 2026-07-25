/**
 * praful.fit — testimonials.js
 * ============================
 * Data-driven testimonials module.
 *
 * Stores every client review as a structured object and renders
 * testimonial cards dynamically into the existing slider markup.
 *
 * Architecture:
 *   TESTIMONIALS_DATA  — source of truth (edit this to add/remove reviews)
 *   renderTestimonials() — builds DOM nodes and injects into #tsl-track
 *   renderDots()         — builds matching dot navigation into #tsl-dots
 *
 * The slider logic itself (autoplay, swipe, keyboard, etc.) lives in
 * main.js › initTestimonials() and is called AFTER rendering is complete.
 */

'use strict';

/* ============================================================
   TESTIMONIAL DATA
   Each object represents one client review.
   Fields:
     name           {string}  — display name (first name or initials)
     initials       {string}  — 2-char initials for avatar circle
     rating         {number}  — star count (1–5)
     review         {string}  — full review text (keep Hinglish as-is)
     transformation {string}  — goal badge label (optional, null to hide)
============================================================ */
const TESTIMONIALS_DATA = [
  {
    name: 'Mehak',
    initials: 'MK',
    rating: 5,
    review: 'Praful bhai ne mujhe sach mein transform kar diya. Pehle gym jaana boring lagta tha, but unki training style itni engaging hai ki ab main khud motivate rehti hoon. 3 months mein 9 kg fat loss hua aur body bhi tone ho gayi. Shukriya Praful bhai!',
    transformation: 'Fat Loss',
  },
  {
    name: 'Rohit',
    initials: 'RT',
    rating: 5,
    review: 'I was skeptical at first, but Praful\'s structured approach completely changed my perspective on training. His knowledge of nutrition and progressive overload is exceptional. Gained 7 kg of lean muscle in 5 months without any supplements — just real food and smart training.',
    transformation: 'Muscle Gain',
  },
  {
    name: 'Anjali',
    initials: 'AK',
    rating: 5,
    review: 'Praful sir ka coaching style bahut patient aur motivating hai. Main ek beginner thi aur mujhe lagta tha gym mere liye nahi hai. But unke guidance mein main aaj confidently squat aur deadlift karti hoon. Body recomposition goal achieve kiya 4 months mein.',
    transformation: 'Body Recomposition',
  },
  {
    name: 'Sameer',
    initials: 'SP',
    rating: 5,
    review: 'The level of detail Praful puts into programming is something I\'ve never experienced before. Every session has a purpose. My strength went up dramatically — bench went from 60 kg to 95 kg in under 4 months. This is what science-backed coaching actually looks like.',
    transformation: 'Strength',
  },
  {
    name: 'Priya',
    initials: 'PD',
    rating: 5,
    review: 'Online coaching ke baare mein main pehle confident nahi thi, but Praful sir ne itna detailed plan diya aur weekly check-ins bhi karte hain. Diet plan bhi realistic tha — no crash diets, no starving. 6 months mein lifestyle completely change ho gayi.',
    transformation: 'Lifestyle',
  },
  {
    name: 'Kiran',
    initials: 'KS',
    rating: 5,
    review: 'I came to Praful after a shoulder injury and was told to avoid heavy lifting. He designed a rehabilitation-focused program that not only kept me training but helped me come back stronger. His understanding of anatomy and movement patterns is genuinely impressive.',
    transformation: 'Strength',
  },
  {
    name: 'Neha',
    initials: 'NR',
    rating: 5,
    review: 'Praful sir ne mujhe sikhaya ki fitness ek journey hai, destination nahi. Unka approach holistic hai — training, nutrition, recovery, sab kuch. Maine 5 months mein 14 kg weight lose kiya aur ab main 10 kg weight maintain karti hoon without any struggle.',
    transformation: 'Fat Loss',
  },
  {
    name: 'Aditya',
    initials: 'AM',
    rating: 5,
    review: 'What sets Praful apart is his patience and genuine interest in your progress. He doesn\'t just hand you a generic plan — he studies your body, your lifestyle, and builds something that actually works for you. Best investment I\'ve made in my health.',
    transformation: 'Muscle Gain',
  },
];


/* ============================================================
   RENDER HELPERS
============================================================ */

/**
 * Generate a star string for a given rating
 * @param {number} rating  1–5
 * @returns {string}  e.g. "★★★★★"
 */
function buildStars(rating) {
  return '★'.repeat(Math.max(0, Math.min(5, rating)));
}

/**
 * Build a single testimonial card <article> element
 * @param {Object} data     — one entry from TESTIMONIALS_DATA
 * @param {number} index    — 0-based position
 * @param {number} total    — total testimonial count
 * @returns {HTMLElement}
 */
function buildCard(data, index, total) {
  const article = document.createElement('article');
  article.className = 'tsl-card';
  article.setAttribute('role', 'group');
  article.setAttribute('aria-roledescription', 'slide');
  article.setAttribute('aria-label', `Testimonial ${index + 1} of ${total}`);

  // Goal badge HTML (only if transformation is provided)
  const badgeHTML = data.transformation
    ? `<span class="tsl-card__badge" aria-label="Goal: ${data.transformation}">${data.transformation}</span>`
    : '';

  article.innerHTML = `
    <div class="tsl-card__stars" aria-label="${data.rating} out of 5 stars" role="img">
      <span aria-hidden="true">${buildStars(data.rating)}</span>
    </div>
    <blockquote class="tsl-card__quote">
      <p>&#8220;${data.review}&#8221;</p>
    </blockquote>
    <footer class="tsl-card__footer">
      <div class="tsl-card__avatar" aria-hidden="true">${data.initials}</div>
      <div class="tsl-card__meta">
        <span class="tsl-card__name">${data.name}</span>
        ${badgeHTML}
      </div>
    </footer>
  `;

  return article;
}

/**
 * Build a single dot <button> element
 * @param {number} index
 * @param {boolean} isFirst
 * @returns {HTMLElement}
 */
function buildDot(index, isFirst) {
  const btn = document.createElement('button');
  btn.className = 'tsl-dot' + (isFirst ? ' is-active' : '');
  btn.dataset.index = String(index);
  btn.setAttribute('role', 'tab');
  btn.setAttribute('aria-selected', isFirst ? 'true' : 'false');
  btn.setAttribute('aria-label', `Go to testimonial ${index + 1}`);
  btn.type = 'button';
  return btn;
}


/* ============================================================
   MAIN RENDER FUNCTION
   Called once on DOMContentLoaded before initTestimonials().
============================================================ */

/**
 * Render testimonials from data into the DOM.
 * Clears any static placeholder HTML in #tsl-track and #tsl-dots,
 * then inserts dynamically generated cards and dots.
 */
function renderTestimonials() {
  const track = document.getElementById('tsl-track');
  const dotsContainer = document.getElementById('tsl-dots');

  if (!track || !dotsContainer) {
    console.warn('[testimonials.js] Slider elements not found. Skipping render.');
    return;
  }

  if (!TESTIMONIALS_DATA || !TESTIMONIALS_DATA.length) {
    console.warn('[testimonials.js] No testimonial data found.');
    return;
  }

  const total = TESTIMONIALS_DATA.length;

  // Clear static HTML placeholders
  track.innerHTML = '';
  dotsContainer.innerHTML = '';

  // Build and append each card + dot
  TESTIMONIALS_DATA.forEach((data, index) => {
    track.appendChild(buildCard(data, index, total));
    dotsContainer.appendChild(buildDot(index, index === 0));
  });
}


/* ============================================================
   INIT — Exposed on window for main.js to call
   main.js calls window.renderTestimonials() before initTestimonials()
============================================================ */
window.renderTestimonials = renderTestimonials;
