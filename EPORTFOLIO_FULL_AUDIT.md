# Full E-Portfolio Workspace Audit

**Audit date:** 2026-12-20
**Scope:** Entire workspace, with primary review of `index.html`, `assets/css/style.css`, `assets/js/main.js`, and `assets/js/animations.js`
**Method:** Read-only static inventory and reference audit, source inspection, and an accessibility snapshot of the local page
**Initial audit source modification status:** No source, CSS, JavaScript, HTML, or asset files were modified during the initial read-only audit. The subsequent finalization pass made the changes documented below.

## Finalization Status

This audit was superseded by the 2026-12-20 finalization pass. The final pass added the CSA30203 report, Field Moments archive, skip navigation, responsive wrapping, and JavaScript reveal/lightbox hardening. The contact phone remains a manual-entry item and was changed to a non-misleading text label rather than a guessed `tel:` link. The resume control uses a mailto fallback until a real PDF is supplied.

## 1. Executive Verdict & Readiness

### Readiness scores

| Area | Score | Verdict |
|---|---:|---|
| Code health | 7.5 / 10 | Solid static structure and good null guards for optional page elements, but there are deployment and interaction defects. |
| UI/UX polish | 7.0 / 10 | Strong dark technical identity and clear hierarchy; weakened by placeholder media, repeated card patterns, and inconsistent contact information. |
| Animation quality | 7.5 / 10 | Anime.js and CSS fallbacks are thoughtfully implemented, but reveal and lightbox edge cases need hardening. |
| Deployment safety | 5.5 / 10 | Local assets and code paths are mostly valid, but CDN dependencies, missing resume/media assets, and privacy inconsistencies reduce readiness. |
| **Overall** | **7 / 10** | Visually close to deployable, but not safe to publish without a small pre-deploy correction pass. |

### Top 5 blockers or visual defects

1. **The displayed phone number and `tel:` target are different.** The visible number and the link target are inconsistent; both have been redacted here as `[REDACTED]` in [index.html](index.html:183). This is a concrete content/accuracy defect.
2. **No real resume asset or download path exists.** “Request Resume” is only a resume-request email link to `[REDACTED]` in [index.html](index.html:46); it does not provide or verify a resume PDF. The workspace has no `assets/docs/` directory or PDF.
3. **The project and certificate presentation is incomplete.** All eight project cards are text-only and both certificate previews are CSS/SVG placeholders. The README instructions name expected project/certificate images, but no matching asset files or `data-image` values exist.
4. **The prior UI audit is stale.** [EPORTFOLIO_UI_AUDIT.md](EPORTFOLIO_UI_AUDIT.md:53) claims `amsyar.jpg` and missing project/certificate files based on an older workspace state, while the current profile assets are `amsyar.png` and `amsyar-studio.png` and no project/certificate files are referenced in the HTML. It should not be treated as source evidence for the current deployment.
5. **Preloader/reveal behavior has hardening gaps.** The preloader timeout and reveal fallbacks exist in [assets/js/animations.js](assets/js/animations.js:64) and [assets/js/animations.js](assets/js/animations.js:125), but a no-Anime/no-observer combination, script timing, or an observer failure can leave the body state uncertain. The main implementation should explicitly reveal all `.reveal` elements after a bounded timeout.

## 2. Content & Accuracy Verification

### Identity and primary links

| Item | Verification | Evidence |
|---|---|---|
| Hero identity | **Verified in source** | “Muhammad Amsyar Ahmad Humaizie” and “Computer Network Security Student” appear in [index.html](index.html:41) and [index.html](index.html:43). |
| GitHub link | **Verified** | Both public GitHub links use `https://github.com/tokcunia` in [index.html](index.html:47) and [index.html](index.html:184). |
| Resume | **Not verified / incomplete** | “Request Resume” opens a `mailto:` request only in [index.html](index.html:46). No resume PDF or `assets/docs/` fallback exists. |
| Contact email | **Verified as the only mail target** | The visible email is `[REDACTED]` and is used in [index.html](index.html:183) and [assets/js/main.js](assets/js/main.js:146). |
| Contact form | **Verified as mailto-based** | It uses HTML required fields and `mailto:` in [index.html](index.html:186) and [assets/js/main.js](assets/js/main.js:134). No backend submission exists. |
| Phone | **Blocked: mismatch** | Visible number and `tel:` target differ; both are `[REDACTED]` in [index.html](index.html:183). |

