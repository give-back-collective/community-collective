import Link from 'next/link';
import { REPO_URL } from '@/lib/content';

export const metadata = { title: 'Code of Conduct' };

export default function CodeOfConductPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 py-14">
      <Link href="/" className="ledger text-ink-soft hover:text-pine">
        ← home
      </Link>
      <div className="eyebrow mt-6">governance · spec §14.1</div>
      <h1 className="mt-2 text-3xl">Code of Conduct</h1>
      <p className="mt-4 text-[15.5px] text-ink-soft">
        We adopt the{' '}
        <a href="https://www.contributor-covenant.org/version/2/1/code_of_conduct/" className="text-pine underline" target="_blank" rel="noopener noreferrer">
          Contributor Covenant 2.1
        </a>{' '}
        org-wide. It applies everywhere the community meets — GitHub, Discord, and live sessions.
      </p>

      <Section title="Our pledge">
        We are here to give back and to learn. Be respectful, be curious, help each other. We welcome participants of
        every background and experience level, and we do not tolerate harassment in any form.
      </Section>

      <Section title="Expected behavior">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Assume good faith and offer constructive, specific feedback.</li>
          <li>Credit others’ work; knowledge here is shared, not owned.</li>
          <li>Keep sessions and threads on-topic and welcoming to beginners.</li>
        </ul>
      </Section>

      <Section title="Unacceptable behavior">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Harassment, discrimination, or demeaning language of any kind.</li>
          <li>Recruiting, soliciting, or selling to students. Mentors agree to this at onboarding.</li>
          <li>Sharing others’ private information without consent.</li>
        </ul>
      </Section>

      <Section title="Reporting & enforcement">
        Report concerns privately to the Program Lead at{' '}
        <a href="mailto:conduct@givebackcollective.org" className="text-pine underline">
          conduct@givebackcollective.org
        </a>
        . All reports are handled confidentially and logged privately. Enforcement is graduated — a warning, then
        temporary removal, then a permanent ban — applied at the maintainers’ discretion to keep the community safe.
      </Section>

      <p className="mt-10 border-t border-line pt-5 font-mono text-[12px] text-ink-faint">
        The canonical version lives in the{' '}
        <a href={`${REPO_URL}/blob/main/CODE_OF_CONDUCT.md`} className="text-pine hover:underline" target="_blank" rel="noopener noreferrer">
          org repo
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
      <div className="mt-2 text-[15px] leading-relaxed text-ink-soft">{children}</div>
    </section>
  );
}
