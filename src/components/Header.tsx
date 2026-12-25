import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MessageCircle, Phone, X, Menu } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MENU_LINKS, type AssetKey } from '../data/resort';
import { ScrapbookFrame } from './ScrapbookFrame';

gsap.registerPlugin(useGSAP);

interface HeaderProps {
  onReserveClick?: () => void;
}

export function Header({ onReserveClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [previewKey, setPreviewKey] = useState<AssetKey>('hero_main');
  const [previewNote, setPreviewNote] = useState<string>('Return to the cove');
  const [scrolled, setScrolled] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Subtle surface shift on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll & Escape handler when overlay open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  // Fullscreen circular clip-path reveal from exact center "Menu" button position
  useGSAP(
    () => {
      const el = overlayRef.current;
      if (!el || !menuOpen) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const items = el.querySelectorAll('[data-menu-item]');
      const photo = el.querySelector('[data-menu-photo]');

      if (reduced) {
        gsap.set(el, { clipPath: 'circle(150% at 50% 34px)', opacity: 1 });
        gsap.set(items, { y: 0, opacity: 1 });
        if (photo) gsap.set(photo, { opacity: 1, scale: 1 });
        return;
      }

      gsap.fromTo(
        el,
        { clipPath: 'circle(24px at 50% 34px)', opacity: 0.92 },
        {
          clipPath: 'circle(155% at 50% 34px)',
          opacity: 1,
          duration: 0.58,
          ease: 'power3.out',
        },
      );

      gsap.fromTo(
        items,
        { y: 38, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.52,
          stagger: 0.055,
          delay: 0.14,
          ease: 'power3.out',
        },
      );

      if (photo) {
        gsap.fromTo(
          photo,
          { opacity: 0, scale: 0.94, y: 18 },
          { opacity: 1, scale: 1, y: 0, duration: 0.6, delay: 0.18, ease: 'power3.out' },
        );
      }
    },
    { scope: overlayRef, dependencies: [menuOpen] },
  );

  const handleReserve = () => {
    setMenuOpen(false);
    if (onReserveClick) {
      onReserveClick();
      return;
    }
    const target = document.getElementById('reserve');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#reserve');
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 h-16 sm:h-[72px] px-4 sm:px-8 lg:px-12 grid grid-cols-3 items-center transition-colors duration-300 ${
          scrolled
            ? 'bg-[#FAF9F6]/94 backdrop-blur-md border-b border-[#1D2A44]/10'
            : 'bg-[#FAF9F6]/70 backdrop-blur-[2px]'
        }`}
      >
        {/* Left: Logo */}
        <div className="flex items-center justify-start min-w-0">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[#1D2A44] hover:opacity-80 transition-opacity whitespace-nowrap shrink-0"
          >
            <svg
              viewBox="0 0 28 28"
              fill="none"
              className="w-6 h-6 shrink-0"
              aria-hidden="true"
            >
              <circle cx="14" cy="14" r="11" stroke="#1D2A44" strokeWidth="1.4" />
              <circle cx="14" cy="11" r="4" fill="#E4703A" />
              <path
                d="M5 17C8 15 11 19 14 17C17 15 20 19 23 17"
                stroke="#1D2A44"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-display italic text-xl sm:text-2xl tracking-tight leading-none">
              Saltwind
            </span>
          </Link>
        </div>

        {/* Center: EXACTLY centered Menu button */}
        <div className="flex items-center justify-center">
          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="fullscreen-menu"
            className="inline-flex items-center justify-center gap-2 h-10 px-4 sm:px-5 text-sm font-medium text-[#1D2A44] border border-[#1D2A44]/20 bg-[#FFFFFF]/90 hover:bg-[#DCEBF5] transition-colors whitespace-nowrap shrink-0"
          >
            <Menu className="w-4 h-4 shrink-0" />
            <span>Menu</span>
          </button>
        </div>

        {/* Right: Call & Reserve */}
        <div className="flex items-center justify-end gap-2 sm:gap-4 shrink-0">
          <a
            href={SITE_CONFIG.phoneHref}
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-[#1D2A44] hover:text-[#E4703A] transition-colors whitespace-nowrap shrink-0 px-1 py-2"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" />
            <span>Call</span>
          </a>
          <button
            type="button"
            onClick={handleReserve}
            className="inline-flex items-center justify-center h-10 px-3.5 sm:px-5 text-xs sm:text-sm font-medium bg-[#1D2A44] text-[#FFFFFF] hover:bg-[#E4703A] transition-colors whitespace-nowrap shrink-0"
          >
            Reserve
          </button>
        </div>
      </header>

      {/* Fullscreen overlay menu revealing outward from center Menu button */}
      {menuOpen && (
        <div
          id="fullscreen-menu"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[100] bg-[#FAF9F6] paper-grain flex flex-col overflow-y-auto"
          style={{ clipPath: 'circle(24px at 50% 34px)' }}
        >
          {/* Overlay top bar with Close in exact same center spot */}
          <div className="h-16 sm:h-[72px] px-4 sm:px-8 lg:px-12 grid grid-cols-3 items-center shrink-0 border-b border-[#1D2A44]/10">
            <div className="flex items-center justify-start">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="font-display italic text-xl sm:text-2xl text-[#1D2A44] whitespace-nowrap"
              >
                Saltwind
              </Link>
            </div>

            <div className="flex items-center justify-center">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  menuBtnRef.current?.focus();
                }}
                aria-label="Close menu"
                autoFocus
                className="inline-flex items-center justify-center gap-2 h-10 px-4 sm:px-5 text-sm font-medium text-[#FFFFFF] bg-[#1D2A44] hover:bg-[#E4703A] transition-colors whitespace-nowrap shrink-0"
              >
                <X className="w-4 h-4 shrink-0" />
                <span>Close</span>
              </button>
            </div>

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={handleReserve}
                className="text-sm font-medium text-[#1D2A44] underline underline-offset-4 hover:text-[#E4703A] whitespace-nowrap"
              >
                Reserve
              </button>
            </div>
          </div>

          {/* Overlay body: Large italic links + hover-swapped framed photo */}
          <div className="flex-1 w-full px-6 sm:px-12 lg:px-20 py-6 sm:py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <nav aria-label="Primary pages" className="lg:col-span-7 flex flex-col gap-1 sm:gap-1.5">
              {MENU_LINKS.map((link, idx) => {
                const isActive = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    data-menu-item
                    to={link.to}
                    onMouseEnter={() => {
                      setPreviewKey(link.image);
                      setPreviewNote(link.note);
                    }}
                    onFocus={() => {
                      setPreviewKey(link.image);
                      setPreviewNote(link.note);
                    }}
                    onClick={() => setMenuOpen(false)}
                    className={`group flex items-baseline gap-4 py-0.5 transition-colors ${
                      isActive ? 'text-[#E4703A]' : 'text-[#1D2A44] hover:text-[#E4703A]'
                    }`}
                  >
                    <span className="font-sans text-xs tabular-nums text-[#1D2A44]/45 w-6 shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-display italic text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] tracking-tight">
                      {link.label}
                    </span>
                    <span className="hidden sm:inline font-script text-2xl text-[#C49A50] opacity-0 group-hover:opacity-100 transition-opacity">
                      {link.note}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div data-menu-photo className="hidden lg:flex lg:col-span-5 flex-col items-center">
              <div className="w-full max-w-md">
                <ScrapbookFrame
                  assetKey={previewKey}
                  variant="polaroid"
                  caption={previewNote}
                  aspectClass="aspect-[4/3]"
                  tilt={2.2}
                  eager
                />
              </div>
            </div>
          </div>

          {/* Overlay footer contacts */}
          <div
            data-menu-item
            className="shrink-0 px-6 sm:px-12 lg:px-20 py-6 border-t border-[#1D2A44]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-[#1D2A44]/80"
          >
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-[#E4703A] transition-colors"
              >
                <Phone className="w-4 h-4" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <span aria-hidden="true" className="hidden sm:inline text-[#1D2A44]/25">
                ·
              </span>
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#E4703A] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat with us
              </a>
              <span aria-hidden="true" className="hidden sm:inline text-[#1D2A44]/25">
                ·
              </span>
              <a
                href={SITE_CONFIG.emailHref}
                className="hover:text-[#E4703A] transition-colors"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
            <p className="text-xs text-[#1D2A44]/60">{SITE_CONFIG.addressLines[0]}</p>
          </div>
        </div>
      )}
    </>
  );
}
