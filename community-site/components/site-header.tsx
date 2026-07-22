import Link from 'next/link';
import { Wordmark, Button } from './ui';
import { STUDENT_FORM_URL } from '@/lib/content';

const nav = [
  { href: '/path/llm-engineering', label: 'Learn' },
  { href: '/community', label: 'Community' },
  { href: '/mentors/priya-nair', label: 'Mentors' },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3.5">
        <Wordmark />
        <nav className="ml-2 hidden items-center gap-5 text-[14px] text-ink-soft sm:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="border-b-2 border-transparent pb-0.5 transition-colors hover:border-pine hover:text-ink">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Button href={STUDENT_FORM_URL} external variant="primary" size="sm">
            Join a cohort
          </Button>
        </div>
      </div>
    </header>
  );
}
