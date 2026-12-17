import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NextIntlClientProvider } from 'next-intl';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import messages from '../../messages/en.json';
import { ContactForm } from '@/features/contact/ContactForm';
import { TreatmentDiscovery } from '@/features/treatments/TreatmentDiscovery';
import { toCard } from '@/features/treatments/view-models';
import { treatments } from '@/content/treatments';

vi.mock('@/i18n/navigation', () => ({
  Link: ({ href, children, ...rest }: { href: string; children: ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

const wrap = (ui: ReactNode) =>
  render(
    <NextIntlClientProvider locale="en" messages={messages}>
      {ui}
    </NextIntlClientProvider>,
  );

describe('TreatmentDiscovery', () => {
  const categories = (['relaxation', 'traditional', 'couples'] as const).map((id) => ({
    id,
    label: id,
    description: `${id} description`,
    items: treatments.filter((t) => t.category === id).map((t) => toCard(t, 'en')),
  }));

  it('follows the WAI-ARIA tabs pattern with arrow, Home and End keys', async () => {
    const user = userEvent.setup();
    wrap(<TreatmentDiscovery categories={categories} art={{}} />);
    const tabs = screen.getAllByRole('tab');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    tabs[0]!.focus();
    await user.keyboard('{ArrowDown}');
    expect(tabs[1]).toHaveFocus();
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{End}');
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{ArrowDown}');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
  });

  it('keeps every panel in the DOM for search engines, hiding inactive ones', () => {
    wrap(<TreatmentDiscovery categories={categories} art={{}} />);
    const panels = screen.getAllByRole('tabpanel', { hidden: true });
    expect(panels).toHaveLength(3);
    expect(panels.filter((p) => p.hidden)).toHaveLength(2);
    expect(panels[2]!.textContent).toContain('Couples Massage');
  });

  it('shows call-to-book for Shiatsu and never an invented couples price', () => {
    wrap(<TreatmentDiscovery categories={categories} art={{}} />);
    const panels = screen.getAllByRole('tabpanel', { hidden: true });
    expect(panels[1]!.textContent).toMatch(/Shiatsu[\s\S]*Call to book/);
    expect(panels[2]!.textContent).not.toMatch(/\$\d/);
  });
});

describe('ContactForm', () => {
  it('announces validation errors and links them to fields', async () => {
    const user = userEvent.setup();
    wrap(<ContactForm />);
    await user.click(screen.getByRole('button', { name: 'Send message' }));
    const name = await screen.findByLabelText(/Your name/);
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveFocus();
    const describedBy = name.getAttribute('aria-describedby')!;
    expect(document.getElementById(describedBy)).toHaveTextContent('Please enter your name.');
    expect(screen.getByLabelText(/Email address/)).toHaveAttribute('aria-invalid', 'true');
  });

  it('shows success only after the server confirms delivery', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    wrap(<ContactForm />);
    await user.type(screen.getByLabelText(/Your name/), 'Alex Rivera');
    await user.type(screen.getByLabelText(/Email address/), 'alex@example.com');
    await user.type(screen.getByLabelText(/^Message/), 'A question about gift certificates.');
    expect(screen.queryByText(/your message has been sent/)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Send message' }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('your message has been sent'));
    const sent = JSON.parse(fetchMock.mock.calls[0]![1].body as string);
    expect(sent).toMatchObject({ name: 'Alex Rivera', email: 'alex@example.com', locale: 'en', website: '' });
    vi.unstubAllGlobals();
  });

  it('explains honestly when delivery is unavailable', async () => {
    const user = userEvent.setup();
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: false, error: 'not-configured' }), { status: 503 })),
    );
    wrap(<ContactForm />);
    await user.type(screen.getByLabelText(/Your name/), 'Alex Rivera');
    await user.type(screen.getByLabelText(/Email address/), 'alex@example.com');
    await user.type(screen.getByLabelText(/^Message/), 'A question about gift certificates.');
    await user.click(screen.getByRole('button', { name: 'Send message' }));
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('(626) 578-9999'));
    expect(screen.queryByText(/your message has been sent/)).not.toBeInTheDocument();
    vi.unstubAllGlobals();
  });
});