### Experience entries

All four requested phases are present and accurately named:

- DZ Com Technologies — Internship & Field / AV Support, system development and AV setup: [index.html](index.html:89)–[index.html](index.html:91).
- Hospital Kajang — Antivirus Deployment: [index.html](index.html:93)–[index.html](index.html:95).
- Penang/Pulau Pinang — Biometric Attendance System and PM: [index.html](index.html:97)–[index.html](index.html:99).
- e-Content (KDN) — Resident Engineer IT: [index.html](index.html:101)–[index.html](index.html:103).

### Education and leadership

- Bachelor degree — UniSZA, Computer Network Security with Honours, in progress: [index.html](index.html:152).
- Diploma — UniSZA, Information Technology, 2023–2026: [index.html](index.html:154).
- Dean's Awards — Semester 1 GPA 3.8 and Semester 2 GPA 3.7: [index.html](index.html:155) and [index.html](index.html:156).
- PMFIK — Science & Technology Executive; JAPSAR, YDSM, and Capture the Flag entries are also present: [index.html](index.html:169)–[index.html](index.html:174).

### Eight project cards

| # | Project | Filter category | Verification |
|---:|---|---|---|
| 1 | Security Game | `games networking` | Present at [index.html](index.html:112)–[index.html](index.html:114); included in the 2-card Games count and 2-card Networking count. |
| 2 | Restaurant Ordering System | `web` | Present at [index.html](index.html:116)–[index.html](index.html:118). |
| 3 | Game Mengenal Jawi | `games` | Present at [index.html](index.html:120)–[index.html](index.html:122). |
| 4 | Online Food Delivery System | `web` | Present at [index.html](index.html:124)–[index.html](index.html:126). |
| 5 | Human Resource Management | `web` | Present at [index.html](index.html:128)–[index.html](index.html:130). |
| 6 | Invoice Management System | `web` | Present at [index.html](index.html:132)–[index.html](index.html:134). |
| 7 | Mobile Application Development | `web` | Present at [index.html](index.html:136)–[index.html](index.html:138). |
| 8 | Data Communication & Networking | `networking` | Present at [index.html](index.html:140)–[index.html](index.html:142). |

**Filter consistency:** The filter buttons use `all`, `web`, `networking`, and `games` in [index.html](index.html:110). The card categories use only those values plus the valid multi-category combination `games networking` [index.html](index.html:112)–[index.html](index.html:142). No mismatched `data-filter` value is present.

**Broken image tags:** There are no project or certificate `<img>` tags and no project/certificate `data-image` attributes. Therefore there are no leftover broken project/certificate image URLs. The certificate previews are CSS/SVG placeholder buttons in [index.html](index.html:158) and [index.html](index.html:161). The only actual image is the profile image in [index.html](index.html:54).

## 3. HTML, CSS & Layout Audit

### Semantic structure

- The document uses `<!doctype html>`, `lang="en"`, one `<main>`, `<header>`, `<nav>`, `<footer>`, and named sections: [index.html](index.html:1)–[index.html](index.html:36).
- Heading hierarchy is coherent: one H1 hero heading, H2 section headings, H3 cards/projects/roles, and an H4 diploma foundation heading.
- The leadership entries use a real `<ul>`/`<li>` structure in [index.html](index.html:169)–[index.html](index.html:174).
- The project/cards/experience content is not presented in a list; article elements are acceptable semantically.
- **Missing skip link:** No “Skip to main content” link appears before the header.
- The preloader is a generic `div` with `aria-label` only in [index.html](index.html:16); it should use `role="status"` or equivalent if it is intended to be announced.

### Form labels and ARIA

- Name, email, and message labels are explicitly associated by `for`/`id`: [index.html](index.html:186).
- Required fields and HTML input types are present.
- The mobile menu button synchronizes `aria-expanded` and `aria-label`: [assets/js/main.js](assets/js/main.js:10)–[assets/js/main.js](assets/js/main.js:19).
- Filter buttons synchronize `aria-pressed`: [assets/js/main.js](assets/js/main.js:41)–[assets/js/main.js](assets/js/main.js:48).
- The form status uses `aria-live="polite"`: [index.html](index.html:186).
- The lightbox has `role="dialog"`, `aria-modal="true"`, `aria-label`, and dynamic `aria-hidden`: [index.html](index.html:192)–[index.html](index.html:194).
- The backdrop close button uses `tabindex="-1"` but is currently included in the manual focusable-node calculation in [assets/js/main.js](assets/js/main.js:117)–[assets/js/main.js](assets/js/main.js:127), which weakens the focus trap.
- Decorative icons and ambient elements are largely marked `aria-hidden="true"`.

