import Section, { SectionHeader } from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import { Icon } from '@/components/icons/Icons';
import { guarantee } from '@/lib/content';

export default function Guarantee() {
  return (
    <Section id="guarantee" className="border-t border-white/6">
      <div className="container-page">
        <SectionHeader
          eyebrow={guarantee.eyebrow}
          title={guarantee.headline}
          sub={guarantee.sub}
        />

        <ul className="mt-14 grid gap-3.5 sm:mt-16 sm:grid-cols-2">
          {guarantee.guaranteed.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 2) * 80}>
              <div className="glass card-spot group h-full rounded-3xl p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/20 transition-transform duration-400 group-hover:scale-110">
                    <Icon name="shield" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.1rem] leading-snug font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[0.89rem] leading-relaxed text-white/50">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        {/* ---- What is NOT guaranteed ---- */}
        <Reveal delay={80}>
          <div className="mt-4 flex flex-col gap-4 rounded-3xl border border-white/8 bg-white/[0.015] p-6 sm:flex-row sm:p-8">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/6 text-white/50">
              <Icon name="x" className="h-4 w-4" strokeWidth={2.2} />
            </span>
            <div>
              <h3 className="text-[1.02rem] font-semibold text-white/85">
                {guarantee.notGuaranteedTitle}
              </h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-white/50">
                {guarantee.notGuaranteed}
              </p>
            </div>
          </div>
        </Reveal>

        {/* ---- Honest risk ---- */}
        <div className="mt-16 sm:mt-20">
          <Reveal>
            <h3 className="text-center font-display text-[1.75rem] leading-tight font-semibold sm:text-[2.2rem]">
              {guarantee.risk.title}
            </h3>
          </Reveal>

          <div className="mt-9 grid gap-4 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-emerald-400/15 bg-emerald-400/[0.035] p-6 sm:p-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/12 px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.14em] text-emerald-300 uppercase">
                  {guarantee.risk.best.label}
                </span>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-white/60">
                  {guarantee.risk.best.body}
                </p>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="h-full rounded-3xl border border-amber-400/15 bg-amber-400/[0.035] p-6 sm:p-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-amber-400/12 px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.14em] text-amber-300 uppercase">
                  {guarantee.risk.worst.label}
                </span>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-white/60">
                  {guarantee.risk.worst.body}
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={80}>
            <p className="mx-auto mt-8 max-w-2xl text-center text-[0.98rem] leading-relaxed font-medium text-white/70 sm:text-[1.05rem]">
              {guarantee.risk.closer}
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
