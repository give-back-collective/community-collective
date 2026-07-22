import Link from 'next/link';
import { Button, Tag, Card, AddTokens } from '@/components/ui';
import {
  workshops,
  mentorByHandle,
  cohortStats,
  STUDENT_FORM_URL,
  MENTOR_FORM_URL,
} from '@/lib/content';

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function LandingPage() {
  const ledger = workshops.slice(0, 6);
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div className="flex flex-col justify-center">
            <div className="eyebrow">git-native · free · in the open</div>
            <h1 className="mt-4 text-4xl leading-[1.05] sm:text-5xl">
              Knowledge given back,
              <br />
              <span className="text-pine">committed to stay.</span>
            </h1>
            <p className="mt-5 max-w-md text-[16px] text-ink-soft">
              Working professionals teach the next generation applied AI — free weekend workshops, real projects, honest
              career guidance. Every session is a file in version control, so nothing you learn here disappears after
              the call ends.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={STUDENT_FORM_URL} external variant="primary">
                Join as a student →
              </Button>
              <Button href={MENTOR_FORM_URL} external>
                Give back as a mentor
              </Button>
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[12.5px] text-ink-faint">
              <div>
                <dt className="inline">cohort </dt>
                <dd className="inline font-medium text-ink">{cohortStats.cohort}</dd>
              </div>
              <div>
                <dt className="inline">track </dt>
                <dd className="inline font-medium text-ink">{cohortStats.track}</dd>
              </div>
              <div>
                <dt className="inline">workshops </dt>
                <dd className="inline font-medium text-ink">{cohortStats.workshops}</dd>
              </div>
              <div>
                <dt className="inline">mentors </dt>
                <dd className="inline font-medium text-ink">{cohortStats.mentors}</dd>
              </div>
            </dl>
          </div>

          {/* Signature: the knowledge ledger — workshops as commit lines */}
          <div className="flex flex-col justify-center">
            <div className="overflow-hidden rounded-[var(--radius)] border border-line bg-paper-raised shadow-[0_10px_40px_-20px_rgba(15,61,49,0.4)]">
              <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-pine" />
                <span className="ledger text-ink-soft">workshops/ · cohort-2026-A</span>
                <span className="ml-auto hash">main</span>
              </div>
              <ul className="divide-y divide-line/70">
                {ledger.map((w) => {
                  const m = mentorByHandle(w.mentor);
                  return (
                    <li key={w.slug}>
                      <Link
                        href={`/workshops/${w.slug}`}
                        className="group flex items-baseline gap-3 px-4 py-2.5 transition-colors hover:bg-pine-tint/50"
                      >
                        <span className="hash w-16 shrink-0">{fmtDate(w.date)}</span>
                        <span className="hash shrink-0 text-pine">{w.hash}</span>
                        <span className="ledger min-w-0 flex-1 truncate text-ink group-hover:text-pine">
                          {w.slug.replace(/^\d{4}-\d{2}-/, '')}
                        </span>
                        <span className="hidden sm:inline">
                          <AddTokens assets={w.assets} />
                        </span>
                        <span className="hash hidden shrink-0 md:inline">@{m?.github.split('/').pop()}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="border-t border-line px-4 py-2.5">
                <Link href="/path/llm-engineering" className="ledger text-pine hover:underline">
                  → open the full learning path
                </Link>
              </div>
            </div>
            <p className="mt-3 px-1 font-mono text-[11px] text-ink-faint">
              Every row is a real folder in the workshops repo: notes, slides, exercises, recording.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- How it works (a real sequence: apply → build → give back) ---------- */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="eyebrow">how it works</div>
        <h2 className="mt-2 text-2xl">Three steps, then you’re the one teaching.</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              n: '01',
              t: 'Apply',
              d: 'Tell us your goal and availability. Selection is by fit, not first-come — a small cohort that finishes together.',
            },
            {
              n: '02',
              t: 'Learn & build',
              d: 'Attend live or watch the recording. Submit exercises as pull requests; ship on a real cohort project with a mentor reviewing.',
            },
            {
              n: '03',
              t: 'Mentor others',
              d: 'Top contributors join the mentor track — TA, then co-teach, then teach. The program refills itself.',
            },
          ].map((s) => (
            <Card key={s.n} className="relative">
              <div className="font-mono text-[12px] text-pine">{s.n}</div>
              <h3 className="mt-2 text-lg">{s.t}</h3>
              <p className="mt-2 text-[14px] text-ink-soft">{s.d}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ---------- Upcoming workshops ---------- */}
      <section className="border-t border-line bg-paper-raised">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex items-end justify-between">
            <div>
              <div className="eyebrow">next up</div>
              <h2 className="mt-2 text-2xl">Upcoming workshops</h2>
            </div>
            <Button href="/path/llm-engineering" variant="quiet" size="sm">
              All modules →
            </Button>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {workshops
              .filter((w) => w.status !== 'recorded')
              .slice(0, 3)
              .map((w) => {
                const m = mentorByHandle(w.mentor);
                return (
                  <Link key={w.slug} href={`/workshops/${w.slug}`} className="group">
                    <Card className="h-full transition-colors group-hover:border-pine">
                      <div className="flex items-center gap-2">
                        <span className="hash text-pine">{fmtDate(w.date)}</span>
                        <Tag>{w.level}</Tag>
                        <Tag tone="pine">{w.durationMin} min</Tag>
                      </div>
                      <h3 className="mt-3 text-[16px] leading-snug group-hover:text-pine">{w.title}</h3>
                      <p className="mt-2 line-clamp-2 text-[13.5px] text-ink-soft">{w.summary}</p>
                      <div className="mt-4 text-[12.5px] text-ink-faint">with {m?.name}</div>
                    </Card>
                  </Link>
                );
              })}
          </div>
        </div>
      </section>

      {/* ---------- Mentor CTA ---------- */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="rounded-[var(--radius)] border border-pine/25 bg-pine-tint px-8 py-10 text-center">
          <div className="eyebrow">for professionals</div>
          <h2 className="mx-auto mt-3 max-w-xl text-2xl">
            Whatever you’ve mastered, someone is trying to learn it right now.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-[15px] text-ink-soft">
            One weekend, your topic, your experience — capped at two hours a week. Mentors are recruited before students,
            so your time is never wasted waiting for a cohort to fill.
          </p>
          <div className="mt-6">
            <Button href={MENTOR_FORM_URL} external variant="primary">
              Volunteer as a mentor
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