### External links

- Both external GitHub links have `target="_blank"` and `rel="noopener noreferrer"`: [index.html](index.html:47), [index.html](index.html:184).
- There are no other external anchor links with `target="_blank"`.
- CDN resources are loaded from Google Fonts and cdnjs: [index.html](index.html:9)–[index.html](index.html:12).

### Typography scale

- The global body is 14px/1.7 in [assets/css/style.css](assets/css/style.css:4).
- The refreshed stylesheet overrides most major labels and body copy to 12px–15px in [assets/css/style.css](assets/css/style.css:104)–[assets/css/style.css](assets/css/style.css:112).
- **Remaining sub-11px text:** preloader text is 11px at [assets/css/style.css](assets/css/style.css:105); the old 10px availability/nav/button/mobile inputs remain in base rules but are overridden by refreshed declarations in many cases. This is mostly remediated rather than a broad defect.
- **11px–12px text that remains readable only as secondary content:** filter count `11px` and some fallback/tech details in [assets/css/style.css](assets/css/style.css:196)–[assets/css/style.css](assets/css/style.css:197). No explicit text below 11px remains in the refreshed cascade, but line 45 retains a 10px floating-chip bold weight and line 65/77 retain 8px–10px base rules that could become visible if a refresh declaration does not override a component.
- Form placeholders use `#5F6C7D` on a `#111827`-area surface in [assets/css/style.css](assets/css/style.css:77); placeholder contrast is weaker than normal text and should be tested, especially as placeholders are not submitted information.

### Contrast

- Main text `#F3F4F6` on `#0B0F19` is strong.
- Main muted text `#9CA3AF` on `#0B0F19` is strong enough for normal-size body text.
- Emerald `#10B981` on dark surfaces is a strong brand/heading accent.
- Several older small labels use `#788599`, `#687484`, `#5F6C7D`, and `#748194` over dark surfaces. These are lower-contrast secondary labels and should be tested against actual computed card backgrounds.
- Emerald text on the dark surface is preferable to emerald text over bright/translucent surfaces.

### Card repetition and spacing

- Strong consistency exists, but almost every section uses dark bordered glass cards and repeated eyebrow/card-index patterns.
- Project cards are uniform 270px-style cards in [assets/css/style.css](assets/css/style.css:140)–[assets/css/style.css](assets/css/style.css:150).
- The experience section is more differentiated with a one-line role accent and 2-column layout in [assets/css/style.css](assets/css/style.css:128)–[assets/css/style.css](assets/css/style.css:137).
- The biggest visual risk is empty, text-heavy cards until project and certificate media is added.

### Breakpoints

| Width | Audit result |
|---|---|
| 1280px+ | Desktop container is 1120px max with 48px side total in [assets/css/style.css](assets/css/style.css:10); hero is 705px minimum at 1200px+ [assets/css/style.css](assets/css/style.css:82). This is a strong default layout. |
| 900px | 2-column bento layout and 2-column projects remain defined [assets/css/style.css](assets/css/style.css:83), [assets/css/style.css](assets/css/style.css:199)–[assets/css/style.css](assets/css/style.css:201]. |
| 650px | Mobile nav, stacked hero, 1-column projects and achievement/contact layout are defined [assets/css/style.css](assets/css/style.css:84)–[assets/css/style.css](assets/css/style.css:90), [assets/css/style.css](assets/css/style.css:203)–[assets/css/style.css](assets/css/style.css:221]. |
| 390px | A 390px-specific container width, 40px hero title, 1-column projects, and reduced card padding are defined [assets/css/style.css](assets/css/style.css:226) and [assets/css/style.css](assets/css/style.css:227)–[assets/css/style.css](assets/css/style.css:233]. |

**Overlap/clipping evidence:**

