import Section, { SectionHeader } from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import { Icon } from '@/components/icons/Icons';
import { brand, cta, pricing } from '@/lib/content';

export default function Pricing() {
  return (
    <Section id="pricing" className="relative border-t border-white/6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_45%_at_50%_0%,rgba(29,78,216,0.12),transparent_70%)]"
      />

      <div className="container-page">
        <SectionHeader eyebrow={pricing.eyebrow} title={pricing.headline} sub={pricing.sub} />

        <div className="mt-14 grid gap-4 sm:mt-16 lg:grid-cols-[1.1fr_0.9fr]">
          {/* ---- Price table ---- */}
          <Reveal>
            <div className="glass h-full overflow-hidden rounded-3xl">
              <div className="border-b border-white/8 px-6 py-5 sm:px-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-[1.2rem] font-semibold text-white">
                    What it costs
                  </h3>
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/8 px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.1em] text-emerald-300 uppercase">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="pulse-dot relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 text-emerald-400" />
                    </span>
                    3 founding slots
                  </span>
                </div>
              </div>

              <table className="w-full border-collapse text-left">
                <caption className="sr-only">Pricing breakdown</caption>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Item</th>
                    <th scope="col">Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {pricing.rows.map((row) => (
                    <tr key={row.item} className="border-b border-white/6 last:border-0">
                      <th scope="row" className="px-6 py-4 align-top sm:px-8">
                        <span className="block text-[0.95rem] font-medium text-white/80">
                          {row.item}
                        </span>
                        <span className="mt-1 block text-[0.78rem] leading-snug text-white/40">
                          {row.note}
                        </span>
                      </th>
                      <td className="px-6 py-4 text-right align-top whitespace-nowrap sm:px-8">
                        <span className="font-display text-[1.2rem] font-bold text-white tabular-nums sm:text-[1.35rem]">
                          {row.cost}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="border-t border-white/8 px-6 py-5 sm:px-8">
                <p className="text-[0.85rem] leading-relaxed text-white/45">
                  {pricing.transparency}
                </p>
              </div>
            </div>
          </Reveal>

          {/* ---- The maths ---- */}
          <Reveal delay={90}>
            <div className="flex h-full flex-col rounded-3xl border border-brand-400/18 bg-gradient-to-br from-brand-600/14 via-navy-900/40 to-transparent p-6 sm:p-8">
              <h3 className="font-display text-[1.2rem] font-semibold text-white">
                {pricing.mathTitle}
              </h3>

              <dl className="mt-6 space-y-3">
                {pricing.math.map((line) => (
                  <div
                    key={line.label}
                    className={`flex items-baseline justify-between gap-4 ${
                      line.emphasis ? 'border-t border-white/12 pt-3' : ''
                    }`}
                  >
                    <dt
                      className={`text-[0.88rem] ${
                        line.emphasis ? 'font-semibold text-white' : 'text-white/55'
                      }`}
                    >
                      {line.label}
                    </dt>
                    <dd
                      className={`font-display shrink-0 tabular-nums ${
                        line.emphasis
                          ? 'text-[1.25rem] font-bold text-white'
                          : 'text-[1rem] font-semibold text-white/75'
                      }`}
                    >
                      {line.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-400/12 text-emerald-300">
                    <Icon name="trend" className="h-4 w-4" />
                  </span>
                  <p className="text-[0.95rem] leading-relaxed font-medium text-white/85">
                    {pricing.mathOutcome}
                  </p>
                </div>
                <p className="mt-3 pl-11 text-[0.75rem] text-white/35">{pricing.mathDisclaimer}</p>
              </div>

              <div className="mt-auto pt-7">
                <Button href={brand.bookingUrl} size="lg" className="w-full">
                  {cta.primaryShort}
                </Button>
                <p className="mt-3 text-center text-[0.78rem] text-white/35">
                  No contract signed on the call. You get the audit either way.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
