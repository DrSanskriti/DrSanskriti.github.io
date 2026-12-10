import styles from './ui.module.css';

/** Class names for content inside a {@link Card}. */
export const cardStyles = {
  title: styles.cardTitle,
  meta: styles.cardMeta,
  body: styles.cardBody,
} as const;
