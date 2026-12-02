import { useState } from 'react';

interface ClinicImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  objectPosition?: string;
  eager?: boolean;
  fallbackTitle?: string;
}

export function ClinicImage({
  src,
  alt,
  width,
  height,
  className = '',
  objectPosition = 'center center',
  eager = false,
  fallbackTitle = 'Auren Dental Studio',
}: ClinicImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#E3ECE8] text-[#0F2A2E] p-6 text-center ${className}`}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="mb-2 opacity-70"
        >
          <path
            d="M11 6.5C8.5 6.5 6.8 8.6 7.1 11.4C7.5 14.9 9 18.8 10.3 23.6C10.8 25.4 12.6 25.6 13.4 23.8L15 20.1C15.4 19.2 16.6 19.2 17 20.1L18.6 23.8C19.4 25.6 21.2 25.4 21.7 23.6C23 18.8 24.5 14.9 24.9 11.4C25.2 8.6 23.5 6.5 21 6.5C18.9 6.5 17.5 7.9 16 7.9C14.5 7.9 13.1 6.5 11 6.5Z"
            stroke="#0F2A2E"
            strokeWidth="1.35"
          />
        </svg>
        <span className="font-serif text-lg font-semibold">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding={eager ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
}
