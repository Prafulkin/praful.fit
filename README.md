# praful.fit

Premium single-page fitness website for a certified personal trainer, built with semantic HTML, polished CSS, and vanilla JavaScript. The site is designed to be fully static, fast to load, and ready for deployment on GitHub Pages without a build step.

## Project Overview

This website presents coaching services, training programs, transformation results, client testimonials, FAQs, and a contact form in a premium, minimal format. The focus is on trust, clarity, and conversion while keeping the experience lightweight and maintainable.

## Features

- Responsive single-page layout for desktop, tablet, and mobile
- Accessible navigation, skip link, keyboard support, and focus states
- Smooth reveal animations, animated counters, testimonial slider, gallery filters, and FAQ accordion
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
    │   └── main.js
    └── images/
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

## Customization Guide

- Update the hero copy, program descriptions, testimonials, and contact details in index.html.
- Adjust brand colors, spacing, and typography in assets/css/style.css.
- Fine-tune responsive behavior in assets/css/responsive.css.

## Image Replacement Guide

Replace the placeholder remote images and SVG assets with your own real files:

- Hero image: update the image source in the hero section.
- Program and transformation images: replace the URLs in the relevant cards.
- Social preview: replace assets/images/og-image.svg.
- Favicon: replace assets/images/favicon.svg.

## Formspree Integration Guide

The contact form is prepared for easy integration with Formspree or a similar endpoint.

1. Create a Formspree form.
2. Replace the placeholder submit logic in assets/js/main.js with your endpoint.
3. Optionally add a real success/error flow for the form notice.

## Future Improvements

- Connect the contact form to a real email service.
- Replace stock imagery with branded photography.
- Add analytics and conversion tracking.
- Expand content with more client success stories and FAQs.

## License

All rights reserved © Praful
