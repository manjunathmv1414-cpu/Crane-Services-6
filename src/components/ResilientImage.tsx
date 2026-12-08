import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  fallbackTitle,
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#0A1D0A] text-[#EFF1ED] blueprint-grid-dark border border-[#717744]/30 p-6 ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <svg viewBox="0 0 80 60" fill="none" className="w-14 h-10 mb-3 opacity-70" aria-hidden="true">
          <line x1="12" y1="50" x2="54" y2="12" stroke="#BCBD8B" strokeWidth="2.5" />
          <line x1="54" y1="12" x2="54" y2="34" stroke="#BCBD8B" strokeWidth="1.2" />
          <rect x="49" y="34" width="10" height="8" fill="#99120B" />
          <rect x="8" y="46" width="28" height="8" stroke="#717744" strokeWidth="1.2" />
        </svg>
        <span className="font-mono text-xs text-[#BCBD8B] text-center max-w-[24ch]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0A1D0A] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
};
