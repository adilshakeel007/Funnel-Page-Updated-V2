import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Section';
import { Icon } from '@/components/icons/Icons';
import { brand, responseTest } from '@/lib/content';

export default function ResponseTest() {
  return (
    <section id="response-test" className="relative py-20 sm:py-28">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] border border-brand-400/18 sm:rounded-[2.5rem]">
          {/* Backdrop */}
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-br from-navy-800 via-navy-950 to-ink" />
            <div className="absolute -top-32 -left-20 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(47,107,255,0.35),transparent_65%)] blur-3xl" />
            <div className="noise absolute inset-0" />
          </div>

          <div className="grid gap-10 p-7 sm:p-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:p-16">
            {/* ---- Copy ---- */}
            <div>
              <Reveal>
                <Eyebrow>{responseTest.eyebrow}</Eyebrow>
              </Reveal>

              <Reveal delay={70}>
                <h2 className="mt-6 text-[1.9rem] leading-[1.1] font-semibold sm:text-[2.6rem]">
                  {responseTest.headline}
                </h2>
              </Reveal>

              <div className="mt-6 space-y-4">
                {responseTest.body.map((para, i) => (
                  <Reveal key={i} delay={120 + i * 60}>
                    <p className="text-[0.98rem] leading-relaxed text-white/60 sm:text-[1.05rem]">
                      {para}
                    </p>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={320}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button href={brand.bookingUrl} size="lg">
                    {responseTest.cta}
                  </Button>
                </div>
              </Reveal>

              <Reveal delay={370}>
                <p className="mt-4 text-[0.82rem] text-white/40">{responseTest.footnote}</p>
              </Reveal>
            </div>

            {/* ---- Steps + receipt mockup ---- */}
            <div className="space-y-3.5">
              {responseTest.steps.map((step, i) => (
                <Reveal key={step.n} delay={i * 90}>
                  <div className="glass card-spot flex items-start gap-4 rounded-2xl p-5">
                    <span className="font-display shrink-0 text-[0.85rem] font-bold tracking-wider text-brand-400/70">
                      {step.n}
                    </span>
                    <div>
                      <h3 className="text-[0.98rem] font-semibold text-white">{step.title}</h3>
                      <p className="mt-1.5 text-[0.86rem] leading-relaxed text-white/45">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}

              {/* Receipt */}
              <Reveal delay={280}>
                <div className="glass rounded-2xl p-5">
                  <div className="flex items-center justify-between border-b border-white/8 pb-3">
                    <p className="text-[0.7rem] font-semibold tracking-[0.12em] text-white/45 uppercase">
                      Sample receipt
                    </p>
                    <Icon name="timer" className="h-4 w-4 text-white/30" />
                  </div>
                  <dl className="mt-3.5 space-y-2.5 text-[0.82rem]">
                    <div className="flex justify-between gap-4">
                      <dt className="text-white/45">Inquiry submitted</dt>
                      <dd className="font-medium text-white/80 tabular-nums">Tue 10:42 AM</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-white/45">First human response</dt>
                      <dd className="font-medium text-red-300 tabular-nums">Wed 2:16 PM</dd>
                    </div>
                    <div className="flex justify-between gap-4 border-t border-white/8 pt-2.5">
                      <dt className="text-white/60">Elapsed</dt>
                      <dd className="font-display font-semibold text-red-300 tabular-nums">
                        27h 34m
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-3.5 text-[0.72rem] leading-snug text-white/30">
                    Illustrative example. Yours will show your own timestamps — good or bad.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
