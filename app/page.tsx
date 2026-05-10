import React from 'react';
import {
  tracker,
  forecastPhases,
  keyTakeaways,
  newsItem,
  weekTimeline,
  temperatureBand,
  regionalHighlights,
} from '@/lib/data';

function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(' ');
}

function StatCard({
  label,
  value,
  sub,
  tone = 'indigo',
}: {
  label: string;
  value: string;
  sub: string;
  tone?: 'indigo' | 'amber' | 'rose' | 'emerald' | 'slate';
}) {
  const toneMap: Record<string, { ring: string; text: string; bg: string }> = {
    indigo: {
      ring: 'ring-indigo-400/20',
      text: 'text-indigo-200',
      bg: 'bg-indigo-500/10',
    },
    amber: {
      ring: 'ring-amber-500/20',
      text: 'text-amber-200',
      bg: 'bg-amber-500/10',
    },
    rose: {
      ring: 'ring-rose-500/20',
      text: 'text-rose-200',
      bg: 'bg-rose-500/10',
    },
    emerald: {
      ring: 'ring-emerald-500/20',
      text: 'text-emerald-200',
      bg: 'bg-emerald-500/10',
    },
    slate: {
      ring: 'ring-slate-500/20',
      text: 'text-slate-200',
      bg: 'bg-slate-500/10',
    },
  };

  const t = toneMap[tone] ?? toneMap.slate;

  return (
    <div className={cn('group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 shadow-sm', t.ring)}>
      <div className={cn('pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100', t.bg)} />
      <div className="relative">
        <div className="text-xs uppercase tracking-widest text-white/60">{label}</div>
        <div className={cn('mt-2 text-3xl font-semibold', t.text)}>{value}</div>
        <div className="mt-1 text-sm text-white/70">{sub}</div>
      </div>
    </div>
  );
}

