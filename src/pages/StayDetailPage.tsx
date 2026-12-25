import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, MessageCircle, Phone, Users, Maximize2, BedDouble } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { STAYS } from '../data/resort';
import { formatINR } from '../utils/booking';
import { ScrapbookFrame } from '../components/ScrapbookFrame';
import { RoomBookingForm } from '../components/BookingForms';
import { NotFoundPage } from './NotFoundPage';

export function StayDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const stay = STAYS.find((s) => s.slug === slug);

  if (!stay) {
    return <NotFoundPage />;
  }

  return (
    <div className="w-full pt-24 sm:pt-32 pb-20 sm:pb-28 bg-[#FAF9F6] paper-grain min-h-screen overflow-x-clip">
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <Link
          to="/stays"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#1D2A44]/80 hover:text-[#E4703A] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all stays
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Framed photos */}
          <div className="lg:col-span-7 space-y-8">
            <ScrapbookFrame
              assetKey={stay.gallery[0]}
              variant="polaroid"
              tilt={-1.2}
              aspectClass="aspect-[16/10]"
              caption={stay.name}
              subCaption={stay.viewLabel}
              eager
              sizes="(max-width: 1024px) 95vw, 56vw"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <ScrapbookFrame
                assetKey={stay.gallery[1]}
                variant="taped"
                tilt={1.6}
                aspectClass="aspect-[4/3]"
              />
              <ScrapbookFrame
                assetKey={stay.gallery[2]}
                variant="gold"
                tilt={-1.4}
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>

          {/* Stay details */}
          <div className="lg:col-span-5 space-y-6">
            <p className="font-script text-3xl text-[#E4703A]">{stay.category}</p>
            <h1 className="font-display text-4xl sm:text-5xl text-[#1D2A44] leading-[1.05] tracking-tight">
              {stay.name}
            </h1>
            <p className="font-display text-3xl text-[#E4703A] tabular-nums">
              {formatINR(stay.pricePerNight)}
              <span className="text-sm font-sans text-[#1D2A44]/65"> / night (sample rate)</span>
            </p>
            <p className="text-base text-[#1D2A44]/80 leading-relaxed">{stay.description}</p>

            {/* Quick specs */}
            <div className="grid grid-cols-3 gap-4 py-5 border-y border-[#1D2A44]/12 text-sm text-[#1D2A44]">
              <div className="flex flex-col gap-1">
                <Users className="w-4 h-4 text-[#C49A50]" />
                <span className="text-xs text-[#1D2A44]/60">Guests</span>
                <span className="font-medium tabular-nums">Up to {stay.maxGuests}</span>
              </div>
              <div className="flex flex-col gap-1">
                <Maximize2 className="w-4 h-4 text-[#C49A50]" />
                <span className="text-xs text-[#1D2A44]/60">Floor area</span>
                <span className="font-medium tabular-nums">{stay.sizeSqm} sqm</span>
              </div>
              <div className="flex flex-col gap-1">
                <BedDouble className="w-4 h-4 text-[#C49A50]" />
                <span className="text-xs text-[#1D2A44]/60">Bedding</span>
                <span className="font-medium">{stay.bedConfig}</span>
              </div>
            </div>

            <div>
              <h2 className="font-display italic text-xl text-[#1D2A44] mb-3">
                Included highlights
              </h2>
              <ul className="space-y-2.5 text-sm text-[#1D2A44]/80">
                {stay.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#E4703A] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 h-11 px-5 text-sm font-medium bg-[#1D2A44] text-[#FFFFFF] hover:bg-[#E4703A] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                Call to book
              </a>
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-5 text-sm font-medium border border-[#1D2A44]/25 bg-[#FFFFFF] text-[#1D2A44] hover:bg-[#FBE3D0] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                Chat with us
              </a>
            </div>
          </div>
        </div>

        {/* Embedded room booking request */}
        <section className="mt-20 bg-[#FFFFFF] border border-[#C49A50]/45 shadow-scrapbook p-6 sm:p-10">
          <div className="mb-6">
            <p className="font-script text-3xl text-[#E4703A]">Hold a conversation</p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1D2A44] mt-1">
              Request the <em className="italic">{stay.name}</em>
            </h2>
          </div>
          <RoomBookingForm defaultStay={stay.name} />
        </section>
      </div>
    </div>
  );
}
