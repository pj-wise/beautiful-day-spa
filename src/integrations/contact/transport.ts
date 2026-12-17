import 'server-only';
import type { ContactInput } from '@/lib/contact-schema';

export type DeliveryResult = { ok: true } | { ok: false; reason: 'not-configured' | 'provider-error' };

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/**
 * Delivers a contact message. Transport is chosen by CONTACT_TRANSPORT:
 *  - "resend": Resend HTTP API (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL)
 *  - "console": logs the message (local development only)
 *  - unset: not configured — the API reports this honestly and the UI offers the phone number.
 */
export async function deliverContactMessage(input: ContactInput): Promise<DeliveryResult> {
  const transport = process.env.CONTACT_TRANSPORT;
  const subject = `Website message — ${input.topic} — ${input.name}`;
  const text = [
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    input.phone ? `Phone: ${input.phone}` : null,
    `Topic: ${input.topic}`,
    `Language: ${input.locale}`,
    '',
    input.message,
  ]
    .filter((l) => l !== null)
    .join('\n');

  if (transport === 'console' && process.env.NODE_ENV !== 'production') {
    console.info('[contact] message received (console transport)\n' + text);
    return { ok: true };
  }

  if (transport === 'resend') {
    const key = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;
    if (!key || !to || !from) return { ok: false, reason: 'not-configured' };
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: input.email,
          subject,
          text,
          html: `<pre style="font-family:system-ui,sans-serif;white-space:pre-wrap">${escape(text)}</pre>`,
        }),
        signal: AbortSignal.timeout(8000),
      });
      return res.ok ? { ok: true } : { ok: false, reason: 'provider-error' };
    } catch {
      return { ok: false, reason: 'provider-error' };
    }
  }

  return { ok: false, reason: 'not-configured' };
}
