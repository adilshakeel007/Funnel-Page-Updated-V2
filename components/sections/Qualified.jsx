import Section, { SectionHeader } from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import { Icon } from '@/components/icons/Icons';
import { qualified } from '@/lib/content';

export default function Qualified() {
  return (
    <Section id="qualified" tight className="border-t border-white/6">
      <div className="container-page">
        <SectionHeader
          eyebrow={qualified.eyebrow}
          title={qualified.headline}
          sub={qualified.sub}
        />

        <ol className="mt-12 grid gap-3 sm:mt-14 sm:grid-cols-2 lg:grid-cols-5">
          {qualified.criteria.map((c, i) => (
            <Reveal as="li" key={c.n} delay={i * 70}>
              <div className="glass-soft card-spot group h-full rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-400/12 text-emerald-300 ring-1 ring-emerald-400/20 transition-transform duration-300 group-hover:scale-110">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
                  </span>
                  <span className="font-display text-[0.72rem] font-bold tracking-[0.18em] text-white/25">
                    {c.n}
                  </span>
                </div>
                <h3 className="mt-4 text-[0.95rem] leading-snug font-semibold text-white">
                  {c.title}
                </h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-white/45">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={100}>
          <p className="mt-8 text-center font-display text-[1.15rem] font-medium text-white sm:text-[1.35rem]">
            {qualified.closer}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
