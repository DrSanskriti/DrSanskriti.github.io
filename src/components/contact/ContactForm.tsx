import { useRef, useState, type ChangeEvent, type SyntheticEvent, type ReactNode } from 'react';
import { enquiryOptions } from '../../content/consultation';
import {
  ENQUIRY_LIMITS,
  EnquiryError,
  buildMailtoLink,
  emptyEnquiry,
  hasErrors,
  submitEnquiry,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryInput,
} from '../../lib/enquiry';
import type { EnquiryType } from '../../types/content';
import { Button, Icon } from '../ui';
import styles from './ContactForm.module.css';

type Status =
  | { readonly kind: 'idle' }
  | { readonly kind: 'submitting' }
  | { readonly kind: 'success' }
  | { readonly kind: 'error'; readonly message: string };

const FIELD_ORDER: readonly EnquiryField[] = ['name', 'email', 'phone', 'type', 'message'];

interface ContactFormProps {
  readonly initialType?: EnquiryType;
}

export function ContactForm({ initialType = 'general' }: ContactFormProps) {
  const [values, setValues] = useState<EnquiryInput>(() => emptyEnquiry(initialType));
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<EnquiryField, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const update =
    (field: keyof EnquiryInput) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const next = { ...values, [field]: event.target.value };
      setValues(next);
      if (field !== 'website' && touched[field]) {
        setErrors(validateEnquiry(next));
      }
    };

  const markTouched = (field: EnquiryField) => () => {
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors(validateEnquiry(values));
  };

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.kind === 'submitting') return;

    const nextErrors = validateEnquiry(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, phone: true, type: true, message: true });

    if (hasErrors(nextErrors)) {
      const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
      if (firstInvalid) {
        formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      }
      return;
    }

    setStatus({ kind: 'submitting' });
    try {
      await submitEnquiry(values);
      setStatus({ kind: 'success' });
      setValues(emptyEnquiry(values.type));
      setTouched({});
    } catch (error) {
      setStatus({
        kind: 'error',
        message: error instanceof EnquiryError ? error.message : 'Something went wrong.',
      });
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const fieldError = (field: EnquiryField) => (touched[field] ? errors[field] : undefined);

  const describedBy = (field: EnquiryField, hint?: string) =>
    [hint, fieldError(field) ? `${field}-error` : undefined].filter(Boolean).join(' ') || undefined;

  if (status.kind === 'success') {
    return (
      <div ref={statusRef} tabIndex={-1} className={styles.success} role="status">
        <span className={styles.successIcon}>
          <Icon name="check" size={28} />
        </span>
        <h2 className={styles.successTitle}>Thank you — your message has been sent.</h2>
        <p>I will get back to you by email as soon as I can.</p>
        <Button
          variant="outline"
          onClick={() => {
            setStatus({ kind: 'idle' });
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  const messageLength = values.message.trim().length;
  const submitting = status.kind === 'submitting';

  return (
    <form
      ref={formRef}
      className={styles.form}
      noValidate
      onSubmit={(event) => {
        void handleSubmit(event);
      }}
      aria-busy={submitting}
    >
      {status.kind === 'error' && (
        <div ref={statusRef} tabIndex={-1} className={styles.alert} role="alert">
          <Icon name="alert" size={20} />
          <div>
            <p>
              <strong>{status.message}</strong>
            </p>
            <p>
              You can also{' '}
              <a href={buildMailtoLink(values)}>send it directly from your email app</a>.
            </p>
          </div>
        </div>
      )}

      <div className={styles.row}>
        <Field label="Full name" field="name" error={fieldError('name')} required>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={ENQUIRY_LIMITS.nameMax}
            value={values.name}
            onChange={update('name')}
            onBlur={markTouched('name')}
            aria-invalid={Boolean(fieldError('name'))}
            aria-describedby={describedBy('name')}
            required
          />
        </Field>

        <Field label="Email address" field="email" error={fieldError('email')} required>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={update('email')}
            onBlur={markTouched('email')}
            aria-invalid={Boolean(fieldError('email'))}
            aria-describedby={describedBy('email')}
            required
          />
        </Field>
      </div>

      <div className={styles.row}>
        <Field label="Phone" field="phone" error={fieldError('phone')} optional>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={update('phone')}
            onBlur={markTouched('phone')}
            aria-invalid={Boolean(fieldError('phone'))}
            aria-describedby={describedBy('phone')}
          />
        </Field>

        <Field label="Type of enquiry" field="type" error={fieldError('type')} required>
          <select
            id="type"
            name="type"
            value={values.type}
            onChange={update('type')}
            onBlur={markTouched('type')}
            aria-invalid={Boolean(fieldError('type'))}
            aria-describedby={describedBy('type')}
          >
            {enquiryOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Message" field="message" error={fieldError('message')} required>
        <textarea
          id="message"
          name="message"
          rows={6}
          maxLength={ENQUIRY_LIMITS.messageMax}
          value={values.message}
          onChange={update('message')}
          onBlur={markTouched('message')}
          aria-invalid={Boolean(fieldError('message'))}
          aria-describedby={describedBy('message', 'message-hint')}
          required
        />
        <p id="message-hint" className={styles.hint}>
          {values.type === 'consultation'
            ? 'Please share a brief summary and your preferred days. Avoid sending detailed medical records here.'
            : 'A few lines about what you would like to discuss.'}
          <span className={styles.counter} aria-hidden="true">
            {messageLength}/{ENQUIRY_LIMITS.messageMax}
          </span>
        </p>
      </Field>

      {/* Honeypot — invisible to people and assistive tech. */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={update('website')}
        />
      </div>

      <div className={styles.footer}>
        <Button
          type="submit"
          variant="primary"
          icon={submitting ? undefined : 'arrowRight'}
          disabled={submitting}
        >
          {submitting ? 'Sending…' : 'Send message'}
        </Button>
        <p className={styles.privacy} aria-live="polite">
          {submitting
            ? 'Sending can take up to a minute — please keep this page open.'
            : 'Your details are used only to reply to your enquiry.'}
        </p>
      </div>
    </form>
  );
}

interface FieldProps {
  readonly label: string;
  readonly field: EnquiryField;
  readonly error: string | undefined;
  readonly required?: boolean;
  readonly optional?: boolean;
  readonly children: ReactNode;
}

function Field({ label, field, error, required = false, optional = false, children }: FieldProps) {
  return (
    <div className={styles.field} data-invalid={Boolean(error)}>
      <label htmlFor={field} className={styles.label}>
        {label}
        {required && (
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        )}
        {optional && <span className={styles.optional}>(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${field}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
