# praful.fit

Premium single-page fitness website for a certified personal trainer, built with semantic HTML, polished CSS, and vanilla JavaScript. The site is designed to be fully static, fast to load, and ready for deployment on GitHub Pages without a build step.

## Project Overview

This website presents coaching services, training programs, transformation results, client testimonials, FAQs, and a contact form in a premium, minimal format. The focus is on trust, clarity, and conversion while keeping the experience lightweight and maintainable.

## Features

- Responsive single-page layout for desktop, tablet, and mobile
- Accessible navigation, skip link, keyboard support, and focus states
- Smooth reveal animations, animated counters, testimonial slider, gallery filters, and FAQ accordion
- **Dynamic testimonials** — client reviews loaded from a separate data file (`assets/js/testimonials.js`) rather than hardcoded HTML. Add or remove reviews by editing the `TESTIMONIALS_DATA` array.
- **Professional certifications** — dedicated Certifications section with a vertical timeline layout and animated scroll-in. Certifications are also highlighted in the hero section via a trust strip for immediate credibility.
- **Hero certification strip** — GGFI, CPR Level C, Synergy360, Matrix Asscenttech, and Hammer Strength badges displayed directly beneath the hero CTA for instant trust-building.
- **Data-driven architecture** — testimonial content is fully separated from presentation. Future scalability: swap in a JSON fetch call inside `renderTestimonials()` to load from any CMS or API without touching HTML or CSS.
- SEO-ready metadata, structured data, sitemap, and social sharing assets
- Static deployment friendly for GitHub Pages

## Folder Structure

```text
praful.fit/
├── index.html
├── CNAME
├── robots.txt
├── sitemap.xml
├── README.md
└── assets/
    ├── css/
    │   ├── style.css
    │   └── responsive.css
    ├── js/
    │   ├── main.js          ← Slider, navbar, animations, form, FAQ
    │   └── testimonials.js  ← Testimonial data + dynamic renderer
    └── images/
        ├── hero.png
        ├── favicon.svg
        └── og-image.svg
```

## Deployment Instructions

1. Push this repository to GitHub.
2. Open the repository settings and enable GitHub Pages.
3. Choose the main branch as the source.
4. Ensure the custom domain is configured through the CNAME file or the GitHub Pages settings.

## GitHub Pages Setup

- The site is designed to work directly from the root index.html file.
- No routing, server, build tooling, or package manager is required.
- Keep all assets relative to the repository root so the site works correctly from GitHub Pages.

## How to Add a New Testimonial

Open `assets/js/testimonials.js` and add an object to the `TESTIMONIALS_DATA` array:

```js
{
  name: 'Client Name',
  initials: 'CN',
  rating: 5,
  review: 'Full review text here...',
  transformation: 'Fat Loss', // or 'Muscle Gain', 'Strength', 'Lifestyle', null
}
```

No HTML changes needed. The slider automatically adjusts to the new count.

## How to Add a New Certification

Add a new `<article class="cert-item">` inside the `.cert-timeline` div in `index.html`. Follow the existing structure — marker div, header with title + year, institution paragraph, and description paragraph.

## Customization Guide

- Update the hero copy, program descriptions, and contact details in `index.html`.
- Edit client reviews and goals in `assets/js/testimonials.js`.
- Adjust brand colors, spacing, and typography in `assets/css/style.css`.
- Fine-tune responsive behavior in `assets/css/responsive.css`.

## Image Replacement Guide

Replace the placeholder remote images and SVG assets with your own real files:

- Hero image: `assets/images/hero.png`
- Program and transformation images: replace the Unsplash URLs in the relevant cards.
- Social preview: replace `assets/images/og-image.svg`.
- Favicon: replace `assets/images/favicon.svg`.

## Formspree Integration Guide

The contact form is prepared for easy integration with Formspree or a similar endpoint.

1. Create a Formspree form.
2. Replace the placeholder submit logic in `assets/js/main.js › submitToService()` with your endpoint.
3. Optionally add a real success/error flow for the form notice.

## Future Scalability

- **Testimonials from CMS:** Replace the static `TESTIMONIALS_DATA` array in `testimonials.js` with a `fetch()` call to load reviews from a headless CMS, Google Sheets API, or Airtable without modifying any HTML.
- **Certifications from data:** Mirror the testimonials pattern — create a `certifications.js` data file and render the timeline dynamically.
- Connect the contact form to a real email service.
- Replace stock imagery with branded photography.
- Add analytics and conversion tracking.
- Expand content with more client success stories and FAQs.

## License

All rights reserved © Praful
