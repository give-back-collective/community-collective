import Link from 'next/link';

export const metadata = { title: 'Privacy' };

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 py-14">
      <Link href="/" className="ledger text-ink-soft hover:text-pine">
        ← home
      </Link>
      <div className="eyebrow mt-6">governance · spec §14.2–14.4</div>
      <h1 className="mt-2 text-3xl">Privacy</h1>
      <p className="mt-4 text-[15.5px] text-ink-soft">
        We collect as little as possible, keep it to ourselves, and delete it on request. This page is linked from every
        form and the site footer.
      </p>

      <Section title="What we collect">
        Only what you type into the intake forms: name, email, location and timezone, status, areas of interest, weekly
        availability, and — for mentors — LinkedIn and GitHub links used for verification. Nothing else.
      </Section>

      <Section title="How it’s stored">
        Intake data lives in a maintainer-only Airtable base. It is never published, never sold, and never shared with
        third parties. We delete your data on request, and automatically 12 months after your last activity.
      </Section>

      <Section title="Age policy">
        Participants must be 16 or older, confirmed at intake. Under-18 participants provide parental consent and are
        never in one-to-one private channels with mentors — office hours for minors are group-only. This is deliberately
        conservative.
      </Section>

      <Section title="Recording & consent">
        Workshops are recorded and published so others can learn. You’re told at registration, and the live session
        shows a recording notice; your camera and mic are always optional. Recordings stay unlisted until the teaching
        mentor approves publication.
      </Section>

      <Section title="Analytics">
        No tracking, no ad tech. At most, privacy-respecting page counts with no personal data — often none at all.
      </Section>

      <p className="mt-10 border-t border-line pt-5 font-mono text-[12px] text-ink-faint">
        Questions about your data? Email{' '}
        <a href="mailto:privacy@givebackcollective.org" className="text-pine hover:underline">
          privacy@givebackcollective.org
        </a>
        .
      </p>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg">{title}</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{children}</p>
    </section>
  );
}
