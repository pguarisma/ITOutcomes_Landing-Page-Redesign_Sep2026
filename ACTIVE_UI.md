# Active UI Inventory (`landing` View)

In [`App.tsx`](./App.tsx), the default `view` state is `'landing'`, which renders:

```tsx
<Concept1DualDepth onNavigate={handleNavigate} />
```

Below is the complete list of **components**, **navigation links**, and **call-to-action (CTA) buttons** rendered on the default `'landing'` view in [`Concept1DualDepth.tsx`](./Concept1DualDepth.tsx).

---

## 1. Rendered Components & Sections

1. **`Concept1DualDepth`** ([`Concept1DualDepth.tsx`](./Concept1DualDepth.tsx)) — Root landing view container.
2. **`BrandLogo`** ([`BrandLogo.tsx`](./BrandLogo.tsx)) — Official SVG logo mark rendered in the sticky header, hero glassmorphism dashboard chrome, and footer.
3. **Top Sticky Header (`<header>`)** — Contains brand identity and primary top-right navigation actions.
4. **Stage 1: Diagnostic Hero Section** — Contains core positioning headline, dynamic Executive/Practitioner copy, hero CTA buttons, and the **Interactive Glassmorphism Hero Dashboard** (`The Executive Dashboard` vs. `The Ops Dashboard`).
5. **Stage 2: Root Cause Diagnosis (`#diagnosis`)** — 4-card grid (`THE NOISE PROBLEM`, `THE VANITY PROBLEM`, `THE TRANSLATION GAP`, `THE SLA TRAP`).
6. **Inline Callout Ribbon (`#kpi-theater-callout`)** — *"Stop KPI theater in your Monday meetings"* inline email capture form wired to `subscribeToNewsletter` (`source: 'inline_callout'`).
7. **Stage 3: The Operating Model (`#solution`)** — *"The Bedrock + Flywheel Framework"* 3-pillar grid (`PILLAR 01: BEDROCK`, `PILLAR 02: ENGINE`, `PILLAR 03: FLYWHEEL`).
8. **Stage 4: Instructor Dossier (`#dossier`)** — Pavel Guarisma credential card, bio narrative, and 4 authority metric counters (`25+`, `M.Sc.`, `100%`, `0%`).
9. **Stage 5: Audience Benefit Matrix (`#benefits`)** — *"What changes on Monday morning"* interactive 3-tab role switcher (`For Practitioners & Leads`, `For IT Managers & Directors`, `For CIOs & VPs`).
10. **Stage 6: The Learning & Toolkit Suite (`#offer-suite`)** — *"Tools, training, and operational frameworks"*:
    - **Tier 01 Card**: *Free YouTube Mini-Courses* with scrollable 5-video playlist.
    - **Tier 02 Card**: *1-Hour QuickStart Course*.
    - **Tier 03 Card**: *Flagship Deep-Dive Masterclass*.
    - **Interactive Tool Banner Card**: *Interactive Tool* (Cumulative Effort Index XLA description and calculator launch button).
11. **Footer (`<footer>`)** — Brand mark, 5 navigation/action links, and copyright notice.
12. **On-Demand Lightbox Modals** (mounted via `AnimatePresence` when triggered):
    - **YouTube Video Lightbox Modal (`showVideoModal`)** — Plays either the 1-Hour QuickStart Course (`eUp-xynIdLk`) or any selected YouTube Mini-Course in-page.
    - **Newsletter Subscription Modal (`showNewsletterModal`)** — *"Outcomes over Output"* modal form wired to `subscribeToNewsletter` (`source: 'modal'`).

---

## 2. Navigation Links

| Location | Label | Element / ID | Target / Behavior |
| :--- | :--- | :--- | :--- |
| **Top Sticky Header** | **IT OUTCOMES** (Logo & Title) | `<div>` | Smooth-scrolls window to top (`window.scrollTo({ top: 0, behavior: 'smooth' })`) |
| **Top Sticky Header** | **Newsletter** | `<button id="top-nav-newsletter-link">` | Smooth-scrolls to `#kpi-theater-callout` and focuses `#callout-email-input` |
| **Top Sticky Header** | **Courses** | `<button id="top-nav-courses-btn">` | Smooth-scrolls to `#offer-suite` |
| **Tier 01 Card** | **Browse YouTube Channel** | `<a id="browse-youtube-channel-btn">` | External link (`target="_blank"`): `https://www.youtube.com/@ITOutcomes-CA` |
| **Tier 03 Card** | **8 Modules / Complete Syllabus** | `<button id="flagship-curriculum-btn">` | Internal route: `onNavigate('curriculum')` |
| **Interactive Tool Card** | **Interactive Customer Effort Index Calculator** | `<button id="interactive-cei-calculator-btn">` | Internal route: `onNavigate('cei-calculator')` |
| **Footer** | **Newsletter** | `<button id="footer-newsletter-btn">` | Opens Newsletter Subscription Modal (`setShowNewsletterModal(true)`) |
| **Footer** | **Curriculum** | `<button id="footer-curriculum-btn">` | Internal route: `onNavigate('curriculum')` |
| **Footer** | **Digital Products** | `<button id="footer-digital-products-btn">` | Internal route: `onNavigate('business-kpis')` |
| **Footer** | **Contact** | `<button id="footer-contact-btn">` | Internal route: `onNavigate('contact')` |
| **Footer** | **YouTube** | `<a id="footer-youtube-link">` | External link (`target="_blank"`): `https://www.youtube.com/@ITOutcomes-CA` |

