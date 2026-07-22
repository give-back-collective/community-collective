import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button, Tag, Card, Avatar } from '@/components/ui';
import { projects, mentorByHandle, REPO_URL } from '@/lib/content';
import { getRecentPRs } from '@/lib/github';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? p.title : 'Project' };
}

const labelTone = { 'good first issue': 'pine', 'help wanted': 'honey', claimed: 'default' } as const;
const stateTone = { merged: 'pine', 'in review': 'honey', open: 'default' } as const;

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const prs = await getRecentPRs(3); // fetched at build time (spec §11)

  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      <div className="flex items-center justify-between">
        <Link href="/community" className="ledger text-ink-soft hover:text-pine">
          ← projects
        </Link>
        <div className="flex gap-2">
          <Button href={`${REPO_URL}`} external size="sm">
            Repo ↗
          </Button>
          <Button href={`${REPO_URL}/issues`} external size="sm" variant="primary">
            Request to join
          </Button>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2">
        <span className="hash text-pine">{project.hash}</span>
        {project.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
        <span className="font-mono text-[12px] text-ink-faint">
          · {project.contributors} contributors · {project.cohort}
        </span>
      </div>
      <h1 className="mt-3 text-3xl">{project.title}</h1>
      <p className="mt-3 max-w-2xl text-[15.5px] text-ink-soft">{project.summary}</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        {/* Open tasks — synced from GitHub Issues */}
        <section>
          <h2 className="text-lg">Open tasks</h2>
          <p className="mt-1 font-mono text-[11.5px] text-ink-faint">synced from GitHub Issues via the automation repo</p>
          <div className="mt-4 space-y-2">
            {project.tasks.map((t, i) => (
              <div key={i} className="flex items-center gap-3 rounded-[var(--radius)] border border-line bg-paper-raised px-4 py-3">
                <span
                  className={`h-4 w-4 shrink-0 rounded-[4px] border-2 ${
                    t.done ? 'border-pine bg-pine' : 'border-line'
                  }`}
                />
                <span className={`flex-1 text-[14px] ${t.done ? 'text-ink-faint line-through' : ''}`}>{t.title}</span>
                <Tag tone={labelTone[t.label]}>{t.label}</Tag>
              </div>
            ))}
          </div>

          <h2 className="mt-8 text-lg">Recent pull requests</h2>
          <div className="mt-4 overflow-hidden rounded-[var(--radius)] border border-line bg-paper-raised">
            {prs.map((pr, i) => (
              <div key={i} className="flex items-center gap-3 border-b border-line/70 px-4 py-2.5 last:border-0">
                <Avatar initials={pr.author.slice(0, 2).toUpperCase()} size={24} />
                <span className="ledger min-w-0 flex-1 truncate text-ink">{pr.title}</span>
                <Tag tone={stateTone[pr.state]}>{pr.state}</Tag>
                <span className="hash hidden shrink-0 sm:inline">{pr.when}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Mentors */}
        <aside>
          <h2 className="text-lg">Project mentors</h2>
          <div className="mt-4 space-y-3">
            {project.mentors.map((h) => {
              const m = mentorByHandle(h);
              if (!m) return null;
              return (
                <Card key={h} className="flex items-center gap-3">
                  <Avatar initials={m.name.split(' ').map((n) => n[0]).join('')} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[14px] font-medium">{m.name}</div>
                    <div className="font-mono text-[11.5px] text-ink-faint">office hours: {m.officeHours[0]?.day}</div>
                  </div>
                  <Button href={`/mentors/${h}`} size="sm">
                    View
                  </Button>
                </Card>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
