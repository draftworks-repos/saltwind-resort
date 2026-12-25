import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MENU_LINKS } from '../data/resort';

export function Footer() {
  return (
    <footer className="relative w-full bg-[#1D2A44] text-[#FAF9F6] pt-16 sm:pt-24 overflow-hidden">
      <div className="w-full px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#FAF9F6]/15">
          {/* Brand summary */}
          <div className="md:col-span-4 space-y-4">
            <p className="font-script text-3xl text-[#FBE3D0]">Sun, salt &amp; wood-fire</p>
            <p className="text-sm text-[#FAF9F6]/75 leading-relaxed max-w-sm">
              A twenty-four-key coastal resort and open-flame kitchen perched above a calm South Goa
              cove. Unhurried stays, bright plates, and warm calls to confirm every visit.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#FAF9F6] text-[#1D2A44] hover:bg-[#FBE3D0] transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5" />
                Call to book
              </a>
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-[#FAF9F6]/30 text-[#FAF9F6] hover:bg-[#E4703A] hover:border-[#E4703A] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Chat with us
              </a>
            </div>
          </div>

          {/* Explore links */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#C49A50] mb-4">
              Explore
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5 text-sm">
              {MENU_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#FAF9F6]/80 hover:text-[#FBE3D0] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="md:col-span-3 space-y-2.5 text-sm text-[#FAF9F6]/80">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#C49A50] mb-4">
              Contact
            </h3>
            <p>{SITE_CONFIG.addressLines[0]}</p>
            <p>{SITE_CONFIG.addressLines[1]}</p>
            <p className="pt-2">
              <a href={SITE_CONFIG.phoneHref} className="hover:text-[#FBE3D0] transition-colors">
                {SITE_CONFIG.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={SITE_CONFIG.emailHref} className="hover:text-[#FBE3D0] transition-colors">
                {SITE_CONFIG.email}
              </a>
            </p>
          </div>

          {/* Hours */}
          <div className="md:col-span-2 space-y-2 text-xs text-[#FAF9F6]/75">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#C49A50] mb-4">
              Kitchen Hours
            </h3>
            <p>{SITE_CONFIG.hours.breakfast}</p>
            <p>{SITE_CONFIG.hours.lunch}</p>
            <p>{SITE_CONFIG.hours.dinner}</p>
            <p>{SITE_CONFIG.hours.bar}</p>
          </div>
        </div>

        <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#FAF9F6]/60">
          <p>{SITE_CONFIG.demoNotice}</p>
          <p>© {new Date().getFullYear()} {SITE_CONFIG.fullName}</p>
        </div>
      </div>

      {/* Giant edge-to-edge Saltwind wordmark */}
      <div className="w-full overflow-hidden pt-2 pb-1 sm:pb-0 select-none pointer-events-none">
        <p className="font-display italic text-[22vw] leading-[0.82] tracking-[-0.04em] text-[#FAF9F6] text-center whitespace-nowrap">
          Saltwind
        </p>
      </div>
    </footer>
  );
}
