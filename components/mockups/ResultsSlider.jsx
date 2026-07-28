'use client';

import { useCallback, useState } from 'react';
import { results } from '@/lib/content';

/**
 * Placeholder result slider.
 *
 * Deliberately contains NO invented testimonials. Each slide is an openly
 * empty slot reserved for a founding client, which reads as more credible
 * than stock quotes and can be swapped for real ones at day 90.
 */
export default function ResultsSlider() {
  const slides = results.placeholders;
  const [index, setIndex] = useState(0);

  const go = useCallback(
    (next) => setIndex((next + slides.length) % slides.length),
    [slides.length],
  );

  return (
    <div className="mt-10">
      <div
        className="relative overflow-hidden rounded-3xl"
        role="group"
        aria-roledescription="carousel"
        aria-label="Reserved client result slots"
      >
        <div
          className="flex transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slot, i) => (
            <div
              key={slot.slot}
              className="w-full shrink-0 px-0.5"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={i !== index}
            >
              <div className="glass relative overflow-hidden rounded-3xl p-8 sm:p-12">
                {/* Dashed "empty slot" treatment */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-2xl border border-dashed border-white/10"
                />

                <div className="relative flex flex-col items-center text-center">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.68rem] font-semibold tracking-[0.14em] uppercase ${
                      slot.status === 'Open'
                        ? 'bg-emerald-400/12 text-emerald-300 ring-1 ring-emerald-400/22'
                        : 'bg-white/6 text-white/45 ring-1 ring-white/10'
                    }`}
                  >
                    <span className="relative flex h-1.5 w-1.5">
                      <span
                        className={`pulse-dot relative inline-flex h-1.5 w-1.5 rounded-full ${
                          slot.status === 'Open'
                            ? 'bg-emerald-400 text-emerald-400'
                            : 'bg-white/50 text-white/40'
                        }`}
                      />
                    </span>
                    {slot.status === 'Open' ? 'Slot open' : 'Reserved'}
                  </span>

                  <h3 className="font-display mt-6 text-[1.6rem] font-semibold text-white/85 sm:text-[2.1rem]">
                    {slot.slot}
                  </h3>

                  <p className="mt-2.5 text-[0.9rem] text-white/40">{slot.note}</p>

                  {/* Empty metric frames */}
                  <dl className="mt-8 grid w-full max-w-lg grid-cols-3 gap-3">
                    {['Leads / mo', 'Cost per lead', 'Held appts / mo'].map((label) => (
                      <div
                        key={label}
                        className="rounded-2xl border border-white/8 bg-white/[0.02] px-3 py-4"
                      >
                        <dd className="font-display text-[1.5rem] font-bold text-white/12 sm:text-[1.9rem]">
                          ——
                        </dd>
                        <dt className="mt-1.5 text-[0.66rem] leading-snug text-white/35">{label}</dt>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-7 max-w-md text-[0.85rem] leading-relaxed text-white/35">
                    {slot.publish}. Real name, real screenshots from the ad account, and permission
                    on file — or this stays blank.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous slot"
          className="glass flex h-10 w-10 items-center justify-center rounded-full text-white/60 transition-all duration-300 hover:-translate-x-0.5 hover:text-white"
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M16 10H5M9 4.5 4.5 10 9 15.5" />
          </svg>
        </button>

        <div className="flex items-center gap-2">
          {slides.map((slot, i) => (
            <button
              key={slot.slot}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to ${slot.slot}`}
              aria-current={i === index}
              className={`h-1.5 rounded-full transition-all duration-400 ${
                i === index ? 'w-7 bg-brand-400' : 'w-1.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next slot"
          className="glass flex h-10 w-10 items-center justify-center rounded-full text-white/60 transition-all duration-300 hover:translate-x-0.5 hover:text-white"
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 10h11M11 4.5 15.5 10 11 15.5" />
          </svg>
        </button>
      </div>
    </div>
  );
}
