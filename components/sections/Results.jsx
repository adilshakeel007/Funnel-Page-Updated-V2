import Section, { SectionHeader } from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import { Icon } from '@/components/icons/Icons';
import ResultsSlider from '@/components/mockups/ResultsSlider';
import { results } from '@/lib/content';

export default function Results() {
  return (
    <Section id="results" className="relative border-t border-white/6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(65%_45%_at_50%_0%,rgba(47,107,255,0.10),transparent_70%)]"
      />

      <div className="container-page">
        <SectionHeader eyebrow={results.eyebrow} title={results.headline} sub={results.sub} />

        <div className="mt-14 grid gap-4 sm:mt-16 lg:grid-cols-[1.15fr_0.85fr]">
          {/* ---- Projection table ---- */}
          <Reveal>
            <div className="glass h-full overflow-hidden rounded-3xl">
              <div className="flex items-start justify-between gap-4 border-b border-white/8 px-6 py-5 sm:px-8">
                <div>
                  <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-brand-300/80 uppercase">
                    Projection — not a guarantee
                  </p>
                  <p className="mt-1.5 text-[0.85rem] text-white/45">{results.projection.caption}</p>
                </div>
                <Icon name="chart" className="h-5 w-5 shrink-0 text-white/25" />
              </div>

              <table className="w-full border-collapse text-left">
                <caption className="sr-only">{results.projection.caption}</caption>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Metric</th>
                    <th scope="col">Expected range</th>
                  </tr>
                </thead>
                <tbody>
                  {results.projection.rows.map((row) => (
                    <tr key={row.metric} className="border-b border-white/6 last:border-0">
                      <th
                        scope="row"
                        className="px-6 py-5 text-[0.95rem] font-medium text-white/70 sm:px-8"
                      >
                        {row.metric}
                      </th>
                      <td className="px-6 py-5 text-right sm:px-8">
                        <span className="font-display text-[1.7rem] font-bold text-white tabular-nums sm:text-[2.1rem]">
                          {row.range}
                        </span>
                        <span className="ml-1.5 text-[0.8rem] text-white/35">{row.unit}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <p className="border-t border-white/8 px-6 py-5 text-[0.83rem] leading-relaxed text-white/40 sm:px-8">
                {results.projection.note}
              </p>
            </div>
          </Reveal>

          {/* ---- Unit economics ---- */}
          <Reveal delay={90}>
            <div className="h-full rounded-3xl border border-brand-400/18 bg-gradient-to-br from-brand-600/14 via-navy-900/40 to-transparent p-6 sm:p-8">
              <h3 className="font-display text-[1.2rem] leading-snug font-semibold text-white sm:text-[1.35rem]">
                {results.economics.title}
              </h3>

              <ol className="mt-7 space-y-1">
                {results.economics.steps.map((step, i) => (
                  <li key={step.label}>
                    <div className="flex items-baseline gap-4">
                      <span className="font-display w-[5.5rem] shrink-0 text-[1.75rem] leading-none font-bold text-gradient-blue tabular-nums sm:text-[2rem]">
                        {step.value}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.92rem] font-medium text-white/80">
                          {step.label}
                        </span>
                        <span className="mt-0.5 block text-[0.78rem] text-white/40">{step.sub}</span>
                      </span>
                    </div>
                    {i < results.economics.steps.length - 1 ? (
                      <div aria-hidden="true" className="my-2.5 ml-[1.6rem] h-5 w-px bg-white/12" />
                    ) : null}
                  </li>
                ))}
              </ol>

              <p className="mt-7 border-t border-white/10 pt-4 text-[0.78rem] leading-relaxed text-white/35">
                {results.economics.footnote}
              </p>
            </div>
          </Reveal>
        </div>

        {/* ---- The honest caveat ---- */}
        <Reveal delay={60}>
          <div className="mt-4 flex flex-col gap-4 rounded-3xl border border-amber-400/15 bg-amber-400/[0.04] p-6 sm:flex-row sm:p-8">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/12 text-amber-300">
              <Icon name="clock" className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-[1.02rem] font-semibold text-white">{results.honesty.title}</h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-white/55">
                {results.honesty.body}
              </p>
            </div>
          </div>
        </Reveal>

        {/* ---- Client results (placeholders) ---- */}
        <div className="mt-20 sm:mt-24">
          <Reveal>
            <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
              <h3 className="font-display text-[1.85rem] leading-tight font-semibold sm:text-[2.4rem]">
                {results.testimonialsTitle}
              </h3>
              <p className="text-[0.98rem] leading-relaxed text-white/50">
                {results.testimonialsSub}
              </p>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <ResultsSlider />
          </Reveal>
        </div>

        <Reveal delay={60}>
          <p className="mx-auto mt-12 max-w-3xl border-t border-white/8 pt-6 text-center text-[0.76rem] leading-relaxed text-white/30">
            {results.sources}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
