import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router';
import { cx } from '../../lib/cx';
import type { EvidenceLink } from '../../types/content';
import { Icon, type IconName } from './Icon';
import styles from './ui.module.css';

export { Icon, type IconName } from './Icon';

/* ---------- Container ---------- */

interface ContainerProps extends ComponentPropsWithoutRef<'div'> {
  readonly narrow?: boolean;
}

export function Container({ narrow = false, className, ...rest }: ContainerProps) {
  return <div className={cx(styles.container, narrow && styles.narrow, className)} {...rest} />;
}

/* ---------- Section ---------- */

export type SectionTone = 'plain' | 'sage' | 'sand' | 'forest';

interface SectionProps extends ComponentPropsWithoutRef<'section'> {
  readonly tone?: SectionTone;
}

export function Section({ tone = 'plain', className, ...rest }: SectionProps) {
  return <section data-tone={tone} className={cx(styles.section, className)} {...rest} />;
}

interface SectionHeaderProps {
  readonly eyebrow?: string;
  readonly title: string;
  readonly lead?: ReactNode;
  readonly align?: 'start' | 'center';
  readonly titleId?: string;
  readonly as?: 'h1' | 'h2';
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = 'start',
  titleId,
  as: Heading = 'h2',
}: SectionHeaderProps) {
  return (
    <header className={styles.sectionHeader} data-align={align}>
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      <Heading id={titleId} className={styles.sectionTitle}>
        {title}
      </Heading>
      {lead && <p className={styles.sectionLead}>{lead}</p>}
    </header>
  );
}

/* ---------- Page hero ---------- */

interface PageHeroProps {
  readonly number?: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly lead?: ReactNode;
  readonly children?: ReactNode;
}

export function PageHero({ number, eyebrow, title, lead, children }: PageHeroProps) {
  return (
    <section className={styles.pageHero}>
      <Container>
        <div className={styles.pageHeroInner}>
          <span className={styles.eyebrow}>
            {number && <span className={styles.pageNumber}>{number}</span>}
            {eyebrow}
          </span>
          <h1 className={styles.pageTitle}>{title}</h1>
          {lead && <p className={styles.pageLead}>{lead}</p>}
          {children}
        </div>
      </Container>
    </section>
  );
}

/* ---------- Buttons ---------- */

export type ButtonVariant = 'primary' | 'accent' | 'outline' | 'light';
export type ButtonSize = 'md' | 'sm';

interface ButtonStyleProps {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly icon?: IconName | undefined;
}

const buttonContent = (children: ReactNode, icon?: IconName) => (
  <>
    {children}
    {icon && <Icon name={icon} size={18} />}
  </>
);

type ButtonProps = ButtonStyleProps & ComponentPropsWithoutRef<'button'>;

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      data-variant={variant}
      data-size={size}
      className={cx(styles.button, className)}
      {...rest}
    >
      {buttonContent(children, icon)}
    </button>
  );
}

type ButtonLinkProps = ButtonStyleProps & LinkProps;

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  icon,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link
      data-variant={variant}
      data-size={size}
      className={cx(styles.button, typeof className === 'string' ? className : undefined)}
      {...rest}
    >
      {buttonContent(children, icon)}
    </Link>
  );
}

type ButtonAnchorProps = ButtonStyleProps & ComponentPropsWithoutRef<'a'>;

export function ButtonAnchor({
  variant = 'primary',
  size = 'md',
  icon,
  className,
  children,
  ...rest
}: ButtonAnchorProps) {
  return (
    <a data-variant={variant} data-size={size} className={cx(styles.button, className)} {...rest}>
      {buttonContent(children, icon)}
    </a>
  );
}

/* ---------- Card ---------- */

interface CardProps extends ComponentPropsWithoutRef<'article'> {
  readonly icon?: IconName;
  readonly interactive?: boolean;
  readonly as?: ElementType;
}

export function Card({ icon, interactive = false, className, children, as, ...rest }: CardProps) {
  const Component: ElementType = as ?? 'article';
  return (
    <Component data-interactive={interactive} className={cx(styles.card, className)} {...rest}>
      {icon && (
        <span className={styles.cardIcon}>
          <Icon name={icon} size={24} />
        </span>
      )}
      {children}
    </Component>
  );
}

export function Grid({ className, ...rest }: ComponentPropsWithoutRef<'div'>) {
  return <div className={cx(styles.grid, className)} {...rest} />;
}

/* ---------- Tags ---------- */

export function TagList({
  tags,
  label,
}: {
  readonly tags: readonly string[];
  readonly label?: string;
}) {
  if (tags.length === 0) return null;
  return (
    <ul className={styles.tags} aria-label={label}>
      {tags.map((tag) => (
        <li key={tag} className={styles.tag}>
          {tag}
        </li>
      ))}
    </ul>
  );
}

/* ---------- Evidence ---------- */

const isExternal = (href: string) => /^https?:\/\//.test(href);

export function EvidenceLinks({ items }: { readonly items?: readonly EvidenceLink[] | undefined }) {
  if (!items || items.length === 0) return null;
  return (
    <ul className={styles.evidence} aria-label="Supporting documents">
      {items.map((item) => (
        <li key={item.href}>
          <a
            className={styles.evidenceLink}
            href={
              isExternal(item.href)
                ? item.href
                : `${import.meta.env.BASE_URL}${item.href.replace(/^\//, '')}`
            }
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="file" size={16} />
            {item.label}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Empty state ---------- */

export function EmptyState({
  icon = 'sparkle',
  children,
}: {
  readonly icon?: IconName;
  readonly children: ReactNode;
}) {
  return (
    <div className={styles.empty}>
      <Icon name={icon} size={28} />
      <p>{children}</p>
    </div>
  );
}
