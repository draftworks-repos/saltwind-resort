import React, { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { RoomBookingForm, TableBookingForm } from '../components/BookingForms';
import { FloatingAccent, SeagullSvg } from '../components/FlyingElements';

export function ContactPage() {
  const [tab, setTab] = useState<'room' | 'table'>('room');

  return (
    <div className="w-full pt-24 sm:pt-32 pb-20 sm:pb-28 bg-[#FAF9F6] paper-grain min-h-screen overflow-x-clip">
      <section className="relative px-6 sm:px-10 lg:px-16 pb-14 border-b border-[#1D2A44]/10">
        <FloatingAccent className="hidden md:block absolute top-2 right-[8%] w-24 opacity-70">
          <SeagullSvg className="w-full h-full anim-glide" />
        </FloatingAccent>

        <div className="w-full max-w-[1440px] mx-auto">
          <p className="font-script text-3xl sm:text-4xl text-[#E4703A]">Say hello</p>
          <h1 className="font-display text-4xl sm:text-6xl text-[#1D2A44] mt-1 tracking-tight">
            Reach the <em className="italic">front desk</em>
          </h1>
          <p className="text-base text-[#1D2A44]/75 mt-4 max-w-2xl">
            Call, send a WhatsApp note, or write a stay or table request below. Our team replies
            personally every day between 7:00 AM and 11:00 PM.
          </p>
        </div>
      </section>

      <section className="px-6 sm:px-10 lg:px-16 pt-14">
        <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact details & illustrated headland schematic */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#C49A50]/45 p-6 shadow-scrapbook space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E4703A] shrink-0 mt-1" />
                <div className="text-sm text-[#1D2A44]/85 space-y-0.5">
                  <p className="font-medium text-[#1D2A44]">Address</p>
                  <p>{SITE_CONFIG.addressLines[0]}</p>
                  <p>{SITE_CONFIG.addressLines[1]}</p>
                  <p className="text-xs text-[#1D2A44]/55 pt-1 tabular-nums">
                    {SITE_CONFIG.coordinates}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#E4703A] shrink-0 mt-1" />
                <div className="text-sm text-[#1D2A44]/85">
                  <p className="font-medium text-[#1D2A44]">Telephone</p>
                  <a href={SITE_CONFIG.phoneHref} className="hover:text-[#E4703A] transition-colors">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#E4703A] shrink-0 mt-1" />
                <div className="text-sm text-[#1D2A44]/85">
                  <p className="font-medium text-[#1D2A44]">Email</p>
                  <a href={SITE_CONFIG.emailHref} className="hover:text-[#E4703A] transition-colors">
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#E4703A] shrink-0 mt-1" />
                <div className="text-xs text-[#1D2A44]/78 space-y-1">
                  <p className="text-sm font-medium text-[#1D2A44]">Hours</p>
                  <p>{SITE_CONFIG.hours.reception}</p>
                  <p>{SITE_CONFIG.hours.breakfast}</p>
                  <p>{SITE_CONFIG.hours.lunch}</p>
                  <p>{SITE_CONFIG.hours.dinner}</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 h-10 px-4 text-xs font-medium bg-[#1D2A44] text-[#FFFFFF] hover:bg-[#E4703A] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call to book
                </a>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-10 px-4 text-xs font-medium border border-[#1D2A44]/25 text-[#1D2A44] hover:bg-[#FBE3D0] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Chat with us
                </a>
              </div>
            </div>

            {/* Postcard directions sketch */}
            <div className="bg-[#DCEBF5]/60 border border-[#1D2A44]/15 p-5">
              <p className="text-xs font-medium text-[#1D2A44]/70 mb-3">
                Finding the headland (demo schematic)
              </p>
              <svg viewBox="0 0 320 150" className="w-full h-auto" aria-hidden="true">
                <path d="M0 100C70 86 120 120 200 94C250 78 290 88 320 80V150H0V100Z" fill="#DCEBF5" />
                <path d="M0 116C80 104 160 132 240 112C280 102 300 108 320 104V150H0V116Z" fill="#1D2A44" fillOpacity="0.14" />
                <path
                  d="M28 42C88 52 132 68 188 76C222 80 248 68 264 56"
                  stroke="#E4703A"
                  strokeWidth="2.4"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="28" cy="42" r="5" fill="#1D2A44" />
                <text x="16" y="30" fontSize="10" fill="#1D2A44" fontFamily="DM Sans">
                  Coastal Hwy
                </text>
                <circle cx="264" cy="56" r="7" fill="#E4703A" stroke="#FFFFFF" strokeWidth="2" />
                <text x="208" y="38" fontSize="11" fontStyle="italic" fill="#1D2A44" fontFamily="Fraunces">
                  Saltwind Cove
                </text>
              </svg>
            </div>
          </div>

          {/* Booking form card */}
          <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#C49A50]/45 shadow-scrapbook p-6 sm:p-10">
            <div
              role="tablist"
              aria-label="Request form type"
              className="flex items-center gap-2 border-b border-[#1D2A44]/12 pb-4 mb-6"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'room'}
                onClick={() => setTab('room')}
                className={`px-6 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  tab === 'room'
                    ? 'bg-[#1D2A44] text-[#FFFFFF]'
                    : 'bg-[#FAF9F6] text-[#1D2A44] hover:bg-[#DCEBF5]'
                }`}
              >
                Room
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'table'}
                onClick={() => setTab('table')}
                className={`px-6 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  tab === 'table'
                    ? 'bg-[#1D2A44] text-[#FFFFFF]'
                    : 'bg-[#FAF9F6] text-[#1D2A44] hover:bg-[#DCEBF5]'
                }`}
              >
                Table
              </button>
            </div>

            {tab === 'room' ? <RoomBookingForm /> : <TableBookingForm />}
          </div>
        </div>
      </section>
    </div>
  );
}
