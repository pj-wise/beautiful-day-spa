import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '@/app/api/contact/route';
import { contactSchema, MIN_FILL_MS } from '@/lib/contact-schema';
import { __resetRateLimits, rateLimit } from '@/lib/rate-limit';

const valid = () => ({
  name: 'Alex Rivera',
  email: 'alex@example.com',
  phone: '',
  topic: 'general',
  message: 'Do you have availability this weekend?',
  website: '',
  startedAt: Date.now() - 10_000,
  locale: 'en',
});

const request = (body: unknown, headers: Record<string, string> = {}) =>
  new Request('http://localhost:3000/api/contact', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      host: 'localhost:3000',
      origin: 'http://localhost:3000',
      'x-forwarded-for': '203.0.113.7',
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

describe('contact schema', () => {
  it('accepts a complete message', () => {
    expect(contactSchema.safeParse(valid()).success).toBe(true);
  });

  it('returns i18n keys as error messages', () => {
    const r = contactSchema.safeParse({ ...valid(), email: 'nope', message: 'hi', name: '' });
    expect(r.success).toBe(false);
    const keys = r.error!.issues.map((i) => i.message);
    expect(keys).toEqual(expect.arrayContaining(['emailInvalid', 'messageTooShort', 'nameRequired']));
  });

  it('rejects letters in phone numbers and over-long messages', () => {
    expect(contactSchema.safeParse({ ...valid(), phone: 'call me' }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid(), message: 'x'.repeat(1201) }).success).toBe(false);
  });

  it('has no field for medical or health information', () => {
    const fields = Object.keys(contactSchema.shape);
    expect(fields.some((f) => /health|medical|symptom|condition|diagnos/i.test(f))).toBe(false);
  });
});

describe('POST /api/contact', () => {
  beforeEach(() => {
    __resetRateLimits();
    vi.stubEnv('CONTACT_TRANSPORT', '');
  });
  afterEach(() => vi.unstubAllEnvs());

  it('reports honestly when delivery is not configured (503)', async () => {
    const res = await POST(request(valid()));
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ ok: false, error: 'not-configured' });
  });

  it('delivers through the console transport in development', async () => {
    vi.stubEnv('CONTACT_TRANSPORT', 'console');
    vi.stubEnv('NODE_ENV', 'development');
    const log = vi.spyOn(console, 'info').mockImplementation(() => {});
    const res = await POST(request(valid()));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    log.mockRestore();
  });

  it('returns field errors for invalid input (422)', async () => {
    const res = await POST(request({ ...valid(), email: 'bad' }));
    expect(res.status).toBe(422);
    const body = await res.json();
    expect(body.fields.email).toBe('emailInvalid');
  });

  it('silently drops honeypot submissions without delivering', async () => {
    vi.stubEnv('CONTACT_TRANSPORT', 'console');
    const log = vi.spyOn(console, 'info').mockImplementation(() => {});
    const res = await POST(request({ ...valid(), website: 'https://spam.example' }));
    expect(res.status).toBe(200);
    expect(log).not.toHaveBeenCalled();
    log.mockRestore();
  });

  it('rejects submissions faster than a person could type', async () => {
    const res = await POST(request({ ...valid(), startedAt: Date.now() - (MIN_FILL_MS - 1000) }));
    expect(res.status).toBe(422);
    expect((await res.json()).error).toBe('too-fast');
  });

  it('rejects cross-origin posts', async () => {
    const res = await POST(request(valid(), { origin: 'https://evil.example' }));
    expect(res.status).toBe(403);
  });

  it('rejects oversized and malformed bodies', async () => {
    expect((await POST(request({ ...valid(), message: 'x'.repeat(9000) }))).status).toBe(413);
    expect((await POST(request('{not json'))).status).toBe(400);
  });

  it('rate limits repeated submissions from one address', async () => {
    const statuses: number[] = [];
    for (let i = 0; i < 6; i++) statuses.push((await POST(request(valid()))).status);
    expect(statuses.slice(0, 5).every((s) => s !== 429)).toBe(true);
    expect(statuses[5]).toBe(429);
  });
});

describe('rateLimit', () => {
  beforeEach(() => __resetRateLimits());
  it('resets after the window', () => {
    const t0 = 1_000_000;
    expect(rateLimit('k', 1, 1000, t0).ok).toBe(true);
    expect(rateLimit('k', 1, 1000, t0 + 10).ok).toBe(false);
    expect(rateLimit('k', 1, 1000, t0 + 1001).ok).toBe(true);
  });
});
