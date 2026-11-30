'use client';

import React from 'react';
import { cn } from '@/utils/cn';

interface TripCoverImageProps {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

const GRADIENT_FALLBACKS = [
  'from-violet-900 to-blue-900',
  'from-rose-900 to-orange-900',
  'from-emerald-900 to-teal-900',
  'from-blue-900 to-cyan-900',
  'from-amber-900 to-rose-900',
];

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

const DEFAULT_FALLBACK = '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fd%2Fdb%2FOoty_lake.jpg';

export const TripCoverImage = React.memo(function TripCoverImage({
  src,
  alt,
  className,
  priority = false,
}: TripCoverImageProps) {
  const [imgSrc, setImgSrc] = React.useState(src);
  const [hasError, setHasError] = React.useState(false);

  React.useEffect(() => {
    setImgSrc(src);
    setHasError(false);
  }, [src]);

  const gradient = GRADIENT_FALLBACKS[hashString(alt) % GRADIENT_FALLBACKS.length];

  if (!imgSrc || hasError) {
    return (
      <div
        className={cn('absolute inset-0 bg-gradient-to-br', gradient, className)}
        aria-hidden="true"
      />
    );
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      className={cn('absolute inset-0 w-full h-full object-cover', className)}
      onError={() => {
        if (imgSrc && !imgSrc.includes('Ooty_lake.jpg')) {
          setImgSrc(DEFAULT_FALLBACK);
        } else {
          setHasError(true);
        }
      }}
    />
  );
});
