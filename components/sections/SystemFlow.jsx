import Section, { SectionHeader } from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import { Icon } from '@/components/icons/Icons';
import { system } from '@/lib/content';

export default function SystemFlow() {
  return (
    <Section id="system" className="relative border-t border-white/6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_45%_at_50%_15%,rgba(47,107,255,0.09),transparent_70%)]"
      />

      <div className="container-page">
        <SectionHeader eyebrow={system.eyebrow} title={system.headline} sub={system.sub} />

        <div className="relative mx-auto mt-16 max-w-5xl sm:mt-20">
          {/* Vertical spine */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-[1.4rem] w-px bg-gradient-to-b from-brand-400/60 via-brand-500/25 to-transparent sm:left-[1.75rem] lg:left-1/2 lg:-translate-x-1/2"
          />

          <ol>
          {system.steps.map((step, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal as="li" key={step.n} delay={60} className="relative pb-6 last:pb-0">
                <div
                  className={`flex items-start gap-5 sm:gap-7 lg:gap-0 ${
                    flip ? 'lg:flex-row-reverse' : 'lg:flex-row'
                  }`}
                >
                  {/* Node */}
                  <div className="relative z-10 shrink-0 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
                    <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 shadow-[0_12px_32px_-10px_rgba(47,107,255,0.95)] sm:h-14 sm:w-14">
                      <span className="font-display text-[0.95rem] font-bold text-white sm:text-[1.15rem]">
                        {step.n}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-2xl ring-1 ring-white/20"
                      />
                    </span>
                  </div>

                  {/* Card */}
                  <div className={`min-w-0 flex-1 lg:w-1/2 lg:flex-none ${flip ? 'lg:pr-16' : 'lg:pl-16'}`}>
                    <div className="glass card-spot group rounded-3xl p-6 sm:p-7">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/12 text-brand-300 ring-1 ring-brand-400/15 transition-transform duration-400 group-hover:scale-110">
                          <Icon name={step.icon} className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-[0.66rem] font-semibold tracking-[0.16em] text-brand-300/70 uppercase">
                            {step.kicker}
                          </p>
                          <h3 className="font-display text-[1.3rem] leading-tight font-semibold text-white sm:text-[1.5rem]">
                            {step.title}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-4 text-[0.92rem] leading-relaxed text-white/55">{step.body}</p>

                      <ul className="mt-5 flex flex-wrap gap-2">
                        {step.chips.map((chip) => (
                          <li
                            key={chip}
                            className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1.5 text-[0.72rem] font-medium text-white/55"
                          >
                            {chip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Arrow between steps */}
                {i < system.steps.length - 1 ? (
                  <div
                    aria-hidden="true"
                    className="relative z-10 mt-1 ml-[1.4rem] flex h-6 -translate-x-1/2 items-center justify-center sm:ml-[1.75rem] lg:mx-auto lg:ml-0 lg:translate-x-0"
                  >
                    <svg
                      viewBox="0 0 12 20"
                      className="h-4 w-3 text-brand-400/50"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M6 2v14M2 12l4 4 4-4" />
                    </svg>
                  </div>
                ) : null}
              </Reveal>
            );
          })}
          </ol>
        </div>

        <Reveal delay={80}>
          <p className="mx-auto mt-14 max-w-2xl rounded-2xl border border-white/8 bg-white/[0.02] p-6 text-center text-[0.95rem] leading-relaxed text-white/55">
            Every other agency in your inbox sells you step one and stops at step two.{' '}
            <span className="font-medium text-white">Steps three through five are the offer.</span>
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
