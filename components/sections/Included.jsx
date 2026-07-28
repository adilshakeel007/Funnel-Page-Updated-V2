import Section, { SectionHeader } from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import { Icon } from '@/components/icons/Icons';
import { included } from '@/lib/content';

export default function Included() {
  return (
    <Section id="included" className="border-t border-white/6">
      <div className="container-page">
        <SectionHeader eyebrow={included.eyebrow} title={included.headline} sub={included.sub} />

        <ul className="mt-14 grid gap-3.5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {included.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 3) * 70}>
              <div className="glass-soft card-spot group relative h-full overflow-hidden rounded-2xl p-6">
                <span
                  aria-hidden="true"
                  className="font-display absolute top-4 right-5 text-[0.75rem] font-bold text-white/8 tabular-nums transition-colors duration-300 group-hover:text-brand-400/25"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/18 to-brand-600/5 text-brand-300 ring-1 ring-brand-400/12 transition-transform duration-400 group-hover:scale-110">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>

                <h3 className="mt-5 text-[1.02rem] font-semibold text-white">{item.title}</h3>
                <p className="mt-2.5 text-[0.87rem] leading-relaxed text-white/45">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={100}>
          <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-brand-400/15 bg-brand-600/8 px-6 py-5 text-center sm:flex-row sm:justify-center sm:gap-4 sm:text-left">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/18 text-brand-300">
              <Icon name="lock" className="h-5 w-5" />
            </span>
            <p className="text-[0.95rem] leading-relaxed text-white/70">
              All twelve are built inside{' '}
              <span className="font-semibold text-white">your accounts, in your name</span>. If we
              part ways, every campaign, automation, contact and dollar of ad history stays with you.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
