import Reveal from './Reveal';

export function Eyebrow({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[0.7rem] font-semibold tracking-[0.18em] text-brand-300 uppercase ${className}`}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="pulse-dot relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-400 text-brand-400" />
      </span>
      {children}
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  accent,
  sub,
  align = 'center',
  className = '',
}) {
  const alignment =
    align === 'center' ? 'mx-auto max-w-3xl text-center items-center' : 'max-w-3xl items-start';

  return (
    <div className={`flex flex-col gap-5 ${alignment} ${className}`}>
      {eyebrow ? (
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
      ) : null}

      <Reveal delay={60}>
        <h2 className="text-[2rem] leading-[1.08] font-semibold sm:text-[2.75rem] lg:text-[3.35rem]">
          {title}
          {accent ? (
            <>
              {' '}
              <span className="text-gradient-blue">{accent}</span>
            </>
          ) : null}
        </h2>
      </Reveal>

      {sub ? (
        <Reveal delay={120}>
          <p
            className={`text-[1.02rem] leading-relaxed text-mist sm:text-[1.1rem] ${
              align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl'
            }`}
          >
            {sub}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

export default function Section({
  id,
  className = '',
  children,
  tight = false,
  ...rest
}) {
  return (
    <section
      id={id}
      className={`relative ${tight ? 'py-16 sm:py-20' : 'py-20 sm:py-28 lg:py-36'} ${className}`}
      {...rest}
    >
      {children}
    </section>
  );
}
