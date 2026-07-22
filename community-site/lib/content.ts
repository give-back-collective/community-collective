/**
 * Content layer for the GiveBack Collective site.
 *
 * Per spec §11/§13 the real system of record is GitHub — workshop notes,
 * exercises, and slides are files in the `workshops/` repo. This module is the
 * typed front-end mirror the static site renders. In production the same shapes
 * would be hydrated from repo content at build time; here they carry the pilot
 * cohort (one track, LLM Engineering) so every screen renders real structure.
 */

export const ORG = 'give-back-collective';
export const SITE_REPO = 'community-collective';
export const REPO_URL = `https://github.com/${ORG}/${SITE_REPO}`;
export const DISCORD_URL = 'https://discord.gg/giveback-collective';
export const DISCUSSIONS_URL = `${REPO_URL}/discussions`;
export const YOUTUBE_URL = 'https://youtube.com/@givebackcollective';
export const STUDENT_FORM_URL = 'https://forms.gle/giveback-student';
export const MENTOR_FORM_URL = 'https://forms.gle/giveback-mentor';

export type Level = 'Beginner' | 'Intermediate' | 'Advanced';
export type WorkshopStatus = 'recorded' | 'upcoming' | 'live';

export type Mentor = {
  handle: string;
  name: string;
  role: string;
  company: string;
  verified: boolean;
  expertise: string[];
  bio: string;
  linkedin: string;
  github: string;
  officeHours: { day: string; time: string; slots: number | 'full' }[];
};

export type Workshop = {
  slug: string;
  hash: string; // short "commit" hash — the ledger signature
  title: string;
  date: string; // ISO
  status: WorkshopStatus;
  durationMin: number;
  level: Level;
  mentor: string; // handle
  summary: string;
  assets: { notes: boolean; exercises: boolean; qa: boolean; slides: boolean };
  youtubeId?: string;
  exercises: { title: string; done?: boolean }[];
};

export type Module = {
  slug: string; // workshop slug or 'capstone'
  title: string;
  state: 'done' | 'next' | 'locked' | 'open';
  meta: string;
};

export type Track = {
  slug: string;
  name: string;
  active: boolean;
  blurb: string;
  repoPath: string;
  modules: Module[];
};

export type Project = {
  slug: string;
  hash: string;
  title: string;
  cohort: string;
  tags: string[];
  contributors: number;
  summary: string;
  mentors: string[]; // handles
  tasks: { title: string; label: 'good first issue' | 'help wanted' | 'claimed'; done?: boolean }[];
};

export type EventItem = {
  date: string; // ISO
  title: string;
  kind: 'Workshop' | 'Office hours' | 'Demo day' | 'Career session';
  detail: string;
};

export const mentors: Mentor[] = [
  {
    handle: 'priya-nair',
    name: 'Priya Nair',
    role: 'Staff ML Engineer',
    company: 'Lattice AI',
    verified: true,
    expertise: ['LLMs', 'RAG', 'Evaluation'],
    bio: 'Builds retrieval systems for production LLM apps. Teaches the parts that break in the real world — chunking, evals, and cost.',
    linkedin: 'https://linkedin.com/in/priya-nair',
    github: 'https://github.com/priya-nair',
    officeHours: [
      { day: 'Thu', time: '18:00 UTC', slots: 4 },
      { day: 'Sat', time: '15:00 UTC', slots: 'full' },
    ],
  },
  {
    handle: 'marco-alves',
    name: 'Marco Alves',
    role: 'Senior AI Engineer',
    company: 'Horizon Labs',
    verified: true,
    expertise: ['Agents', 'Tool use', 'Python'],
    bio: 'Works on agent frameworks and tool-calling reliability. Big believer in shipping small and reading the traces.',
    linkedin: 'https://linkedin.com/in/marco-alves',
    github: 'https://github.com/marco-alves',
    officeHours: [{ day: 'Wed', time: '17:00 UTC', slots: 3 }],
  },
  {
    handle: 'sana-khan',
    name: 'Sana Khan',
    role: 'MLOps Lead',
    company: 'Northwind',
    verified: true,
    expertise: ['MLOps', 'Cloud', 'Serving'],
    bio: 'Runs model-serving infrastructure. Cares about the boring things that keep systems up at 3am.',
    linkedin: 'https://linkedin.com/in/sana-khan',
    github: 'https://github.com/sana-khan',
    officeHours: [{ day: 'Tue', time: '16:00 UTC', slots: 4 }],
  },
  {
    handle: 'diego-santos',
    name: 'Diego Santos',
    role: 'Eng Manager, ML Platform',
    company: 'Cobalt',
    verified: true,
    expertise: ['System design', 'Career prep', 'Interviews'],
    bio: 'Hires and coaches ML engineers. Runs the career sessions — resumes, portfolios, and the interview loop, honestly.',
    linkedin: 'https://linkedin.com/in/diego-santos',
    github: 'https://github.com/diego-santos',
    officeHours: [{ day: 'Fri', time: '14:00 UTC', slots: 5 }],
  },
];

