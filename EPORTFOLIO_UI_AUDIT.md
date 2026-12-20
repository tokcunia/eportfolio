# E-Portfolio UI/UX and Visual Styling Audit

**Audit scope:** Workspace files only; no source files were modified.  
**Primary page:** `index.html`

## 1. Project Overview & Target Vibe

### Audience
- Recruiters, potential internship employers, collaborators, and academic contacts evaluating Muhammad Amsyar Ahmad Humaizie.
- Primary subjects: web/mobile development, IT support, networking, academic achievement, leadership, and technical experience.

### Current Page and Sections
This is a single-page, anchor-navigated portfolio with these sections:
- Fixed/sticky header and navigation
- Hero/home
- About
- Technical experience
- Featured projects
- Education and achievements
- Contact
- Footer
- Accessible image-preview dialog/lightbox

### Target Vibe
- Dark, technical, and professional.
- Green-led "developer" identity supported by cyan and violet accents.
- Dense but polished glass/bento-card aesthetic.
- Professional and opportunity-oriented, with “open to opportunities,” experience, project, and contact signals.
- The expected tone is strong for an IT student: modern, capable, and technically credible.

### Stack
- Static HTML5
- Vanilla CSS
- Vanilla JavaScript
- Anime.js 3.2.1 loaded from CDN
- Font Awesome 6.7.2 loaded from CDN
- Google Fonts: Plus Jakarta Sans and Space Grotesk
- No package manifest, framework, build system, template engine, Sass/SCSS, or Tailwind configuration detected

## 2. Directory Tree

```text
eportfolio/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js
│   │   └── animations.js
│   └── img/
│       ├── profile/
│       │   ├── amsyar.jpg
│       │   └── README.txt
│       ├── projects/
│       │   └── README.txt
│       └── certs/
│           └── README.txt
```

The excluded-directory scan found no `node_modules`, `.git`, `.venv`, `dist`, or `build` directories.

### Media Inventory

| File | Size | Dimensions | Status |
|---|---:|---:|---|
| `assets/img/profile/amsyar.jpg` | 8,121 bytes | 260 x 280 px | Present; portrait-oriented |
| `assets/img/projects/README.txt` | 273 bytes | Not applicable | Instructions/placeholder; no project images present |
| `assets/img/certs/README.txt` | 200 bytes | Not applicable | Instructions/placeholder; no certificate images present |
| `assets/img/profile/README.txt` | 426 bytes | Not applicable | Profile placement instructions |

Project and certificate media referenced by HTML are absent:
- `assets/img/projects/food-delivery.jpg`
- `assets/img/projects/hrm-system.jpg`
- `assets/img/projects/invoice-sys.jpg`
- `assets/img/projects/flutter-app.jpg`
- `assets/img/projects/networking.jpg`
- `assets/img/certs/deans-award-sem1.jpg`
- `assets/img/certs/deans-award-sem2.jpg`

The resume referenced by the Download Resume control is also absent:
- `assets/docs/Resume_Amsyar.pdf`

The source includes fallback UI states for all missing project, certificate, profile, and resume media. The profile image is relatively small at 260 x 280 px and may lose quality on larger displays despite `object-fit: cover`.

## 3. Full Design System & Styling Extract

### `assets/css/style.css`

This is the sole stylesheet. It contains the complete layout, component styling, responsive rules, and motion-state styling.

#### Root / Theme Variables
```css
color-scheme: dark;

--bg: #0B0F19;
--surface: #111827;
--border: #1F2937;
--text: #F3F4F6;
--muted: #9CA3AF;
--emerald: #10B981;
--cyan: #06B6D4;
--violet: #A78BFA;

--display: 'Space Grotesk', sans-serif;
--body: 'Plus Jakarta Sans', sans-serif;
```

- The root explicitly declares `color-scheme: dark`; no separate light-theme mode or light-theme variables are implemented.
- `meta theme-color` is set to `#0B0F19`.
- Selection styling uses emerald background and near-black text.

#### Additional Hard-Coded Palette
- Near-white: `#F3F4F6`, `#DDE5E6`, `#DCE7E5`
- Secondary slate/gray: `#ABB4C2`, `#9CA3AF`, `#788599`, `#687484`, `#5F6C7D`
- Blue/cyan-adjacent surfaces and borders: `#182536`, `#263243`, `#273344`
- Additional utility accents:
  - Orange `#F97316`
  - Blue `#60A5FA` / `#38BDF8`
  - Yellow `#FACC15` / `#FBBF24`
  - Green `#34D399`

