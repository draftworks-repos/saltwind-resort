import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SIGNATURE_DISHES } from '../data/resort';
import { formatINR } from '../utils/booking';
import { ScrapbookFrame } from './ScrapbookFrame';

export function DishSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    // Ignore drag start on interactive buttons/links inside
    if ((e.target as HTMLElement).closest('button, a')) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
    };
    setIsDragging(true);
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || !dragState.current.active) return;
    const dx = e.clientX - dragState.current.startX;
    el.scrollLeft = dragState.current.scrollLeft - dx * 1.15;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || !dragState.current.active) return;
    dragState.current.active = false;
    setIsDragging(false);
    if (el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
  };

  const nudge = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(420, el.clientWidth * 0.8);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <div className="w-full">
      <div className="px-6 sm:px-10 lg:px-16 flex items-center justify-between gap-4 mb-6">
        <p className="text-xs sm:text-sm text-[#1D2A44]/65">
          Drag sideways or use the arrows to browse tonight’s wood-fired plates.
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Scroll dishes left"
            className="w-10 h-10 flex items-center justify-center border border-[#1D2A44]/20 bg-[#FFFFFF] text-[#1D2A44] hover:bg-[#DCEBF5] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Scroll dishes right"
            className="w-10 h-10 flex items-center justify-center border border-[#1D2A44]/20 bg-[#FFFFFF] text-[#1D2A44] hover:bg-[#DCEBF5] transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`flex gap-6 sm:gap-8 overflow-x-auto no-scrollbar px-6 sm:px-10 lg:px-16 py-6 select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ scrollSnapType: isDragging ? 'none' : 'x proximity' }}
      >
        {SIGNATURE_DISHES.map((dish, idx) => {
          const variant =
            idx % 4 === 0 ? 'polaroid' : idx % 4 === 1 ? 'taped' : idx % 4 === 2 ? 'gold' : 'stamp';
          return (
            <div
              key={dish.id}
              className="w-[80vw] sm:w-[330px] lg:w-[360px] shrink-0"
              style={{ scrollSnapAlign: 'start' }}
            >
              <ScrapbookFrame
                assetKey={dish.image || 'dish_1'}
                variant={variant}
                stampBg="soft"
                tilt={dish.tilt ?? 0}
                aspectClass="aspect-[4/3]"
                caption={dish.name}
                subCaption={`${dish.dietary} · ${formatINR(dish.price)} sample`}
                imgClassName="pointer-events-none"
                sizes="(max-width: 640px) 80vw, 360px"
              >
                <p className="text-xs text-[#1D2A44]/75 mt-2 leading-relaxed line-clamp-2">
                  {dish.description}
                </p>
              </ScrapbookFrame>
            </div>
          );
        })}
      </div>
    </div>
  );
}
