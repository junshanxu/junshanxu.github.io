import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const REPO = 'makecindy/cindy';
const AUTHOR = 'junshanxu';
const FRESH_MS = 15_000;

const execFileAsync = promisify(execFile);

type Metrics = { stars: number | null; commits: number | null };

let cached: { value: Metrics; expiresAt: number } | null = null;
let tokenCache: string | undefined;

const githubToken = async () => {
  const fromEnv = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (fromEnv) return fromEnv;
  if (tokenCache) return tokenCache;
  if (process.env.VERCEL) return undefined;
  try {
    const { stdout } = await execFileAsync('gh', ['auth', 'token'], { timeout: 4000 });
    const token = stdout.trim();
    if (token) tokenCache = token;
    return token || undefined;
  } catch {
    return undefined;
  }
};

const readJson = async (response: Response | null) => {
  if (!response?.ok) return null;
  try {
    return await response.json();
  } catch {
    return null;
  }
};

const loadMetrics = async (): Promise<Metrics> => {
  const token = await githubToken();
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'xj3-resume',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const [repoResponse, commitResponse] = await Promise.all([
    fetch(`https://api.github.com/repos/${REPO}`, { headers, cache: 'no-store' }).catch(() => null),
    fetch(
      `https://api.github.com/search/commits?q=${encodeURIComponent(`repo:${REPO} author:${AUTHOR}`)}&per_page=1`,
      { headers, cache: 'no-store' },
    ).catch(() => null),
  ]);
  const repo = await readJson(repoResponse);
  const commitsBody = await readJson(commitResponse);
  let stars = typeof repo?.stargazers_count === 'number' ? repo.stargazers_count : null;
  const commits = typeof commitsBody?.total_count === 'number' ? commitsBody.total_count : null;

  if (stars === null) {
    const fallback = await readJson(
      await fetch(`https://ungh.cc/repos/${REPO}`, { cache: 'no-store' }).catch(() => null),
    );
    if (typeof fallback?.repo?.stars === 'number') stars = fallback.repo.stars;
  }

  return { stars, commits };
};

export async function GET() {
  const now = Date.now();
  if (!cached || cached.expiresAt <= now) {
    const value = await loadMetrics();
    cached = {
      value: {
        stars: value.stars ?? cached?.value.stars ?? null,
        commits: value.commits ?? cached?.value.commits ?? null,
      },
      expiresAt: now + FRESH_MS,
    };
  }

  return Response.json(cached.value, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