export const workshops: Workshop[] = [
  {
    slug: '2026-08-genai-foundations',
    hash: 'a1f9c02',
    title: 'Generative AI foundations: the concepts that actually matter',
    date: '2026-08-08',
    status: 'recorded',
    durationMin: 90,
    level: 'Beginner',
    mentor: 'priya-nair',
    summary:
      'What a language model is really doing, what tokens and context windows cost you, and the vocabulary you need for every session after this one.',
    assets: { notes: true, exercises: true, qa: true, slides: true },
    youtubeId: 'dQw4w9WgXcQ',
    exercises: [
      { title: 'Trace a prompt through tokenization', done: true },
      { title: 'Measure context cost on three prompts' },
      { title: 'Write your first eval question' },
    ],
  },
  {
    slug: '2026-08-prompting-and-evals',
    hash: 'b7d1e44',
    title: 'Prompting and evaluation you can trust',
    date: '2026-08-15',
    status: 'recorded',
    durationMin: 90,
    level: 'Beginner',
    mentor: 'priya-nair',
    summary:
      'Move past prompt folklore. Build a small eval set, measure changes, and stop guessing whether a prompt got better.',
    assets: { notes: true, exercises: true, qa: true, slides: true },
    youtubeId: 'dQw4w9WgXcQ',
    exercises: [
      { title: 'Build a 10-case eval set' },
      { title: 'A/B two prompts against it' },
    ],
  },
  {
    slug: '2026-08-retrieval-rag',
    hash: 'c3a8b90',
    title: 'Retrieval-augmented generation, end to end',
    date: '2026-08-22',
    status: 'upcoming',
    durationMin: 90,
    level: 'Intermediate',
    mentor: 'priya-nair',
    summary:
      'Chunking, embeddings, and the retrieval failures nobody warns you about. You will build a RAG pipeline and then break it on purpose.',
    assets: { notes: false, exercises: true, qa: true, slides: false },
    exercises: [
      { title: 'Index a small corpus' },
      { title: 'Diagnose three retrieval misses' },
    ],
  },
  {
    slug: '2026-09-agents-tool-use',
    hash: 'd5c2f18',
    title: 'Agents and tool use without the hype',
    date: '2026-09-05',
    status: 'upcoming',
    durationMin: 90,
    level: 'Intermediate',
    mentor: 'marco-alves',
    summary:
      'When an agent actually helps and when a plain function call is better. Reliability, traces, and keeping tool use debuggable.',
    assets: { notes: false, exercises: false, qa: true, slides: false },
    exercises: [{ title: 'Give an agent one tool and a trace to read' }],
  },
  {
    slug: '2026-09-serving-and-cost',
    hash: 'e9b7a31',
    title: 'Serving models: latency, cost, and staying up',
    date: '2026-09-12',
    status: 'upcoming',
    durationMin: 90,
    level: 'Intermediate',
    mentor: 'sana-khan',
    summary:
      'The production layer: caching, batching, and the cost math that decides whether your app survives its first real users.',
    assets: { notes: false, exercises: false, qa: true, slides: false },
    exercises: [{ title: 'Estimate cost for 10k daily requests' }],
  },
  {
    slug: '2026-09-system-design',
    hash: 'f2e4d67',
    title: 'System design for LLM applications',
    date: '2026-09-19',
    status: 'upcoming',
    durationMin: 90,
    level: 'Advanced',
    mentor: 'diego-santos',
    summary:
      'Put it together: a full LLM app on a whiteboard, from intake to eval to serving — the same shape interviewers ask about.',
    assets: { notes: false, exercises: false, qa: true, slides: false },
    exercises: [{ title: 'Whiteboard the capstone architecture' }],
  },
  {
    slug: '2026-09-career-session',
    hash: '0c1a9e5',
    title: 'Career session: portfolio, resume, and the interview loop',
    date: '2026-09-26',
    status: 'upcoming',
    durationMin: 90,
    level: 'Beginner',
    mentor: 'diego-santos',
    summary:
      'How applied-AI hiring actually works, what a portfolio needs to show, and how to talk about the work you did in this cohort.',
    assets: { notes: false, exercises: false, qa: true, slides: false },
    exercises: [],
  },
];

