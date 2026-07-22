import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button, Tag, Card, Avatar, VerifiedBadge } from '@/components/ui';
import { mentors, mentorByHandle, workshopsByMentor, projects } from '@/lib/content';

export function generateStaticParams() {
  return mentors.map((m) => ({ handle: m.handle }));
}

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const m = mentorByHandle(handle);
  return { title: m ? `${m.name} — mentor` : 'Mentor' };
}

export default async function MentorPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const m = mentorByHandle(handle);
  if (!m) notFound();
  const taught = workshopsByMentor(m.handle);
  const mentored = projects.filter((p) => p.mentors.includes(m.handle));

  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      <div className="flex items-center justify-between">
        <Link href="/community" className="ledger text-ink-soft hover:text-pine">
          ← mentor directory
        </Link>
        <Button href="#office-hours" size="sm" variant="primary">
          Book office hours
        </Button>
      </div>

      {/* Identity */}
      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start">
        <Avatar initials={m.name.split(' ').map((n) => n[0]).join('')} size={72} tone="pine" />
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl">{m.name}</h1>
            {m.verified && <VerifiedBadge />}
          </div>
          <div className="mt-1 text-[14px] text-ink-soft">
            {m.role} · {m.company}
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {m.expertise.map((e) => (
              <Tag key={e} tone="pine">
                {e}
              </Tag>
            ))}
          </div>
          <p className="mt-4 max-w-xl text-[14.5px] text-ink-soft">{m.bio}</p>
        </div>
        <div className="flex flex-row gap-3 font-mono text-[12.5px] text-ink-soft sm:flex-col sm:text-right">
          <a href={m.linkedin} className="hover:text-pine" target="_blank" rel="noopener noreferrer">
            ↗ LinkedIn
          </a>
          <a href={m.github} className="hover:text-pine" target="_blank" rel="noopener noreferrer">
            ↗ GitHub
          </a>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <section>
          <h2 className="text-lg">Workshops taught</h2>
          <div className="mt-3 space-y-2">
            {taught.map((w) => (
              <div key={w.slug} className="flex items-center gap-3 rounded-[var(--radius)] border border-line bg-paper-raised px-4 py-3">
                <span className="hash text-pine">{w.hash}</span>
                <span className="flex-1 truncate text-[14px]">{w.title}</span>
                <Button href={`/workshops/${w.slug}`} size="sm">
                  {w.status === 'recorded' ? 'Watch' : 'View'}
                </Button>
              </div>
            ))}
          </div>

          {mentored.length > 0 && (
            <>
              <h2 className="mt-8 text-lg">Projects mentored</h2>
              <div className="mt-3 space-y-2">
                {mentored.map((p) => (
                  <div key={p.slug} className="flex items-center gap-3 rounded-[var(--radius)] border border-line bg-paper-raised px-4 py-3">
                    <span className="hash text-pine">{p.hash}</span>
                    <span className="flex-1 truncate text-[14px]">{p.title}</span>
                    <Button href={`/projects/${p.slug}`} size="sm">
                      View
                    </Button>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>

        {/* Office hours — reflect the 2h/week cap (spec §7.3) */}
        <aside id="office-hours">
          <Card>
            <h2 className="text-lg">Office hours</h2>
            <div className="mt-3 space-y-2">
              {m.officeHours.map((oh, i) => {
                const full = oh.slots === 'full';
                return (
                  <div key={i} className="flex items-center gap-2.5">
                    <span className={`h-2 w-2 rounded-full ${full ? 'bg-line' : 'bg-pine'}`} />
                    <span className="font-mono text-[12.5px] text-ink-soft">
                      {oh.day} {oh.time} · {full ? 'full' : `${oh.slots} slots`}
                    </span>
                    <span className="ml-auto">
                      {full ? (
                        <span className="font-mono text-[12px] text-ink-faint">—</span>
                      ) : (
                        <Button size="sm" variant="primary">
                          Book
                        </Button>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 border-t border-line pt-3 font-mono text-[11px] text-ink-faint">
              Capped at 2 h/week per mentor — a bounded commitment, by design (spec §7.3).
            </p>
          </Card>
        </aside>
      </div>
    </div>
  );
}
