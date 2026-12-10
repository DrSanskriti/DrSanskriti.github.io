import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ContactForm } from './ContactForm';

const fillValidForm = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByLabelText(/full name/i), 'Asha Verma');
  await user.type(screen.getByLabelText(/email address/i), 'asha@example.com');
  await user.type(
    screen.getByLabelText(/^message/i),
    'I would like to know about consultation availability next week.',
  );
};

describe('ContactForm', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('preselects the requested enquiry type', () => {
    render(<ContactForm initialType="consultation" />);
    expect(screen.getByLabelText(/type of enquiry/i)).toHaveValue('consultation');
  });

  it('shows validation errors and does not submit an empty form', async () => {
    const fetchMock = vi.fn<typeof fetch>();
    vi.stubGlobal('fetch', fetchMock);
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter your email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toHaveFocus();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('submits a valid enquiry and shows a confirmation', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn<typeof fetch>()
        .mockResolvedValue(new Response(JSON.stringify({ success: 'true' }), { status: 200 })),
    );
    const user = userEvent.setup();
    render(<ContactForm />);

    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByText(/your message has been sent/i)).toBeInTheDocument();
  });

  it('offers an email fallback when sending fails', async () => {
    vi.stubGlobal('fetch', vi.fn<typeof fetch>().mockRejectedValue(new TypeError('offline')));
    const user = userEvent.setup();
    render(<ContactForm />);

    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/could not reach the server/i);
    expect(screen.getByRole('link', { name: /send it directly/i })).toHaveAttribute(
      'href',
      expect.stringMatching(/^mailto:docsans\.ti@gmail\.com\?/),
    );
  });
});