function PhaseRow({
  phase,
  index,
  activeIndex,
}: {
  phase: (typeof forecastPhases)[number];
  index: number;
  activeIndex: number;
}) {
  const isActive = index === activeIndex;
  return (
    <div
      className={cn(
        'flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors',
        isActive ? 'ring-1 ring-indigo-400/30 bg-indigo-500/10' : 'hover:bg-white/7'
      )}
      role="group"
      aria-label={`${phase.title}`}
    >
      <div className="pt-1">
        <div
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-xl border text-sm font-semibold',
            isActive
              ? 'border-indigo-300/40 bg-indigo-400/15 text-indigo-100'
              : 'border-white/15 bg-white/5 text-white/70'
          )}
        >
          {index + 1}
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3">
          <div className="truncate text-base font-semibold text-white">{phase.title}</div>
          <div className="shrink-0 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/70">
            {phase.window}
          </div>
        </div>
        <div className="mt-2 text-sm text-white/70">{phase.description}</div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {phase.metrics.map((m) => (
            <div key={m.label} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <div className="text-[11px] uppercase tracking-wider text-white/55">{m.label}</div>
              <div className="mt-0.5 text-sm font-semibold text-white/90">{m.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TimelineBar({
  items,
  activeIndex,
}: {
  items: (typeof weekTimeline)[number][];
  activeIndex: number;
}) {
  return (
    <div className="relative">
      <div className="flex items-center justify-between">
        <div className="text-xs uppercase tracking-widest text-white/60">Weekend → Next week shift</div>
        <div className="text-xs text-white/60">Click not required</div>
      </div>
      <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="grid grid-cols-7 gap-2">
          {items.flat().map((t, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div key={`${t.label}-${idx}`} className="flex flex-col">
                <div
                  className={cn(
                    'flex h-10 items-center justify-center rounded-xl border text-xs font-semibold',
                    isActive
                      ? 'border-indigo-300/60 bg-indigo-400/20 text-indigo-100'
                      : 'border-white/10 bg-white/5 text-white/70'
                  )}
                >
                  {t.label}
                </div>
                <div className="mt-2 px-1">
                  <div className="text-[11px] text-white/60">{t.note}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function RegionCard({
  r,
}: {
  r: (typeof regionalHighlights)[number];
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-white">{r.area}</div>
          <div className="mt-1 text-xs text-white/60">{r.label}</div>
        </div>
        <div className="shrink-0 rounded-xl border border-white/15 bg-white/5 px-3 py-2">
          <div className="text-[11px] uppercase tracking-wider text-white/55">Trend</div>
          <div className="mt-0.5 text-sm font-semibold text-white/90">{r.trend}</div>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between">
          <div className="text-xs uppercase tracking-widest text-white/60">Temperature band</div>
          <div className="text-xs text-white/60">{r.bandRange}</div>
        </div>
        <div className="mt-3">
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-400/80 via-amber-300/70 to-rose-300/70"
              style={{ width: r.bandPct }}
            />
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {r.metrics.map((m) => (
            <div key={m.label} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <div className="text-[11px] uppercase tracking-wider text-white/55">{m.label}</div>
              <div className="mt-0.5 text-sm font-semibold text-white/90">{m.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((it) => (
        <li key={it} className="flex items-start gap-2">
          <span className="mt-1 inline-flex h-2 w-2 shrink-0 rounded-full bg-indigo-300/90" />
          <span className="text-sm text-white/75">{it}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Page() {
  const activePhaseIndex = 0; // weekend warm-up emphasis
  const activeTimelineIndex = 4; // indicates next week shift on the bar

  return (
    <div className="relative">
      <div className="absolute -top-24 left-1/2 -z-10 h-[460px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/25 via-amber-500/10 to-rose-500/15 blur-3xl" />
      <div className="absolute -top-40 left-10 -z-10 h-[420px] w-[420px] rounded-full bg-indigo-400/10 blur-3xl" />
      <div className="absolute -top-40 right-10 -z-10 h-[420px] w-[420px] rounded-full bg-amber-400/10 blur-3xl" />

      <header className="mx-auto max-w-6xl px-4 pt-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-300/90" />
              Tracker archetype: <span className="font-semibold text-white/90">Quantitative / temporal</span>
            </div>
            <h1 className="mt-4 text-pretty text-4xl font-semibold tracking-tight text-white md:text-5xl">
              {newsItem.headline}
            </h1>
            <p className="mt-3 max-w-3xl text-base text-white/75">
              {newsItem.summary}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <a
                href={newsItem.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white/85 transition hover:bg-white/10"
              >
                Source: BBC Weather article
              </a>
              <div className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white/70">
                Updated: <span className="font-semibold text-white/85">{newsItem.updatedLabel}</span>
              </div>
            </div>
          </div>

          <div className="w-full md:max-w-sm">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/60">Event status</div>
                  <div className="mt-2 text-2xl font-semibold text-white">{tracker.statusLabel}</div>
                  <div className="mt-1 text-sm text-white/70">{tracker.statusDetail}</div>
                </div>
                <div className="rounded-2xl border border-white/15 bg-gradient-to-b from-indigo-500/20 to-white/5 p-3">
                  <div className="text-[11px] uppercase tracking-wider text-white/60">Cold spell impact</div>
                  <div className="mt-1 text-xl font-semibold text-white">{tracker.impactIndex}</div>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between">
                  <div className="text-xs uppercase tracking-widest text-white/60">Shift intensity</div>
                  <div className="text-xs text-white/60">{tracker.shiftIntensityLabel}</div>
                </div>
                <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-300/90 via-indigo-400/90 to-rose-300/90"
                    style={{ width: tracker.shiftIntensityPct }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-14 pt-8">
        <section className="grid gap-4 md:grid-cols-3">
          <StatCard
            label="This weekend (warm-up)"
            value={temperatureBand.weekendHigh}
            sub={temperatureBand.weekendHighNote}
            tone="amber"
          />
          <StatCard
            label="Next week (cold spell)"
            value={temperatureBand.nextWeekLow}
            sub={temperatureBand.nextWeekLowNote}
            tone="indigo"
          />
          <StatCard
            label="Day-to-night swing"
            value={temperatureBand.range}
            sub={temperatureBand.rangeNote}
            tone="rose"
          />
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <TimelineBar items={weekTimeline} activeIndex={activeTimelineIndex} />
          </div>
          <div className="lg:col-span-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/60">Quick read</div>
                  <div className="mt-2 text-lg font-semibold text-white">Key takeaways</div>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/5 px-3 py-2">
                  <div className="text-[11px] uppercase tracking-wider text-white/55">Priority</div>
                  <div className="mt-0.5 text-sm font-semibold text-white/90">Weather planning</div>
                </div>
              </div>
              <div className="mt-4">
                <BulletList items={keyTakeaways} />
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-xs uppercase tracking-widest text-white/60">Suggested action</div>
                <div className="mt-2 text-sm text-white/80">
                  Stock up on layers for next week; keep weekend plans flexible for cooler evenings.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-white/60">Temporal phases</div>
              <h2 className="mt-2 text-2xl font-semibold text-white">How conditions evolve</h2>
            </div>
            <div className="text-sm text-white/60">
              Emphasis: <span className="font-semibold text-white/80">{forecastPhases[activePhaseIndex].title}</span>
            </div>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {forecastPhases.map((p, i) => (
              <PhaseRow key={p.title} phase={p} index={i} activeIndex={activePhaseIndex} />
            ))}
          </div>
        </section>

        <section className="mt-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-white/60">Regional highlights</div>
              <h2 className="mt-2 text-2xl font-semibold text-white">Where the shift may be most noticeable</h2>
            </div>
            <div className="text-sm text-white/60">Mode: banded view (illustrative)</div>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {regionalHighlights.map((r) => (
              <RegionCard key={r.area} r={r} />
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest text-white/60">Source attribution</div>
              <div className="mt-2 text-lg font-semibold text-white">BBC Weather coverage</div>
              <div className="mt-1 text-sm text-white/70">Dashboard text is summarized from the provided story context.</div>
            </div>
            <a
              href={newsItem.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-indigo-500/15 px-4 py-3 text-sm font-semibold text-indigo-100 ring-1 ring-indigo-300/30 transition hover:bg-indigo-500/25"
            >
              Open article
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
// works
