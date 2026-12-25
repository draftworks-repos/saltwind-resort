import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { AMENITIES } from '../data/resort';
import { ScrapbookFrame } from '../components/ScrapbookFrame';
import { FloatingAccent, HotAirBalloonSvg, SailboatSvg } from '../components/FlyingElements';

export function AmenitiesPage() {
  return (
    <div className="w-full pt-24 sm:pt-32 pb-20 sm:pb-28 bg-[#FAF9F6] paper-grain min-h-screen overflow-x-clip">
      <section className="relative px-6 sm:px-10 lg:px-16 pb-14 border-b border-[#1D2A44]/10">
        <FloatingAccent className="hidden md:block absolute top-0 right-[8%] w-20 opacity-75">
          <HotAirBalloonSvg className="w-full h-full anim-float" />
        </FloatingAccent>
        <FloatingAccent className="hidden sm:block bottom-4 right-[20%] absolute w-24 opacity-60">
          <SailboatSvg className="w-full h-full anim-bob" />
        </FloatingAccent>

        <div className="w-full max-w-[1440px] mx-auto">
          <p className="font-script text-3xl sm:text-4xl text-[#E4703A]">Between swim &amp; supper</p>
          <h1 className="font-display text-4xl sm:text-6xl text-[#1D2A44] mt-1 tracking-tight">
            Resort <em className="italic">amenities</em>
          </h1>
          <p className="text-base text-[#1D2A44]/75 mt-4 max-w-2xl leading-relaxed">
            Eight calm spaces spread across our palm garden and headland — from saltwater swims and
            herbal spa oils to creative afternoons for little sailors.
          </p>
        </div>
      </section>

      <section className="px-6 sm:px-10 lg:px-16 pt-16 space-y-20">
        <div className="w-full max-w-[1440px] mx-auto space-y-20">
          {AMENITIES.map((amenity, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <div
                key={amenity.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                  <ScrapbookFrame
                    assetKey={amenity.image}
                    variant={amenity.frameVariant}
                    stampBg="soft"
                    tilt={amenity.tilt}
                    aspectClass="aspect-[4/3]"
                  />
                </div>
                <div className={`lg:col-span-6 space-y-4 ${reverse ? 'lg:order-1' : ''}`}>
                  <span className="font-sans text-xs tabular-nums text-[#C49A50] tracking-[0.14em]">
                    0{idx + 1}
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl text-[#1D2A44]">
                    {amenity.name}
                  </h2>
                  <p className="text-base text-[#1D2A44]/80 leading-relaxed max-w-xl">
                    {amenity.shortText}
                  </p>
                  <p className="text-sm text-[#1D2A44]/72 leading-relaxed max-w-xl">
                    {amenity.details}
                  </p>
                  <p className="inline-flex items-center gap-2 text-sm text-[#1D2A44] pt-2">
                    <Clock className="w-4 h-4 text-[#E4703A]" />
                    {amenity.hours}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="w-full max-w-[1440px] mx-auto pt-10 border-t border-[#1D2A44]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-display italic text-2xl text-[#1D2A44]">
            Ready to spend a week wandering the cove?
          </p>
          <Link
            to="/stays"
            className="inline-flex items-center gap-2 h-12 px-6 bg-[#1D2A44] text-[#FFFFFF] text-sm font-medium hover:bg-[#E4703A] transition-colors self-start sm:self-auto whitespace-nowrap"
          >
            Browse stays
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
