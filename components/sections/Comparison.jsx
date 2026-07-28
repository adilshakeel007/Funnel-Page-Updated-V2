import Section, { SectionHeader } from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import { Icon } from '@/components/icons/Icons';
import { comparison } from '@/lib/content';

function Mark({ ok }) {
  return ok ? (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-400/14 text-emerald-300 ring-1 ring-emerald-400/22">
      <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
    </span>
  ) : (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-300/70 ring-1 ring-red-400/18">
      <Icon name="x" className="h-3 w-3" strokeWidth={2.4} />
    </span>
  );
}

export default function Comparison() {
  return (
    <Section id="different" className="border-t border-white/6">
      <div className="container-page">
        <SectionHeader eyebrow={comparison.eyebrow} title={comparison.headline} sub={comparison.sub} />

        {/* ---- Table (desktop) ---- */}
        <Reveal delay={80}>
          <div className="mt-14 hidden overflow-hidden rounded-3xl border border-white/8 lg:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Feature comparison between a traditional marketing agency and {comparison.colB}
              </caption>
              <thead>
                <tr className="bg-white/[0.02]">
                  <th scope="col" className="w-[26%] px-6 py-5 text-[0.72rem] font-semibold tracking-[0.14em] text-white/40 uppercase">
                    What you get
                  </th>
                  <th scope="col" className="w-[37%] border-l border-white/8 px-6 py-5">
                    <span className="block text-[0.95rem] font-semibold text-white/55">
                      {comparison.colA}
                    </span>
                    <span className="mt-0.5 block text-[0.72rem] text-white/30">
                      Launch ads · send leads · done
                    </span>
                  </th>
                  <th
                    scope="col"
                    className="w-[37%] border-l border-brand-400/20 bg-gradient-to-b from-brand-600/14 to-transparent px-6 py-5"
                  >
                    <span className="block text-[0.95rem] font-semibold text-white">
                      {comparison.colB}
                    </span>
                    <span className="mt-0.5 block text-[0.72rem] text-brand-300/80">
                      Owned end to end, through the held appointment
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.rows.map((row) => (
                  <tr
                    key={row.label}
                    className="border-t border-white/6 transition-colors duration-200 hover:bg-white/[0.018]"
                  >
                    <th
                      scope="row"
                      className="px-6 py-4 text-[0.9rem] font-medium text-white/70"
                    >
                      {row.label}
                    </th>
                    <td className="border-l border-white/8 px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Mark ok={row.a} />
                        <span className="text-[0.86rem] text-white/40">{row.aNote}</span>
                      </div>
                    </td>
                    <td className="border-l border-brand-400/20 bg-brand-600/[0.045] px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Mark ok={row.b} />
                        <span className="text-[0.86rem] text-white/70">{row.bNote}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* ---- Stacked cards (mobile / tablet) ---- */}
        <div className="mt-12 grid gap-4 lg:hidden">
          <Reveal>
            <div className="rounded-3xl border border-white/8 bg-white/[0.015] p-6">
              <h3 className="text-[1.05rem] font-semibold text-white/55">{comparison.colA}</h3>
              <p className="mt-1 text-[0.78rem] text-white/30">Launch ads · send leads · done</p>
              <ul className="mt-5 space-y-3">
                {comparison.rows.map((row) => (
                  <li key={row.label} className="flex items-start gap-3">
                    <Mark ok={row.a} />
                    <span className="min-w-0">
                      <span className="block text-[0.88rem] font-medium text-white/65">
                        {row.label}
                      </span>
                      <span className="mt-0.5 block text-[0.8rem] text-white/35">{row.aNote}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="rounded-3xl border border-brand-400/22 bg-gradient-to-b from-brand-600/12 to-transparent p-6">
              <h3 className="text-[1.05rem] font-semibold text-white">{comparison.colB}</h3>
              <p className="mt-1 text-[0.78rem] text-brand-300/80">
                Owned end to end, through the held appointment
              </p>
              <ul className="mt-5 space-y-3">
                {comparison.rows.map((row) => (
                  <li key={row.label} className="flex items-start gap-3">
                    <Mark ok={row.b} />
                    <span className="min-w-0">
                      <span className="block text-[0.88rem] font-medium text-white/85">
                        {row.label}
                      </span>
                      <span className="mt-0.5 block text-[0.8rem] text-white/50">{row.bNote}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* ---- Four pillars ---- */}
        <ul className="mt-16 grid gap-4 sm:mt-20 sm:grid-cols-2">
          {comparison.pillars.map((pillar, i) => (
            <Reveal as="li" key={pillar.n} delay={(i % 2) * 80}>
              <div className="glass card-spot h-full rounded-3xl p-7 sm:p-8">
                <span className="font-display text-[0.8rem] font-bold tracking-[0.2em] text-brand-400/60">
                  {pillar.n}
                </span>
                <h3 className="mt-3 font-display text-[1.25rem] leading-tight font-semibold text-white sm:text-[1.4rem]">
                  {pillar.title}
                </h3>
                <p className="mt-3.5 text-[0.9rem] leading-relaxed text-white/50">{pillar.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
