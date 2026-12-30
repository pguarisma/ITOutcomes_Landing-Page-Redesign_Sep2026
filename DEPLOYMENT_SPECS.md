# Deployment Specifications (`public_html` / cPanel Apache)

This document details the exact build, routing, environment, and packaging specifications required to deploy the **IT Outcomes** frontend application (`itoutcomes.ca`) to a production cPanel Apache web server (`public_html`).

---

## 1. BUILD SYSTEM & ARTIFACTS

- **Framework & Build Tool**:
  - **UI Framework**: React `^19.2.3` (`react`, `react-dom`) with TypeScript `~5.8.2`
  - **Bundler**: Vite `^6.2.0` (`@vitejs/plugin-react` `^5.0.0`)
  - **Styling & UI Libraries**: Tailwind CSS (loaded via CDN in `index.html`), `framer-motion` (`^12.23.26`), `lucide-react` (`^0.562.0`), `recharts` (`^3.6.0`)
- **Production Build Command**:
  ```bash
  npm run build
  ```
  *(Executes `vite build` inside the `frontend/` directory; run `npm test` beforehand to execute the 20-assertion unit/integration suite in `tests/portal.test.mjs`.)*
- **Output Directory**:
  - `dist/`
- **Asset Packaging**:
  - **Hashed Static Filenames**: Yes. Vite compiles and bundles application code into content-hashed JavaScript chunks inside `dist/assets/` (e.g., `dist/assets/index-DOhC_49P.js`) and copies static files from `public/` (`Instructor.png`, `it-outcomes-logo.svg`, `it-outcomes-mark.svg`, `quickstart-comparison.png`) to the root of `dist/`.
  - **Asset Path Format**: **Absolute root paths** (`/assets/index-[hash].js`, `/it-outcomes-mark.svg`). Because `base` is not overridden in `vite.config.ts`, Vite defaults to `base: '/'`, expecting the contents of `dist/` to be served directly from the domain root (`public_html/`).

---

## 2. ROUTING ARCHITECTURE

- **Routing Type**:
  - **In-Memory React State View Switching (Single-Page Application)** managed in [`App.tsx`](./App.tsx).
  - The app does **not** use `react-router-dom` or browser URL path mutations (`history.pushState`) for internal views (`'landing' | 'curriculum' | 'business-kpis' | 'contact' | 'cei-calculator'`). All sub-views render dynamically at the root URL (`/`) and use in-page hash anchors (e.g., `#offer-suite`, `#kpi-theater-callout`) for section scrolling.
- **Base URL / Basename**:
  - **Vite Bundler Base**: `'/'` (default in [`vite.config.ts`](./vite.config.ts)).
  - **Router Basename**: None (state-driven views at `/`).
- **Fallback Requirement (`.htaccess`)**:
  - While internal navigation does not mutate the URL path, adding a standard SPA Apache `mod_rewrite` fallback in `public_html/.htaccess` is **strongly recommended** so any deep link or bookmarked path resolves gracefully to `index.html` instead of returning an Apache 404 page, and to ensure proper caching/MIME behavior:

  ```apache
  <IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteBase /

    # Serve existing files and directories directly
    RewriteCond %{REQUEST_FILENAME} -f [OR]
    RewriteCond %{REQUEST_FILENAME} -d
    RewriteRule ^ - [L]

    # Route all other requests to index.html
    RewriteRule ^ index.html [L]
  </IfModule>
  ```

---

## 3. ENVIRONMENT & BACKEND DEPENDENCIES

- **Environment Variables (`vite.config.ts`)**:
  - `vite.config.ts` loads `.env` files for `GEMINI_API_KEY` (legacy AI Studio scaffold define), though no runtime component depends on `GEMINI_API_KEY`.
  - No `VITE_*` environment variables are required at build time; environment switching is controlled via the TypeScript constant `IS_PRODUCTION` in [`src/config/endpoints.ts`](./src/config/endpoints.ts).
- **Pre-Production Toggle (`IS_PRODUCTION`)**:
  - Located in [`src/config/endpoints.ts`](./src/config/endpoints.ts) (and re-exported by [`config/endpoints.ts`](./config/endpoints.ts)):
    ```ts
    export const IS_PRODUCTION: boolean = false;
    ```
  - **IMPORTANT**: Currently set to `false` by default so local `npm test` validates staging isolation (`dev.itoutcomes.ca`). When building for production deployment where checkout/portal links should target `portal.itoutcomes.ca`, set `IS_PRODUCTION = true` (or update `PORTAL_ENDPOINTS` accordingly).
- **API & Backend URLs**:
  | Integration | Production URL (`PROD_ENDPOINTS`) | Staging URL (`DEV_ENDPOINTS`) |
  | :--- | :--- | :--- |
  | **Brevo Newsletter Proxy (WP REST API)** | `https://portal.itoutcomes.ca/wp-json/itoutcomes/v1/subscribe` | `https://portal.itoutcomes.ca/wp-json/itoutcomes/v1/subscribe` |
  | **PMPro Free Registration (Level 1)** | `https://portal.itoutcomes.ca/membership-checkout/?level=1` | `https://dev.itoutcomes.ca/test-portal/membership-checkout/?level=1` |
  | **Free Course Video Player** | `https://portal.itoutcomes.ca/free-course-video-player/` | `https://dev.itoutcomes.ca/free-course-video-player/` |
  | **WooCommerce Express Course Checkout (`ID: 61`)** | `https://portal.itoutcomes.ca/checkout/?add-to-cart=61` | `https://dev.itoutcomes.ca/checkout/?add-to-cart=61` |
  | **WooCommerce Express Deliverable Checkout (`ID: 62`)** | `https://portal.itoutcomes.ca/checkout/?add-to-cart=62` | `https://dev.itoutcomes.ca/checkout/?add-to-cart=62` |
  | **WordPress Portal Login** | `https://portal.itoutcomes.ca/wp-login.php` | `https://dev.itoutcomes.ca/wp-login.php` |
- **Decoupled Endpoints Architecture**:
  - The React frontend is **fully decoupled** from the WordPress backend and is designed to be served as static files from the primary domain root (`https://itoutcomes.ca` -> `public_html/`).
  - All backend calls and redirects point to the external subdomain **`https://portal.itoutcomes.ca`** (or `https://dev.itoutcomes.ca` in staging)—it does **not** call relative `/wp-json/...` routes on the same origin.
  - Ensure the WordPress REST endpoint `https://portal.itoutcomes.ca/wp-json/itoutcomes/v1/subscribe` allows Cross-Origin Resource Sharing (`Access-Control-Allow-Origin: https://itoutcomes.ca`) for `POST` requests with `Content-Type: application/json` sent by [`services/newsletterService.ts`](./services/newsletterService.ts).

---

## 4. PRE-DEPLOYMENT PACKAGING SCRIPT

Run the following command inside `c:\Users\pguar\itoutcomes-workspace\frontend` (PowerShell) to compile the production build and package the contents of `dist/` into a clean `deploy-public_html.zip` archive ready to upload and extract directly inside cPanel's `public_html` directory:

### PowerShell (Windows)
```powershell
npm test && npm run build && Compress-Archive -Path .\dist\* -DestinationPath .\deploy-public_html.zip -Force
```

### Bash / POSIX Shell
```bash
npm test && npm run build && (cd dist && zip -r ../deploy-public_html.zip .)
```

> **cPanel Upload Note**: Because the archive packages `.\dist\*` (the contents of `dist/`, not the parent `dist` folder itself), extracting `deploy-public_html.zip` inside `/home/<user>/public_html/` places `index.html`, `assets/`, and static images directly at the web root.
