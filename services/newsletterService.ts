import { PORTAL_ENDPOINTS } from '../src/config/endpoints';

export interface NewsletterPayload {
  email: string;
  role?: string;
  needs_validation?: boolean;
  source: string;
}

export interface NewsletterResponse {
  success: boolean;
  message: string;
}

export async function subscribeToNewsletter(payload: NewsletterPayload): Promise<NewsletterResponse> {
  const endpoint = PORTAL_ENDPOINTS.newsletterSubscribe;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Subscription failed. Please check your email and try again.');
  }

  return data;
}