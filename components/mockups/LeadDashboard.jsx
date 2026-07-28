'use client';

import Counter from '@/components/ui/Counter';
import { Icon } from '@/components/icons/Icons';
import { dashboard } from '@/lib/content';

const toneStyles = {
  booked: 'bg-emerald-400/12 text-emerald-300 ring-emerald-400/25',
  qualified: 'bg-brand-500/15 text-brand-300 ring-brand-400/25',
  texted: 'bg-amber-400/12 text-amber-300 ring-amber-400/25',
  nurture: 'bg-white/8 text-white/60 ring-white/12',
};

function StatTile({ stat, index }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.025] p-3.5 transition-colors duration-300 hover:border-white/16 hover:bg-white/[0.05] sm:p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[0.62rem] font-medium tracking-[0.1em] text-white/45 uppercase sm:text-[0.68rem]">
          {stat.label}
        </p>
        <span
          className={`mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full ${
            stat.tone === 'up' ? 'bg-emerald-400' : 'bg-brand-400'
          }`}
        />
      </div>

      <p className="mt-2.5 font-display text-[1.6rem] leading-none font-semibold tracking-tight text-white tabular-nums sm:text-[2rem]">
        <Counter
          value={stat.value}
          prefix={stat.prefix}
          suffix={stat.suffix}
          duration={1200 + index * 180}
        />
      </p>

      <p className="mt-1.5 text-[0.65rem] text-white/40 sm:text-[0.72rem]">{stat.delta}</p>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
    </div>
  );
}

