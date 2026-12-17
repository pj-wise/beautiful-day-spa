import type { AnalyticsProviderId } from './events';

export const analyticsConfig = {
  provider: (process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER || 'none') as AnalyticsProviderId,
  domain: process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN || 'beautifuldayspa.com',
  umamiWebsiteId: process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || '',
  umamiScriptUrl: process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL || '',
};

/** Origins the CSP must allow for the selected provider. */
export function analyticsOrigins(): string[] {
  if (analyticsConfig.provider === 'plausible') return ['https://plausible.io'];
  if (analyticsConfig.provider === 'umami' && analyticsConfig.umamiScriptUrl) {
    try {
      return [new URL(analyticsConfig.umamiScriptUrl).origin];
    } catch {
      return [];
    }
  }
  return [];
}
