'use client';

import { useState } from 'react';
import Section, { SectionHeader } from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import { brand, faq } from '@/lib/content';

function Item({ item, index, open, onToggle }) {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <div
      className={`glass-soft overflow-hidden rounded-2xl transition-colors duration-300 ${
        open ? 'border-brand-400/22 bg-white/[0.05]' : 'hover:border-white/16'
      }`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7 sm:py-6"
        >
          <span
            className={`text-[0.98rem] leading-snug font-semibold transition-colors duration-300 sm:text-[1.08rem] ${
              open ? 'text-white' : 'text-white/80'
            }`}
          >
            {item.q}
          </span>

          <span
            aria-hidden="true"
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-400 ${
              open
                ? 'rotate-45 bg-brand-500/20 text-brand-300'
                : 'bg-white/6 text-white/45'
            }`}
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M10 4.5v11M4.5 10h11" />
            </svg>
          </span>
        </button>
      </h3>

      <div id={panelId} role="region" aria-labelledby={buttonId} className="acc-panel" data-open={open}>
        <div>
          <p className="px-5 pb-6 text-[0.92rem] leading-relaxed text-white/55 sm:px-7 sm:pb-7 sm:text-[0.98rem]">
            {item.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section id="faq" className="border-t border-white/6">
      <div className="container-page">
        <SectionHeader eyebrow={faq.eyebrow} title={faq.headline} />

        <div className="mx-auto mt-14 max-w-3xl sm:mt-16">
          <ul className="space-y-2.5">
            {faq.items.map((item, i) => (
              <Reveal as="li" key={item.q} delay={Math.min(i, 5) * 45} className="list-none">
                <Item
                  item={item}
                  index={i}
                  open={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
                />
              </Reveal>
            ))}
          </ul>

          <Reveal delay={80}>
            <div className="mt-8 flex flex-col items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.02] px-6 py-7 text-center">
              <p className="text-[0.98rem] text-white/60">
                Still have a question I have not answered here?
              </p>
              <Button href={brand.bookingUrl} variant="secondary" size="md">
                Ask it on a 30-minute call
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