#### Typography
- Display font: **Space Grotesk** at weights 400–700.
- Body font: **Plus Jakarta Sans** at weights 400–800.
- Base body: `14px / 1.7`.
- Typical title sizes:
  - Hero: `clamp(46px, 6vw, 72px)`; reduced to 40–61px responsively.
  - Section headings: `clamp(31px, 4vw, 44px)`.
- Numerous micro-label sizes range from 6px to 11px.
- Strong use of letter spacing, especially negative tracking on headings and positive tracking on eyebrows, tags, and metadata.

#### Spacing and Layout
- Global container: `width: min(1120px, calc(100% - 48px)); margin-inline: auto`.
- Mobile container: `calc(100% - 36px)` or `calc(100% - 28px)` below 390px.
- Main section padding: `112px` top desktop and `82px` mobile.
- Header height: `76px`; mobile header: `66px`.
- Hero desktop minimum height: `665px`, raised to `705px` at 1200px+.
- About and achievement layouts use 4-column and 2-column CSS grid “bento” compositions.
- Project cards use a 3-column desktop grid, 2-column tablet grid, and 1-column phone layout.
- Common component padding: 15–23px; major section/banner padding: 21–37px.

#### Border Radius
- Small UI elements: 5–10px.
- Cards: 13px.
- Buttons: 8px.
- Badges/pills: 5–8px; availability pill: 30px.
- Profile portrait: `48% 48% 24px 24px`.
- Circular status dots and icons.

#### Shadows
- Primary portrait shadow:
  - `0 20px 70px rgba(0,0,0,.4)`
  - inset emerald glow
- Floating chips: `0 12px 32px rgba(0,0,0,.2)`
- Mobile navigation: `0 16px 40px rgba(0,0,0,.35)`
- Project hover: `0 16px 38px rgba(0,0,0,.19)`
- Lightbox media: `0 22px 90px rgba(0,0,0,.48)`
- Focus state: soft emerald `0 0 0 3px rgba(16,185,129,.08)`

#### Surfaces and Effects
- Glass-like cards use layered near-opaque navy gradients.
- Sticky header uses `rgba(11,15,25,.82)` plus `backdrop-filter: blur(18px)`.
- Ambient circular background glows use blur and low opacity.
- Portrait has decorative orbits, grid lines, and a gradient overlay.
- Gradient text uses emerald-to-cyan.
- The site uses `box-sizing`, smooth scrolling, and `scroll-padding-top: 88px`.

#### Breakpoints
- `1200px and up`: hero minimum height changes to 705px.
- `900px and below`: 2-column bento layout, 2-column project grid, and a tighter hero.
- `650px and below`: mobile navigation, 1-column hero, stacked section headings, 1-column timeline, 1-column achievement/contact layout, and mobile-specific spacing.
- `390px and below`: narrower container, 40px hero heading, 1-column project grid, reduced gaps.
- `prefers-reduced-motion: reduce`: smooth scrolling and animations/transitions are effectively disabled.

#### Dark/Light Mode
- Dark mode only.
- Browser form controls and native base appearance are not customized beyond inputs, textarea, and buttons.
- No `prefers-color-scheme` or manual theme toggle exists.

#### Inline Styles and Utility-Heavy Layout
- No `style` attributes or inline CSS rules are present in `index.html`.
- No Tailwind or utility framework is used.
- Styling is utility-like mainly through semantic, reusable class composition:
  - `container`, `section`, `bento-grid`, `glass-card`, `text-gradient`
  - `reveal`, `image-frame`, `lightbox-trigger`, `magnetic`
  - `status-dot`, `eyebrow`, `tag-row`, `card-index`
- The implementation is highly class-driven; most layout specificity is consolidated in the external stylesheet.

### External Font and Icon Styling

#### `index.html` Head
- Google Fonts Plus Jakarta Sans and Space Grotesk.
- Font Awesome 6.7.2 stylesheet from CDN.
- Local `assets/css/style.css`.

## 4. Full HTML / Template / Component Structure

The workspace contains one HTML template/page:

### `index.html`

