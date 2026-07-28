'use client';

import { useEffect, useState } from 'react';
import Button from '@/components/ui/Button';
import { brand, cta, nav } from '@/lib/content';

function Wordmark() {
  return (
    <a href="#top" className="group flex items-center gap-2.5" aria-label={`${brand.name} — home`}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 shadow-[0_8px_24px_-8px_rgba(47,107,255,0.9)] transition-transform duration-300 group-hover:scale-105">
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 text-white" fill="none" aria-hidden="true">
          <path
            d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[0.95rem] font-bold tracking-[0.02em] text-white">
          {brand.wordmark}
        </span>
        <span className="mt-0.5 text-[0.55rem] font-medium tracking-[0.22em] text-brand-300/80">
          {brand.wordmarkSub}
        </span>
      </span>
    </a>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2.5' : 'py-4'
      }`}
    >
      <div className="container-page">
        <nav
          aria-label="Primary"
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5 ${
            scrolled
              ? 'glass glass-blur shadow-[0_16px_50px_-24px_rgba(0,0,0,0.95)]'
              : 'border border-transparent'
          }`}
        >
          <Wordmark />

          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-[0.86rem] font-medium text-white/60 transition-colors duration-200 hover:bg-white/6 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <Button href={brand.bookingUrl} size="sm" icon={false} className="hidden sm:inline-flex">
              {cta.primaryShort}
            </Button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="glass flex h-10 w-10 items-center justify-center rounded-xl lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile sheet */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="container-page lg:hidden"
      >
        <div className="glass glass-blur mt-2.5 rounded-2xl p-3">
          <ul className="space-y-0.5">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-[0.95rem] font-medium text-white/75 transition-colors hover:bg-white/6 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <Button href={brand.bookingUrl} size="md" className="w-full" onClick={() => setOpen(false)}>
              {cta.primaryShort}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
