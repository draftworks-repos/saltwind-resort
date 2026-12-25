import React, { useMemo, useState } from 'react';
import { EXTENDED_GALLERY, type GalleryItem } from '../data/resort';
import { ScrapbookFrame } from '../components/ScrapbookFrame';
import { Lightbox } from '../components/Lightbox';
import { FloatingAccent, PaperPlaneSvg } from '../components/FlyingElements';

const FILTERS: Array<'All' | GalleryItem['category']> = ['All', 'Stays', 'Dining', 'Shore', 'Moments'];

export function GalleryPage() {
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visible = useMemo(() => {
    if (filter === 'All') return EXTENDED_GALLERY;
    return EXTENDED_GALLERY.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <div className="w-full pt-24 sm:pt-32 pb-20 sm:pb-28 bg-[#FAF9F6] paper-grain min-h-screen overflow-x-clip">
      <section className="relative px-6 sm:px-10 lg:px-16 pb-12 border-b border-[#1D2A44]/10">
        <FloatingAccent className="hidden md:block absolute top-4 right-[8%] w-24 opacity-75">
          <PaperPlaneSvg className="w-full h-full anim-float" />
        </FloatingAccent>

        <div className="w-full max-w-[1440px] mx-auto">
          <p className="font-script text-3xl sm:text-4xl text-[#E4703A]">Pinned moments</p>
          <h1 className="font-display text-4xl sm:text-6xl text-[#1D2A44] mt-1 tracking-tight">
            The <em className="italic">scrapbook</em> gallery
          </h1>
          <p className="text-base text-[#1D2A44]/75 mt-4 max-w-2xl">
            Click any frame to open the full view. Use left and right arrow keys to flip through.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setActiveIndex(null);
                }}
                className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  filter === cat
                    ? 'bg-[#1D2A44] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] border border-[#1D2A44]/18 text-[#1D2A44] hover:bg-[#DCEBF5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 sm:px-10 lg:px-16 pt-14">
        <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12 items-center">
          {visible.map((item, idx) => (
            <div key={item.id} className={idx % 2 === 1 ? 'lg:mt-6' : ''}>
              <ScrapbookFrame
                assetKey={item.image}
                variant={item.frameVariant}
                stampBg="soft"
                tilt={item.tilt}
                aspectClass={idx % 3 === 0 ? 'aspect-[4/5]' : 'aspect-[4/3]'}
                caption={item.title}
                subCaption={item.caption}
                onClick={() => setActiveIndex(idx)}
                ariaLabel={`Open photo: ${item.title}`}
              />
            </div>
          ))}
        </div>
      </section>

      <Lightbox
        items={visible}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelectIndex={setActiveIndex}
      />
    </div>
  );
}