---

## 3. Call-to-Action (CTA) & Interactive Buttons

### A. Primary & Section CTAs
| Section | Button Label | ID / Element | Action |
| :--- | :--- | :--- | :--- |
| **Top Sticky Header** | `Courses ->` | `#top-nav-courses-btn` | Scrolls smoothly to `#offer-suite` |
| **Hero Section** | `Sign Up for the Weekly 'Outcomes over Output' Newsletter ->` | `#newsletter-signup-btn` | Opens Newsletter Subscription Modal (`setShowNewsletterModal(true)`) |
| **Hero Section** | `Watch 1-Hr QuickStart` | `<button>` | Opens YouTube Lightbox Modal with video `eUp-xynIdLk` |
| **Stop KPI Theater Callout** | `SUBSCRIBE TO THE NEWSLETTER` | `#callout-subscribe-btn` | Submits inline email form via `subscribeToNewsletter` (`source: 'inline_callout'`) |
| **Tier 01 Card (Mini-Courses)** | `GET WEEKLY NEWSLETTER` | `#tier-01-newsletter-btn` | Opens Newsletter Subscription Modal (`setShowNewsletterModal(true)`) |
| **Tier 01 Card (Mini-Courses)** | `Browse YouTube Channel` | `#browse-youtube-channel-btn` | Opens `https://www.youtube.com/@ITOutcomes-CA` in a new tab |
| **Tier 02 Card (QuickStart)** | `Play 1-Hour QuickStart Course` | `<button>` | Opens YouTube Lightbox Modal with video `eUp-xynIdLk` |
| **Tier 03 Card (Flagship)** | `8 Modules / Complete Syllabus` | `#flagship-curriculum-btn` | Navigates to `'curriculum'` view |
| **Tier 03 Card (Flagship)** | `Coming Soon` *(non-clickable status badge)* | `#flagship-coming-soon` | Displays status (`data-endpoint={PORTAL_ENDPOINTS.buyCourse(61)}`) |
| **Interactive Tool Card** | `Interactive Customer Effort Index Calculator` | `#interactive-cei-calculator-btn` | Navigates to `'cei-calculator'` view (`CumulativeEffortCalculator`) |

### B. Interactive View Switchers & Playlist Controls
| Section | Control Labels | Action |
| :--- | :--- | :--- |
| **Hero Glassmorphism Dashboard** | `Executive` / `Practitioner` | Toggles `viewDepth` between `'executive'` (*The Executive Dashboard*) and `'practitioner'` (*The Ops Dashboard*) |
| **Stage 5: Audience Benefit Matrix** | `For Practitioners & Leads` / `For IT Managers & Directors` / `For CIOs & VPs` | Toggles `activeRoleTab` between `'practitioner'`, `'manager'`, and `'executive'` |
| **Tier 01 Scrollable Playlist (5 Videos)** | 1. `Stop Using Fixed Averages for Dynamic Data` (`7cwSOIGMvac`)<br>2. `False Resolution Rates of AI Agents` (`mb6u9aHpOG0`)<br>3. `XLA: Customer Effort Index` (`0nP4tn0JsQc`)<br>4. `MTTR Gaming: Audit Severity Downgrades` (`QXt4rEWGZ1M`)<br>5. `AI Spiked MTTR?: AI Makes MTTR Look Worse` (`a3GjtCs6hYE`) | Opens YouTube Lightbox Modal and autoplays the selected video in-page |

### C. Modal Action Buttons (When Open)
| Modal | Button Label | ID / Element | Action |
| :--- | :--- | :--- | :--- |
| **Newsletter Modal (Form State)** | `Subscribe to 'Outcomes over Output' ->` | `#newsletter-submit-btn` | Submits email + role via `subscribeToNewsletter` (`source: 'modal'`) |
| **Newsletter Modal (Success State)** | `Watch 1-Hr QuickStart` | `<button>` | Closes newsletter modal, resets state, and opens QuickStart video modal |
| **Newsletter Modal (Success State)** | `Close` | `<button>` | Closes newsletter modal and resets form state (`handleCloseNewsletterModal`) |
| **Newsletter Modal (Header)** | `X` (Close Icon) | `#close-newsletter-modal-btn` | Closes newsletter modal and resets form state (`handleCloseNewsletterModal`) |
| **YouTube Video Modal** | `X` (Close Icon) | `<button aria-label="Close video">` | Closes the YouTube video lightbox (`setShowVideoModal(false)`) |
