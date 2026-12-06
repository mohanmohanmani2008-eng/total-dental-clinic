import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ClinicImage({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFF6FF] via-[#E0EEFF] to-[#DBEAFE] text-[#0B1F3A] p-6 text-center ${className}`}
      >
        <ShieldCheck className="w-8 h-8 text-[#0284C7] mb-2" aria-hidden="true" />
        <p className="font-display text-sm font-semibold tracking-tight">
          {title || 'TOTAL DENTAL CLINIC'}
        </p>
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
