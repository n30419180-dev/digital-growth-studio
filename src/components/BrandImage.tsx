import { useState } from 'react';
import { STUDIO_INFO } from '../data/catalogue';

interface BrandImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackVariant?: 'light' | 'dark';
}

export function BrandImage({
  src,
  alt,
  className = '',
  fallbackVariant = 'light',
}: BrandImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const isDark = fallbackVariant === 'dark';
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-6 text-center ${
          isDark
            ? 'bg-[#032A18] text-[#F5E7C1] border border-[#C89B2E]/50'
            : 'bg-[#F3EEE3] text-[#032A18] border border-[#E2D9C8]'
        } ${className}`}
      >
        <span className="font-serif text-4xl font-semibold tracking-wider">
          {STUDIO_INFO.monogram}
        </span>
        <span
          className={`mt-1 font-serif text-sm tracking-[0.2em] uppercase ${
            isDark ? 'text-[#E2B64D]' : 'text-[#845A06]'
          }`}
        >
          {STUDIO_INFO.name}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
