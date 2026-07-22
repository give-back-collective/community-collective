import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button, Tag, Card, AddTokens } from '@/components/ui';
import { workshops, workshopBySlug, mentorByHandle, REPO_URL } from '@/lib/content';

export function generateStaticParams() {
  return workshops.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = workshopBySlug(slug);
  return { title: w ? w.title : 'Workshop' };
}

const assetList = [
  { key: 'notes', icon: '📄', label: 'Notes', file: 'notes.md' },
  { key: 'exercises', icon: '🧪', label: 'Exercises & starter code', file: 'exercises/' },
  { key: 'qa', icon: '💬', label: 'Q&A discussion thread', file: 'discussion' },
  { key: 'slides', icon: '📊', label: 'Slides', file: 'slides.pdf' },
] as const;

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export default async function WorkshopPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = workshopBySlug(slug);
  if (!w) notFound();
  const mentor = mentorByHandle(w.mentor);
  const repoDir = `${REPO_URL}/tree/main/workshops/${w.slug}`;
  const related = workshops.filter((x) => x.slug !== w.slug && x.mentor === w.mentor).slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      <div className="flex items-center justify-between">
        <Link href="/path/llm-engineering" className="ledger text-ink-soft hover:text-pine">
          ← LLM Engineering track
        </Link>
        <div className="flex gap-2">
          <Button href={repoDir} external size="sm">
            Repo ↗
          </Button>
          <Button href="/path/llm-engineering" size="sm" variant="primary">
            Add to my path
          </Button>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="hash text-pine">{w.hash}</span>
        <Tag tone="pine">LLMs</Tag>
        <Tag>{w.durationMin} min</Tag>
        <Tag>{w.level}</Tag>
        {w.status !== 'recorded' && <Tag tone="honey">{w.status === 'upcoming' ? 'upcoming' : 'live'}</Tag>}
      </div>
      <h1 className="mt-3 max-w-3xl text-3xl leading-tight">{w.title}</h1>
      <p className="mt-3 max-w-2xl text-[15.5px] text-ink-soft">{w.summary}</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div>
          {w.status === 'recorded' && w.youtubeId ? (
            <div className="aspect-video overflow-hidden rounded-[var(--radius)] border border-line bg-ink">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${w.youtubeId}`}
                title={`${w.title} — recording`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center rounded-[var(--radius)] border border-dashed border-line bg-mist/30 text-center">
              <div className="font-mono text-[13px] text-ink-soft">▶ recording publishes after the live session</div>
              <div className="mt-1 font-mono text-[11.5px] text-ink-faint">{fmtDate(w.date)} · live on Zoom</div>
            </div>
          )}
          <div className="mt-4 flex items-center gap-3">
            <Link href={`/mentors/${w.mentor}`}>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-mist font-mono text-[12px] text-ink-soft">
                {mentor?.name.split(' ').map((n) => n[0]).join('')}
              </span>
            </Link>
            <div className="text-[13.5px]">
              <Link href={`/mentors/${w.mentor}`} className="font-medium hover:text-pine">
                {mentor?.name}
              </Link>
              <span className="text-ink-faint"> · {mentor?.role}, {mentor?.company}</span>
            </div>
          </div>
        </div>

        {/* Assets — literally files in the repo */}
        <Card className="lg:self-start">
          <h2 className="text-base">This workshop</h2>
          <ul className="mt-3 space-y-1.5">
            {assetList.map((a) => {
              const present = w.assets[a.key];
              return (
                <li key={a.key} className="flex items-center gap-2.5 text-[13.5px]">
                  <span aria-hidden="true">{a.icon}</span>
                  <span className={present ? 'text-ink' : 'text-ink-faint line-through'}>{a.label}</span>
                  {present ? (
                    <a href={repoDir} className="ml-auto hash text-pine hover:underline" target="_blank" rel="noopener noreferrer">
                      {a.file}
                    </a>
                  ) : (
                    <span className="ml-auto hash">pending</span>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-line pt-3">
            <div className="hash mb-1">workshops/{w.slug}/</div>
            <AddTokens assets={w.assets} />
          </div>
        </Card>
      </div>

      {/* Exercises */}
      {w.exercises.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl">Exercises</h2>
          <p className="mt-1 text-[13.5px] text-ink-faint">Submit each as a pull request. Mentors review within a week.</p>
          <div className="mt-4 space-y-2">
            {w.exercises.map((ex, i) => (
              <div key={i} className="flex items-center gap-3 rounded-[var(--radius)] border border-line bg-paper-raised px-4 py-3">
                <span
                  className={`h-4 w-4 shrink-0 rounded-[4px] border-2 ${
                    ex.done ? 'border-pine bg-pine' : 'border-line'
                  }`}
                />
                <span className="flex-1 text-[14px]">{ex.title}</span>
                <Button href={`${repoDir}`} external size="sm">
                  Open in repo ↗
                </Button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl">More from {mentor?.name}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/workshops/${r.slug}`} className="group">
                <Card className="h-full transition-colors group-hover:border-pine">
                  <div className="hash text-pine">{r.hash}</div>
                  <div className="mt-2 text-[14px] font-medium leading-snug group-hover:text-pine">{r.title}</div>
                  <div className="mt-2 font-mono text-[11.5px] text-ink-faint">
                    {r.status === 'recorded' ? 'recorded' : 'upcoming'} · {r.durationMin} min
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
