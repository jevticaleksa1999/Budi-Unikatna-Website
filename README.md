# Budi Unikatna - Handmade Jewelry Website

Responsive commercial catalog website showcasing a handmade jewelry brand.

**Live website:** [budiunikatna.com](https://budiunikatna.com/)  
**Project type:** Client website / product catalog  
**Role:** Website development, design adaptation, deployment, SEO and maintenance using an AI-assisted Hostinger Horizons workflow.

![Desktop homepage](screenshots/desktop-home.webp)

## Overview

The website presents handmade necklaces, bracelets, anklets and earrings through category pages, collection galleries and a contact form for questions and orders. It is a presentation and catalog website, not an online store with a shopping cart or checkout.

## PageSpeed Insights

Homepage audit supplied by the project owner on December 28, 2026.

| Category | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 99/100 | 99/100 |
| Accessibility | 100/100 | 98/100 |
| Best Practices | 100/100 | 100/100 |
| SEO | 100/100 | 100/100 |
| Agentic Browsing | 3/4 | 3/4 |

<p align="center">
  <img src="screenshots/pagespeed-mobile.png" width="44%" alt="Mobile PageSpeed Insights report">
  <img src="screenshots/pagespeed-desktop.png" width="44%" alt="Desktop PageSpeed Insights report">
</p>

These are point-in-time lab results for the homepage, not real-user field measurements. No field data is available in the report. Scores can vary and do not establish full accessibility compliance.

## Technical highlights

- React, JavaScript, Vite, React Router and Tailwind CSS.
- Seven public routes, including dedicated jewelry collection galleries.
- Responsive navigation and a data-driven collection grid, with a non-clickable coming-soon card.
- Eager loading of the hero image, explicit image dimensions and lazy loading of catalog images.
- Responsive CSS, keyboard focus states and reduced-motion styling.
- Page-specific titles and descriptions, sitemap and robots configuration.
- Contact form and direct email and Instagram links.

## Selected code

| Sample | Demonstrates |
| --- | --- |
| [Header](samples/react/Header.jsx) | Responsive navigation and menu state |
| [Hero](samples/react/Hero.jsx) | Hero media loading and navigation |
| [CollectionOffer](samples/react/CollectionOffer.jsx) and [collection data](samples/react/collections.js) | Data-driven catalog and conditional links |
| [Jewelry styles](samples/styles/jewelry.css) and [design tokens](samples/styles/tokens.css) | Selected responsive CSS and theme variables |
| [Page metadata](samples/seo/page-metadata.json) | Extracted titles and descriptions for seven routes |
| [Sitemap](samples/seo/sitemap.xml) and [robots.txt](samples/seo/robots.txt) | Public crawler configuration |

This repository is a portfolio case study, not the entire deployable website. Examples are adapted to accept media URLs as props or asset mappings; styles omit platform-specific selectors. Production media, platform runtime, internal setup instructions, database files, environment variables and contact-form configuration are excluded.

See [technical notes](docs/TECHNICAL-NOTES.md) for implementation context.

## Responsive screenshots

<p align="center">
  <img src="screenshots/mobile-home.jpeg" width="38%" alt="Mobile homepage">
</p>

See [all screenshots](docs/SCREENSHOTS.md) for desktop and mobile views of the homepage, offer, gallery and contact page.

## Testing selected artifacts

Using Node.js:

```sh
npm test
```

The tests validate metadata, sitemap routes, robots configuration and collection links. They do not run the original application or independently repeat the PageSpeed audit.

## Author

Aleksa Jevtic - Bachelor of Information Technology
