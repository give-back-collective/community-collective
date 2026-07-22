/**
 * Build-time GitHub data (spec §11: "dynamic-looking data is fetched from the
 * GitHub API at build time"). This runs during `next build`, never in the
 * browser — the static export bakes the results into HTML.
 *
 * Every call degrades gracefully: if the API is unreachable, rate-limited, or
 * unauthenticated, we fall back to representative seed data so the build always
 * succeeds. An optional GITHUB_TOKEN raises the rate limit in CI.
 */
import { ORG, SITE_REPO } from './content';

export type Contributor = { login: string; contributions: number; avatarInitials: string };
export type PullActivity = { author: string; title: string; state: 'merged' | 'in review' | 'open'; when: string };

const TOKEN = process.env.GITHUB_TOKEN;
const headers: HeadersInit = {
  Accept: 'application/vnd.github+json',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

function initials(login: string): string {
  const parts = login.replace(/[-_]/g, ' ').trim().split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? parts[0]?.[1] ?? '')).toUpperCase();
}

async function getJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { headers });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

const FALLBACK_CONTRIBUTORS: Contributor[] = [
  { login: 'aditi-r', contributions: 14, avatarInitials: 'AR' },
  { login: 'tom-w', contributions: 11, avatarInitials: 'TW' },
  { login: 'lena-k', contributions: 9, avatarInitials: 'LK' },
  { login: 'sam-o', contributions: 7, avatarInitials: 'SO' },
  { login: 'ravi-p', contributions: 5, avatarInitials: 'RP' },
];

const FALLBACK_PRS: PullActivity[] = [
  { author: 'aditi-r', title: 'Add markdown chunking strategy', state: 'merged', when: '2d ago' },
  { author: 'tom-w', title: 'Retrieval eval cases for study buddy', state: 'in review', when: '3d ago' },
  { author: 'lena-k', title: 'Fix citation formatter edge case', state: 'open', when: '5d ago' },
];

export async function getTopContributors(limit = 5): Promise<Contributor[]> {
  const data = await getJson<{ login: string; contributions: number }[]>(
    `https://api.github.com/repos/${ORG}/${SITE_REPO}/contributors?per_page=${limit}`,
  );
  if (!data || !Array.isArray(data) || data.length === 0) return FALLBACK_CONTRIBUTORS.slice(0, limit);
  return data.slice(0, limit).map((c) => ({
    login: c.login,
    contributions: c.contributions,
    avatarInitials: initials(c.login),
  }));
}

export async function getRecentPRs(limit = 3): Promise<PullActivity[]> {
  const data = await getJson<
    { user: { login: string }; title: string; merged_at: string | null; draft: boolean; updated_at: string }[]
  >(`https://api.github.com/repos/${ORG}/${SITE_REPO}/pulls?state=all&sort=updated&direction=desc&per_page=${limit}`);
  if (!data || !Array.isArray(data) || data.length === 0) return FALLBACK_PRS.slice(0, limit);
  return data.slice(0, limit).map((p) => ({
    author: p.user?.login ?? 'contributor',
    title: p.title,
    state: p.merged_at ? 'merged' : p.draft ? 'open' : 'in review',
    when: relativeTime(p.updated_at),
  }));
}

function relativeTime(iso: string): string {
  const then = new Date(iso).getTime();
  const days = Math.max(0, Math.round((Date.now() - then) / 86_400_000));
  if (days === 0) return 'today';
  if (days === 1) return '1d ago';
  return `${days}d ago`;
}
