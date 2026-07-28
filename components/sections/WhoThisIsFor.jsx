import Section, { SectionHeader } from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import { Icon } from '@/components/icons/Icons';
import { audience } from '@/lib/content';

export default function WhoThisIsFor() {
  return (
    <Section id="who-its-for" className="border-t border-white/6">
      <div className="container-page">
        <SectionHeader
          eyebrow={audience.eyebrow}
          title={audience.headline}
          sub={audience.sub}
        />

        {/* ---- FOR ---- */}
        <ul className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {audience.forCards.map((card, i) => (
            <Reveal as="li" key={card.title} delay={i * 70}>
              <div className="glass-soft card-spot group h-full rounded-3xl p-6 sm:p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500/22 to-brand-600/8 text-brand-300 ring-1 ring-brand-400/15 transition-transform duration-400 group-hover:scale-110">
                  <Icon name={card.icon} className="h-5.5 w-5.5" />
                </span>

                <div className="mt-5 flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                    <Icon name="check" className="h-3 w-3" strokeWidth={2.6} />
                  </span>
                  <h3 className="font-display text-[1.15rem] font-semibold text-white">
                    {card.title}
                  </h3>
                </div>

                <p className="mt-3 text-[0.9rem] leading-relaxed text-white/50">{card.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        {/* ---- FIT CHECKLIST ---- */}
        <Reveal delay={120}>
          <div className="mt-5 overflow-hidden rounded-3xl border border-brand-400/15 bg-gradient-to-br from-brand-600/12 via-navy-800/40 to-transparent p-6 sm:p-9">
            <h3 className="font-display text-[1.05rem] font-semibold text-white sm:text-[1.2rem]">
              You are a fit if all four of these are true
            </h3>
            <ul className="mt-5 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {audience.fitList.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500/20 text-brand-300 ring-1 ring-brand-400/25">
                    <Icon name="check" className="h-3 w-3" strokeWidth={2.6} />
                  </span>
                  <span className="text-[0.92rem] leading-relaxed text-white/65">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* ---- NOT FOR ---- */}
        <div className="mt-20 sm:mt-24">
          <Reveal>
            <div className="flex flex-col items-center gap-3 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-red-400/18 bg-red-500/8 px-4 py-1.5 text-[0.7rem] font-semibold tracking-[0.16em] text-red-300/90 uppercase">
                Honest disqualification
              </span>
              <h3 className="font-display text-[1.75rem] leading-tight font-semibold sm:text-[2.35rem]">
                {audience.notForTitle}
              </h3>
              <p className="max-w-xl text-[0.98rem] leading-relaxed text-white/45">
                Turning down the wrong client is cheaper for both of us than a refund conversation in
                month three.
              </p>
            </div>
          </Reveal>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {audience.notFor.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 55}>
                <div className="group h-full rounded-2xl border border-white/7 bg-white/[0.015] p-5 transition-colors duration-300 hover:border-red-400/20 hover:bg-red-500/[0.04] sm:p-6">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500/12 text-red-300/80 transition-colors group-hover:bg-red-500/20">
                      <Icon name="x" className="h-3 w-3" strokeWidth={2.4} />
                    </span>
                    <h4 className="text-[0.98rem] font-semibold text-white/85">{item.title}</h4>
                  </div>
                  <p className="mt-2.5 text-[0.86rem] leading-relaxed text-white/45">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
