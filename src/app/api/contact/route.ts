import { NextResponse } from 'next/server';
import { deliverContactMessage } from '@/integrations/contact/transport';
import { contactSchema, MIN_FILL_MS } from '@/lib/contact-schema';
import { rateLimit } from '@/lib/rate-limit';

export const runtime = 'nodejs';

const MAX_BODY_BYTES = 8 * 1024;

function clientKey(req: Request) {
  const fwd = req.headers.get('x-forwarded-for');
  return (fwd?.split(',')[0] || req.headers.get('x-real-ip') || 'unknown').trim();
}

export async function POST(req: Request) {
  // Same-origin only: reject cross-site form posts.
  const origin = req.headers.get('origin');
  const host = req.headers.get('host');
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ ok: false, error: 'forbidden' }, { status: 403 });
  }

  const limit = rateLimit(`contact:${clientKey(req)}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: 'rate-limited' },
      { status: 429, headers: { 'Retry-After': String(Math.ceil((limit.resetAt - Date.now()) / 1000)) } },
    );
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return NextResponse.json({ ok: false, error: 'too-large' }, { status: 413 });

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    const fields = Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message]));
    // Honeypot hits get a generic success-shaped response so bots learn nothing — but nothing is sent.
    if (fields.website === 'spam') return NextResponse.json({ ok: true }, { status: 200 });
    return NextResponse.json({ ok: false, error: 'validation', fields }, { status: 422 });
  }

  if (Date.now() - parsed.data.startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: false, error: 'too-fast' }, { status: 422 });
  }

  const result = await deliverContactMessage(parsed.data);
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.reason }, { status: 503 });
  }
  return NextResponse.json({ ok: true }, { status: 200 });
}
