import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import { Icon } from '@/components/icons/Icons';
import { brand, finalCta } from '@/lib/content';

export default function FinalCta() {
  return (
    <section id="book" className="relative py-20 sm:py-28 lg:py-32">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] border border-brand-400/20 sm:rounded-[2.75rem]">
          {/* Backdrop */}
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-br from-navy-700 via-navy-900 to-ink" />
            <div className="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(47,107,255,0.42),transparent_65%)] blur-3xl" />
            <div className="grid-lines absolute inset-0" />
            <div className="noise absolute inset-0" />
          </div>

          <div className="flex flex-col items-center px-6 py-16 text-center sm:px-12 sm:py-20 lg:py-24">
            <Reveal>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/6 px-4 py-1.5 text-[0.7rem] font-semibold tracking-[0.16em] text-white/70 uppercase">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="pulse-dot relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 text-emerald-400" />
                </span>
                3 founding agent slots
              </span>
            </Reveal>

            <Reveal delay={70}>
              <h2 className="mt-7 max-w-3xl text-[2.1rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[3rem] lg:text-[3.6rem]">
                {finalCta.headline}
              </h2>
            </Reveal>

            <Reveal delay={130}>
              <p className="mt-6 max-w-2xl text-[1rem] leading-relaxed text-white/60 sm:text-[1.1rem]">
                {finalCta.sub}
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-10 flex w-full justify-center sm:w-auto">
                <Button href={brand.bookingUrl} variant="light" size="lg" className="w-full sm:w-auto">
                  {finalCta.button}
                </Button>
              </div>
            </Reveal>

            <Reveal delay={260}>
              <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                {finalCta.badges.map((badge) => (
                  <li key={badge} className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                      <Icon name="check" className="h-3 w-3" strokeWidth={2.6} />
                    </span>
                    <span className="text-[0.88rem] font-medium text-white/70">{badge}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={320}>
              <p className="mt-10 max-w-xl border-t border-white/10 pt-7 text-[0.92rem] leading-relaxed text-white/45">
                {finalCta.closer}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
