import Link from 'next/link';
import { Logo } from './ui';
import { REPO_URL, DISCORD_URL, YOUTUBE_URL, DISCUSSIONS_URL } from '@/lib/content';

/* Footer. CoC + Privacy are required links, not optional (spec §11.1). */
export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line bg-paper-raised">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <Logo size={26} />
              <span className="font-display text-[15px] font-semibold">GiveBack Collective</span>
            </div>
            <p className="mt-3 text-[13.5px] text-ink-soft">
              Professionals give back — teaching applied AI, free, in the open. Every workshop lives in version control, so
              the knowledge compounds instead of disappearing.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-[13.5px] text-ink-soft">
            <div className="eyebrow col-span-2 mb-1">The community</div>
            <a href={REPO_URL} className="hover:text-pine" target="_blank" rel="noopener noreferrer">GitHub org</a>
            <a href={DISCUSSIONS_URL} className="hover:text-pine" target="_blank" rel="noopener noreferrer">Discussions</a>
            <a href={DISCORD_URL} className="hover:text-pine" target="_blank" rel="noopener noreferrer">Discord</a>
            <a href={YOUTUBE_URL} className="hover:text-pine" target="_blank" rel="noopener noreferrer">YouTube</a>
            <Link href="/code-of-conduct" className="hover:text-pine">Code of Conduct</Link>
            <Link href="/privacy" className="hover:text-pine">Privacy</Link>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-1 border-t border-line pt-5 font-mono text-[11.5px] text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <span>Content CC BY-SA 4.0 · Code MIT</span>
          <span>A give-back, not a startup.</span>
        </div>
      </div>
    </footer>
  );
}
