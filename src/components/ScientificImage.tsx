import React, { useEffect, useState } from 'react';
import { Microscope } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assetUrl';

interface ScientificImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ScientificImage: React.FC<ScientificImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = resolveAssetUrl(src);

  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-900 text-slate-200 p-6 border border-slate-800 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Microscope className="w-8 h-8 text-cyan-400 mb-3" />
        <p className="text-sm font-medium text-center text-slate-200">{fallbackTitle || alt}</p>
        <p className="text-xs text-slate-400 mt-1 text-center">Ilustração científica do Laboratório Linguístico</p>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