- The portrait is intentionally enlarged to 120% width/height and centered in [assets/css/style.css](assets/css/style.css:112)–[assets/css/style.css](assets/css/style.css:113). This can look polished but is not a fixed-content-safe crop. Verify the portrait subject's face and shoulders are fully visible after final profile replacement.
- The portrait refresh changes the card to `overflow: visible` [assets/css/style.css](assets/css/style.css:112), while the original rule used `overflow: hidden` [assets/css/style.css](assets/css/style.css:37). The newly enlarged image should be visually checked for overlap with the status tag and orbits.
- Floating chips are absolutely positioned; mobile code chip is hidden and location chip is moved inside at 650px [assets/css/style.css](assets/css/style.css:204)–[assets/css/style.css](assets/css/style.css:205).
- Mobile filter groups can remain crowded; four filter buttons are in a flex row with no explicit wrapping in [assets/css/style.css](assets/css/style.css:84), [assets/css/style.css](assets/css/style.css:196)–[assets/css/style.css](assets/css/style.css:197). At 390px it may fit only because padding is tightened [assets/css/style.css](assets/css/style.css:226), so runtime re-check is required.
- `html` and `body` both constrain horizontal overflow in [assets/css/style.css](assets/css/style.css:4) and [assets/css/style.css](assets/css/style.css:94), which can hide rather than fix a layout overflow.

## 4. JavaScript & Animation Audit

### Event listeners and state

- Mobile menu, image fallback, filtering, lightbox, and form listeners are all initialized under strict IIFE blocks in [assets/js/main.js](assets/js/main.js:1) and [assets/js/main.js](assets/js/main.js:134).
- Optional menu, nav, and form elements are null-guarded.
- Filter state synchronization is correct: active class and `aria-pressed` switch together, while cards use category membership from `data-category` [assets/js/main.js](assets/js/main.js:38)–[assets/js/main.js](assets/js/main.js:50).
- The filter implementation is valid for both single and multi-category cards.
- No duplicate filter IDs or duplicate `data-filter` values are present.

### Lightbox

- Opening, closing, body scroll lock, image state reset, and focus restore are implemented in [assets/js/main.js](assets/js/main.js:54)–[assets/js/main.js](assets/js/main.js:74).
- Escape handling and Tab wrapping are implemented in [assets/js/main.js](assets/js/main.js:106)–[assets/js/main.js](assets/js/main.js:129).
- **Potential trap defect:** the backdrop button is `tabindex="-1"` but is included by `button:not([disabled])` in the focusable selector [assets/js/main.js](assets/js/main.js:117). It should be explicitly excluded.
- **Missing fallback guard:** `lightbox.querySelector('.lightbox-content')` is used without a local null check in close/open paths [assets/js/main.js](assets/js/main.js:68), [assets/js/main.js](assets/js/main.js:85)–[assets/js/main.js](assets/js/main.js:89). The markup normally contains it, but runtime hardening is warranted.
- The lightbox does not move focus back to the trigger after a backdrop close if `lastFocusedElement` no longer exists; that element is normally stable.
- The whole page outside the dialog is not `inert`/`aria-hidden` while open.

### Mailto and form encoding

- Name, email, and message are trimmed and subject/body values are encoded with `encodeURIComponent` in [assets/js/main.js](assets/js/main.js:134)–[assets/js/main.js](assets/js/main.js:146).
- `reportValidity()` is called after `preventDefault`.
- No unencoded line-break injection beyond intended body line breaks is present.
- The mailto recipient is `[REDACTED]` and must be treated as PII.
- No backend success/failure confirmation exists; this is inherently an email-client handoff.

### Runtime safety

- `main.js` safely guards optional menu/nav/form/lightbox elements.
- `animations.js` safely bails to CSS/JS fallback behavior when Anime.js is unavailable [assets/js/animations.js](assets/js/animations.js:20)–[assets/js/animations.js](assets/js/animations.js:43).
- `document.hidden` is handled as reduced behavior [assets/js/animations.js](assets/js/animations.js:14)–[assets/js/animations.js](assets/js/animations.js:17).
- `prefers-reduced-motion` is handled twice: in JavaScript and CSS [assets/js/animations.js](assets/js/animations.js:5), [assets/css/style.css](assets/css/style.css:91).
- Magnetic pointer handlers run only inside the no-Anime bailout's alternate branch? The magnetic loop is in the Anime branch, so Anime availability is required and guarded by the earlier `if (!anime) return` [assets/js/animations.js](assets/js/animations.js:20), [assets/js/animations.js](assets/js/animations.js:150).
- Pointer move ignores touch pointers [assets/js/animations.js](assets/js/animations.js:151)–[assets/js/animations.js](assets/js/animations.js:153).
- `getBoundingClientRect()` is safe on existing elements.

