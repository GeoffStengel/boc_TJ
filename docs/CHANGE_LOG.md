
# 007-NRG — Change Log

Brief history of meaningful project updates.

**Repository:** https://github.com/GeoffStengel/boc_TJ

## [Unreleased]

### Classic and Immersive views

- Enabled four-second autoplay in Immersive and connected it to the existing motion controls.
- Made the mode switch and bottle rotation controls icon-only with accessible names and 44 px touch targets.
- Fixed the bottle model and rotation label falling behind the selected edition after WebGL recovery.
- Kept Classic as the landing view and added a reversible Immersive switch, with interactive Three.js bottle models, GSAP motion and still artwork when WebGL 2 is unavailable.
- Set the initial ingredient filter to Proprietary Blend. All remains available for browsing the complete list.
- Hosted Space Grotesk and Anton locally and restored the client README from revision `99c646a`.

### Mobile navigation and product site cleanup

- Removed the six fitness and nutrition tools from the public pages, metadata, scripts, and styles. Preserved the source reference in the project structure notes and left previously saved browser data untouched.
- Grouped footer links by purpose, gave phone filters shorter labels and larger touch targets, and stabilized the slideshow controls.
- Matched the selected filter to the displayed ingredient group.
- Added resource and referrer policies, HTTPS review link validation, and local regression tests.

## [Unreleased] — 2026-11-20

### Wide product artwork and compact ingredient cards

- Fitted the wide bottle artwork to the homepage introduction and added responsive WebP sources with the original PNG as a fallback.
- Turned collapsed ingredient cards into compact rows with native disclosures for the full ingredient text.
- Kept comparison actions beside collapsed tool cards and expanded explanations at full card width.

### Final UI and policy review

- Moved the hero product image above the copy on phones and tuned the image and spacing for narrow screens.
- Recovered the original SVG favicon from Git and restored it alongside the touch icon.
- Tightened ingredient cards and kept full explanations available through accessible disclosures.
- Updated the README and aligned policy drafts with 007-NRG branding and the site's current data practices.

### Site audit and mobile refinements

- Fixed product previews, cart dismissal, keyboard focus, label zoom, and slideshow controls.
- Reworked narrow product cards and tool layouts. Added WebP previews while retaining the original artwork and full-size label.
- Fixed calculator validation and timer state, applied the planner's carb target during meal selection, and hardened saved plans and food logs.
- Improved ingredient comparison, empty states, and product copy. Review links now appear when configured, and ordering is presented as unavailable.
- Matched the label viewer to the 40 mL proprietary-blend reference, corrected social metadata, and marked policy drafts and the legacy preview.

### Previous updates

- **Added:** Keto Macro Calculator, Meal Planner, Food Tracker, and Ingredient Explorer 2.0.
- **Improved:** Product previews, ingredient information, navigation, and workout tools.
- **Styled:** Consolidated CSS with updated product cards and responsive tool layouts.
- **Prepared:** Google Reviews configuration and browser-local tool storage.
- **Documented:** Roadmap, architecture, directory tree, changelog, and coding standards.
- **Pending:** Integration testing, mobile refinements, favicon/SEO audit, and client review.

## [Earlier Development] — November 2026

- **Built:** Core 007-NRG website, hero slideshow, and product collection.
- **Added:** Product label viewer, ingredient information, and initial fitness tools.
- **Established:** Static HTML/CSS/JavaScript architecture and responsive brand design.

---

## Future Entry Template

### [YYYY-MM-DD] — Update Name

- **Added:** New functionality.
- **Changed:** Significant improvements.
- **Fixed:** Important bugs.
- **Pending:** Remaining work, if any.

## Maintenance Rules

- Keep entries short: 3–6 bullets maximum.
- Group related changes into one bullet.
- Record meaningful changes, not minor styling tweaks.
- Put future plans in `ROADMAP.md`, not here.
- Do not mark code as deployed or tested unless verified.
- Add newest updates at the top.
