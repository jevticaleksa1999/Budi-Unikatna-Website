# Technical notes

## Architecture and scope

The inspected production backup uses React with Vite, React Router and Tailwind CSS. Its browser-based routing is a single-page application, with page-specific metadata declared using React Helmet. The website is managed through an AI-assisted Hostinger Horizons workflow. This repository documents selected frontend patterns, not the platform's full generated application.

| Route | Purpose |
| --- | --- |
| `/` | Brand introduction and catalog entry |
| `/ponuda-rucno-radjen-nakit` | Offer and collection overview |
| `/galerija` | Gallery category selection |
| `/ogrlice` | Necklace gallery |
| `/narukvice-i-nanogice` | Bracelet and anklet gallery |
| `/mindjuse` | Earring gallery |
| `/kontakt-rucno-radjen-nakit` | Contact and order inquiries |

## Frontend patterns

- Navigation is shared across pages, using React Router links and active-route detection. The mobile menu tracks open/closed state and closes on navigation clicks. Gallery links expose category routes.
- The offer renders cards from a collection array. Bracelets and anklets lead to the same gallery; the coming-soon card deliberately has no destination.
- The hero image uses eager loading, asynchronous decoding and declared dimensions. Catalog images use lazy loading; the production offer requests resized images from the hosting CDN. The adapted sample accepts already prepared image URLs instead.
- The original custom design has responsive grids, mobile navigation, visible focus rules, and reduced-motion overrides. The CSS excerpt retains the theme and site-specific rules but removes generated gallery and form selectors. It depends on the surrounding page layout and fonts.
- The production form is provided by the hosting platform; its configuration and delivery mechanism are not included. The site does not implement checkout or payments.

## SEO and audit evidence

The JSON metadata sample preserves the titles and descriptions extracted from the seven page components. The original public sitemap and robots configuration are included. Client-side metadata and these files are not a guarantee of indexing or search ranking.

The supplied PageSpeed Insights screenshots are from December 28, 2026, at 20:13:38. The homepage was measured at 99 performance on mobile and desktop. Mobile accessibility was 100; desktop was 98. Best Practices and SEO were 100, and Agentic Browsing 3/4 on both. There is no real-user field data in the report. The audit was not independently rerun for this repository.

## Code sample boundaries

Header, Hero and CollectionOffer are adapted from the inspected components. The media sources are passed as props and the original catalog data uses readable asset keys. The samples are not a runnable app and omit the full builder runtime, original images, contact-form configuration, hosting instructions and any private data. Screenshots were supplied by the project owner and are included as visual documentation.

## Validation

The dependency-free Node tests check the extracted metadata, exact public sitemap route coverage, robots sitemap reference and the adapted collection data. They do not simulate browser interactions, validate actual form submissions, or certify accessibility or production availability.
