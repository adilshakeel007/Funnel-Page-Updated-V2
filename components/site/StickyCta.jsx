'use client';

import { useEffect, useState } from 'react';
import { brand, cta } from '@/lib/content';

/**
 * Mobile-only sticky conversion bar. Appears once the visitor is past the
 * hero and hides again over the final CTA so it never covers the real button.
 */
export default function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // scrollHeight is cached and only recomputed on resize. Reading it inside
    // the scroll handler forces a synchronous layout on every scroll event,
    // which is a measurable source of jank on a page this tall.
    let docHeight = document.documentElement.scrollHeight;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const nearBottom = y + window.innerHeight > docHeight - 1100;
      setShow(y > 900 && !nearBottom);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    const onResize = () => {
      docHeight = document.documentElement.scrollHeight;
      onScroll();
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 px-4 pb-4 transition-all duration-400 lg:hidden ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
      style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
    >
      <div className="glass glass-blur flex items-center gap-3 rounded-2xl p-2.5 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.95)]">
        <div className="min-w-0 flex-1 pl-2">
          <p className="truncate text-[0.78rem] font-semibold text-white">
            3 founding agent slots
          </p>
          <p className="truncate text-[0.68rem] text-white/45">
            Free funnel audit · no obligation
          </p>
        </div>

        <a
          href={brand.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={show ? 0 : -1}
          className="shrink-0 rounded-xl bg-gradient-to-b from-brand-400 to-brand-600 px-4 py-3 text-[0.82rem] font-semibold text-white shadow-[0_10px_28px_-10px_rgba(47,107,255,0.9)] transition-transform active:scale-95"
        >
          {cta.primaryShort}
        </a>
      </div>
    </div>
  );
}
