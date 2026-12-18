// server/config.ts — single source of truth for products, prices and environment.
export type ProductId = 'varshphal' | 'love' | 'muhurat';
export type Lang = 'en' | 'hi' | 'bn';

/** Year sold as "Varshphal": from October onward we sell next year. */
export function forecastYear(now = new Date()): number {
  const ist = new Date(now.getTime() + 330 * 60000);
  return ist.getUTCMonth() >= 9 ? ist.getUTCFullYear() + 1 : ist.getUTCFullYear();
}

export const PRODUCTS: Record<ProductId, { id: ProductId; name: string; pricePaise: number }> = {
  varshphal: { id: 'varshphal', name: `Varshphal ${forecastYear()} — Your KP Year Ahead`, pricePaise: 9900 },
  love: { id: 'love', name: 'Love Compatibility Report (KP + Guna Milan)', pricePaise: 9900 },
  muhurat: { id: 'muhurat', name: 'Personal Shubh Muhurat Finder', pricePaise: 14900 },
};
/** Price for a second, different report bought within 7 days of a paid order (shown openly on the thank-you page). */
export const ADDON_PRICE_PAISE = 4900;

export const env = (k: string, fallback = ''): string => (process.env[k] ?? fallback).trim();
export const IS_PROD = env('VERCEL_ENV') === 'production' || env('NODE_ENV') === 'production';
export const SITE_URL = env('SITE_URL', 'http://localhost:3000').replace(/\/$/, '');

/** 'live' | 'test' use Razorpay keys. 'demo' fakes payments and is refused on a production deployment. */
export function paymentMode(): 'live' | 'test' | 'demo' {
  const keyId = env('RAZORPAY_KEY_ID');
  if (keyId.startsWith('rzp_live_') && env('RAZORPAY_KEY_SECRET')) return 'live';
  if (keyId.startsWith('rzp_test_') && env('RAZORPAY_KEY_SECRET')) return 'test';
  if (env('VERCEL_ENV') === 'production') throw new Error('Razorpay keys missing on production deployment');
  return 'demo';
}

export const BUSINESS = {
  brand: 'The Vedic Pulse',
  legalName: env('BUSINESS_LEGAL_NAME', 'The Vedic Pulse'),
  address: env('BUSINESS_ADDRESS', 'Kolkata, West Bengal, India'),
  email: env('SUPPORT_EMAIL', ''),
  phone: env('SUPPORT_PHONE', ''),
  whatsapp: env('WHATSAPP_NUMBER', ''), // digits with country code, e.g. 919800000000
  grievanceOfficer: env('GRIEVANCE_OFFICER_NAME', ''),
  gstin: env('GSTIN', ''),
  city: 'Kolkata',
};
