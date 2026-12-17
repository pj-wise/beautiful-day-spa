/**
 * Conversion events. Properties are deliberately coarse: no names, emails, phone numbers, message
 * text or health information is ever attached. Outbound booking clicks are *intent*, not completed
 * appointments — Booker does not report completions back to this site.
 */
export type AnalyticsEvent =
  | { name: 'booking_cta_click'; props: { location: string; treatment?: string; mode: string } }
  | { name: 'treatment_select'; props: { treatment: string; location: string } }
  | { name: 'phone_call_click'; props: { location: string } }
  | { name: 'text_message_click'; props: { location: string } }
  | { name: 'directions_click'; props: { location: string; provider: 'google' | 'apple' } }
  | { name: 'gift_certificate_click'; props: { location: string } }
  | { name: 'contact_form_success'; props: { topic: string } }
  | { name: 'language_change'; props: { from: string; to: string } }
  | { name: 'map_load'; props: Record<string, never> };

export type AnalyticsProviderId = 'none' | 'plausible' | 'umami';