### Preloader

- A 1.8-second bounded timeout and a 400ms post-load timeout hide the preloader [assets/js/animations.js](assets/js/animations.js:62)–[assets/js/animations.js](assets/js/animations.js:68).
- Reduced-motion and hidden-document states hide it immediately [assets/js/animations.js](assets/js/animations.js:14)–[assets/js/animations.js](assets/js/animations.js:17).
- If Anime.js fails after loading or throws before the timeout is registered, the timeout code is in the normal branch and may not execute.

### `[data-split]` accessibility

- Every split element gets an `aria-label` containing the original text and character spans are individually `aria-hidden="true"` [assets/js/animations.js](assets/js/animations.js:47)–[assets/js/animations.js](assets/js/animations.js:59).
- This is generally the correct screen-reader pattern.
- Reduced-motion leaves the original text unchanged, avoiding split-content behavior.

### Reveal reliability

- `IntersectionObserver` reveals are class-based in both Anime and CSS-fallback branches [assets/js/animations.js](assets/js/animations.js:32)–[assets/js/animations.js](assets/js/animations.js:43), [assets/js/animations.js](assets/js/animations.js:125)–[assets/js/animations.js](assets/js/animations.js:142).
- The normal Anime branch adds inline opacity/transform values, but if an entry never intersects, `.js-ready .reveal { opacity: 0 }` remains from [assets/css/style.css](assets/css/style.css:80).
- `rootMargin: 0 0 -35px` and `threshold: 0.14` are reasonable, but no final timeout reveals all `.reveal` elements if the observer never callback.
- If a reveal element is tall or if the page opens at a direct deep anchor, it may remain below its current viewport until scrolled, which is intended, not necessarily stuck.
- The fallback with no IntersectionObserver reveals all targets immediately [assets/js/animations.js](assets/js/animations.js:42), [assets/js/animations.js](assets/js/animations.js:143)–[assets/js/animations.js](assets/js/animations.js:147).

### Anime.js and CSS transitions

- Hero, split text, portrait, reveal, and magnetic elements are animated; the preloader has a looping CSS/Anime fallback.
- Long loop durations and elastic easing are generally restrained.
- The CSS reduced-motion rule sets animation and transition durations to `.01ms` and iteration count to `1` [assets/css/style.css](assets/css/style.css:91).
- The JavaScript reduced-motion branch bypasses all Anime.js animations [assets/js/animations.js](assets/js/animations.js:14)–[assets/js/animations.js](assets/js/animations.js:17).

## 5. Assets, Hygiene & Privacy

### Local reference inventory

| Reference | Target | Status |
|---|---|---|
| `assets/css/style.css` | `assets/css/style.css` | Present. |
| `assets/js/animations.js` | `assets/js/animations.js` | Present. |
| `assets/js/main.js` | `assets/js/main.js` | Present. |
| `assets/img/profile/amsyar-studio.png` | `assets/img/profile/amsyar-studio.png` | Present. |
| Profile fallback ID `profile-fallback` | Element in [index.html](index.html:55) | Present. |
| Google Fonts | External CDN | External dependency; local fallback fonts remain in CSS. |
| Font Awesome stylesheet | cdnjs CDN | External dependency. |
| Anime.js CDN | cdnjs CDN | External dependency; fallback exists. |
| Resume link | No `assets/docs/Resume*.pdf` | **Missing asset/path**. |
| Project/certificate images | No HTML `src` or `data-image` references | No broken references, but no real media assets. |

### Actual asset inventory

- `assets/img/profile/amsyar.png` — present.
- `assets/img/profile/amsyar-studio.png` — present.
- `assets/img/profile/README.txt` — instructions only.
- `assets/img/projects/README.txt` — instructions only.
- `assets/img/certs/README.txt` — instructions only.
- No `assets/docs/` directory.
- No project or certificate image files.

The profile README currently recommends `amsyar.jpg` [assets/img/profile/README.txt](assets/img/profile/README.txt:4), but the HTML and current asset inventory use `amsyar-studio.png`; this README instruction is stale and should be updated.

### Stale references

