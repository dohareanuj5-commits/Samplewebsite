interface AurenLogoProps {
  tone?: 'dark' | 'light';
}

export function AurenLogo({ tone = 'dark' }: AurenLogoProps) {
  const titleColor = tone === 'light' ? 'text-[#F8F6F2]' : 'text-[#0F2A2E]';
  const subColor = tone === 'light' ? 'text-[#E3ECE8]/80' : 'text-[#725A32]';
  const strokeColor = tone === 'light' ? '#F8F6F2' : '#0F2A2E';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M11 6.5C8.5 6.5 6.8 8.6 7.1 11.4C7.5 14.9 9 18.8 10.3 23.6C10.8 25.4 12.6 25.6 13.4 23.8L15 20.1C15.4 19.2 16.6 19.2 17 20.1L18.6 23.8C19.4 25.6 21.2 25.4 21.7 23.6C23 18.8 24.5 14.9 24.9 11.4C25.2 8.6 23.5 6.5 21 6.5C18.9 6.5 17.5 7.9 16 7.9C14.5 7.9 13.1 6.5 11 6.5Z"
          stroke={strokeColor}
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25.5 4.2V7.4M23.9 5.8H27.1"
          stroke="#B89B6A"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[20px] font-semibold tracking-[0.18em] uppercase ${titleColor}`}
        >
          AUREN
        </span>
        <span className={`text-[11px] font-medium tracking-[0.06em] mt-1 ${subColor}`}>
          Dental Studio
        </span>
      </span>
    </span>
  );
}
