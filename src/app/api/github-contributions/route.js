import { cacheLife } from 'next/cache';

const GITHUB_CONTRIBUTIONS_URL = 'https://github.com/users/mdmahadih673/contributions';

async function getGitHubContributions() {
  'use cache';
  cacheLife('hours');

  const response = await fetch(GITHUB_CONTRIBUTIONS_URL, {
    headers: {
      Accept: 'text/html',
      'User-Agent': 'mahadi-portfolio-contributions',
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub returned ${response.status}`);
  }

  const html = await response.text();
  const tooltipCounts = new Map();

  for (const match of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/gi)) {
    const label = match[2].replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').trim();
    const count = label.match(/([\d,]+)\s+contributions?/i);
    tooltipCounts.set(match[1], count ? Number(count[1].replaceAll(',', '')) : 0);
  }

  const days = [];
  for (const match of html.matchAll(/<td\b([^>]*)>/gi)) {
    const attributes = match[1];
    const date = attributes.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/);
    const level = attributes.match(/\bdata-level="([0-4])"/);
    const id = attributes.match(/\bid="([^"]+)"/);
    if (!date || !level || !id) continue;

    days.push({
      date: date[1],
      level: Number(level[1]),
      count: tooltipCounts.get(id[1]) ?? 0,
    });
  }

  if (days.length < 300) {
    throw new Error('GitHub contribution data was incomplete');
  }

  const pageText = html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ');
  const totalMatch = pageText.match(/([\d,]+)\s+contributions in the last year/i);
  const total = totalMatch ? Number(totalMatch[1].replaceAll(',', '')) : days.reduce((sum, day) => sum + day.count, 0);

  return { days, total };
}

export async function GET() {
  try {
    const data = await getGitHubContributions();
    return Response.json(
      { ...data, updatedAt: new Date().toISOString() },
      { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=21600' } },
    );
  } catch (error) {
    console.error('Unable to load GitHub contributions:', error);
    return Response.json(
      { error: 'GitHub contributions are temporarily unavailable.' },
      { status: 502, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
