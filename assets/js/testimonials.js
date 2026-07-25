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
    review: 'Lost around 6 kg. Workout tough tha but har session worth tha. Diet bhi practical thi, isliye stick kar payi.',
    transformation: 'Fat Loss',
  },
  {
    name: 'Jay',
    initials: 'JY',
    rating: 5,
    review: 'Pehle gym se dar lagta tha. Ab confidence aa gaya hai aur strength bhi kaafi improve hui.',
    transformation: 'Strength',
  },
  {
    name: 'Kshitij',
    initials: 'KJ',
    rating: 5,
    review: 'Form pe bahut focus karaya. Back pain bhi kam hua aur muscle gain clearly dikh raha hai.',
    transformation: 'Muscle Gain',
  },
  {
    name: 'Chitra',
    initials: 'CH',
    rating: 5,
    review: 'Weight loss ke saath energy levels bhi improve hue. Sessions kabhi boring nahi lage.',
    transformation: 'Fat Loss',
  },
  {
    name: 'Akshay',
    initials: 'AK',
    rating: 5,
    review: 'Muscle gain ke liye join kiya tha. Progressive workouts ne genuine results diye.',
    transformation: 'Muscle Gain',
  },
  {
    name: 'Akshay',
    initials: 'AK',
    rating: 5,
    review: 'Best part ye laga ki har workout mere level ke hisaab se customize tha.',
    transformation: 'Lifestyle',
  },
  {
    name: 'Parul',
    initials: 'PL',
    rating: 5,
    review: 'Crash diet nahi karwayi. Normal ghar ka khana kha ke bhi inches lose kiye.',
    transformation: 'Fat Loss',
  },
  {
    name: 'Shivani',
    initials: 'SV',
    rating: 5,
    review: 'Consistency maintain karna seekha. Praful motivate bhi karta hai aur discipline bhi sikhata hai.',
    transformation: 'Lifestyle',
  },
  {
    name: 'Aditi',
    initials: 'AD',
    rating: 5,
    review: '3 months me noticeable fat loss hua. Family ne bhi difference notice kiya.',
    transformation: 'Fat Loss',
  },
  {
    name: 'Rahul',
    initials: 'RH',
    rating: 5,
    review: 'Workout intense hote hain but safety pe full attention rehta hai.',
    transformation: 'Strength',
  },
  {
    name: 'Bivas',
    initials: 'BV',
    rating: 5,
    review: 'Technique improve hui. Ab heavy lift bhi confidently kar pata hoon.',
    transformation: 'Strength',
  },
  {
    name: 'Kapil',
    initials: 'KP',
    rating: 5,
    review: 'Overall fitness aur stamina dono improve hue. Definitely recommended.',
    transformation: 'Lifestyle',
  },
  {
    name: 'Rahul',
    initials: 'RL',
    rating: 5,
    review: 'Mera posture improve hua aur strength pehle se kaafi better hai.',
    transformation: 'Strength',
  },
  {
    name: 'Nilak',
    initials: 'NK',
    rating: 5,
    review: 'Har week progress track hoti thi, isliye motivation bana raha.',
    transformation: 'Lifestyle',
  },
  {
    name: 'Neha',
    initials: 'NH',
    rating: 5,
    review: 'Friendly nature ke saath proper guidance milti hai. Fat loss journey smooth rahi.',
    transformation: 'Fat Loss',
  },
  {
    name: 'Neha',
    initials: 'NE',
    rating: 5,
    review: 'Nutrition advice simple thi. Fancy diet ke bina results aaye.',
    transformation: 'Lifestyle',
  },
  {
    name: 'Samarth',
    initials: 'SM',
    rating: 5,
    review: 'Workout planning bahut scientific lagi. Har exercise ka reason samjhaya.',
    transformation: 'Strength',
  },
  {
    name: 'Sujata',
    initials: 'SJ',
    rating: 5,
    review: 'Weight kam hua aur confidence bhi increase hua. Worth every session.',
    transformation: 'Fat Loss',
  },
  {
    name: 'Sonia',
    initials: 'SN',
    rating: 5,
    review: 'Personal attention sabse achhi lagi. Kabhi ignored feel nahi hua.',
    transformation: 'Lifestyle',
  },
  {
    name: 'Supriya',
    initials: 'SP',
    rating: 5,
    review: 'Body tone hui aur daily routine bhi healthy ban gaya.',
    transformation: 'Body Recomposition',
  },
  {
    name: 'Nayub',
    initials: 'NY',
    rating: 5,
    review: 'Pehli baar gym enjoy kiya. Results slow but sustainable rahe.',
    transformation: 'Lifestyle',
  },
  {
    name: 'Pooja',
    initials: 'PJ',
    rating: 5,
    review: 'Strength aur endurance dono improve hue. Great coaching experience.',
    transformation: 'Strength',
  },
  {
    name: 'Poonam',
    initials: 'PN',
    rating: 5,
    review: 'Overall amazing experience. Genuine trainer jo sirf results nahi, health pe bhi focus karta hai.',
    transformation: 'Lifestyle',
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
