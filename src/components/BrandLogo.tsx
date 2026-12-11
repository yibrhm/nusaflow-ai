interface BrandLogoProps {
  variant?: 'dark' | 'light';
}

export function BrandLogo({ variant = 'dark' }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="8"
          fill={isLight ? '#FFFFFF' : '#153B70'}
        />
        <path
          d="M9 21V11L16 17.5L23 11V21"
          stroke={isLight ? '#153B70' : '#FFFFFF'}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="9"
          cy="11"
          r="2"
          fill={isLight ? '#2563EB' : '#EAF2FF'}
        />
        <circle
          cx="16"
          cy="17.5"
          r="2"
          fill={isLight ? '#2563EB' : '#60A5FA'}
        />
        <circle
          cx="23"
          cy="11"
          r="2"
          fill={isLight ? '#2563EB' : '#EAF2FF'}
        />
      </svg>
      <span
        className={`text-lg font-bold tracking-tight ${
          isLight ? 'text-white' : 'text-[#153B70]'
        }`}
      >
        NusaFlow <span className={isLight ? 'text-[#93C5FD]' : 'text-[#2563EB]'}>AI</span>
      </span>
    </span>
  );
}
