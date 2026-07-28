import Link from 'next/link';

const base =
  'group relative inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-[-0.01em] transition-all duration-300 ease-out will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-400 disabled:opacity-50';

const sizes = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-6 py-3.5 text-[0.95rem]',
  lg: 'px-7 py-4 text-base sm:px-9 sm:py-[1.15rem] sm:text-[1.05rem]',
};

const variants = {
  primary:
    'sheen bg-gradient-to-b from-brand-400 to-brand-600 text-white shadow-[0_18px_45px_-16px_rgba(47,107,255,0.85)] hover:-translate-y-0.5 hover:shadow-[0_26px_60px_-16px_rgba(47,107,255,0.95)] active:translate-y-0',
  secondary:
    'glass text-white/90 hover:border-white/25 hover:bg-white/10 hover:-translate-y-0.5 active:translate-y-0',
  ghost: 'text-white/70 hover:text-white',
  light:
    'sheen bg-white text-navy-950 shadow-[0_18px_45px_-16px_rgba(255,255,255,0.35)] hover:-translate-y-0.5 active:translate-y-0',
};

export default function Button({
  href = '#',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  icon = true,
  ...rest
}) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const isHash = href.startsWith('#');
  // Calendly, mailto, tel — anything leaving the app opens in a new tab so the
  // visitor never loses the page. rel is required alongside target="_blank".
  const isExternal = /^(https?:)?\/\//.test(href) || /^(mailto|tel):/.test(href);

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {icon ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
        </svg>
      ) : null}
    </>
  );

  if (isHash || isExternal) {
    return (
      <a
        href={href}
        className={cls}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={cls} {...rest}>
      {content}
    </Link>
  );
}
