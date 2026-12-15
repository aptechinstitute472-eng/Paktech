import { useState } from 'react';
import { Laptop, Monitor, Smartphone, Tablet, Watch } from 'lucide-react';
import { DeviceCategory } from '../types/marketplace';

interface DeviceImageProps {
  src: string;
  alt: string;
  category: DeviceCategory;
  className?: string;
}

export function DeviceImage({ src, alt, category, className = '' }: DeviceImageProps) {
  const [hasError, setHasError] = useState(false);

  const renderFallbackIcon = () => {
    switch (category) {
      case 'mobile':
        return <Smartphone className="w-10 h-10 mb-2 text-slate-400" strokeWidth={1.5} />;
      case 'laptop':
        return <Laptop className="w-10 h-10 mb-2 text-slate-400" strokeWidth={1.5} />;
      case 'tablet':
        return <Tablet className="w-10 h-10 mb-2 text-slate-400" strokeWidth={1.5} />;
      case 'computer':
        return <Monitor className="w-10 h-10 mb-2 text-slate-400" strokeWidth={1.5} />;
      case 'smartwatch':
        return <Watch className="w-10 h-10 mb-2 text-slate-400" strokeWidth={1.5} />;
    }
  };

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-500 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        {renderFallbackIcon()}
        <span className="text-xs font-medium text-slate-600 line-clamp-2 max-w-[200px]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
