import type { SVGProps } from 'react';

/** Decorative botanical mandala used behind the portrait and in section accents. */
export function Motif(props: SVGProps<SVGSVGElement>) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  const leaves = Array.from({ length: 8 }, (_, i) => i * 45 + 22.5);

  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" focusable="false" {...props}>
      <g stroke="currentColor" strokeWidth="1.2" transform="translate(200 200)">
        <circle r="190" opacity="0.35" />
        <circle r="150" opacity="0.5" strokeDasharray="2 6" />
        {petals.map((angle) => (
          <path
            key={`p${angle}`}
            transform={`rotate(${angle})`}
            d="M0-150C24-120 24-88 0-62C-24-88-24-120 0-150Z"
            opacity="0.7"
          />
        ))}
        {leaves.map((angle) => (
          <path
            key={`l${angle}`}
            transform={`rotate(${angle})`}
            d="M0-60C14-48 14-30 0-20C-14-30-14-48 0-60ZM0-60V-20"
            opacity="0.85"
          />
        ))}
        <circle r="14" opacity="0.9" />
      </g>
    </svg>
  );
}
