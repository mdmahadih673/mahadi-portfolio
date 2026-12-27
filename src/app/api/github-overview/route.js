import { cacheLife } from 'next/cache';

const USERNAME = 'mdmahadih673';
const PROFILE_URL = `https://github.com/${USERNAME}`;
const STREAK_STATS_URL = `https://streak-stats.demolab.com/?user=${USERNAME}&hide_border=true&background=0A101F&stroke=22D3EE&ring=A78BFA&fire=10B981&currStreakLabel=22D3EE&sideLabels=94A3B8&currStreakNum=F8FAFC&sideNums=F8FAFC&dates=64748B&titleColor=22D3EE&card_width=1180`;
const requestHeaders = { 'User-Agent': 'Mozilla/5.0 (compatible; mahadi-portfolio/1.0)' };

async function getText(url, accept = 'text/html') {
  const response = await fetch(url, { headers: { ...requestHeaders, Accept: accept } });
  if (!response.ok) throw new Error(`GitHub returned ${response.status} for ${url}`);
  return response.text();
}

function parseRepositories(html) {
  const repositories = [];
  const matches = [...html.matchAll(/<a\b[^>]*href="\/[\w.-]+\/([^"/]+)"[^>]*itemprop="name codeRepository"[^>]*>([\s\S]*?)<\/a>/gi)];

  for (let index = 0; index < matches.length; index += 1) {
    const match = matches[index];
    const start = match.index;
    const section = html.slice(start, matches[index + 1]?.index ?? start + 4000);
    const language = section.match(/itemprop="programmingLanguage">\s*([^<]+)\s*</i)?.[1]?.trim();
    const starSection = section.match(/aria-label="star"[\s\S]{0,900}?<\/svg>\s*([\d,.kKmM]+)/i)?.[1] ?? '0';
    const stars = Number(starSection.replaceAll(',', '').replace(/[kKmM]/g, (unit) => unit.toLowerCase() === 'k' ? '000' : '000000')) || 0;
    repositories.push({ name: match[1], language, stars });
  }
  return repositories;
}

function parseActivity(feed) {
  return [...feed.matchAll(/<entry>([\s\S]*?)<\/entry>/gi)].flatMap(([_, entry]) => {
    const title = entry.match(/<title(?:\s+[^>]*)?>([\s\S]*?)<\/title>/i)?.[1]
      ?.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').trim();
    const date = entry.match(/<published>([^<]+)<\/published>/i)?.[1];
    const href = entry.match(/<link\b[^>]*rel="alternate"[^>]*href="([^"]+)"/i)?.[1];
    if (!title || !date) return [];

    const pushed = title.match(new RegExp(`^${USERNAME} pushed (.+)$`, 'i'));
    const created = title.match(new RegExp(`^${USERNAME} created repository (.+)$`, 'i'));
    const repo = pushed?.[1] ?? created?.[1];
    if (!repo) return [];
    return [{ type: pushed ? 'push' : 'created', repo, date, url: href ?? `https://github.com/${USERNAME}/${repo}` }];
  }).sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, 8);
}

async function getGitHubOverview() {
  'use cache';
  cacheLife('hours');

  const profileHtml = await getText(PROFILE_URL);
  const repoCount = Number(profileHtml.match(/data-tab-item="repositories"[\s\S]*?<span title="(\d+)"[^>]*class="Counter"/i)?.[1]);
  if (!Number.isFinite(repoCount)) throw new Error('GitHub repository count was not found');

  const pageCount = Math.ceil(repoCount / 30);
  const [repoPages, activityFeed, streakStatsSvg] = await Promise.all([
    Promise.all(Array.from({ length: pageCount }, (_, index) =>
      getText(`${PROFILE_URL}?tab=repositories&page=${index + 1}`),
    )),
    getText(`${PROFILE_URL}.atom`, 'application/atom+xml'),
    getText(STREAK_STATS_URL, 'image/svg+xml'),
  ]);
  const longestStreak = Number(streakStatsSvg.match(/Longest Streak big number[\s\S]*?<text\b[^>]*>\s*(\d+)\s*<\/text>/i)?.[1]);
  const repos = repoPages.flatMap(parseRepositories);
  const languageCounts = new Map();
  for (const repo of repos) {
    if (repo.language) languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1);
  }

  return {
    publicRepos: repoCount,
    stars: repos.reduce((sum, repo) => sum + repo.stars, 0),
    longestStreak: Number.isFinite(longestStreak) ? longestStreak : null,
    languages: [...languageCounts.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6),
    activity: parseActivity(activityFeed),
  };
}

export async function GET() {
  try {
    const data = await getGitHubOverview();
    return Response.json(
      { ...data, updatedAt: new Date().toISOString() },
      { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=21600' } },
    );
  } catch (error) {
    console.error('Unable to load GitHub overview:', error);
    return Response.json(
      { error: 'GitHub overview is temporarily unavailable.' },
      { status: 502, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
