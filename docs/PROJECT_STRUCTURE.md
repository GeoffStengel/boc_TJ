
# 007-NRG — Project Architecture

**Repository:** https://github.com/GeoffStengel/boc_TJ
**Stack:** HTML5 / CSS3 / Vanilla JavaScript
**Hosting:** Static hosting compatible with GitHub Pages

## Overview

007-NRG is a product website with a packaging gallery, reference label
and searchable ingredient guide.

The project avoids unnecessary frameworks and backend
dependencies to keep maintenance and hosting simple.

## Core Files

| File | Responsibility |
|---|---|
| `index.html` | Structure, metadata, SEO, modals |
| `*_policy.html` | Privacy, shipping, and return policy drafts |
| `css/style.css` | Design system, components, responsive UI |
| `css/immersive.css` | Mode switch and alternate layout |
| `js/script.js` | Data, interactions, initialization |
| `js/immersive.js` | Three.js scene, motion, responsive rendering and cleanup |
| `js/bottle.js` | Bottle geometry, materials, trails and lighting |
| `vendor/` | Browser distributions, fonts and license files |
| `test/site.test.cjs` | Local regression tests using Node.js built-ins |
| `images/` | Product and brand artwork |
| `docs/` | Development documentation |

## JavaScript Architecture

`js/script.js` contains:

**Configuration and data**
- `SITE_CONFIG`
- `PRODUCT_IMAGES`, `PRODUCTS`, `HERO_SLIDES`
- `PRODUCT_LABEL_INFORMATION`, `INGREDIENTS`

**Website features**
- Navigation and hero slideshow
- Product collection and previews
- Ingredient search and label viewer
- Ordering information drawer and configurable Google Reviews links

**Application entry point**
- `initializeApplication()`

Feature initialization uses dedicated `initialize...()`
functions called after the DOM is ready.

## Classic and Immersive

Start a local HTTP server with `python -m http.server 8000 --bind 127.0.0.1`
and open [the homepage](http://127.0.0.1:8000/). ES modules require HTTP
or HTTPS. No package installation or build step is required.

Each fresh load starts in Classic. The cube icon in the header switches the layout
in place, keeping the selected edition, filters and product information.
The alternate view loads Three.js and GSAP on demand. Both views advance
every four seconds unless paused or reduced motion is enabled. In Immersive,
pause controls both the slideshow and animation. Autoplay waits while the
bottle is being dragged, the hero is offscreen or the browser tab is hidden.
Choosing an edition, spinning the bottle or releasing a drag restarts the
four-second countdown if autoplay is on. Dragging
rotates the bottle. When motion is paused or reduced, the arrow below the bottle
advances a quarter turn per press. Without WebGL 2 the artwork stays visible.

The four models use measurements from the 600 × 900 front images. The
reverse is a stylized brand graphic. Use the label viewer for the actual
reference artwork. When adding an edition, update its outline in
`js/bottle.js` along with the slide data and accent colors.

Pinned files were sourced from the corresponding npm distributions through
jsDelivr and checked against published file hashes. Visitors load these files
from the site itself.

- Three.js `0.174.0` uses both minified build modules and `THREE-LICENSE.txt`.
- GSAP `3.13.0` uses the classic browser distribution with its license notice
  in `gsap.min.js`.
- Space Grotesk variable and Anton regular use the Latin WOFF2 files from
  `@fontsource-variable/space-grotesk` and `@fontsource/anton`, both `5.2.5`,
  with `OFL.txt`.

## HTML / JavaScript Integration

JavaScript relies on specific HTML IDs and data attributes.

Examples:

- `#productGrid`
- `#ingredientGrid`
- `[data-filter]`
- `[data-ingredient-filter]`

When changing HTML IDs, update matching JavaScript
and CSS references.

## Retired tools and browser storage

The original six tools are preserved in Git revision
`fe307a5b8bd9a705827b1456a5cc367cae8dac2e`. The HTML, CSS and JavaScript
must be read together. To inspect the old version without changing the
working tree, use `git show fe307a5b8bd9a705827b1456a5cc367cae8dac2e:index.html`
and the same revision with `css/style.css` and `js/script.js`.

Keep archived source outside the publish directory. The public site
does not read, write or clear previously saved meal plans or food logs.
The label guide is separate from the retired comparison feature.

## Important Constraints

- Checkout remains disabled until pricing is approved.
- Never invent product prices or ingredient quantities.
- The 9,048 mg proprietary blend is a combined amount.
- Google Reviews requires official HTTPS links. The section stays hidden until configured.
- Each HTML page declares a content security policy before loading assets.
  Review the policy on each page when changing resource origins.

## Development Notes

The HTML, CSS, and JavaScript must be tested together.

Run `node --test test/site.test.cjs` from the repository root with Node.js 22.
No package installation is needed. In a browser, check both filter rows,
footer links and disclosure panels at 320 px and at the 640/641 px breakpoint.
Verify that slideshow controls stay in place during rotation, and check
keyboard focus on opening and closing the menu, ordering drawer and dialogs.
Repeat in Immersive. Check all four editions, mouse and touch rotation,
motion preferences, switching back and forth and the still-image fallback.
For a WebGL recovery check, simulate context loss on `#bottleCanvas`, switch
from Grape to Signature Splash while the still image is visible, and restore
the context. Verify that the model and rotation button's accessible name
both follow the new edition and that a second rotation works without errors.

The repository source code is authoritative; documentation
may describe changes that have not yet been deployed.

See `CODING_STANDARDS.md` for development conventions
and `ROADMAP.md` for outstanding work.
