import { describe, expect, it, vi } from 'vitest';
import {
  EnquiryError,
  buildMailtoLink,
  emptyEnquiry,
  hasErrors,
  submitEnquiry,
  validateEnquiry,
  type EnquiryInput,
} from './enquiry';

const valid: EnquiryInput = {
  ...emptyEnquiry('consultation'),
  name: 'Asha Verma',
  email: 'asha@example.com',
  phone: '+91 98765 43210',
  message: 'I would like to know about consultation availability next week.',
};

const jsonResponse = (body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

describe('validateEnquiry', () => {
  it('accepts a complete enquiry', () => {
    expect(hasErrors(validateEnquiry(valid))).toBe(false);
  });

  it('flags missing required fields', () => {
    const errors = validateEnquiry(emptyEnquiry());
    expect(Object.keys(errors).sort()).toEqual(['email', 'message', 'name']);
  });

  it('rejects malformed email and phone', () => {
    const errors = validateEnquiry({ ...valid, email: 'asha@', phone: '12ab' });
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
  });

  it('treats phone as optional', () => {
    expect(validateEnquiry({ ...valid, phone: '' }).phone).toBeUndefined();
  });

  it('requires a message of reasonable length', () => {
    expect(validateEnquiry({ ...valid, message: 'Hi' }).message).toMatch(/more detail/);
  });
});

describe('submitEnquiry', () => {
  it('posts JSON to the endpoint and resolves on success', async () => {
    const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(jsonResponse({ success: 'true' }));
    await submitEnquiry(valid, { endpoint: 'https://relay.test/ajax/x', fetchImpl });

    expect(fetchImpl).toHaveBeenCalledOnce();
    const [url, init] = fetchImpl.mock.calls[0]!;
    expect(url).toBe('https://relay.test/ajax/x');
    const body = JSON.parse(init?.body as string) as Record<string, string>;
    expect(body).toMatchObject({
      name: 'Asha Verma',
      email: 'asha@example.com',
      enquiry_type: 'Consultation enquiry',
      _replyto: 'asha@example.com',
    });
  });

  it('rejects when the relay reports failure', async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValue(jsonResponse({ success: 'false', message: 'Form not activated' }));
    await expect(submitEnquiry(valid, { fetchImpl })).rejects.toThrow(/Form not activated/);
  });

  it('rejects with a friendly error on network failure', async () => {
    const fetchImpl = vi.fn<typeof fetch>().mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(submitEnquiry(valid, { fetchImpl })).rejects.toBeInstanceOf(EnquiryError);
  });

  it('does not send honeypot submissions', async () => {
    const fetchImpl = vi.fn<typeof fetch>();
    await submitEnquiry({ ...valid, website: 'spam.example' }, { fetchImpl });
    expect(fetchImpl).not.toHaveBeenCalled();
  });
});

describe('buildMailtoLink', () => {
  it('encodes subject and body for the configured inbox', () => {
    const link = buildMailtoLink(valid, 'doc@example.com');
    expect(link.startsWith('mailto:doc@example.com?')).toBe(true);
    expect(link).toContain('subject=Consultation%20enquiry');
    expect(link).not.toContain('+');
  });
});
