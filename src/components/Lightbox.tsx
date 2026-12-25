import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ASSETS, type GalleryItem } from '../data/resort';
import { buildPexelsSrcSet, buildPexelsUrl } from '../utils/booking';
import { ArtPlate } from './ArtPlates';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onSelectIndex }: LightboxProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onSelectIndex((activeIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

  if (!isOpen || activeIndex === null) return null;

  const item = items[activeIndex];
  const asset = ASSETS[item.image];
  const src = asset.url ? buildPexelsUrl(asset.url, 1600) : null;
  const srcSet = asset.url ? buildPexelsSrcSet(asset.url, [960, 1280, 1600]) : '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery photo: ${item.title}`}
      className="fixed inset-0 z-[120] bg-[#1D2A44]/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FAF9F6] p-4 sm:p-6 shadow-2xl border border-[#C49A50]/50"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#1D2A44]/12">
          <div className="min-w-0">
            <p className="text-xs text-[#1D2A44]/60 tabular-nums">
              {activeIndex + 1} / {items.length} · {item.category}
            </p>
            <h3 className="font-display italic text-xl sm:text-2xl text-[#1D2A44] truncate">
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enlarged photo"
            className="w-10 h-10 flex items-center justify-center border border-[#1D2A44]/20 text-[#1D2A44] hover:bg-[#1D2A44] hover:text-[#FFFFFF] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative aspect-[16/10] w-full bg-[#DCEBF5]/40 overflow-hidden">
          {src ? (
            <img
              src={src}
              srcSet={srcSet || undefined}
              sizes="(max-width: 1024px) 95vw, 860px"
              alt={asset.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : asset.artPlate ? (
            <ArtPlate id={asset.artPlate} title={item.title} />
          ) : null}
        </div>

        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#1D2A44]/80">{item.caption}</p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex - 1 + items.length) % items.length)}
              aria-label="Previous photo"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#1D2A44]/20 text-[#1D2A44] hover:bg-[#DCEBF5] transition-colors whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              Prev
            </button>
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
              aria-label="Next photo"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#1D2A44]/20 text-[#1D2A44] hover:bg-[#DCEBF5] transition-colors whitespace-nowrap"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
