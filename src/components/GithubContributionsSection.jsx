'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './Icons';

const LEVEL_COLORS = ['#171717', '#4D100D', '#78130E', '#B31B12', '#F04438'];

function makeCalendar(days) {
  if (!days?.length) return { weeks: [], months: [] };

  const firstDay = new Date(`${days[0].date}T00:00:00Z`);
  const weeks = [];
  const monthPositions = new Map();

  for (const day of days) {
    const date = new Date(`${day.date}T00:00:00Z`);
    const offset = Math.round((date - firstDay) / 86_400_000);
    const weekIndex = Math.floor(offset / 7);
    const weekday = date.getUTCDay();
    weeks[weekIndex] ??= Array(7).fill(null);
    weeks[weekIndex][weekday] = day;

    const monthKey = `${date.getUTCFullYear()}-${date.getUTCMonth()}`;
    if (!monthPositions.has(monthKey)) {
      monthPositions.set(monthKey, {
        label: date.toLocaleString('en', { month: 'short', timeZone: 'UTC' }),
        weekIndex,
      });
    }
  }

  return { weeks, months: [...monthPositions.values()] };
}

export default function GithubContributionsSection() {
  const [data, setData] = useState(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/github-contributions', { signal: controller.signal, cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error('Contribution request failed');
        return response.json();
      })
      .then(setData)
      .catch((error) => {
        if (error.name !== 'AbortError') setHasError(true);
      });

    return () => controller.abort();
  }, []);

  const calendar = useMemo(() => makeCalendar(data?.days), [data?.days]);

  return (
    <section
      id="contributions"
      className="w-full border-t border-[#1F1F1F] bg-black px-6 py-24 text-[#FFFBD4] md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div data-enter="left" className="mb-12 flex items-center justify-between border-b border-[#262626] pb-6">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#A90E02]" />
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#A90E02]">
              [ 05 / GITHUB ]
            </span>
          </div>
          <span className="font-mono-code text-xs uppercase tracking-widest text-[#A8A8A8]">
            LIVE CONTRIBUTIONS
          </span>
        </div>

        <div data-enter="mask" className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 font-mono-code text-xs uppercase tracking-widest text-[#A8A8A8]">
              {'// A YEAR OF BUILDING IN PUBLIC'}
            </p>
            <h2 className="font-display text-5xl uppercase leading-none tracking-tight text-[#FFFBD4] sm:text-6xl md:text-7xl">
              CONTRIBUTION <span className="text-[#A90E02]">LOG.</span>
            </h2>
          </div>
          <Link
            href="https://github.com/mdmahadih673"
            target="_blank"
            rel="noopener noreferrer"
            className="snake-hover snake-hover-fast inline-flex w-fit items-center gap-2 border border-[#333] px-4 py-3 font-mono-code text-xs uppercase tracking-wider text-[#FFFBD4] transition-colors hover:border-[#A90E02] hover:text-[#A90E02]"
          >
            <GithubIcon className="h-4 w-4" /> GitHub profile <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div data-enter="scale" className="border border-[#292929] bg-[#080A0D] p-5 sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="font-editorial text-sm text-[#D5D7DA] sm:text-base" aria-live="polite">
              {data ? <><strong className="font-semibold text-[#FFFBD4]">{data.total.toLocaleString()}</strong> contributions in the last year</> : 'Loading live GitHub activity…'}
            </p>
            <span className="inline-flex items-center gap-2 font-mono-code text-[10px] uppercase tracking-wider text-[#A8A8A8]">
              <span className={`h-2 w-2 rounded-full ${data ? 'bg-[#3FB950]' : hasError ? 'bg-[#A90E02]' : 'animate-pulse bg-[#777]'}`} />
              {data ? 'Live from GitHub' : hasError ? 'Temporarily unavailable' : 'Connecting'}
            </span>
          </div>

          {data ? (
            <div className="overflow-x-auto pb-2" role="region" aria-label="GitHub contributions calendar" tabIndex={0}>
              <div className="w-max">
                <div className="relative mb-2 h-4 text-[10px] text-[#A8A8A8]" style={{ width: `${calendar.weeks.length * 15}px` }}>
                  {calendar.months.map((month) => (
                    <span key={`${month.label}-${month.weekIndex}`} className="absolute top-0" style={{ left: `${month.weekIndex * 15}px` }}>
                      {month.label}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2.5">
                  <div className="grid grid-rows-7 gap-[3px] pr-1 text-[9px] leading-[11px] text-[#8B949E]">
                    <span>Sun</span><span /> <span>Tue</span><span /> <span>Thu</span><span /> <span>Sat</span>
                  </div>
                  <div className="flex gap-[3px]" role="img" aria-label={`${data.total.toLocaleString()} GitHub contributions over the last year`}>
                    {calendar.weeks.map((week, weekIndex) => (
                      <div key={`week-${weekIndex}`} className="flex flex-col gap-[3px]">
                        {week.map((day, dayIndex) => (
                          <span
                            key={day?.date ?? `empty-${weekIndex}-${dayIndex}`}
                            title={day ? `${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}` : ''}
                            className="h-[11px] w-[11px] rounded-[2px]"
                            style={{ backgroundColor: day ? LEVEL_COLORS[day.level] : 'transparent' }}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : hasError ? (
            <p className="py-10 font-editorial text-sm text-[#A8A8A8]">
              GitHub activity couldn&apos;t load right now. Visit the{' '}
              <Link href="https://github.com/mdmahadih673" target="_blank" rel="noopener noreferrer" className="text-[#FFFBD4] underline decoration-[#A90E02] underline-offset-4">
                live GitHub profile
              </Link>{' '}to view the current chart.
            </p>
          ) : (
            <div className="h-[118px] animate-pulse bg-[#0D1117]" aria-hidden="true" />
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#20252B] pt-4">
            <span className="font-editorial text-[11px] text-[#8B949E]">Updates from GitHub about once an hour</span>
            <div className="flex items-center gap-1.5 font-editorial text-[10px] text-[#8B949E]" aria-label="Contribution levels: less to more">
              <span className="mr-1">Less</span>
              {LEVEL_COLORS.map((color) => <span key={color} className="h-[11px] w-[11px] rounded-[2px]" style={{ backgroundColor: color }} />)}
              <span className="ml-1">More</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
