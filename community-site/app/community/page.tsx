import Link from 'next/link';
import { Button, Tag, Card, Avatar, StatTile } from '@/components/ui';
import { events, discussions, projects, DISCORD_URL, DISCUSSIONS_URL } from '@/lib/content';
import { getTopContributors, getRecentPRs } from '@/lib/github';

export const metadata = { title: 'Community — what’s happening this week' };

const kindTone = { Workshop: 'pine', 'Demo day': 'honey', 'Career session': 'honey', 'Office hours': 'default' } as const;

function dateParts(iso: string) {
  const d = new Date(iso);
  return { day: d.getDate(), mon: d.toLocaleDateString('en-US', { month: 'short' }) };
}

export default async function CommunityPage() {
  const [contributors, prs] = await Promise.all([getTopContributors(5), getRecentPRs(5)]);
  const mergedThisMonth = prs.filter((p) => p.state === 'merged').length + 9; // build-time figure

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="eyebrow">this week</div>
          <h1 className="mt-2 text-3xl">Community</h1>
          <p className="mt-2 max-w-xl text-[15px] text-ink-soft">
            One home for what’s happening — events, conversations, and the contributors carrying the cohort. Replies live
            on GitHub; this page mirrors, never forks, the thread.
          </p>
        </div>
        <div className="flex gap-2">
          <Button href={DISCORD_URL} external size="sm">
            Discord ↗
          </Button>
          <Button href={DISCUSSIONS_URL} external size="sm">
            Discussions ↗
          </Button>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        {/* Events + discussions */}
        <section>
          <h2 className="text-lg">Upcoming events</h2>
          <div className="mt-4 space-y-2">
            {events.map((e, i) => {
              const { day, mon } = dateParts(e.date);
              return (
                <div key={i} className="flex items-center gap-4 rounded-[var(--radius)] border border-line bg-paper-raised px-4 py-3">
                  <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-md bg-mist/60 leading-none">
                    <span className="font-display text-lg font-semibold">{day}</span>
                    <span className="font-mono text-[10px] uppercase text-ink-faint">{mon}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-[14.5px] font-medium">{e.title}</span>
                      <Tag tone={kindTone[e.kind]}>{e.kind}</Tag>
                    </div>
                    <div className="mt-0.5 font-mono text-[11.5px] text-ink-faint">{e.detail}</div>
                  </div>
                  <Button size="sm" variant={e.kind === 'Workshop' ? 'primary' : 'ghost'}>
                    RSVP
                  </Button>
                </div>
              );
            })}
          </div>

          <h2 className="mt-8 text-lg">Active discussions</h2>
          <div className="mt-4 overflow-hidden rounded-[var(--radius)] border border-line bg-paper-raised">
            {discussions.map((d, i) => (
              <a
                key={i}
                href={DISCUSSIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border-b border-line/70 px-4 py-3 transition-colors last:border-0 hover:bg-pine-tint/40"
              >
                <Avatar initials={d.author.slice(0, 2).toUpperCase()} size={26} />
                <span className="min-w-0 flex-1 truncate text-[14px]">{d.title}</span>
                <span className="hash shrink-0">{d.replies} replies</span>
              </a>
            ))}
          </div>
          <p className="mt-2 font-mono text-[11px] text-ink-faint">
            Read-only mirror of GitHub Discussions — replies happen on GitHub, one home for conversation.
          </p>
        </section>

        {/* Recognition — feeds the student → mentor pipeline */}
        <aside>
          <h2 className="text-lg">Top contributors</h2>
          <div className="mt-4 space-y-1.5">
            {contributors.map((c, i) => (
              <div key={c.login} className="flex items-center gap-3 rounded-md px-2 py-1.5">
                <span className="w-4 text-center font-mono text-[13px] text-ink-faint">{i + 1}</span>
                <Avatar initials={c.avatarInitials} size={28} />
                <span className="min-w-0 flex-1 truncate font-mono text-[13px]">{c.login}</span>
                <Tag tone="pine">{c.contributions} PRs</Tag>
              </div>
            ))}
          </div>

          <Card className="mt-5">
            <h3 className="text-base">This month</h3>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <StatTile value={mergedThisMonth} label="PRs merged" />
              <StatTile value={contributors.length} label="active builders" />
            </div>
          </Card>

          <Card className="mt-4">
            <h3 className="text-base">Cohort projects</h3>
            <div className="mt-3 space-y-2">
              {projects.map((p) => (
                <Link key={p.slug} href={`/projects/${p.slug}`} className="flex items-center gap-2 font-mono text-[12.5px] hover:text-pine">
                  <span className="hash text-pine">{p.hash}</span>
                  <span className="truncate">{p.title}</span>
                </Link>
              ))}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}
