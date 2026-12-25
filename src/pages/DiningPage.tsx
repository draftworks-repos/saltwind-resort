import React, { useMemo, useState } from 'react';
import { Clock } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { FULL_MENU, type Dish } from '../data/resort';
import { formatINR } from '../utils/booking';
import { ScrapbookFrame } from '../components/ScrapbookFrame';
import { TableBookingForm } from '../components/BookingForms';
import { FloatingAccent, ButterflySvg, PalmLeafSvg } from '../components/FlyingElements';

const CATEGORIES: Array<'All' | Dish['category']> = [
  'All',
  'Small Plates',
  'Wood-Fired Flatbreads',
  'Coastal Mains',
  'Desserts',
  'Zero-Proof & Cocktails',
];

export function DiningPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | Dish['category']>('All');

  const groups = useMemo(() => {
    const activeCats =
      selectedCategory === 'All'
        ? (CATEGORIES.slice(1) as Dish['category'][])
        : [selectedCategory];

    return activeCats.map((cat) => ({
      category: cat,
      items: FULL_MENU.filter((dish) => dish.category === cat),
    }));
  }, [selectedCategory]);

  return (
    <div className="w-full pt-24 sm:pt-32 pb-20 sm:pb-28 bg-[#FAF9F6] paper-grain min-h-screen overflow-x-clip">
      <section className="relative px-6 sm:px-10 lg:px-16 pb-16">
        <FloatingAccent className="hidden md:block absolute top-0 right-[6%] w-24 opacity-55">
          <PalmLeafSvg className="w-full h-full" flip />
        </FloatingAccent>
        <FloatingAccent className="hidden sm:block absolute bottom-6 left-[5%] w-14 opacity-80">
          <ButterflySvg className="w-full h-full" />
        </FloatingAccent>

        <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-script text-3xl sm:text-4xl text-[#E4703A]">Saltwind Kitchen</p>
            <h1 className="font-display text-4xl sm:text-6xl text-[#1D2A44] leading-[1.03] tracking-tight">
              Menus written by the <em className="italic">morning catch</em>
            </h1>
            <p className="text-base text-[#1D2A44]/78 leading-relaxed max-w-xl">
              From blistered sourdough flatbreads to kokum-bright seafood and slow coconut curries,
              every dish shares our love for unhurried coastal cooking. All prices below are
              illustrative sample rates in INR.
            </p>
            <div className="pt-3 space-y-1.5 text-sm text-[#1D2A44]/80">
              <p className="flex items-center gap-2 font-medium text-[#1D2A44]">
                <Clock className="w-4 h-4 text-[#E4703A]" />
                Daily Kitchen Timings
              </p>
              <p className="pl-6">{SITE_CONFIG.hours.breakfast}</p>
              <p className="pl-6">{SITE_CONFIG.hours.lunch}</p>
              <p className="pl-6">{SITE_CONFIG.hours.dinner}</p>
              <p className="pl-6">{SITE_CONFIG.hours.bar}</p>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-6 items-center">
            <ScrapbookFrame
              assetKey="rest_interior"
              variant="gold"
              tilt={-2.2}
              aspectClass="aspect-[4/5]"
              caption="Dining Room"
              eager
            />
            <div className="mt-10">
              <ScrapbookFrame
                assetKey="rest_terrace"
                variant="stamp"
                stampBg="soft"
                tilt={2.0}
                aspectClass="aspect-[4/5]"
                caption="Salt Terrace"
                eager
              />
            </div>
          </div>
        </div>
      </section>

      {/* Food list by category */}
      <section className="px-6 sm:px-10 lg:px-16 py-14 bg-[#FFFFFF] border-y border-[#1D2A44]/10">
        <div className="w-full max-w-[1440px] mx-auto">
          <div className="flex flex-wrap items-center gap-2 pb-8 mb-10 border-b border-[#1D2A44]/12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#1D2A44] text-[#FFFFFF]'
                    : 'bg-[#FAF9F6] text-[#1D2A44] hover:bg-[#FBE3D0]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-14">
            {groups.map((group) => (
              <div key={group.category}>
                <h2 className="font-display italic text-3xl sm:text-4xl text-[#1D2A44] mb-6 pb-2 border-b border-[#C49A50]/40">
                  {group.category}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                  {group.items.map((dish) => (
                    <article
                      key={dish.id}
                      className="flex items-start justify-between gap-6 pb-5 border-b border-[#1D2A44]/8"
                    >
                      <div className="min-w-0">
                        <h3 className="font-display text-lg sm:text-xl text-[#1D2A44]">
                          {dish.name}
                        </h3>
                        <p className="text-xs text-[#1D2A44]/55 mt-0.5">{dish.dietary}</p>
                        <p className="text-sm text-[#1D2A44]/76 mt-1.5 leading-relaxed">
                          {dish.description}
                        </p>
                      </div>
                      <p className="font-display text-lg text-[#E4703A] tabular-nums whitespace-nowrap shrink-0">
                        {formatINR(dish.price)}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-[#1D2A44]/60 mt-10">
            Sample menu and illustrative prices in INR. Dishes shift daily with seasonal produce and
            coastal catch.
          </p>
        </div>
      </section>

      {/* Table booking request */}
      <section className="px-6 sm:px-10 lg:px-16 pt-20">
        <div className="w-full max-w-5xl mx-auto bg-[#FFFFFF] border border-[#C49A50]/45 shadow-scrapbook p-6 sm:p-10">
          <p className="font-script text-3xl text-[#E4703A]">Save a breeze-side seat</p>
          <h2 className="font-display text-3xl sm:text-4xl text-[#1D2A44] mt-1 mb-6">
            Request a <em className="italic">table</em>
          </h2>
          <TableBookingForm />
        </div>
      </section>
    </div>
  );
}
