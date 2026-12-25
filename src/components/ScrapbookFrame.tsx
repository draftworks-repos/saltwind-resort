import React, { useState } from 'react';
import { ASSETS, type AssetKey } from '../data/resort';
import { buildPexelsSrcSet, buildPexelsUrl } from '../utils/booking';
import { ArtPlate } from './ArtPlates';

export type FrameVariant = 'polaroid' | 'gold' | 'stamp' | 'taped';

interface ScrapbookFrameProps {
  assetKey: AssetKey;
  variant?: FrameVariant;
  caption?: string;
  subCaption?: string;
  aspectClass?: string;
  tilt?: number;
  eager?: boolean;
  sizes?: string;
  stampBg?: 'soft' | 'sky' | 'peach' | 'white';
  className?: string;
  imgClassName?: string;
  onClick?: () => void;
  ariaLabel?: string;
  children?: React.ReactNode;
}

export function ScrapbookFrame({
  assetKey,
  variant = 'polaroid',
  caption,
  subCaption,
  aspectClass = 'aspect-[4/3]',
  tilt = 0,
  eager = false,
  sizes = '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 32vw',
  stampBg = 'soft',
  className = '',
  imgClassName = '',
  onClick,
  ariaLabel,
  children,
}: ScrapbookFrameProps) {
  const [imgError, setImgError] = useState(false);
  const asset = ASSETS[assetKey];
  const srcSet = asset.url ? buildPexelsSrcSet(asset.url, [640, 960, 1280, 1600]) : '';
  const src = asset.url ? buildPexelsUrl(asset.url, eager ? 1600 : 1280) : null;
  const displayCaption = caption ?? asset.caption;

  const media = (
    <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#DCEBF5]/50`}>
      {src && !imgError ? (
        <img
          src={src}
          srcSet={srcSet || undefined}
          sizes={sizes}
          alt={asset.alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${imgClassName}`}
        />
      ) : asset.artPlate ? (
        <ArtPlate id={asset.artPlate} title={displayCaption} />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-[#DCEBF5] via-[#FAF9F6] to-[#FBE3D0] flex items-center justify-center p-6 text-center">
          <span className="font-display italic text-lg text-[#1D2A44]/80">
            {displayCaption || 'Saltwind Coast'}
          </span>
        </div>
      )}
    </div>
  );

  const stampBgClass =
    stampBg === 'sky'
      ? 'stamp-perforated-sky'
      : stampBg === 'peach'
        ? 'stamp-perforated-peach'
        : stampBg === 'white'
          ? 'stamp-perforated-white'
          : '';

  const style: React.CSSProperties = {
    transform: tilt ? `rotate(${tilt}deg)` : undefined,
  };

  let inner: React.ReactNode;

  if (variant === 'gold') {
    inner = (
      <div
        className={`relative bg-[#FAF9F6] p-3.5 sm:p-4 border border-[#C49A50] shadow-scrapbook transition-transform duration-300 ease-out ${
          onClick ? 'group-hover:-translate-y-1' : ''
        }`}
      >
        <div className="border border-[#C49A50]/45 p-1.5 bg-[#FFFFFF]">{media}</div>
        {(displayCaption || subCaption || children) && (
          <div className="pt-3 text-center">
            {displayCaption && (
              <p className="font-display italic text-sm sm:text-base text-[#1D2A44]">
                {displayCaption}
              </p>
            )}
            {subCaption && (
              <p className="text-xs text-[#1D2A44]/65 mt-0.5">{subCaption}</p>
            )}
            {children}
          </div>
        )}
      </div>
    );
  } else if (variant === 'stamp') {
    inner = (
      <div
        className={`stamp-perforated ${stampBgClass} transition-transform duration-300 ease-out ${
          onClick ? 'group-hover:-translate-y-1' : ''
        }`}
      >
        {media}
        {(displayCaption || subCaption || children) && (
          <div className="pt-3.5 px-0.5">
            {displayCaption && (
              <p className="font-display italic text-base sm:text-lg text-[#1D2A44] leading-snug">
                {displayCaption}
              </p>
            )}
            {subCaption && (
              <p className="text-xs text-[#1D2A44]/65 mt-1">{subCaption}</p>
            )}
            {children}
          </div>
        )}
      </div>
    );
  } else if (variant === 'taped') {
    inner = (
      <div
        className={`relative bg-[#FFFFFF] p-2.5 sm:p-3 shadow-scrapbook transition-transform duration-300 ease-out ${
          onClick ? 'group-hover:-translate-y-1' : ''
        }`}
      >
        <span
          aria-hidden="true"
          className="tape-strip absolute -top-2.5 left-5 w-14 h-4 -rotate-6 z-10 pointer-events-none"
        />
        <span
          aria-hidden="true"
          className="tape-strip-sky absolute -top-2.5 right-5 w-14 h-4 rotate-6 z-10 pointer-events-none"
        />
        {media}
        {(displayCaption || subCaption || children) && (
          <div className="pt-3 pb-0.5 px-1">
            {displayCaption && (
              <p className="font-display italic text-sm sm:text-base text-[#1D2A44]">
                {displayCaption}
              </p>
            )}
            {subCaption && (
              <p className="text-xs text-[#1D2A44]/65 mt-0.5">{subCaption}</p>
            )}
            {children}
          </div>
        )}
      </div>
    );
  } else {
    // Classic white polaroid with deeper bottom chin
    inner = (
      <div
        className={`relative bg-[#FFFFFF] p-3 pb-5 sm:p-3.5 sm:pb-6 shadow-polaroid transition-transform duration-300 ease-out ${
          onClick ? 'group-hover:-translate-y-1' : ''
        }`}
      >
        {media}
        {(displayCaption || subCaption || children) && (
          <div className="pt-3.5 px-1">
            {displayCaption && (
              <p className="font-display italic text-base sm:text-lg text-[#1D2A44] leading-snug">
                {displayCaption}
              </p>
            )}
            {subCaption && (
              <p className="text-xs text-[#1D2A44]/65 mt-1 leading-relaxed">{subCaption}</p>
            )}
            {children}
          </div>
        )}
      </div>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel || `View ${displayCaption || 'photo'}`}
        style={style}
        className={`group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E4703A] ${className}`}
      >
        {inner}
      </button>
    );
  }

  return (
    <figure style={style} className={`group block w-full ${className}`}>
      {inner}
    </figure>
  );
}
