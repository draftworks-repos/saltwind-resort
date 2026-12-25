import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ABOUT_TIMELINE } from '../data/resort';
import { ArtPlate } from '../components/ArtPlates';
import { ScrapbookFrame } from '../components/ScrapbookFrame';

export function AboutPage() {
  return (
    <div className="w-full pt-24 sm:pt-32 pb-20 sm:pb-28 bg-[#FAF9F6] paper-grain min-h-screen overflow-x-clip">
      {/* Intro */}
      <section className="px-6 sm:px-10 lg:px-16 pb-14">
        <div className="w-full max-w-[1440px] mx-auto">
          <p className="font-script text-3xl sm:text-4xl text-[#E4703A]">Our story</p>
          <h1 className="font-display text-4xl sm:text-6xl text-[#1D2A44] mt-1 tracking-tight max-w-4xl">
            Built to feel like a <em className="italic">summer letter</em> from the coast
          </h1>
          <p className="text-base sm:text-lg text-[#1D2A44]/78 mt-5 max-w-2xl leading-relaxed">
            Saltwind Resort &amp; Kitchen was sketched on the back of a menu over monsoon tea —
            whitewashed walls, wide shaded verandas, cashew-wood cooking, and enough breathing room
            to hear the bay from every pillow.
          </p>
        </div>
      </section>

      {/* Wide unframed about_wide panorama */}
      <section className="w-full h-[300px] sm:h-[400px] lg:h-[460px]">
        <ArtPlate id="about_wide" title="Saltwind Headland · Est. 2014 (demo)" />
      </section>

      {/* Philosophy & overlapping photos */}
      <section className="px-6 sm:px-10 lg:px-16 py-20">
        <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-6 items-center">
            <ScrapbookFrame
              assetKey="welcome_1"
              variant="polaroid"
              tilt={-2.5}
              aspectClass="aspect-[4/5]"
              caption="Lime plaster & cotton"
            />
            <div className="mt-10">
              <ScrapbookFrame
                assetKey="welcome_2"
                variant="taped"
                tilt={2.4}
                aspectClass="aspect-[4/5]"
                caption="Morning shore walk"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl sm:text-5xl text-[#1D2A44]">
              Small on purpose, <em className="italic">generous in pace</em>
            </h2>
            <p className="text-base text-[#1D2A44]/80 leading-relaxed">
              We never built automated check-in kiosks or crowded buffets. When you submit a room or
              table request here, someone at the wooden desk picks up the phone, checks the breeze
              and the calendar, and calls you back directly.
            </p>
            <p className="text-base text-[#1D2A44]/80 leading-relaxed">
              This website is a playful, frontend-only demo showcasing Saltwind Resort &amp;
              Kitchen’s world with sample INR rates and illustrative reviews.
            </p>
            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                to="/stays"
                className="inline-flex items-center gap-2 h-11 px-6 bg-[#1D2A44] text-[#FFFFFF] text-sm font-medium hover:bg-[#E4703A] transition-colors whitespace-nowrap"
              >
                Explore stays
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/dining"
                className="inline-flex items-center gap-2 h-11 px-6 border border-[#1D2A44]/25 bg-[#FFFFFF] text-[#1D2A44] text-sm font-medium hover:bg-[#DCEBF5] transition-colors whitespace-nowrap"
              >
                Visit the kitchen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-6 sm:px-10 lg:px-16 py-16 bg-[#FFFFFF] border-t border-[#1D2A44]/10">
        <div className="w-full max-w-[1440px] mx-auto">
          <p className="font-script text-3xl text-[#E4703A]">Chapters</p>
          <h2 className="font-display text-3xl sm:text-4xl text-[#1D2A44] mt-1 mb-10">
            Sample milestone journal
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ABOUT_TIMELINE.map((item) => (
              <article
                key={item.year}
                className="pt-5 border-t border-[#C49A50]/60 space-y-2"
              >
                <p className="font-display text-3xl text-[#E4703A] tabular-nums">{item.year}</p>
                <h3 className="font-display italic text-xl text-[#1D2A44]">{item.title}</h3>
                <p className="text-sm text-[#1D2A44]/75 leading-relaxed">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
