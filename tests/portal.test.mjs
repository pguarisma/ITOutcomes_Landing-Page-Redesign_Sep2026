import { test, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendDir = path.resolve(__dirname, '..');

describe('PORTAL_ENDPOINTS Unit Tests', async () => {
  const endpointsModule = await import('../src/config/endpoints.ts');
  const { PORTAL_ENDPOINTS, IS_PRODUCTION, DEFAULT_COURSE_ID, DEFAULT_DELIVERABLE_ID } = endpointsModule;

  it('should have staging/dev environment active by default', () => {
    assert.equal(IS_PRODUCTION, false);
    assert.equal(DEFAULT_COURSE_ID, 61);
    assert.equal(DEFAULT_DELIVERABLE_ID, 62);
  });

  it('should resolve freeRegistration to staging checkout', () => {
    assert.equal(
      PORTAL_ENDPOINTS.freeRegistration,
      'https://dev.itoutcomes.ca/test-portal/membership-checkout/?level=1'
    );
  });

  it('should resolve freePlayer to staging player', () => {
    assert.equal(
      PORTAL_ENDPOINTS.freePlayer,
      'https://dev.itoutcomes.ca/free-course-video-player/'
    );
  });

  it('should resolve login to staging login', () => {
    assert.equal(
      PORTAL_ENDPOINTS.login,
      'https://dev.itoutcomes.ca/wp-login.php'
    );
  });

  it('should default buyCourse() to staging product 61 with express checkout', () => {
    assert.equal(
      PORTAL_ENDPOINTS.buyCourse(),
      'https://dev.itoutcomes.ca/checkout/?add-to-cart=61'
    );
  });

  it('should resolve buyCourse(61) directly to express checkout', () => {
    assert.equal(
      PORTAL_ENDPOINTS.buyCourse(61),
      'https://dev.itoutcomes.ca/checkout/?add-to-cart=61'
    );
  });

  it('should resolve custom product ID in buyCourse(123)', () => {
    assert.equal(
      PORTAL_ENDPOINTS.buyCourse(123),
      'https://dev.itoutcomes.ca/checkout/?add-to-cart=123'
    );
  });

  it('should default buyDeliverable() to staging deliverable 62 with express checkout', () => {
    assert.equal(
      PORTAL_ENDPOINTS.buyDeliverable(),
      'https://dev.itoutcomes.ca/checkout/?add-to-cart=62'
    );
  });

  it('should resolve buyDeliverable(62) directly to express checkout', () => {
    assert.equal(
      PORTAL_ENDPOINTS.buyDeliverable(62),
      'https://dev.itoutcomes.ca/checkout/?add-to-cart=62'
    );
  });

  it('should resolve newsletterSubscribe endpoint to Brevo proxy', () => {
    assert.equal(
      PORTAL_ENDPOINTS.newsletterSubscribe,
      'https://portal.itoutcomes.ca/wp-json/itoutcomes/v1/subscribe'
    );
  });
});

describe('PROD_ENDPOINTS and Environment Isolation Tests', async () => {
  const endpointsModule = await import('../src/config/endpoints.ts');
  const { PROD_ENDPOINTS, DEV_ENDPOINTS, PORTAL_ENDPOINTS, IS_PRODUCTION } = endpointsModule;

  it('PROD_ENDPOINTS should point all endpoints to https://portal.itoutcomes.ca', () => {
    assert.equal(
      PROD_ENDPOINTS.freeRegistration,
      'https://portal.itoutcomes.ca/membership-checkout/?level=1'
    );
    assert.equal(
      PROD_ENDPOINTS.freePlayer,
      'https://portal.itoutcomes.ca/free-course-video-player/'
    );
    assert.equal(
      PROD_ENDPOINTS.login,
      'https://portal.itoutcomes.ca/wp-login.php'
    );
    assert.equal(
      PROD_ENDPOINTS.buyCourse(61),
      'https://portal.itoutcomes.ca/checkout/?add-to-cart=61'
    );
    assert.equal(
      PROD_ENDPOINTS.buyDeliverable(62),
      'https://portal.itoutcomes.ca/checkout/?add-to-cart=62'
    );
  });

  it('PROD_ENDPOINTS should never leak dev.itoutcomes.ca or /test-portal/', () => {
    const prodUrls = [
      PROD_ENDPOINTS.freeRegistration,
      PROD_ENDPOINTS.freePlayer,
      PROD_ENDPOINTS.login,
      PROD_ENDPOINTS.buyCourse(61),
      PROD_ENDPOINTS.buyDeliverable(62),
    ];
    for (const url of prodUrls) {
      assert.ok(url.startsWith('https://portal.itoutcomes.ca/'), `URL must start with portal domain: ${url}`);
      assert.doesNotMatch(url, /dev\.itoutcomes\.ca/);
      assert.doesNotMatch(url, /test-portal/);
    }
  });

  it('DEV_ENDPOINTS should remain cleanly scoped to dev.itoutcomes.ca', () => {
    const devUrls = [
      DEV_ENDPOINTS.freeRegistration,
      DEV_ENDPOINTS.freePlayer,
      DEV_ENDPOINTS.login,
      DEV_ENDPOINTS.buyCourse(61),
      DEV_ENDPOINTS.buyDeliverable(62),
    ];
    for (const url of devUrls) {
      assert.ok(url.startsWith('https://dev.itoutcomes.ca/'), `URL must start with dev domain: ${url}`);
      assert.doesNotMatch(url, /portal\.itoutcomes\.ca/);
    }
    // Staging PMPro checkout specifically requires /test-portal/
    assert.match(DEV_ENDPOINTS.freeRegistration, /\/test-portal\/membership-checkout\/\?level=1/);
  });

  it('PORTAL_ENDPOINTS should match DEV_ENDPOINTS when IS_PRODUCTION is false', () => {
    assert.equal(IS_PRODUCTION, false);
    assert.deepEqual(PORTAL_ENDPOINTS, DEV_ENDPOINTS);
  });
});

describe('Frontend Component Wiring & Express Checkout Integration Tests', () => {
  it('App.tsx should render DesignAuditPreview as default landing view and route goToEnroll to PORTAL_ENDPOINTS.buyCourse(61)', () => {
    const appContent = fs.readFileSync(path.join(frontendDir, 'App.tsx'), 'utf8');
    assert.match(appContent, /import\s+\{\s*DesignAuditPreview\s*\}\s+from\s+'\.\/design-audit-preview\/DesignAuditPreview'/);
    assert.match(appContent, /<DesignAuditPreview\s+onNavigate=\{handleNavigate\}\s*\/>/);
    assert.match(appContent, /import\s+\{\s*PORTAL_ENDPOINTS\s*\}\s+from\s+'\.\/config\/endpoints'/);
    assert.match(appContent, /PORTAL_ENDPOINTS\.buyCourse\(61\)/);
  });

  it('DesignAuditPreview.tsx should wire newsletterService, PORTAL_ENDPOINTS, and have no noindex preview guards', () => {
    const previewContent = fs.readFileSync(
      path.join(frontendDir, 'design-audit-preview', 'DesignAuditPreview.tsx'),
      'utf8'
    );
    assert.match(previewContent, /import\s+\{\s*subscribeToNewsletter\s*\}\s+from\s+'\.\.\/services\/newsletterService'/);
    assert.match(previewContent, /source:\s*'inline_callout'/);
    assert.match(previewContent, /source:\s*'modal'/);
    assert.match(previewContent, /id="dap-inline-email"/);
    assert.match(previewContent, /id="dap-modal-email"/);
    assert.match(previewContent, /id="dap-modal-role"/);
    assert.match(previewContent, /PORTAL_ENDPOINTS\.buyCourse\(61\)/);
    assert.match(previewContent, /<InlineCeiCalculator\s*\/>/);
    assert.doesNotMatch(previewContent, /noindex/i);
    assert.doesNotMatch(previewContent, /Design Audit Preview/);
  });

  it('CurriculumPage.tsx should wire Enroll Now button to PORTAL_ENDPOINTS.buyCourse(61)', () => {
    const curriculumContent = fs.readFileSync(path.join(frontendDir, 'CurriculumPage.tsx'), 'utf8');
    assert.match(curriculumContent, /import\s+\{\s*PORTAL_ENDPOINTS\s*\}\s+from\s+'\.\/config\/endpoints'/);
    assert.match(curriculumContent, /PORTAL_ENDPOINTS\.buyCourse\(61\)/);
    assert.match(curriculumContent, /id="curriculum-enroll-now-btn"/);
  });

  it('BusinessKPIsPage.tsx should wire free downloads to freeRegistration and Banking to buyDeliverable(62)', () => {
    const kpiContent = fs.readFileSync(path.join(frontendDir, 'BusinessKPIsPage.tsx'), 'utf8');
    assert.match(kpiContent, /import\s+\{\s*PORTAL_ENDPOINTS\s*\}\s+from\s+'\.\/config\/endpoints'/);
    assert.match(kpiContent, /PORTAL_ENDPOINTS\.freeRegistration/);
    assert.match(kpiContent, /PORTAL_ENDPOINTS\.buyDeliverable\(62\)/);
    assert.match(kpiContent, /id="download-healthcare-kpi-btn"/);
    assert.match(kpiContent, /id="download-manufacturing-kpi-btn"/);
    assert.match(kpiContent, /id="download-banking-kpi-btn"/);
  });

  it('Concept1DualDepth.tsx should wire Free Material Kit and Flagship Course to PORTAL_ENDPOINTS', () => {
    const conceptContent = fs.readFileSync(path.join(frontendDir, 'Concept1DualDepth.tsx'), 'utf8');
    assert.match(conceptContent, /import\s+\{\s*PORTAL_ENDPOINTS\s*\}\s+from\s+'\.\/config\/endpoints'/);
    assert.match(conceptContent, /PORTAL_ENDPOINTS\.freeRegistration/);
    assert.match(conceptContent, /PORTAL_ENDPOINTS\.buyCourse\(61\)/);
  });

  it('Concept1DualDepth.tsx should wire newsletter subscription to newsletterService', () => {
    const conceptContent = fs.readFileSync(path.join(frontendDir, 'Concept1DualDepth.tsx'), 'utf8');
    assert.match(conceptContent, /import\s+\{\s*subscribeToNewsletter\s*\}\s+from\s+'\.\/services\/newsletterService'/);
    assert.match(conceptContent, /subscribeToNewsletter\(\{/);
    assert.match(conceptContent, /id="newsletter-email-input"/);
    assert.match(conceptContent, /id="newsletter-role-select"/);
    assert.match(conceptContent, /id="newsletter-submit-btn"/);
    assert.match(conceptContent, /id="callout-email-input"/);
    assert.match(conceptContent, /id="callout-subscribe-btn"/);
  });

  it('No shopping carts, cart drawers, or quantity selectors exist in source code', () => {
    const filesToCheck = [
      'App.tsx',
      'CurriculumPage.tsx',
      'BusinessKPIsPage.tsx',
      'Concept1DualDepth.tsx',
      'CumulativeEffortCalculator.tsx',
      path.join('design-audit-preview', 'DesignAuditPreview.tsx'),
      path.join('design-audit-preview', 'InlineCeiCalculator.tsx'),
    ];
    for (const file of filesToCheck) {
      const content = fs.readFileSync(path.join(frontendDir, file), 'utf8');
      assert.doesNotMatch(content, /cart-drawer|cartDrawer|shopping-cart|cart-sidebar/i);
      assert.doesNotMatch(content, /quantity-selector|quantitySelector/i);
    }
  });
});
