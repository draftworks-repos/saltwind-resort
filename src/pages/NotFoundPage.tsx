import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FloatingAccent, PaperPlaneSvg, SeagullSvg } from '../components/FlyingElements';

export function NotFoundPage() {
  return (
    <section className="relative w-full min-h-[78vh] pt-32 pb-20 px-6 flex flex-col items-center justify-center text-center bg-[#FAF9F6] paper-grain overflow-x-clip">
      <FloatingAccent className="hidden sm:block absolute top-32 left-[14%] w-28 opacity-85">
        <PaperPlaneSvg className="w-full h-full anim-float" />
      </FloatingAccent>
      <FloatingAccent className="hidden sm:block absolute bottom-24 right-[14%] w-24 opacity-65">
        <SeagullSvg className="w-full h-full anim-glide" />
      </FloatingAccent>

      <p className="font-script text-4xl sm:text-5xl text-[#E4703A]">Lost at low tide</p>
      <h1 className="font-display text-6xl sm:text-8xl text-[#1D2A44] mt-2 leading-none">
        404
      </h1>
      <p className="text-base sm:text-lg text-[#1D2A44]/75 mt-5 max-w-md leading-relaxed">
        That postcard drifted off course. Let us take you back to the cove or browse our sunlit
        stays.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 h-12 px-6 bg-[#1D2A44] text-[#FFFFFF] text-sm font-medium hover:bg-[#E4703A] transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <Link
          to="/stays"
          className="inline-flex items-center gap-2 h-12 px-6 border border-[#1D2A44]/25 bg-[#FFFFFF] text-[#1D2A44] text-sm font-medium hover:bg-[#DCEBF5] transition-colors whitespace-nowrap"
        >
          Explore stays
        </Link>
      </div>
    </section>
  );
}