export default function LeadDashboard() {
  const max = Math.max(...dashboard.chart);

  return (
    <div className="relative">
      {/* Ambient glow behind the panel */}
      <div
        aria-hidden="true"
        className="absolute -inset-x-10 -top-16 -bottom-10 -z-10 rounded-[3rem] bg-[radial-gradient(60%_50%_at_50%_20%,rgba(47,107,255,0.42),transparent_70%)] blur-2xl"
      />

      <div className="glass shadow-lift relative rounded-[1.5rem] p-2 sm:rounded-[1.85rem] sm:p-2.5">
        <div className="relative overflow-hidden rounded-[1.15rem] bg-gradient-to-b from-navy-900/95 to-ink/95 sm:rounded-[1.4rem]">
          {/* ---- Window chrome ---- */}
          <div className="flex items-center justify-between gap-3 border-b border-white/6 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2.5">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
              </span>
              <p className="hidden text-xs font-medium text-white/55 sm:block">{dashboard.window}</p>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-1.5 rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 text-[0.65rem] text-white/50 sm:inline-flex">
                <Icon name="home" className="h-3 w-3" />
                {dashboard.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/8 px-2.5 py-1 text-[0.65rem] font-medium text-emerald-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="pulse-dot relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 text-emerald-400" />
                </span>
                Live
              </span>
            </div>
          </div>

          {/* ---- Stat tiles ---- */}
          <div className="grid grid-cols-2 gap-2.5 p-3.5 sm:gap-3 sm:p-5 lg:grid-cols-4">
            {dashboard.stats.map((stat, i) => (
              <StatTile key={stat.key} stat={stat} index={i} />
            ))}
          </div>

          <div className="grid gap-3 px-3.5 pb-3.5 sm:gap-4 sm:px-5 sm:pb-5 lg:grid-cols-5">
            {/* ---- Chart ---- */}
            <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4 lg:col-span-3">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-[0.7rem] font-medium tracking-[0.09em] text-white/50 uppercase">
                  Seller leads
                </p>
                <p className="text-[0.68rem] text-white/35">Last 12 weeks</p>
              </div>

              <div className="mt-4 flex h-24 items-end gap-[3px] sm:h-28 sm:gap-1.5">
                {dashboard.chart.map((v, i) => (
                  <div
                    key={i}
                    className="bar-grow flex-1 rounded-t-[3px] bg-gradient-to-t from-brand-600/35 to-brand-400 sm:rounded-t-md"
                    style={{
                      height: `${(v / max) * 100}%`,
                      animationDelay: `${i * 55}ms`,
                      opacity: 0.45 + (i / dashboard.chart.length) * 0.55,
                    }}
                  />
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/6 pt-3">
                <span className="text-[0.68rem] text-white/40">Week 1</span>
                <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-medium text-emerald-300">
                  <Icon name="trend" className="h-3.5 w-3.5" />
                  +159% since launch
                </span>
                <span className="text-[0.68rem] text-white/40">Week 12</span>
              </div>
            </div>

            {/* ---- Follow-up status ---- */}
            <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4 lg:col-span-2">
              <p className="text-[0.7rem] font-medium tracking-[0.09em] text-white/50 uppercase">
                {dashboard.followUp.title}
              </p>

              <div className="mt-4 space-y-3.5">
                {dashboard.followUp.rows.map((row) => (
                  <div key={row.label}>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[0.72rem] text-white/60">{row.label}</span>
                      <span className="font-display text-[0.8rem] font-semibold text-white tabular-nums">
                        {row.display}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/8">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-300 transition-[width] duration-1000 ease-out"
                        style={{ width: `${row.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-xl border border-brand-400/18 bg-brand-500/8 px-3 py-2.5">
                <Icon name="bolt" className="h-4 w-4 shrink-0 text-brand-300" />
                <p className="text-[0.7rem] leading-snug text-white/70">
                  Every lead texted in <span className="font-semibold text-white">under 60s</span>,
                  24/7
                </p>
              </div>
            </div>
          </div>

          {/* ---- Live lead feed ---- */}
          <div className="border-t border-white/6 px-3.5 py-3.5 sm:px-5 sm:py-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[0.7rem] font-medium tracking-[0.09em] text-white/50 uppercase">
                Incoming leads
              </p>
              <p className="text-[0.68rem] text-white/35">Auto-qualified</p>
            </div>

            <ul className="space-y-1.5">
              {dashboard.feed.map((lead) => (
                <li
                  key={lead.name}
                  className="flex items-center gap-3 rounded-xl border border-white/6 bg-white/[0.02] px-3 py-2.5 transition-colors duration-300 hover:border-white/12 hover:bg-white/[0.045]"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500/25 to-brand-600/10 text-[0.62rem] font-semibold text-brand-200">
                    {lead.name.split(' ')[1]?.[0] ?? lead.name[0]}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[0.78rem] font-medium text-white/85">{lead.name}</p>
                    <p className="truncate text-[0.68rem] text-white/40">{lead.area}</p>
                  </div>

                  <span className="hidden text-[0.66rem] text-white/35 tabular-nums sm:block">
                    {lead.meta}
                  </span>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[0.62rem] font-semibold ring-1 ring-inset ${toneStyles[lead.tone]}`}
                  >
                    {lead.status}
                  </span>

                  <span className="hidden w-10 shrink-0 text-right text-[0.64rem] text-white/30 tabular-nums md:block">
                    {lead.t}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ---- Floating micro-cards ---- */}
      <div className="animate-float-slow glass absolute -top-4 -right-2 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] sm:-right-6 lg:flex">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-400/12 text-emerald-300">
          <Icon name="calendar" className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[0.7rem] font-semibold text-white">Appointment held</p>
          <p className="text-[0.64rem] text-white/45">Owner · 3BR listing</p>
        </div>
      </div>

      <div
        className="animate-float-slow glass absolute -bottom-5 -left-2 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] sm:-left-6 lg:flex"
        style={{ animationDelay: '1.8s' }}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300">
          <Icon name="timer" className="h-4 w-4" />
        </span>
        <div>
          <p className="font-display text-[0.9rem] font-semibold text-white tabular-nums">00:00:41</p>
          <p className="text-[0.64rem] text-white/45">Median first response</p>
        </div>
      </div>

      <p className="mt-4 text-center text-[0.68rem] text-white/25">
        Illustrative dashboard. Real client reporting is published from month one.
      </p>
    </div>
  );
}