#### Document Shell
- `<!doctype html>`, `lang="en"`
- UTF-8 metadata and responsive viewport
- Dark browser theme color
- Portfolio description and title
- Preloader
- Two ambient background ornaments

#### Header / Navigation
- Sticky `.site-header`
- `.nav.container`
- Brand mark `A.` and `amsyar dev`
- Desktop links:
  - About
  - Experience
  - Projects
  - Education
  - Contact
- Mobile `.menu-toggle` controls `.nav-links`
- Contact link styled as an outlined button

#### Hero / `#home`
- Availability/status chip
- Eyebrow: digital portfolio / 2026
- Split-name heading
- IT student and role line
- Two-line/short description
- Primary project link
- Resume download link
- GitHub link and location
- Portrait card with:
  - Profile image
  - Image fallback
  - Decorative portrait grid
  - “Ready to build” status tag
- Orbit decorations
- Floating code and location chips
- Hero index `01 / 05`
- Scroll-to-about cue

#### About / `#about`
- Section heading and intro
- 4-column bento grid containing:
  - Large “Learn. Build. Solve.” summary card
  - 03+ experience stat card
  - 05+ projects stat card
  - “How can I help you?” focus card
  - Tech stack card with Java, PHP, HTML, CSS, JavaScript, Flutter, MySQL, Firebase, and Cisco badges

#### Experience / `#experience`
- Three-item timeline:
  1. IT Technician — RE Ministry of Home Affairs (BPTM)
  2. IT Technician — Hospital Kajang
  3. Biometric Attendance System — Penang
- Each item includes marker icon, date/category, role, organization, description, and tag row.
- Vertical line and timeline markers create the section hierarchy.

#### Projects / `#projects`
- Project toolbar with all/web & mobile/networking filters
- 3-column card grid:
  - Online Food Delivery System
  - Human Resource Management
  - Invoice Management System
  - Mobile Application Development
  - Data Communication & Networking
- Each card includes:
  - Preview button
  - Fallback artwork
  - Project number
  - Category/year
  - Title
  - Description
  - Technology tags
- Missing project image note

#### Education / `#education`
- 2-column desktop achievement bento grid:
  - Education card: diploma and two Dean's Awards
  - Leadership card: four organization/role entries
  - Certificate gallery: two preview buttons
- Certificate lightbox triggers include fallback states

#### Contact / `#contact`
- Large split contact banner
- Contact copy and heading
- Email link
- Phone link
- Location
- GitHub link
- Contact form:
  - Name
  - Email
  - Message
  - Submit button
  - Live status note
- Form submission opens a `mailto:` URL; no backend or network submission exists.

#### Footer
- Brand
- Designed-by message
- Back-to-top link

#### Lightbox
- `role="dialog"` and `aria-modal="true"`
- Close button
- Full-screen backdrop button
- Image container
- Missing-image fallback
- Dynamic caption

## 5. Interactive & Motion Layer

### `assets/js/main.js`

#### Mobile Navigation
- Toggles `.is-open` on `.nav-links`.
- Synchronizes `aria-expanded` and `aria-label`.
- Swaps the menu icon between bars and close.
- Closes navigation after anchor selection.

#### Image Fallback Handling
- Queries `img[data-fallback]`.
- Hides broken images and reveals the matching fallback element.
- Checks already-complete images with zero natural width.

#### Project Filtering
- Reads `data-filter` values.
- Updates active filter button styling and `aria-pressed`.
- Toggles `.is-filtered` on project cards.
- Categories: `all`, `web`, and `networking`.

#### Lightbox
- Opens project/certificate preview controls.
- Sets dynamic image source and caption.
- Handles image load and error states.
- Locks body scrolling with `.no-scroll`.
- Restores focus to the triggering element on close.
- Supports close button, backdrop button, Escape key, and limited focus handling.

#### Contact Form
- Prevents normal form submission.
- Uses HTML validation and `FormData`.
- Trims name, email, and message.
- Encodes subject and body.
- Updates an `aria-live` status line.
- Opens `mailto:tokcunia@gmail.com`.

### `assets/js/animations.js`

#### Anime.js and Preloader
- Adds `.js-ready` to the body.
- Detects `prefers-reduced-motion`.
- Animates the loader marks.
- Falls back safely if Anime.js is unavailable.
- Hides the preloader after load or a 1.8-second timeout.

