export interface PortalEndpoints {
  freeRegistration: string;
  freePlayer: string;
  buyCourse: (productId?: number | string) => string;
  buyDeliverable: (deliverableId?: number | string) => string;
  login: string;
  newsletterSubscribe: string;
}

/**
 * Default IDs for staging/production products and deliverables
 */
export const DEFAULT_COURSE_ID: number = 61;
export const DEFAULT_DELIVERABLE_ID: number = 62;

declare const __IS_PRODUCTION_BUILD__: boolean | undefined;

/**
 * Automatically target production endpoints during Vite production builds (`npm run build`),
 * while defaulting to staging (`dev.itoutcomes.ca`) during local `npm run dev` and `npm test`.
 */
export const IS_PRODUCTION: boolean =
  typeof __IS_PRODUCTION_BUILD__ !== 'undefined' ? __IS_PRODUCTION_BUILD__ : false;

export const PROD_ENDPOINTS: PortalEndpoints = {
  freeRegistration: 'https://portal.itoutcomes.ca/membership-checkout/?level=1',
  freePlayer: 'https://portal.itoutcomes.ca/free-course-video-player/',
  buyCourse: (productId: number | string = DEFAULT_COURSE_ID) =>
    `https://portal.itoutcomes.ca/checkout/?add-to-cart=${productId}`,
  buyDeliverable: (deliverableId: number | string = DEFAULT_DELIVERABLE_ID) =>
    `https://portal.itoutcomes.ca/checkout/?add-to-cart=${deliverableId}`,
  login: 'https://portal.itoutcomes.ca/wp-login.php',
  newsletterSubscribe: 'https://portal.itoutcomes.ca/wp-json/itoutcomes/v1/subscribe',
};

export const DEV_ENDPOINTS: PortalEndpoints = {
  freeRegistration: 'https://dev.itoutcomes.ca/test-portal/membership-checkout/?level=1',
  freePlayer: 'https://dev.itoutcomes.ca/free-course-video-player/',
  buyCourse: (productId: number | string = DEFAULT_COURSE_ID) =>
    `https://dev.itoutcomes.ca/checkout/?add-to-cart=${productId}`,
  buyDeliverable: (deliverableId: number | string = DEFAULT_DELIVERABLE_ID) =>
    `https://dev.itoutcomes.ca/checkout/?add-to-cart=${deliverableId}`,
  login: 'https://dev.itoutcomes.ca/wp-login.php',
  newsletterSubscribe: 'https://portal.itoutcomes.ca/wp-json/itoutcomes/v1/subscribe',
};

export const PORTAL_ENDPOINTS: PortalEndpoints = IS_PRODUCTION
  ? PROD_ENDPOINTS
  : DEV_ENDPOINTS;