export const tracks: Track[] = [
  {
    slug: 'llm-engineering',
    name: 'LLM Engineering',
    active: true,
    blurb: 'The pilot track. Six workshops from foundations to a system-design capstone, depth over breadth.',
    repoPath: 'curriculum/llms/',
    modules: [
      { slug: '2026-08-genai-foundations', title: 'Generative AI foundations', state: 'done', meta: 'Recording · notes · exercises' },
      { slug: '2026-08-prompting-and-evals', title: 'Prompting and evaluation', state: 'done', meta: 'Recording · notes · exercises' },
      { slug: '2026-08-retrieval-rag', title: 'Retrieval-augmented generation', state: 'next', meta: 'Next up · live Aug 22' },
      { slug: '2026-09-agents-tool-use', title: 'Agents and tool use', state: 'locked', meta: 'Unlocks after the previous module' },
      { slug: '2026-09-serving-and-cost', title: 'Serving: latency and cost', state: 'locked', meta: 'Unlocks after the previous module' },
      { slug: '2026-09-system-design', title: 'System design for LLM apps', state: 'locked', meta: 'Unlocks after the previous module' },
      { slug: 'capstone', title: 'Capstone project', state: 'locked', meta: 'Unlocks at 70% of modules' },
    ],
  },
  { slug: 'foundations', name: 'Foundations', active: false, blurb: 'Planned for cohort 2.', repoPath: 'curriculum/foundations/', modules: [] },
  { slug: 'agents', name: 'Agents', active: false, blurb: 'Planned for cohort 2.', repoPath: 'curriculum/agents/', modules: [] },
  { slug: 'cloud-mlops', name: 'Cloud & MLOps', active: false, blurb: 'Planned for a later cohort.', repoPath: 'curriculum/cloud/', modules: [] },
  { slug: 'system-design', name: 'System Design', active: false, blurb: 'Planned for a later cohort.', repoPath: 'curriculum/system-design/', modules: [] },
  { slug: 'career-guides', name: 'Career Guides', active: false, blurb: 'Living career guidance for the track.', repoPath: 'curriculum/career-guides/', modules: [] },
];

export const projects: Project[] = [
  {
    slug: 'rag-study-buddy',
    hash: '4b8e1a2',
    title: 'RAG study buddy',
    cohort: 'cohort 2026-A',
    tags: ['RAG', 'Python'],
    contributors: 6,
    summary:
      'A retrieval assistant over the cohort’s own workshop notes. The project everyone contributes to while learning the RAG workshop.',
    mentors: ['priya-nair', 'sana-khan'],
    tasks: [
      { title: 'Add a chunking strategy for markdown notes', label: 'good first issue' },
      { title: 'Write eval cases for retrieval quality', label: 'help wanted' },
      { title: 'Wire up the citation formatter', label: 'claimed', done: true },
    ],
  },
  {
    slug: 'agent-triage-bot',
    hash: '7d2c934',
    title: 'Agent triage bot',
    cohort: 'cohort 2026-A',
    tags: ['Agents', 'Python'],
    contributors: 4,
    summary:
      'A single-tool agent that labels incoming issues on the community repos. Built to stay small and debuggable.',
    mentors: ['marco-alves'],
    tasks: [
      { title: 'Add a dry-run mode with trace output', label: 'good first issue' },
      { title: 'Handle the rate-limit backoff path', label: 'help wanted' },
    ],
  },
];

export const events: EventItem[] = [
  { date: '2026-08-22', title: 'Retrieval-augmented generation', kind: 'Workshop', detail: 'Live on Zoom · Priya Nair' },
  { date: '2026-08-26', title: 'Office hours', kind: 'Office hours', detail: 'Marco Alves · agents & tool use' },
  { date: '2026-09-26', title: 'Career session', kind: 'Career session', detail: 'Diego Santos · portfolio & interviews' },
  { date: '2026-10-03', title: 'Demo day', kind: 'Demo day', detail: 'cohort 2026-A · projects showcase' },
];

// Cohort figures shown as small mono stats. Real PR/contributor numbers come
// from the GitHub API at build time (see lib/github.ts); these frame the pilot.
export const cohortStats = {
  cohort: '2026-A',
  workshops: 6,
  mentors: 4,
  students: 22,
  track: 'LLM Engineering',
};

export const discussions = [
  { author: 'aditi-r', title: 'How are you all structuring your eval sets?', replies: 12 },
  { author: 'tom-w', title: 'Chunk size for markdown — what worked for you?', replies: 7 },
  { author: 'lena-k', title: 'Office-hours recap: agent traces', replies: 5 },
];

export function mentorByHandle(handle: string): Mentor | undefined {
  return mentors.find((m) => m.handle === handle);
}
export function workshopBySlug(slug: string): Workshop | undefined {
  return workshops.find((w) => w.slug === slug);
}
export function workshopsByMentor(handle: string): Workshop[] {
  return workshops.filter((w) => w.mentor === handle);
}