#### Text and Hero Motion
- Splits `[data-split]` text into character spans.
- Adds accessible `aria-label` and hides visual letter spans from assistive technology.
- Animates hero title, role, supporting elements, and portrait.
- Adds looping vertical floating motion to the hero visual.

#### Scroll Reveals
- Uses `IntersectionObserver` for `.reveal` elements.
- Falls back to Anime.js or CSS reveal behavior when needed.
- Uses staggered vertical entrance animation.
- Threshold: `0.14`; negative bottom root margin: `35px`.

#### Magnetic Buttons
- Pointer movement offsets `.magnetic` elements horizontally and vertically.
- Touch pointers are ignored.
- Pointer leave animates the element back to the origin.

#### Hover Motion
- Project cards lift `4px` on hover.
- Tech badges float using a continuous staggered vertical loop.
- CSS hover transitions cover borders, backgrounds, image zoom, buttons, links, icon overlays, and cards.

#### Reduced-Motion and Fallback Behavior
- JavaScript immediately removes loading state and reveals content under reduced motion.
- CSS media query minimizes animation durations and iteration counts.
- CSS reveal fallback state exists if Anime.js is unavailable.

## 6. Quick Visual Self-Critique

### Strengths
- Clear visual identity: dark technical palette, strong emerald accent, crisp section labeling.
- Strong hero hierarchy and an attractive bento layout.
- Consistent card borders, spacing, colors, and icon treatment.
- Good anchor navigation, responsive breakpoints, fallback states, and reduced-motion support.
- The portfolio feels intentionally designed rather than template-default.

### Repetitive / Flat Layout Risks
- Repeated glass-card treatments across almost every section can make the page feel monotonous.
- Many sections use the same small label, heading, border, and dark surface pattern.
- Project cards, timeline cards, stat cards, and certificate cards share a similar dark, bordered visual grammar, with too few structural variations.
- The timeline, project grid, and education grid are well organized but may look like a sequence of generic dashboard widgets if enough strong media is not added.

### Missing Visual Hierarchy
- Microcopy is often 6–9px, especially metadata and tags; this is likely too small for comfortable desktop and mobile reading.
- Body text in project, timeline, and form areas is frequently 8–11px, making hierarchy weak and content dense.
- Section contrast is mostly controlled through tiny eyebrow labels and headings rather than larger supporting headings or visual breaks.
- The `01 / 05`, card indexes, and many uppercase labels create repeated visual noise.

### Crowding / Whitespace
- Mobile content may become dense because the 2-column bento layout collapses into 1-column but retains small card padding and many micro-labels.
- Project cards have short but dense tags and descriptions; with missing images, fallback text is the primary visual layer and may appear sparse.
- The 14px desktop card gap and 112px section padding give the page structure, but several internal components are tightly packed.
- The contact form is compact and may feel crowded beside the larger contact copy.

### Generic or Framework-Like Styling
- The dark glass-card visual is common to modern portfolio and SaaS templates.
- The bento grid and repeated status-dot, eyebrow, and outlined chip patterns can feel generic if the content lacks custom imagery.
- Placeholder/fallback screens are functional but will reduce personality until the actual profile, project, certificate, and resume assets are supplied.
- Font Awesome icon circles and generic card titles can become formulaic where there is no original project media or richer visual storytelling.
- No custom logo or distinctive brand illustration beyond the `A.` monogram; the brand identity is modest.

### Media / Asset Readiness
- Project sections currently reference five missing JPG assets and will rely on fallback cards.
- Certificate gallery currently references two missing JPG assets and will rely on fallback cards.
- Resume download points to a missing PDF.
- GitHub links currently point to the generic homepage rather than a profile URL.
- The profile image is present but only 260 x 280 px, and it may be visibly lower-resolution in the portrait card.

### Recommended Priority Adjustments
1. Replace all missing project, certificate, and resume assets with real files.
2. Add 2–4 more readable body/text sizes and limit 6–8px text to intentional labels only.
3. Increase contrast and content scale in project, timeline, and form areas.
4. Add one or two truly distinctive section layouts instead of repeating glass cards.
5. Use actual GitHub and project URLs rather than generic placeholders.
6. Replace placeholder/fallback project visuals with consistent 16:9 branded screenshots.
