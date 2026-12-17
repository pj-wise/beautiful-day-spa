'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, CircleAlert } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useId, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
import { BloomLoader } from '@/components/botanical/BloomLoader';
import { buttonClass } from '@/components/ui/button';
import { business } from '@/content/business';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import type { Locale } from '@/i18n/locales';
import { track } from '@/integrations/analytics/track';
import { contactSchema, contactTopics } from '@/lib/contact-schema';

type FormInput = z.input<typeof contactSchema>;
type Status = { kind: 'idle' } | { kind: 'success' } | { kind: 'error'; message: string };

const fieldCls =
  'block w-full rounded-[3px] border border-[#8A7B70] bg-paper px-4 py-3 text-base text-sumi placeholder:text-text-muted/70 transition-colors focus:border-rose focus:outline-2 focus:outline-offset-2 focus:outline-focus aria-[invalid=true]:border-error';

/** Wall-clock time; kept outside components so it is clearly never called during render. */
const now = () => Date.now();

type FieldProps = {
  htmlId: string;
  label: string;
  requiredLabel: string;
  optional?: boolean;
  hint?: string;
  error: string | null;
  children: React.ReactNode;
};

function Field({ htmlId, label, requiredLabel, optional, hint, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={htmlId} className="mb-2 flex items-baseline justify-between text-sm font-semibold text-sumi">
        <span>{label}</span>
        {!optional ? <span className="text-xs font-normal text-text-muted">{requiredLabel}</span> : null}
      </label>
      {children}
      {hint ? (
        <p id={`${htmlId}-hint`} className="mt-1.5 text-xs text-text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${htmlId}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-error">
          <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Contact form: React Hook Form + the same Zod schema the API uses. Errors are announced, linked
 * to fields with aria-describedby, and focus moves to the first invalid field. Success is shown
 * only after the server confirms delivery.
 */
export function ContactForm() {
  const t = useTranslations('form');
  const locale = useLocale() as Locale;
  const online = useOnlineStatus();
  const uid = useId();
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const statusRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', phone: '', topic: 'general', message: '', website: '', startedAt: 0, locale },
    shouldFocusError: true,
  });

  // Record when the form became interactive (bots submit instantly).
  useEffect(() => {
    setValue('startedAt', now());
  }, [setValue]);

  useEffect(() => {
    if (status.kind !== 'idle') statusRef.current?.focus();
  }, [status]);

  const id = (f: string) => `${uid}-${f}`;
  const err = (f: keyof FormInput) => {
    const m = errors[f]?.message;
    return m ? t(`errors.${m}` as 'errors.nameRequired') : null;
  };

  const onSubmit = async (data: FormInput) => {
    if (!navigator.onLine) {
      setStatus({ kind: 'error', message: t('errorOffline') });
      return;
    }
    setStatus({ kind: 'idle' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, locale }),
      });
      const body = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        fields?: Record<string, string>;
      };
      if (res.ok && body.ok) {
        track('contact_form_success', { topic: data.topic });
        reset({ name: '', email: '', phone: '', topic: 'general', message: '', website: '', startedAt: now(), locale });
        setStatus({ kind: 'success' });
        return;
      }
      if (res.status === 422 && body.fields) {
        for (const [field, key] of Object.entries(body.fields)) setError(field as keyof FormInput, { message: key });
        setStatus({ kind: 'error', message: t('errorSummary') });
        return;
      }
      const phone = business.phone.display;
      const message =
        res.status === 429
          ? t('errorRateLimited')
          : res.status === 503
            ? t('errorUnavailable', { phone })
            : t('errorGeneric', { phone });
      setStatus({ kind: 'error', message });
    } catch {
      setStatus({ kind: 'error', message: t('errorGeneric', { phone: business.phone.display }) });
    }
  };

  const describedBy = (name: keyof FormInput, hint = false) =>
    [hint ? `${id(name)}-hint` : '', errors[name] ? `${id(name)}-error` : ''].filter(Boolean).join(' ') || undefined;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative space-y-6">
      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {status.kind === 'success' ? (
          <p
            role="status"
            className="flex items-start gap-3 rounded-[3px] border border-success/40 bg-success-bg p-4 text-success"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            {t('success')}
          </p>
        ) : status.kind === 'error' ? (
          <p
            role="alert"
            className="flex items-start gap-3 rounded-[3px] border border-error/40 bg-error-bg p-4 text-error"
          >
            <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            {status.message}
          </p>
        ) : null}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field htmlId={id('name')} label={t('name')} requiredLabel={t('required')} error={err('name')}>
          <input
            id={id('name')}
            type="text"
            autoComplete="name"
            className={fieldCls}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy('name')}
            {...register('name')}
          />
        </Field>
        <Field htmlId={id('email')} label={t('email')} requiredLabel={t('required')} error={err('email')}>
          <input
            id={id('email')}
            type="email"
            autoComplete="email"
            inputMode="email"
            className={fieldCls}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy('email')}
            {...register('email')}
          />
        </Field>
        <Field htmlId={id('phone')} label={t('phone')} requiredLabel={t('required')} error={err('phone')} optional>
          <input
            id={id('phone')}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            className={fieldCls}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy('phone')}
            {...register('phone')}
          />
        </Field>
        <Field htmlId={id('topic')} label={t('topic')} requiredLabel={t('required')} error={err('topic')}>
          <select
            id={id('topic')}
            className={fieldCls}
            aria-invalid={!!errors.topic}
            aria-describedby={describedBy('topic')}
            {...register('topic')}
          >
            {contactTopics.map((topic) => (
              <option key={topic} value={topic}>
                {t(`topics.${topic}`)}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        htmlId={id('message')}
        label={t('message')}
        requiredLabel={t('required')}
        error={err('message')}
        hint={t('messageHint')}
      >
        <textarea
          id={id('message')}
          rows={6}
          maxLength={1200}
          className={fieldCls}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy('message', true)}
          {...register('message')}
        />
      </Field>

      {/* Honeypot: hidden from people and assistive technology, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id('website')}>{t('honeypot')}</label>
        <input id={id('website')} type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" disabled={isSubmitting || !online} className={buttonClass('primary', 'lg')}>
          {isSubmitting ? <BloomLoader label={t('sending')} /> : t('submit')}
        </button>
        {!online ? (
          <p role="status" className="text-sm text-text-muted">
            {t('errorOffline')}
          </p>
        ) : null}
      </div>
    </form>
  );
}
