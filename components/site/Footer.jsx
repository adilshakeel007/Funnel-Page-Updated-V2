import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import { Icon } from '@/components/icons/Icons';
import { brand, footer } from '@/lib/content';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/8 bg-ink-2">
      <div className="container-page">
        {/* ---- Curiosity hook ---- */}
        <Reveal>
          <div className="glass relative -mt-px overflow-hidden rounded-3xl px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(47,107,255,0.28),transparent_65%)] blur-3xl"
            />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="text-[0.7rem] font-semibold tracking-[0.18em] text-brand-300/80 uppercase">
                  {footer.hook.kicker}
                </p>
                <h2 className="mt-4 font-display text-[1.6rem] leading-tight font-semibold sm:text-[2.1rem]">
                  {footer.hook.headline}
                </h2>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-white/50">
                  {footer.hook.body}
                </p>
              </div>

              <div className="shrink-0">
                <Button href={brand.bookingUrl} size="lg" className="w-full lg:w-auto">
                  {footer.hook.button}
                </Button>
                <p className="mt-3 text-center text-[0.75rem] text-white/35 lg:text-right">
                  Takes me a few minutes. Costs you nothing.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ---- Footer body ---- */}
        <div className="grid gap-10 py-14 sm:py-16 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600">
                <Icon name="bolt" className="h-4 w-4 text-white" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-[0.95rem] font-bold tracking-[0.02em] text-white">
                  {brand.wordmark}
                </span>
                <span className="mt-0.5 text-[0.55rem] font-medium tracking-[0.22em] text-brand-300/80">
                  {brand.wordmarkSub}
                </span>
              </span>
            </div>

            <p className="mt-5 max-w-sm text-[0.9rem] leading-relaxed text-white/45">
              Meta ads and AI follow-up systems that put qualified sellers on the calendars of
              listing-focused agents. Built for one industry, in one market.
            </p>

            <p className="mt-5 flex items-center gap-2 text-[0.85rem] text-white/40">
              <Icon name="home" className="h-4 w-4 text-brand-300/70" />
              Serving licensed agents across the United States
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-[0.7rem] font-semibold tracking-[0.16em] text-white/35 uppercase">
              The page
            </h2>
            <ul className="mt-5 space-y-3">
              {footer.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[0.9rem] text-white/55 transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.7rem] font-semibold tracking-[0.16em] text-white/35 uppercase">
              Start here
            </h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={brand.bookingUrl}
                  className="text-[0.9rem] text-white/55 transition-colors duration-200 hover:text-white"
                >
                  Book a strategy call
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${brand.email}`}
                  className="text-[0.9rem] text-white/55 transition-colors duration-200 hover:text-white"
                >
                  {brand.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ---- Legal ---- */}
        <div className="border-t border-white/8 py-8">
          <ul className="space-y-2.5">
            {footer.legal.map((line, i) => (
              <li key={i} className="text-[0.72rem] leading-relaxed text-white/25">
                {line}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-[0.72rem] text-white/25">
            © {year} {brand.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
