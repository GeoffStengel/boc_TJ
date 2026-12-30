
# 007-NRG — Directory Tree

**Repository:** https://github.com/GeoffStengel/boc_TJ

## Project Structure

```text
boc_TJ/
│
├── index.html                 # Main website
├── *_policy.html              # Privacy, shipping, and return policy drafts
├── test/
│   ├── index.html             # Archived preview and link to the main site
│   └── site.test.cjs          # Local Node.js regression tests
│
├── css/
│   ├── style.css             # Classic and shared layouts
│   └── immersive.css         # Experience switch and alternate layout
│
├── js/
│   ├── script.js             # Shared functionality, mode switch and product data
│   ├── immersive.js          # Scene lifecycle, GSAP, pointer and scroll behavior
│   └── bottle.js             # Bottle surfaces, lighting and particle effects
│
├── vendor/                   # Pinned browser libraries, fonts and licenses
│
├── images/                   # Product and brand artwork
│   ├── 007-NRG-single-bottle-600x900.png
│   ├── 007-NRG-Grape-single-bottle-600x900.png
│   ├── 007-NRG-600x900-Water-Splash-Bottle.png
│   ├── 007-NRG-Blue-Raspberry-Single-600x900.png
│   ├── 007-NRG-Single-Bottle-Back-Splash.png
│   ├── 007-NRG-20pck-Display.png
│   ├── 007-NRG-20pck-Bottles-In-Box.png
│   ├── 007-NRG-ingredients.png # Reference for the 40 mL proprietary blend
│   ├── 007-nrg-*.webp         # Optimized hero, product, and label artwork
│   ├── 007-nrg-favicon.svg    # Original browser icon recovered from index.html
│   └── 007-nrg-touch-icon.png # Home-screen icon
│
└── docs/
    ├── ROADMAP.md            # Plans and priorities
    ├── PROJECT_STRUCTURE.md  # Technical architecture
    ├── DIRECTORY_TREE.md     # Repository map
    ├── CHANGE_LOG.md         # Development history
    └── CODING_STANDARDS.md   # Development rules
```

## Directory Responsibilities

- **Root:** Website entry point and deployment files.
- **css/:** Global styles, components, and responsive design.
- **js/:** Product data, interactions, label viewer, and ingredient search.
- **images/:** Product photography and branding.
- **docs/:** Project documentation for developers and AI agents.

## Maintenance Rules

1. Update this tree when files or directories change.
2. Preserve image paths and capitalization.
3. Keep filenames descriptive.
4. Avoid duplicate or unnecessary files.
5. Verify paths against the actual repository before editing.

**Note:** This is a working project map, not a verified
exhaustive listing. Original artwork is retained alongside the WebP previews.
