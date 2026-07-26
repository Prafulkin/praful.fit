/**
 * praful.fit — transformations.js
 * ================================
 * Data-driven transformation gallery.
 *
 * To add a new card: add an object to the `transformations` array.
 * No HTML edits needed — cards are generated dynamically.
 *
 * Fields:
 *   id        — unique identifier (used for aria-labels)
 *   image     — URL of the before/after image
 *   alt       — descriptive alt text for the image
 *   category  — matches filter buttons: 'fat-loss' | 'muscle' | 'strength' | 'lifestyle'
 *   goal      — short goal label (displayed uppercase)
 *   duration  — programme length e.g. "12 Weeks"
 *   result    — outcome metric e.g. "−11 kg"
 *   story     — full client story paragraph (placeholder until real stories are supplied)
 */

'use strict';

const transformations = [
  {
    id: 'tf-1',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=600&q=75',
    alt: 'Client transformation result — Fat Loss journey',
    category: 'fat-loss',
    goal: 'Fat Loss',
    duration: '12 Weeks',
    result: '−11 kg',
    story: 'This client followed a personalized training and nutrition plan focused on sustainable fat loss while preserving lean muscle mass. The transformation was achieved through consistent workouts, progressive overload, and balanced nutrition — no crash diets, no shortcuts. Just smart, science-backed coaching tailored to a real lifestyle.',
  },
  {
    id: 'tf-2',
    image: 'https://images.unsplash.com/photo-1583454155184-870a1f63aebc?auto=format&fit=crop&w=600&q=75',
    alt: 'Client transformation result — Muscle Gain journey',
    category: 'muscle',
    goal: 'Muscle Gain',
    duration: '16 Weeks',
    result: '+6 kg lean',
    story: 'Through progressive hypertrophy programming and a carefully structured nutrition surplus, this client added six kilograms of lean mass over sixteen weeks. Every training session was planned around compound movements, volume cycles, and adequate recovery — resulting in measurable size and strength gains without unnecessary bulk.',
  },
  {
    id: 'tf-3',
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=600&q=75',
    alt: 'Client transformation result — Strength training journey',
    category: 'strength',
    goal: 'Strength',
    duration: '10 Weeks',
    result: '+40 kg squat',
    story: 'Focusing on the fundamentals — movement quality, progressive overload, and periodized loading — this client improved their squat by forty kilograms in just ten weeks. The programme combined technique work, accessory strength, and intelligent load management to build a resilient, powerful foundation.',
  },
  {
    id: 'tf-4',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=75',
    alt: 'Client transformation result — Lifestyle coaching journey',
    category: 'lifestyle',
    goal: 'Lifestyle',
    duration: '8 Weeks',
    result: 'Full reset',
    story: 'This client came in feeling burnt out and disconnected from their health. Over eight weeks, the focus was on rebuilding consistent habits — sleep, daily movement, stress management, and whole-food nutrition. By the end, energy was up, body composition had improved, and a sustainable routine had replaced previous chaos.',
  },
  {
    id: 'tf-5',
    image: 'https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=600&q=75',
    alt: 'Client transformation result — Second Fat Loss journey',
    category: 'fat-loss',
    goal: 'Fat Loss',
    duration: '20 Weeks',
    result: '−18 kg',
    story: 'An ambitious goal met with an equally committed approach: twenty weeks of progressive training and a dialed-in nutrition strategy. This client dropped eighteen kilograms while maintaining strength throughout the cut. Regular check-ins, plan adjustments, and accountability were the backbone of every week of progress.',
  },
  {
    id: 'tf-6',
    image: 'https://images.unsplash.com/photo-1544033527-b192daee1f5b?auto=format&fit=crop&w=600&q=75',
    alt: 'Client transformation result — Body Recomposition journey',
    category: 'muscle',
    goal: 'Muscle Gain',
    duration: '24 Weeks',
    result: 'Full recomp',
    story: 'Over six months, this client underwent a complete body recomposition — losing fat and building muscle simultaneously through precise nutrition periodization and a structured hypertrophy programme. The result was a fundamentally different physique: leaner, stronger, and built to last well beyond the programme itself.',
  },
];

/**
 * Build a single transformation card element from a data object.
 * @param {Object} data  — one item from the transformations array
 * @param {number} delay — reveal animation delay index (1–4, cycles)
 * @returns {HTMLElement}
 */
function buildTransformationCard(data, delay) {
  const delayClass = `reveal--delay-${((delay % 4) + 1)}`;

  const article = document.createElement('article');
  article.className = `tf-card reveal ${delayClass}`;
  article.dataset.category = data.category;
  article.dataset.id = data.id;
  article.setAttribute('role', 'listitem');
  article.setAttribute('tabindex', '0');
  article.setAttribute(
    'aria-label',
    `${data.goal} transformation, ${data.duration}, ${data.result} — click to view`
  );

  article.innerHTML = `
    <div class="tf-card__media">
      <img
        src="${data.image}"
        alt="${data.alt}"
        class="tf-card__img"
        loading="lazy"
        decoding="async"
        width="600"
        height="750"
      />
      <div class="tf-card__overlay" aria-hidden="true">
        <span class="tf-card__zoom-icon">&#x2b;</span>
      </div>
    </div>

    <div class="tf-card__info">
      <div class="tf-card__info-row tf-card__info-row--primary">
        <span class="tf-card__goal">${data.goal}</span>
        <span class="tf-card__duration">${data.duration}</span>
        <span class="tf-card__result">${data.result}</span>
      </div>
      <div class="tf-card__info-row tf-card__info-row--secondary">
        <button
          class="tf-card__story-cta"
          type="button"
          aria-label="View full story for ${data.goal} transformation"
          data-id="${data.id}"
        >View Story <span aria-hidden="true">→</span></button>
      </div>
    </div>
  `;

  return article;
}

/**
 * Render all transformation cards into #tf-grid.
 * Called once on DOMContentLoaded.
 */
function renderTransformations() {
  const grid = document.getElementById('tf-grid');
  if (!grid) return;

  // Clear any static placeholder cards
  grid.innerHTML = '';

  transformations.forEach((data, index) => {
    const card = buildTransformationCard(data, index);
    grid.appendChild(card);
  });
}

// Expose for main.js to call
window.transformations    = transformations;
window.renderTransformations = renderTransformations;
