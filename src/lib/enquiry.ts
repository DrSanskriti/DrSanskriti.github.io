import { siteConfig } from '../config/site';
import { enquiryOptions } from '../content/consultation';
import type { EnquiryType } from '../types/content';

export interface EnquiryInput {
  name: string;
  email: string;
  phone: string;
  type: EnquiryType;
  message: string;
  /** Honeypot: hidden from people, filled in by naive bots. */
  website: string;
}

export type EnquiryField = Exclude<keyof EnquiryInput, 'website'>;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export const ENQUIRY_LIMITS = {
  nameMax: 100,
  messageMin: 20,
  messageMax: 3000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Accepts +, spaces, dashes and brackets; requires 7–15 digits. */
const PHONE_PATTERN = /^\+?[\d\s\-()]{7,20}$/;

export const emptyEnquiry = (type: EnquiryType = 'general'): EnquiryInput => ({
  name: '',
  email: '',
  phone: '',
  type,
  message: '',
  website: '',
});

export function isEnquiryType(value: unknown): value is EnquiryType {
  return enquiryOptions.some((option) => option.value === value);
}

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const phone = input.phone.trim();
  const message = input.message.trim();

  if (!name) errors.name = 'Please enter your name.';
  else if (name.length > ENQUIRY_LIMITS.nameMax)
    errors.name = `Please keep your name under ${ENQUIRY_LIMITS.nameMax} characters.`;

  if (!email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address.';

  if (phone) {
    const digits = phone.replace(/\D/g, '').length;
    if (!PHONE_PATTERN.test(phone) || digits < 7 || digits > 15)
      errors.phone = 'Please enter a valid phone number, or leave it blank.';
  }

  if (!isEnquiryType(input.type)) errors.type = 'Please choose a type of enquiry.';

  if (!message) errors.message = 'Please write a short message.';
  else if (message.length < ENQUIRY_LIMITS.messageMin)
    errors.message = `Please add a little more detail (at least ${ENQUIRY_LIMITS.messageMin} characters).`;
  else if (message.length > ENQUIRY_LIMITS.messageMax)
    errors.message = `Please keep your message under ${ENQUIRY_LIMITS.messageMax} characters.`;

  return errors;
}

export const hasErrors = (errors: EnquiryErrors): boolean => Object.keys(errors).length > 0;

export class EnquiryError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = 'EnquiryError';
  }
}

interface RelayResponse {
  success?: boolean | string;
  message?: string;
}

const isRelayResponse = (value: unknown): value is RelayResponse =>
  typeof value === 'object' && value !== null;

export interface SubmitOptions {
  endpoint?: string;
  fetchImpl?: typeof fetch;
  signal?: AbortSignal;
}

/**
 * Sends an enquiry to the configured inbox through the form relay.
 * Resolves on success and rejects with an {@link EnquiryError} otherwise.
 */
export async function submitEnquiry(
  input: EnquiryInput,
  options: SubmitOptions = {},
): Promise<void> {
  // Silently accept bot submissions so they get no signal to retry.
  if (input.website.trim()) return;

  const { endpoint = siteConfig.formEndpoint, fetchImpl = fetch, signal } = options;
  const typeLabel =
    enquiryOptions.find((option) => option.value === input.type)?.label ?? input.type;

  const payload = {
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim() || 'Not provided',
    enquiry_type: typeLabel,
    message: input.message.trim(),
    _subject: `${siteConfig.enquirySubject} · ${typeLabel}`,
    _replyto: input.email.trim(),
    _template: 'table',
    _captcha: 'false',
  };

  let response: Response;
  try {
    response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      ...(signal ? { signal } : {}),
    });
  } catch (cause) {
    throw new EnquiryError('We could not reach the server. Please check your connection.', {
      cause,
    });
  }

  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    // Non-JSON body; fall through to status handling.
  }

  const relaySuccess = isRelayResponse(body) && String(body.success) === 'true';
  if (!response.ok || !relaySuccess) {
    const detail = isRelayResponse(body) && body.message ? ` (${body.message})` : '';
    throw new EnquiryError(`Your message could not be sent${detail}.`);
  }
}

/** A `mailto:` link pre-filled with the enquiry, used as a fallback when sending fails. */
export function buildMailtoLink(input: EnquiryInput, to: string = siteConfig.contactEmail): string {
  const typeLabel =
    enquiryOptions.find((option) => option.value === input.type)?.label ?? 'Enquiry';
  const lines = [input.message.trim(), '', `— ${input.name.trim()}`];
  if (input.phone.trim()) lines.push(`Phone: ${input.phone.trim()}`);
  const params = new URLSearchParams({ subject: typeLabel, body: lines.join('\n') });
  return `mailto:${to}?${params.toString().replace(/\+/g, '%20')}`;
}
