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
            ? 'bg-[#174D38] text-[#EFE6D1] border border-[#B9A477]/50'
            : 'bg-[#ECE8DA] text-[#174D38] border border-[#DDD7C5]'
        } ${className}`}
      >
        <span className="font-serif text-4xl font-semibold tracking-wider">
          {STUDIO_INFO.monogram}
        </span>
        <span
          className={`mt-1 font-serif text-sm tracking-[0.2em] uppercase ${
            isDark ? 'text-[#D6C39A]' : 'text-[#766238]'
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
