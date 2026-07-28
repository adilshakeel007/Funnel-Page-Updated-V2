import Section, { SectionHeader } from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import { Icon } from '@/components/icons/Icons';
import { process } from '@/lib/content';

export default function Process() {
  return (
    <Section id="process" className="border-t border-white/6">
      <div className="container-page">
        <SectionHeader eyebrow={process.eyebrow} title={process.headline} sub={process.sub} />

        <div className="relative mt-16 sm:mt-20">
          {/* Horizontal rail on desktop */}
          <div
            aria-hidden="true"
            className="absolute top-[3.15rem] right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-brand-400/35 to-transparent lg:block"
          />
          {/* Vertical rail on mobile */}
          <div
            aria-hidden="true"
            className="absolute top-4 bottom-4 left-[1.375rem] w-px bg-gradient-to-b from-brand-400/50 via-brand-500/20 to-transparent lg:hidden"
          />

          <ol className="grid gap-8 lg:grid-cols-5 lg:gap-4">
            {process.steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90} className="relative">
                <div className="flex gap-5 lg:block">
                  {/* Node */}
                  <div className="relative z-10 shrink-0">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-700 to-navy-900 text-brand-300 ring-1 ring-brand-400/25 shadow-[0_10px_28px_-10px_rgba(47,107,255,0.7)] lg:h-14 lg:w-14">
                      <Icon name={step.icon} className="h-5 w-5 lg:h-6 lg:w-6" />
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 lg:mt-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-brand-500/12 px-2.5 py-1 text-[0.66rem] font-semibold tracking-[0.1em] text-brand-300 uppercase ring-1 ring-brand-400/15">
                        {step.day}
                      </span>
                      <span className="text-[0.7rem] text-white/35">{step.window}</span>
                    </div>

                    <h3 className="mt-3 font-display text-[1.12rem] leading-snug font-semibold text-white lg:text-[1.2rem]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[0.87rem] leading-relaxed text-white/45">
                      {step.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
