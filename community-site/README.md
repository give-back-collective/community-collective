# community-site

The GiveBack Collective website — a static **Next.js** front-end over content that
lives in the GitHub repos. Implements the six screens in spec §11. No backend, no
accounts, no database (spec §3, §13): everything is either seed content in
`lib/content.ts` or fetched from the GitHub API **at build time**.

## Screens

| Route | Screen (spec §11) |
|-------|-------------------|
| `/` | Landing — mission, the knowledge ledger, two intake CTAs |
| `/path/[track]` | Learning Path — tracks mirror the curriculum repo |
| `/workshops/[slug]` | Workshop — recording, assets, exercises |
| `/projects/[slug]` | Project — tasks, mentors, live PR activity |
| `/mentors/[handle]` | Mentor Profile — credibility + book office hours |
| `/community` | Community Dashboard — events, discussions, contributors |
| `/code-of-conduct`, `/privacy` | Required governance pages (spec §14) |

## Design

"The Evergreen Ledger." The signature is the **commit-line motif** — every
artifact (workshop, PR, module) renders as a versioned log entry with a short
mono hash and diff-style `+notes +slides` tokens, mirroring the GitHub-native
thesis. Palette: warm paper, deep pine ink, evergreen primary, honey for
recognition. Type: Space Grotesk (display) · IBM Plex Sans (body) · IBM Plex
Mono (the ledger).

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export → ./out
```

## Data at build time

`lib/github.ts` fetches top contributors and recent PRs from the GitHub API
during `next build`. Every call **degrades gracefully** to representative seed
data if the API is unreachable or rate-limited, so the build never fails offline.
Set `GITHUB_TOKEN` to raise the rate limit in CI.

## Deploy

Pushed to GitHub Pages by `.github/workflows/deploy-site.yml` on merge to `main`.
The workflow sets `NEXT_PUBLIC_BASE_PATH=/community-collective` so asset paths
resolve under the project-site subpath. Locally the base path defaults to root.