- The README files are not stale source references in the HTML, but the project README suggests filenames that do not exist: [assets/img/projects/README.txt](assets/img/projects/README.txt:6)–[assets/img/projects/README.txt](assets/img/projects/README.txt:8).
- The certificate README suggests two filenames that do not exist: [assets/img/certs/README.txt](assets/img/certs/README.txt:5)–[assets/img/certs/README.txt](assets/img/certs/README.txt:6).
- The existing audit claims missing project image assets and a resume asset, but it is consistent with the current media gap only in broad terms; its old profile filename and older page inventory are stale.

### Privacy and secrets

- Personal email is hardcoded at [index.html](index.html:183) and [assets/js/main.js](assets/js/main.js:146); in this report it is redacted as `[REDACTED]`.
- A phone number is hardcoded at [index.html](index.html:183); in this report it is not reproduced.
- No API keys, bearer tokens, passwords, authorization strings, local machine paths, or `C:\`-style paths were found in source files.
- The README instructs privacy-sensitive certificate handling and explicitly warns about sharing personal certificate details [assets/img/certs/README.txt](assets/img/certs/README.txt:8)–[assets/img/certs/README.txt](assets/img/certs/README.txt:9).
- Public GitHub and public portfolio contact details are intentional.

## 6. Actionable Fix Queue

### Quick Wins (<15 minutes)

1. Reconcile the visible phone number and `tel:` URI in [index.html](index.html:183).
2. Decide whether “Request Resume” should remain a mailto request or point to a real PDF; add the PDF or replace the control label to avoid a false resume-download implication.
3. Correct or remove stale profile filename instructions in [assets/img/profile/README.txt](assets/img/profile/README.txt:4).
4. Add real `data-image` values only after project/certificate asset files exist; do not add dead image paths.
5. Exclude the negative-tab-index backdrop button from the lightbox focusable-node list in [assets/js/main.js](assets/js/main.js:117)–[assets/js/main.js](assets/js/main.js:127).
6. Add a bounded reveal timeout that removes `js-ready` and reveals remaining `.reveal` elements after a few seconds in [assets/js/animations.js](assets/js/animations.js:125)–[assets/js/animations.js](assets/js/animations.js:142).
7. Add a skip-navigation link before the header in [index.html](index.html:23)–[index.html](index.html:36).
8. Assign `role="status"` to the preloader or remove it from accessibility announcements in [index.html](index.html:16).

### Structural Polish

1. Replace placeholder project/certificate media with consistent, optimized screenshots or certificates.
2. If privacy permits, add redacted/cropped certificate scans and only then enable the matching `data-image` previews.
3. Replace generic bento repetition with at least one distinctive project showcase or case-study layout.
4. Perform a real 390px, 650px, 900px, and 1280px viewport pass for portrait crop, float chips, filter row, project cards, and contact form.
5. Raise or explicitly designate still-small placeholder, metadata, footer, and tech-badge text; avoid text below 11px except inaccessible decorative labels.
6. Strengthen the weakest muted-label contrast on actual card surfaces.
7. Add `inert` to the page shell or `aria-hidden` state management while the lightbox is open.
8. Add null guards for `.lightbox-content` and `.lightbox-close` in [assets/js/main.js](assets/js/main.js:68), [assets/js/main.js](assets/js/main.js:89).
9. Update [EPORTFOLIO_UI_AUDIT.md](EPORTFOLIO_UI_AUDIT.md) so it reflects the current asset names and the new eight-card project section.
10. Add a proper CSP or document CDNs/fallback requirements for offline/limited-network deployments.

### Pre-Deploy Checks

1. Validate HTML and CSS with W3C or an equivalent validator.
2. Run automated accessibility checks (document title, heading order, labels, contrast, keyboard navigation, and dialog behavior).
3. Test all four project filters and verify card counts: All 8, Web & Mobile 5, Networking 2, Games 2.
4. Test the lightbox with and without `data-image`, Escape, Tab, Shift+Tab, backdrop close, and focus restoration.
5. Test the contact form at desktop and mobile widths and verify the final encoded subject/body and recipient.
6. Verify the resume action and any downloaded PDF with real-device email/PDF behavior.
7. Verify the profile image at 390px, 650px, 900px, and 1280px+ and replace the PNG if the face/crop is clipped.
8. Test with JavaScript disabled, with Anime.js blocked, with CDN network blocked, and with `prefers-reduced-motion: reduce`.
9. Test keyboard-only navigation, mobile menu open/close/Escape, filter buttons, and external link behavior.
10. Verify no personal phone/email mismatch remains and confirm the public contact details are intentionally publishable.
