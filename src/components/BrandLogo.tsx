import { useState } from 'react';
import { LOGO_IMAGE_URL } from '../data/branchData';

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-10 w-auto object-contain shrink-0' }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <span className="inline-flex items-center gap-1.5 font-title text-deep-navy whitespace-nowrap shrink-0">
        <span className="text-sm font-bold tracking-tight text-sky-blue">woongjin</span>
        <span className="text-sm font-bold tracking-tight text-deep-navy">PREED</span>
      </span>
    );
  }

  return (
    <img
      src={LOGO_IMAGE_URL}
      alt="woongjin PREED 웅진프리드라이프"
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
    />
  );
}
