import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import { Icon } from '@/components/icons/Icons';
import LeadDashboard from '@/components/mockups/LeadDashboard';
import { brand, cta, hero } from '@/lib/content';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40">
      {/* ---- Backdrop ---- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,#0d1c46_0%,#060b1a_45%,#04060d_100%)]" />
        <div className="grid-lines absolute inset-0" />
        <div className="animate-aurora absolute -top-40 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(47,107,255,0.30),transparent_65%)] blur-3xl" />
        <div className="absolute top-24 -right-32 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(125,211,252,0.14),transparent_65%)] blur-3xl" />
        <div className="noise absolute inset-0" />
      </div>

      <div className="container-page">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[0.72rem] font-medium tracking-[0.02em] text-white/70 sm:text-[0.8rem]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="pulse-dot relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-400 text-brand-400" />
              </span>
              {hero.eyebrow}
              <span className="hidden h-3 w-px bg-white/15 sm:block" />
              <span className="hidden text-white/45 sm:block">Nationwide, United States</span>
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-7 text-[2.35rem] leading-[1.03] font-semibold tracking-[-0.04em] sm:text-[3.4rem] lg:text-[4.15rem]">
              {hero.headline.lead}
              <br className="hidden sm:block" />{' '}
              <span className="text-gradient-blue">{hero.headline.accent}</span>
            </h1>
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-mist sm:mt-7 sm:text-[1.15rem]">
              {hero.sub}
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-9 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:gap-3.5">
              <Button href={brand.bookingUrl} size="lg" className="w-full sm:w-auto">
                {cta.primary}
              </Button>
              <Button
                href="#system"
                variant="secondary"
                size="lg"
                icon={false}
                className="w-full sm:w-auto"
              >
                {cta.secondary}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <p className="mt-5 text-[0.82rem] text-white/40">
              30-minute call · No pitch deck · If it is not a fit, I will say so on the call
            </p>
          </Reveal>
        </div>

        {/* ---- Trust badges ---- */}
        <Reveal delay={340}>
          <ul className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {hero.badges.map((badge, i) => (
              <li
                key={badge.label}
                className="glass-soft card-spot flex items-start gap-3 rounded-2xl px-4 py-3.5"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-500/12 text-brand-300">
                  <Icon name={['timer', 'bolt', 'shield', 'lock'][i]} className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-[0.85rem] font-semibold text-white">{badge.label}</span>
                  <span className="mt-0.5 block text-[0.75rem] leading-snug text-white/45">
                    {badge.detail}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* ---- Dashboard ---- */}
        <Reveal delay={200} className="mt-16 sm:mt-20">
          <LeadDashboard />
        </Reveal>
      </div>
    </section>
  );
}
