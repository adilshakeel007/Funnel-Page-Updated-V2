import Section, { SectionHeader } from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import Counter from '@/components/ui/Counter';
import { Icon } from '@/components/icons/Icons';
import { problem } from '@/lib/content';

export default function Problem() {
  return (
    <Section id="problem" className="relative border-t border-white/6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_50%_at_50%_0%,rgba(29,78,216,0.10),transparent_70%)]"
      />

      <div className="container-page">
        <SectionHeader
          eyebrow={problem.eyebrow}
          title={problem.headline}
          accent={problem.headlineAccent}
          sub={problem.sub}
        />

        {/* ---- Hard numbers ---- */}
        <ul className="mt-14 grid gap-4 sm:mt-16 md:grid-cols-3">
          {problem.stats.map((stat, i) => (
            <Reveal as="li" key={stat.label} delay={i * 90}>
              <div className="glass card-spot h-full rounded-3xl p-7 text-center sm:p-8">
                <p className="font-display text-[3.1rem] leading-none font-bold tracking-tight sm:text-[3.6rem]">
                  <span className="text-gradient">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </span>
                </p>
                <p className="mx-auto mt-4 max-w-[20rem] text-[0.95rem] leading-snug font-medium text-white/75">
                  {stat.label}
                </p>
                <p className="mt-3.5 border-t border-white/8 pt-3.5 text-[0.72rem] leading-snug text-white/35">
                  {stat.source}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={100}>
          <p className="mx-auto mt-10 max-w-2xl text-center font-display text-[1.15rem] leading-snug font-medium text-white/80 sm:text-[1.4rem]">
            The agents winning right now are not the ones spending the most.{' '}
            <span className="text-gradient-blue">They are the ones who answer first.</span>
          </p>
        </Reveal>

        {/* ---- Pain grid ---- */}
        <ul className="mt-16 grid gap-3.5 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
          {problem.pains.map((pain, i) => (
            <Reveal as="li" key={pain.title} delay={(i % 3) * 70}>
              <div className="glass-soft card-spot group h-full rounded-2xl p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.045] text-white/55 ring-1 ring-white/8 transition-all duration-400 group-hover:bg-brand-500/12 group-hover:text-brand-300 group-hover:ring-brand-400/20">
                  <Icon name={pain.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-[1.02rem] font-semibold text-white">{pain.title}</h3>
                <p className="mt-2.5 text-[0.88rem] leading-relaxed text-white/45">{pain.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={80}>
          <div className="mt-14 rounded-3xl border border-white/8 bg-gradient-to-br from-navy-800/50 to-transparent p-7 sm:p-10">
            <p className="text-[1rem] leading-relaxed text-white/65 sm:text-[1.08rem]">
              Meanwhile the ground shifted. Buyer-side compensation is no longer a given.{' '}
              <span className="font-medium text-white">Listings are the durable asset now</span> — and
              every agent in your market figured that out at the same time. Seller leads got more
              expensive and more contested. Which means the margin is no longer in buying leads. It is
              in what happens in the sixty seconds after one arrives.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
