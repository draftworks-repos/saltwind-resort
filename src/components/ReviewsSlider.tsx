import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { REVIEWS } from '../data/resort';

export function ReviewsSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduced) return;

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % REVIEWS.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [paused]);

  const ordered = [
    REVIEWS[active % REVIEWS.length],
    REVIEWS[(active + 1) % REVIEWS.length],
    REVIEWS[(active + 2) % REVIEWS.length],
  ];

  return (
    <div
      className="w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {ordered.map((review, idx) => {
          const tilt = idx === 0 ? -1.4 : idx === 1 ? 1.1 : -0.9;
          const bgClass =
            review.accent === 'sky'
              ? 'bg-[#DCEBF5]/55'
              : review.accent === 'peach'
                ? 'bg-[#FBE3D0]/55'
                : 'bg-[#FFFFFF]';

          return (
            <article
              key={`${review.id}-${idx}`}
              style={{ transform: `rotate(${tilt}deg)` }}
              className={`relative p-6 sm:p-7 border border-[#C49A50]/45 shadow-scrapbook flex flex-col justify-between min-h-[260px] transition-transform duration-300 hover:rotate-0 ${bgClass} ${
                idx === 2 ? 'hidden lg:flex' : idx === 1 ? 'hidden md:flex' : 'flex'
              }`}
            >
              {/* Postcard top divider with stamp & label */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#1D2A44]/12">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#1D2A44]/60">
                    Sample review
                  </p>
                  <div className="flex items-center gap-0.5 mt-1.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className={`w-3.5 h-3.5 ${
                          starIdx < review.rating
                            ? 'fill-[#E4703A] text-[#E4703A]'
                            : 'text-[#1D2A44]/20'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <div className="border border-dashed border-[#1D2A44]/35 px-2.5 py-1.5 text-center bg-[#FAF9F6]/80 shrink-0">
                  <span className="block font-sans text-[9px] tracking-[0.12em] uppercase text-[#1D2A44]/65">
                    {review.postmark}
                  </span>
                </div>
              </div>

              <blockquote className="font-display italic text-lg sm:text-xl text-[#1D2A44] leading-snug my-5">
                “{review.quote}”
              </blockquote>

              <div className="flex items-center gap-3 pt-3 border-t border-[#1D2A44]/10">
                <span className="w-10 h-10 bg-[#1D2A44] text-[#FAF9F6] font-display italic text-sm flex items-center justify-center shrink-0">
                  {review.initials}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#1D2A44] truncate">{review.nameLabel}</p>
                  <p className="text-xs text-[#1D2A44]/65 truncate">
                    {review.stayLabel} · {review.monthLabel}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Slider controls */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {REVIEWS.map((r, i) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show sample review ${i + 1}`}
              className={`h-2 transition-all duration-300 ${
                i === active ? 'w-8 bg-[#E4703A]' : 'w-2 bg-[#1D2A44]/25 hover:bg-[#1D2A44]/50'
              }`}
            />
          ))}
          <span className="ml-3 text-xs text-[#1D2A44]/60">
            {paused ? 'Paused on hover' : 'Auto-sliding'}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActive((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length)}
            aria-label="Previous sample review"
            className="w-10 h-10 flex items-center justify-center border border-[#1D2A44]/20 bg-[#FFFFFF] text-[#1D2A44] hover:bg-[#DCEBF5] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setActive((prev) => (prev + 1) % REVIEWS.length)}
            aria-label="Next sample review"
            className="w-10 h-10 flex items-center justify-center border border-[#1D2A44]/20 bg-[#FFFFFF] text-[#1D2A44] hover:bg-[#DCEBF5] transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
