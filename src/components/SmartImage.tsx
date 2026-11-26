import { useState } from 'react';
import { HeartPulse } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SmartImage({ src, alt, className = '', loading = 'lazy' }: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FEF9C3] via-white to-[#FEF08A]/50 text-zinc-700 p-6 text-center ${className}`}
      >
        <HeartPulse className="w-8 h-8 text-[#CA8A04] mb-3" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-zinc-700 max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
