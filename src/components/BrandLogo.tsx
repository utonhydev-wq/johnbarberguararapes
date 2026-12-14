import { useState } from 'react';
import { BUSINESS } from '../data/business';

interface BrandLogoProps {
  sizeClass?: string;
  priority?: boolean;
  noScale?: boolean;
  className?: string;
}

export function BrandLogo({
  sizeClass = 'w-11 h-11',
  priority = false,
  noScale = false,
  className = '',
}: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`relative rounded-full aspect-square overflow-hidden bg-[#000000] border border-[#C89B3C]/40 shrink-0 flex items-center justify-center transition-[border-color,box-shadow] duration-200 ${sizeClass} ${className}`}
    >
      {!imgFailed ? (
        <img
          src={BUSINESS.logoSrc}
          alt="Logo oficial John Barber — Estilo em cada corte, EST. 2023"
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : undefined}
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-contain select-none ${
            noScale ? 'p-1' : 'scale-[1.06]'
          }`}
        />
      ) : (
        <svg
          viewBox="0 0 120 120"
          role="img"
          aria-label="Emblema John Barber — Estilo em cada corte, EST. 2023"
          className="w-full h-full bg-[#141311]"
        >
          <circle cx="60" cy="60" r="56" fill="#141311" stroke="#C89B3C" strokeWidth="1.5" />
          <g stroke="#F5F2EC" strokeWidth="1.8" strokeLinecap="round" fill="none">
            <path d="M51 30 L66 44" />
            <path d="M69 30 L54 44" />
          </g>
          <text x="41" y="42" fill="#E8E3DA" fontSize="8" fontFamily="sans-serif" letterSpacing="1.2">
            EST.
          </text>
          <text x="70" y="42" fill="#E8E3DA" fontSize="8" fontFamily="sans-serif" letterSpacing="1.2">
            2023
          </text>
          <text
            x="60"
            y="64"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13.5"
            fontWeight="700"
            fontFamily="serif"
            letterSpacing="0.8"
          >
            JOHN BARBER
          </text>
          <text
            x="60"
            y="77"
            textAnchor="middle"
            fill="#C89B3C"
            fontSize="6.2"
            fontFamily="sans-serif"
            letterSpacing="1.4"
          >
            ESTILO EM CADA CORTE
          </text>
        </svg>
      )}
    </div>
  );
}
