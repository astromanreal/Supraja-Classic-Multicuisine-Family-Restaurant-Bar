import { UtensilsCrossed } from 'lucide-react';
import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-burgundy-900 via-charcoal-850 to-charcoal-950 p-6 text-center text-cream-100"
      >
        <UtensilsCrossed className="h-8 w-8 text-gold-400" aria-hidden="true" />
        <p className="mt-3 font-display text-lg font-medium">{fallbackLabel || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
