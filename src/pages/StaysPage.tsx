import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal, X, ArrowRight } from 'lucide-react';
import { STAYS } from '../data/resort';
import { filterStays, formatINR } from '../utils/booking';
import { ScrapbookFrame } from '../components/ScrapbookFrame';
import { FloatingAccent, SeagullSvg, SunSvg } from '../components/FlyingElements';

const GUEST_OPTIONS = [1, 2, 3, 4, 6];
const MAX_PRICE_CEILING = 35000;

export function StaysPage() {
  const [minGuests, setMinGuests] = useState(1);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE_CEILING);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filtered = useMemo(
    () => filterStays(STAYS, { minGuests, maxPrice }),
    [minGuests, maxPrice],
  );

  const resetFilters = () => {
    setMinGuests(1);
    setMaxPrice(MAX_PRICE_CEILING);
  };

  const hasActiveFilter = minGuests > 1 || maxPrice < MAX_PRICE_CEILING;

  const filterControls = (
    <div className="space-y-6 lg:space-y-0 lg:flex lg:items-center lg:gap-10">
      <div>
        <span className="block text-xs font-medium text-[#1D2A44]/70 mb-2">
          Minimum guests
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {GUEST_OPTIONS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setMinGuests(g)}
              className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                minGuests === g
                  ? 'bg-[#1D2A44] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] border border-[#1D2A44]/18 text-[#1D2A44] hover:bg-[#DCEBF5]'
              }`}
            >
              {g === 1 ? 'Any' : `${g}+`}
            </button>
          ))}
        </div>
      </div>

      <div className="lg:min-w-[260px] flex-1 max-w-sm">
        <div className="flex items-center justify-between text-xs mb-2">
          <label htmlFor="stays-price-range" className="font-medium text-[#1D2A44]/70">
            Max sample price / night
          </label>
          <span className="font-display text-sm text-[#E4703A] tabular-nums">
            {formatINR(maxPrice)}
          </span>
        </div>
        <input
          id="stays-price-range"
          type="range"
          min={9000}
          max={MAX_PRICE_CEILING}
          step={1000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#E4703A] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-[#1D2A44]/50 tabular-nums mt-1">
          <span>₹9,000</span>
          <span>₹35,000</span>
        </div>
      </div>

      {hasActiveFilter && (
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs font-medium underline underline-offset-4 text-[#1D2A44]/75 hover:text-[#E4703A] whitespace-nowrap"
        >
          Reset filters
        </button>
      )}
    </div>
  );

  return (
    <div className="w-full pt-24 sm:pt-32 pb-20 sm:pb-28 bg-[#FAF9F6] paper-grain min-h-screen overflow-x-clip">
      <section className="relative px-6 sm:px-10 lg:px-16 pb-12 border-b border-[#1D2A44]/10">
        <FloatingAccent className="hidden md:block absolute top-0 right-[8%] w-20 opacity-75">
          <SunSvg className="w-full h-full" />
        </FloatingAccent>
        <FloatingAccent className="hidden sm:block absolute bottom-6 right-[20%] w-24 opacity-60">
          <SeagullSvg className="w-full h-full anim-glide" />
        </FloatingAccent>

        <div className="w-full max-w-[1440px] mx-auto">
          <p className="font-script text-3xl sm:text-4xl text-[#E4703A]">Stay by the sea</p>
          <h1 className="font-display text-4xl sm:text-6xl text-[#1D2A44] mt-1 tracking-tight">
            Cottages, suites &amp; <em className="italic">cliffside villas</em>
          </h1>
          <p className="text-base text-[#1D2A44]/75 mt-4 max-w-2xl leading-relaxed">
            Every stay is a request — pick the space that feels right, and our front desk will call
            you personally to confirm seasonal dates and rates.
          </p>

          {/* Desktop inline filter bar */}
          <div className="hidden lg:block mt-10 pt-6 border-t border-[#1D2A44]/10">
            <div className="flex items-end justify-between gap-6">
              {filterControls}
              <p className="text-xs text-[#1D2A44]/65 tabular-nums whitespace-nowrap">
                Showing {filtered.length} of {STAYS.length} stays
              </p>
            </div>
          </div>

          {/* Mobile & Tablet filter trigger */}
          <div className="lg:hidden mt-8 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 h-11 px-5 text-sm font-medium bg-[#1D2A44] text-[#FFFFFF] hover:bg-[#E4703A] transition-colors whitespace-nowrap"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filter stays{hasActiveFilter ? ' (active)' : ''}
            </button>
            <p className="text-xs text-[#1D2A44]/65 tabular-nums">
              {filtered.length} of {STAYS.length}
            </p>
          </div>
        </div>
      </section>

      {/* Results grid */}
      <section className="px-6 sm:px-10 lg:px-16 pt-14">
        <div className="w-full max-w-[1440px] mx-auto">
          {filtered.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#C49A50]/45 p-10 text-center max-w-xl mx-auto">
              <p className="font-display italic text-2xl text-[#1D2A44]">
                No stays match those filters yet.
              </p>
              <p className="text-sm text-[#1D2A44]/72 mt-2">
                Try lowering the guest count or raising the sample nightly budget.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 h-11 px-6 text-sm font-medium bg-[#1D2A44] text-[#FFFFFF] hover:bg-[#E4703A] transition-colors"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-9 lg:gap-11">
              {filtered.map((stay) => (
                <Link
                  key={stay.id}
                  to={`/stays/${stay.slug}`}
                  className="group block focus-visible:outline-2 focus-visible:outline-[#E4703A]"
                >
                  <ScrapbookFrame
                    assetKey={stay.image}
                    variant="polaroid"
                    tilt={stay.tilt * 0.75}
                    aspectClass="aspect-[4/3]"
                    caption={stay.name}
                    subCaption={`${stay.category} · Up to ${stay.maxGuests} guests · ${stay.sizeSqm} sqm`}
                  >
                    <p className="text-xs text-[#1D2A44]/72 mt-2 leading-relaxed">
                      {stay.shortNote}
                    </p>
                    <div className="mt-4 pt-3 border-t border-[#1D2A44]/10 flex items-center justify-between gap-2">
                      <span className="font-display text-lg text-[#E4703A] tabular-nums">
                        {formatINR(stay.pricePerNight)}
                        <span className="text-[11px] font-sans text-[#1D2A44]/60"> / night*</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1D2A44] group-hover:text-[#E4703A] transition-colors">
                        View stay
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </ScrapbookFrame>
                </Link>
              ))}
            </div>
          )}

          <p className="text-xs text-[#1D2A44]/60 mt-10">
            *Sample nightly prices shown in INR are illustrative only. Bookings are confirmed by
            phone.
          </p>
        </div>
      </section>

      {/* Bottom drawer filter sheet for mobile & tablet */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter stays"
          className="fixed inset-0 z-[90] lg:hidden bg-[#1D2A44]/55 backdrop-blur-[2px] flex items-end"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-full bg-[#FAF9F6] border-t border-[#C49A50]/60 p-6 pb-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#1D2A44]/12">
              <h2 className="font-display italic text-2xl text-[#1D2A44]">Filter stays</h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close filters"
                className="w-10 h-10 flex items-center justify-center border border-[#1D2A44]/20 text-[#1D2A44]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {filterControls}

            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="mt-7 w-full h-12 bg-[#1D2A44] text-[#FFFFFF] text-sm font-medium hover:bg-[#E4703A] transition-colors"
            >
              Show {filtered.length} {filtered.length === 1 ? 'stay' : 'stays'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
