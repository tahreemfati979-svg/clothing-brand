import React, { useEffect, useState } from 'react';
import { Shirt } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || 'Garment preview'}
        className={`flex flex-col items-center justify-center bg-[#f4f4f2] text-[#5f5e5e] p-4 text-center ${className}`}
      >
        <Shirt className="w-7 h-7 stroke-[1.25] mb-2 text-[#7a5823]" />
        {fallbackTitle && (
          <span className="text-xs font-medium tracking-wide uppercase">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
};
