import Link from 'next/link';
import type { ReactNode } from 'react';

/* --- Logo: a give-back / merge glyph. Two paths converging into one. --- */
export function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--color-pine)" />
      <circle cx="11" cy="9" r="2.4" stroke="#fff" strokeWidth="1.8" />
      <circle cx="11" cy="23" r="2.4" stroke="#fff" strokeWidth="1.8" />
      <circle cx="22" cy="16" r="2.4" stroke="#fff" strokeWidth="1.8" />
      <path d="M11 11.4v9.2" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M11 12.5c0 4 2.2 3.5 8.4 3.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <Logo />
      <span className="font-display text-[17px] font-semibold tracking-tight text-ink">
        GiveBack<span className="text-pine"> Collective</span>
      </span>
    </Link>
  );
}

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: 'primary' | 'ghost' | 'quiet';
  size?: 'md' | 'sm';
  external?: boolean;
  className?: string;
};

export function Button({ children, href, variant = 'ghost', size = 'md', external, className = '' }: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-1.5 rounded-[8px] font-medium transition-colors whitespace-nowrap';
  const sizes = size === 'sm' ? 'px-3 py-1.5 text-[13px]' : 'px-4 py-2.5 text-[14px]';
  const variants = {
    primary: 'bg-pine text-white hover:bg-pine-deep',
    ghost: 'border border-line bg-paper-raised text-ink hover:border-pine hover:text-pine',
    quiet: 'text-ink-soft hover:text-pine',
  }[variant];
  const cls = `${base} ${sizes} ${variants} ${className}`;
  if (href) {
    if (external || href.startsWith('http')) {
      return (
        <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return <button className={cls}>{children}</button>;
}

export function Tag({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'pine' | 'honey' }) {
  const tones = {
    default: 'border-line bg-paper text-ink-soft',
    pine: 'border-pine/25 bg-pine-tint text-pine',
    honey: 'border-honey/35 bg-honey-tint text-honey',
  }[tone];
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${tones}`}>
      {children}
    </span>
  );
}

export function Card({ children, className = '', as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'article' }) {
  const Tag = as;
  return (
    <Tag className={`rounded-[var(--radius)] border border-line bg-paper-raised p-5 ${className}`}>{children}</Tag>
  );
}

export function Avatar({ initials, size = 38, tone = 'mist' }: { initials: string; size?: number; tone?: 'mist' | 'pine' }) {
  const bg = tone === 'pine' ? 'bg-pine text-white' : 'bg-mist text-ink-soft';
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-mono font-medium ${bg}`}
      style={{ width: size, height: size, fontSize: size * 0.34 }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

export function StatTile({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-semibold text-ink tabular-nums">{value}</div>
      <div className="eyebrow mt-1">{label}</div>
    </div>
  );
}

export function Progress({ pct }: { pct: number }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-mist" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-pine" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function VerifiedBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-honey/40 bg-honey-tint px-2 py-0.5 font-mono text-[11px] text-honey">
      <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0l2 1.6 2.5-.3.8 2.4 2.2 1.3-1 2.3 1 2.3-2.2 1.3-.8 2.4-2.5-.3L8 16l-2-1.6-2.5.3-.8-2.4L.5 11l1-2.3-1-2.3 2.2-1.3.8-2.4 2.5.3L8 0zm3.4 5.9l-1-1L7 8.3 5.6 6.9l-1 1L7 10.3l4.4-4.4z" />
      </svg>
      verified mentor
    </span>
  );
}

/** The signature ledger row — a versioned artifact rendered like a commit line. */
export function AddTokens({ assets }: { assets: { notes?: boolean; exercises?: boolean; qa?: boolean; slides?: boolean } }) {
  const items = [
    assets.notes && '+notes',
    assets.slides && '+slides',
    assets.exercises && '+exercises',
    assets.qa && '+qa',
  ].filter(Boolean) as string[];
  return <span className="add">{items.join(' ') || '—'}</span>;
}

export function SectionHeading({ eyebrow, children }: { eyebrow?: string; children: ReactNode }) {
  return (
    <div className="mb-4">
      {eyebrow && <div className="eyebrow mb-1.5">{eyebrow}</div>}
      <h2 className="text-xl">{children}</h2>
    </div>
  );
}
