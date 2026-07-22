import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button, Card, Progress, Tag } from '@/components/ui';
import { tracks, REPO_URL } from '@/lib/content';

export function generateStaticParams() {
  return tracks.map((t) => ({ track: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  const t = tracks.find((x) => x.slug === track);
  return { title: t ? `${t.name} — learning path` : 'Learning path' };
}

const StateGlyph = ({ state }: { state: string }) => {
  if (state === 'done')
    return (
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pine text-white">
        <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
          <path d="M3 8.5l3.2 3.2L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  if (state === 'next' || state === 'open')
    return <span className="mt-0.5 h-5 w-5 shrink-0 rounded-full border-2 border-pine" />;
  return <span className="mt-0.5 h-5 w-5 shrink-0 rounded-full border-2 border-line bg-mist/40" />;
};

export default async function LearningPathPage({ params }: { params: Promise<{ track: string }> }) {
  const { track: trackSlug } = await params;
  const track = tracks.find((t) => t.slug === trackSlug);
  if (!track) notFound();

  const done = track.modules.filter((m) => m.state === 'done').length;
  const total = track.modules.length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <Link href="/" className="ledger text-ink-soft hover:text-pine">
        ← home
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[240px_1fr]">
        {/* Sidebar: tracks mirror the curriculum repo */}
        <aside>
          <div className="eyebrow mb-3">tracks</div>
          <nav className="space-y-1">
            {tracks.map((t) => (
              <Link
                key={t.slug}
                href={`/path/${t.slug}`}
                aria-current={t.slug === track.slug ? 'page' : undefined}
                className={`flex items-center justify-between rounded-md px-3 py-2 text-[14px] transition-colors ${
                  t.slug === track.slug ? 'bg-pine-tint font-medium text-pine' : 'text-ink-soft hover:bg-mist/50'
                }`}
              >
                {t.name}
                {!t.active && <span className="font-mono text-[10px] text-ink-faint">soon</span>}
              </Link>
            ))}
          </nav>

          {track.active && (
            <div className="mt-8">
              <div className="eyebrow mb-2">your progress</div>
              <Progress pct={pct} />
              <div className="mt-2 font-mono text-[12px] text-ink-faint">
                {done} of {total} modules
              </div>
              <p className="mt-3 font-mono text-[11px] text-ink-faint">
                Progress is cosmetic in v1 — no accounts, nothing stored.
              </p>
            </div>
          )}
        </aside>

        {/* Modules */}
        <div>
          <div className="eyebrow">{track.active ? 'pilot track' : 'planned'}</div>
          <h1 className="mt-2 text-3xl">{track.name}</h1>
          <p className="mt-3 max-w-2xl text-[15px] text-ink-soft">{track.blurb}</p>

          {track.modules.length === 0 ? (
            <Card className="mt-8">
              <p className="text-[14px] text-ink-soft">
                This track opens in a later cohort. It starts when a verified mentor commits to teach it — that’s how
                every category here begins.
              </p>
            </Card>
          ) : (
            <>
              <div className="mt-8 space-y-2">
                {track.modules
                  .filter((m) => m.slug !== 'capstone')
                  .map((m) => {
                    const primary = m.state === 'next';
                    return (
                      <div
                        key={m.slug}
                        className="flex items-start gap-3 rounded-[var(--radius)] border border-line bg-paper-raised px-4 py-3.5"
                      >
                        <StateGlyph state={m.state} />
                        <div className="min-w-0 flex-1">
                          <div className="text-[15px] font-medium text-ink">{m.title}</div>
                          <div className="mt-0.5 font-mono text-[12px] text-ink-faint">{m.meta}</div>
                        </div>
                        {m.state === 'locked' ? (
                          <span className="font-mono text-[12px] text-ink-faint">locked</span>
                        ) : (
                          <Button href={`/workshops/${m.slug}`} size="sm" variant={primary ? 'primary' : 'ghost'}>
                            {m.state === 'done' ? 'Open' : 'Continue'}
                          </Button>
                        )}
                      </div>
                    );
                  })}
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Card className="border-dashed">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg">Capstone project</h3>
                    <Tag tone="honey">unlocks at 70%</Tag>
                  </div>
                  <p className="mt-2 text-[14px] text-ink-soft">
                    Ship a full LLM app on a cohort project and present it at demo day.
                  </p>
                  <div className="mt-4">
                    <Button href="/projects/rag-study-buddy" size="sm">
                      Preview the project →
                    </Button>
                  </div>
                </Card>
                <Card>
                  <h3 className="text-lg">Resources</h3>
                  <ul className="mt-3 space-y-2 font-mono text-[12.5px] text-ink-soft">
                    <li>
                      <a href={`${REPO_URL}/tree/main/${track.repoPath}`} className="hover:text-pine" target="_blank" rel="noopener noreferrer">
                        ↗ github: {track.repoPath}
                      </a>
                    </li>
                    <li>
                      <a href={`${REPO_URL}/discussions`} className="hover:text-pine" target="_blank" rel="noopener noreferrer">
                        ↗ discussion thread
                      </a>
                    </li>
                  </ul>
                </Card>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
