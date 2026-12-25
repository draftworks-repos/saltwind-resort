import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Clock, Utensils } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import {
  AMENITIES,
  ASSETS,
  EXPERIENCES,
  GALLERY_ITEMS,
  STAYS,
  WELCOME_FACTS,
} from '../data/resort';
import { buildPexelsSrcSet, buildPexelsUrl, formatINR } from '../utils/booking';
import {
  ButterflySvg,
  EagleSvg,
  FloatingAccent,
  HotAirBalloonSvg,
  PalmLeafSvg,
  PaperPlaneSvg,
  SailboatSvg,
  SeagullSvg,
  SunSvg,
} from '../components/FlyingElements';
import { ScrapbookFrame } from '../components/ScrapbookFrame';
import { DishSlider } from '../components/DishSlider';
import { ReviewsSlider } from '../components/ReviewsSlider';
import { Lightbox } from '../components/Lightbox';
import { ReservationBand } from '../components/BookingForms';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HomePageProps {
  reserveTab: 'room' | 'table';
  onReserveTabChange: (tab: 'room' | 'table') => void;
}

export function HomePage({ reserveTab, onReserveTabChange }: HomePageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroWrapRef = useRef<HTMLDivElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const staysGridRef = useRef<HTMLDivElement>(null);
  const expSectionRef = useRef<HTMLElement>(null);
  const expTrackRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  // Pause off-screen ambient SVG loops cleanly
  useEffect(() => {
    const sections = pageRef.current?.querySelectorAll('[data-anim-section]');
    if (!sections || sections.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-paused', !entry.isIntersecting);
        });
      },
      { rootMargin: '120px 0px' },
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Hero frame expands to full screen width on scroll via compositor-only clip-path & scale
        if (heroWrapRef.current && heroMediaRef.current) {
          gsap.fromTo(
            heroMediaRef.current,
            { clipPath: 'inset(0% 7% 0% 7%)', scale: 0.96 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: heroWrapRef.current,
                start: 'top 80%',
                end: 'center 25%',
                scrub: 0.65,
              },
            },
          );
        }

        // Scroll-drift floating SVGs across every section
        const floaters = gsap.utils.toArray<HTMLElement>('[data-float-speed]');
        floaters.forEach((el) => {
          const speed = Number(el.dataset.floatSpeed || '0.2');
          const driftX = Number(el.dataset.floatX || '0');
          const rotate = Number(el.dataset.floatRot || '0');
          gsap.to(el, {
            y: speed * -140,
            x: driftX,
            rotate,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section') || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          });
        });

        // Welcome count-up facts triggered together from container
        const factsGrid = pageRef.current?.querySelector('[data-facts-grid]');
        const counters = gsap.utils.toArray<HTMLElement>('[data-count-target]');
        if (factsGrid && counters.length) {
          counters.forEach((el) => {
            const target = Number(el.dataset.countTarget || '0');
            const suffix = el.dataset.countSuffix || '';
            const counterObj = { val: 0 };
            gsap.to(counterObj, {
              val: target,
              duration: 1.25,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: factsGrid,
                start: 'top 92%',
                once: true,
              },
              onUpdate: () => {
                el.textContent = `${Math.round(counterObj.val)}${suffix}`;
              },
            });
          });
        }

        // Stays 6 polaroid cards fan in gently
        if (staysGridRef.current) {
          const cards = staysGridRef.current.querySelectorAll('[data-stay-card]');
          gsap.fromTo(
            cards,
            { opacity: 0, y: 44, rotate: (i) => (i % 2 === 0 ? -7 : 7), scale: 0.94 },
            {
              opacity: 1,
              y: 0,
              rotate: (i) => STAYS[i]?.tilt ?? 0,
              scale: 1,
              duration: 0.72,
              stagger: 0.08,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: staysGridRef.current,
                start: 'top 80%',
                once: true,
              },
            },
          );
        }

        // Gallery wall subtle settle
        const galCards = gsap.utils.toArray<HTMLElement>('[data-gallery-card]');
        if (galCards.length) {
          gsap.fromTo(
            galCards,
            { opacity: 0, y: 32, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.68,
              stagger: 0.07,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: galCards[0],
                start: 'top 84%',
                once: true,
              },
            },
          );
        }

        // Experiences: pinned horizontal scroll ONLY on laptop & desktop (>= 1024px)
        const desktopMm = gsap.matchMedia();
        desktopMm.add('(min-width: 1024px)', () => {
          const section = expSectionRef.current;
          const track = expTrackRef.current;
          if (!section || !track) return;

          const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

          gsap.to(track, {
            x: () => -getDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: () => `+=${Math.max(420, getDistance())}`,
              pin: true,
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          });
        });

        return () => desktopMm.revert();
      });

      return () => mm.revert();
    },
    { scope: pageRef },
  );

  const heroAsset = ASSETS.hero_main;
  const heroSrcSet = heroAsset.url
    ? buildPexelsSrcSet(heroAsset.url, [800, 1280, 1600, 2400])
    : '';
  const heroSrc = heroAsset.url ? buildPexelsUrl(heroAsset.url, 1600) : '';

  const jumpToTableReserve = () => {
    onReserveTabChange('table');
    document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={pageRef} className="w-full overflow-x-clip">
      {/* ==================== HERO ==================== */}
      <section
        data-anim-section
        className="relative w-full pt-28 sm:pt-32 lg:pt-36 bg-gradient-to-b from-[#DCEBF5]/85 via-[#FAF9F6] to-[#FAF9F6] overflow-x-clip"
      >
        {/* Flying hero elements */}
        <FloatingAccent
          speed={0.28}
          driftX={38}
          rotate={3}
          className="absolute top-24 sm:top-28 left-[5%] w-24 sm:w-32 lg:w-40 opacity-90 z-10"
        >
          <EagleSvg className="w-full h-full anim-glide" />
        </FloatingAccent>

        <FloatingAccent
          speed={0.2}
          driftX={-32}
          rotate={-2}
          className="hidden sm:block absolute top-28 sm:top-32 right-[7%] w-24 sm:w-32 lg:w-36 opacity-85 z-10"
        >
          <EagleSvg className="w-full h-full anim-glide -scale-x-100" />
        </FloatingAccent>

        <FloatingAccent
          speed={-0.15}
          className="hidden md:block absolute top-24 right-[22%] w-16 lg:w-20 opacity-80 z-0"
        >
          <SunSvg className="w-full h-full" />
        </FloatingAccent>

        <FloatingAccent
          speed={0.4}
          driftX={-18}
          className="hidden lg:block absolute top-[260px] left-[4%] w-14 opacity-85 z-10"
        >
          <HotAirBalloonSvg className="w-full h-full anim-float" />
        </FloatingAccent>

        <div className="relative z-10 px-6 sm:px-10 text-center max-w-5xl mx-auto pb-10 sm:pb-14">
          <p className="font-script text-3xl sm:text-5xl text-[#E4703A] leading-tight mb-2">
            Postcards from South Goa
          </p>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-[6.1rem] leading-[0.98] tracking-[-0.03em] text-[#1D2A44]">
            Saltwind <em className="italic font-normal">Resort</em>
            <span className="block text-4xl sm:text-6xl lg:text-[4.6rem] mt-1">
              &amp; Wood-Fired Kitchen
            </span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#1D2A44]/75 max-w-xl mx-auto leading-relaxed">
            A sunlit coastal scrapbook of twenty-four breezy suites, a saltwater pool tucked in
            palms, and long dinners beside the sea breeze.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#reserve"
              onClick={(e) => {
                e.preventDefault();
                onReserveTabChange('room');
                document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 h-12 px-7 text-sm font-medium bg-[#1D2A44] text-[#FFFFFF] hover:bg-[#E4703A] transition-colors whitespace-nowrap"
            >
              Request a stay
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              to="/stays"
              className="inline-flex items-center gap-2 h-12 px-6 text-sm font-medium border border-[#1D2A44]/25 bg-[#FFFFFF]/80 text-[#1D2A44] hover:bg-[#DCEBF5] transition-colors whitespace-nowrap"
            >
              Explore stays
            </Link>
          </div>
        </div>

        {/* Wide unframed hero_main expanding to full viewport width on scroll */}
        <div ref={heroWrapRef} className="relative w-full overflow-hidden">
          <div
            ref={heroMediaRef}
            className="relative w-full aspect-[16/10] sm:aspect-[16/8.2] lg:aspect-[21/9] bg-[#DCEBF5] will-change-transform origin-center"
            style={{ clipPath: 'inset(0% 7% 0% 7%)' }}
          >
            {heroSrc && !heroImgFailed ? (
              <img
                src={heroSrc}
                srcSet={heroSrcSet}
                sizes="100vw"
                alt={heroAsset.alt}
                loading="eager"
                decoding="sync"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#DCEBF5] via-[#FAF9F6] to-[#FBE3D0] flex items-center justify-center">
                <p className="font-display italic text-3xl text-[#1D2A44]">Saltwind Coast</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ==================== 1. WELCOME ==================== */}
      <section
        data-anim-section
        className="relative w-full py-20 sm:py-28 lg:py-32 px-6 sm:px-10 lg:px-16 bg-[#FAF9F6] paper-grain overflow-x-clip"
      >
        <FloatingAccent
          speed={-0.18}
          className="hidden md:block absolute top-14 right-[5%] w-24 opacity-60"
        >
          <PalmLeafSvg className="w-full h-full" flip />
        </FloatingAccent>
        <FloatingAccent
          speed={0.22}
          driftX={20}
          className="hidden sm:block absolute bottom-14 left-[4%] w-16 opacity-85"
        >
          <ButterflySvg className="w-full h-full" />
        </FloatingAccent>

        <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Copy + count-up facts */}
          <div className="lg:col-span-5 space-y-6">
            <p className="font-script text-3xl sm:text-4xl text-[#E4703A]">Slow down by the tide</p>
            <h2 className="font-display text-3xl sm:text-5xl leading-[1.06] tracking-tight text-[#1D2A44]">
              A bright little corner made for <em className="italic">barefoot days</em>
            </h2>
            <p className="text-base text-[#1D2A44]/78 leading-relaxed">
              Saltwind sits quietly above a crescent South Goa bay where mornings start with warm
              filter coffee and eagles gliding off the headland. No loud lobbies or rushing schedules
              — just lime-washed rooms, salt air, and wood smoke drifting from the kitchen terrace.
            </p>
            <p className="text-sm text-[#1D2A44]/68 leading-relaxed">
              Below are a few illustrative sample figures describing our coastal hideaway.
            </p>

            {/* Count-up sample facts */}
            <div
              data-facts-grid
              className="grid grid-cols-2 gap-x-8 gap-y-6 pt-6 border-t border-[#1D2A44]/12"
            >
              {WELCOME_FACTS.map((fact) => (
                <div key={fact.label}>
                  <p
                    data-count-target={fact.value}
                    data-count-suffix={fact.suffix}
                    className="font-display text-4xl sm:text-5xl text-[#1D2A44] tabular-nums leading-none"
                  >
                    {fact.value}
                    {fact.suffix}
                  </p>
                  <p className="text-xs sm:text-sm text-[#1D2A44]/70 mt-2">{fact.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 3 overlapping framed photos */}
          <div className="lg:col-span-7 relative min-h-[420px] sm:min-h-[540px] flex items-center justify-center">
            <div className="grid grid-cols-12 gap-3 sm:gap-0 items-center w-full max-w-2xl">
              <div className="col-span-7 sm:col-span-7 sm:-mr-6 z-20">
                <ScrapbookFrame
                  assetKey="welcome_1"
                  variant="polaroid"
                  tilt={-2.8}
                  aspectClass="aspect-[4/5]"
                />
              </div>
              <div className="col-span-5 sm:col-span-5 space-y-5 sm:space-y-6 z-10 sm:mt-4">
                <ScrapbookFrame
                  assetKey="welcome_2"
                  variant="taped"
                  caption=""
                  tilt={3.1}
                  aspectClass="aspect-[4/3]"
                />
                <div className="sm:-ml-10">
                  <ScrapbookFrame
                    assetKey="welcome_3"
                    variant="gold"
                    caption=""
                    tilt={-2.0}
                    aspectClass="aspect-[16/11]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. STAYS ==================== */}
      <section
        data-anim-section
        className="relative w-full py-20 sm:py-28 px-6 sm:px-10 lg:px-16 bg-[#DCEBF5]/45 overflow-x-clip"
      >
        <FloatingAccent
          speed={0.25}
          driftX={24}
          className="hidden md:block absolute top-10 left-[3%] w-24 opacity-75"
        >
          <SeagullSvg className="w-full h-full anim-glide" />
        </FloatingAccent>
        <FloatingAccent
          speed={-0.16}
          className="hidden sm:block absolute bottom-12 right-[4%] w-28 opacity-75"
        >
          <SailboatSvg className="w-full h-full anim-bob" />
        </FloatingAccent>

        <div className="w-full max-w-[1440px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-script text-3xl sm:text-4xl text-[#E4703A]">Rest easy</p>
              <h2 className="font-display text-3xl sm:text-5xl text-[#1D2A44] mt-1 tracking-tight">
                Six <em className="italic">sunlit</em> stays
              </h2>
              <p className="text-sm text-[#1D2A44]/72 mt-2 max-w-lg">
                Each cottage, suite, and villa opens onto palm shade or ocean horizon. Sample
                nightly rates shown in INR.
              </p>
            </div>
            <Link
              to="/stays"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1D2A44] border-b border-[#1D2A44] pb-1 hover:text-[#E4703A] hover:border-[#E4703A] transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              Filter all stays
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div
            ref={staysGridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
          >
            {STAYS.map((stay) => (
              <Link
                key={stay.id}
                data-stay-card
                to={`/stays/${stay.slug}`}
                className="block group focus-visible:outline-2 focus-visible:outline-[#E4703A]"
              >
                <ScrapbookFrame
                  assetKey={stay.image}
                  variant="polaroid"
                  tilt={stay.tilt}
                  aspectClass="aspect-[4/3]"
                  caption={stay.name}
                  subCaption={`${stay.category} · Up to ${stay.maxGuests} guests · ${stay.sizeSqm} sqm`}
                >
                  <div className="mt-3 pt-2.5 border-t border-[#1D2A44]/10 flex items-baseline justify-between gap-2">
                    <span className="text-xs text-[#1D2A44]/70 truncate">{stay.viewLabel}</span>
                    <span className="font-display text-base text-[#E4703A] tabular-nums whitespace-nowrap shrink-0">
                      {formatINR(stay.pricePerNight)}
                      <span className="text-[11px] font-sans text-[#1D2A44]/60"> / night*</span>
                    </span>
                  </div>
                </ScrapbookFrame>
              </Link>
            ))}
          </div>
          <p className="text-xs text-[#1D2A44]/60 mt-8">
            *Sample nightly rates for demonstration only. Confirm seasonal pricing by phone when
            sending a request.
          </p>
        </div>
      </section>

      {/* ==================== 3. AMENITIES ==================== */}
      <section
        data-anim-section
        className="relative w-full py-20 sm:py-28 px-6 sm:px-10 lg:px-16 bg-[#FFFFFF] overflow-x-clip"
      >
        <FloatingAccent
          speed={0.2}
          className="hidden lg:block absolute top-14 right-[3%] w-24 opacity-60"
        >
          <HotAirBalloonSvg className="w-full h-full anim-float" />
        </FloatingAccent>
        <FloatingAccent
          speed={-0.14}
          driftX={14}
          className="hidden md:block absolute bottom-10 left-[3%] w-20 opacity-75"
        >
          <PaperPlaneSvg className="w-full h-full anim-float" />
        </FloatingAccent>

        <div className="w-full max-w-[1440px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-script text-3xl sm:text-4xl text-[#E4703A]">Around the grounds</p>
              <h2 className="font-display text-3xl sm:text-5xl text-[#1D2A44] mt-1 tracking-tight">
                Spaces built to <em className="italic">wander</em>
              </h2>
            </div>
            <Link
              to="/amenities"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1D2A44] border-b border-[#1D2A44] pb-1 hover:text-[#E4703A] hover:border-[#E4703A] transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              See all amenities
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Equal grid: 1 mobile, 2 tablet, 4 laptop/desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-6 items-stretch">
            {AMENITIES.map((amenity) => (
              <div key={amenity.id} className="flex flex-col">
                <ScrapbookFrame
                  assetKey={amenity.image}
                  variant={amenity.frameVariant}
                  stampBg="white"
                  tilt={amenity.tilt}
                  aspectClass="aspect-[4/3]"
                  caption={amenity.name}
                  subCaption={amenity.hours}
                  className="h-full"
                >
                  <p className="text-xs text-[#1D2A44]/72 mt-1.5 leading-relaxed">
                    {amenity.shortText}
                  </p>
                </ScrapbookFrame>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. RESTAURANT ==================== */}
      <section
        data-anim-section
        className="relative w-full py-20 sm:py-28 px-6 sm:px-10 lg:px-16 bg-[#FBE3D0]/55 overflow-x-clip"
      >
        <FloatingAccent
          speed={0.18}
          className="hidden lg:block absolute top-6 right-[3%] w-24 opacity-50"
        >
          <PalmLeafSvg className="w-full h-full" flip />
        </FloatingAccent>
        <FloatingAccent
          speed={-0.2}
          driftX={-18}
          className="hidden md:block absolute bottom-10 right-[5%] w-16 opacity-80"
        >
          <ButterflySvg className="w-full h-full" />
        </FloatingAccent>

        <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-script text-3xl sm:text-4xl text-[#E4703A]">Saltwind Kitchen</p>
            <h2 className="font-display text-3xl sm:text-5xl text-[#1D2A44] leading-[1.05] tracking-tight">
              Coastal plates kissed by <em className="italic">cashew wood</em>
            </h2>
            <p className="text-base text-[#1D2A44]/80 leading-relaxed">
              Our kitchen cooks what the tide and neighbouring farms hand us each morning — blistered
              sourdough flatbreads, smoky kokum salads, line-caught snapper, and cold tangerine
              spritzes served inside or right on the breezy Salt Terrace.
            </p>

            <div className="space-y-2.5 py-5 border-y border-[#1D2A44]/15 text-sm text-[#1D2A44]">
              <p className="flex items-center gap-2.5">
                <Utensils className="w-4 h-4 text-[#E4703A] shrink-0" />
                <span>Modern Coastal Indian · Wood-Fired &amp; Seasonal</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#E4703A] shrink-0" />
                <span>{SITE_CONFIG.hours.breakfast}</span>
              </p>
              <p className="flex items-center gap-2.5 pl-6.5">
                <span>{SITE_CONFIG.hours.lunch}</span>
              </p>
              <p className="flex items-center gap-2.5 pl-6.5">
                <span>{SITE_CONFIG.hours.dinner}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={jumpToTableReserve}
                className="inline-flex items-center gap-2 h-12 px-7 text-sm font-medium bg-[#1D2A44] text-[#FFFFFF] hover:bg-[#E4703A] transition-colors whitespace-nowrap"
              >
                Reserve a table
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/dining"
                className="inline-flex items-center gap-2 h-12 px-6 text-sm font-medium border border-[#1D2A44]/25 bg-[#FFFFFF]/80 text-[#1D2A44] hover:bg-[#DCEBF5] transition-colors whitespace-nowrap"
              >
                Browse full menu
              </Link>
            </div>
          </div>

          {/* Two large framed restaurant photos */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 items-start">
            <ScrapbookFrame
              assetKey="rest_interior"
              variant="gold"
              tilt={-2.2}
              aspectClass="aspect-[4/5]"
              caption="The Main Dining Room"
              subCaption="Cool lime walls & warm stoneware"
            />
            <div className="sm:mt-12">
              <ScrapbookFrame
                assetKey="rest_terrace"
                variant="stamp"
                stampBg="peach"
                tilt={2.0}
                aspectClass="aspect-[4/5]"
                caption="The Salt Terrace"
                subCaption="Sunset breeze & open embers"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 5. SIGNATURE DISHES ==================== */}
      <section
        data-anim-section
        className="relative w-full py-20 sm:py-28 bg-[#FAF9F6] paper-grain overflow-x-clip"
      >
        <FloatingAccent
          speed={0.18}
          driftX={-18}
          className="hidden sm:block absolute top-12 right-[6%] w-20 opacity-70"
        >
          <SeagullSvg className="w-full h-full anim-glide" />
        </FloatingAccent>

        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 mb-8">
          <p className="font-script text-3xl sm:text-4xl text-[#E4703A]">From the embers</p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-1">
            <h2 className="font-display text-3xl sm:text-5xl text-[#1D2A44] tracking-tight">
              Signature <em className="italic">plates</em>
            </h2>
            <Link
              to="/dining"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1D2A44] border-b border-[#1D2A44] pb-1 hover:text-[#E4703A] hover:border-[#E4703A] transition-colors self-start whitespace-nowrap"
            >
              View full menu
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <DishSlider />
      </section>

      {/* ==================== 6. EXPERIENCES (PINNED ON DESKTOP) ==================== */}
      <section
        ref={expSectionRef}
        data-anim-section
        className="relative w-full py-20 lg:py-24 bg-[#DCEBF5]/60 overflow-hidden"
      >
        <FloatingAccent
          speed={0.22}
          className="hidden lg:block absolute top-8 right-[10%] w-24 opacity-70"
        >
          <SunSvg className="w-full h-full" />
        </FloatingAccent>
        <FloatingAccent
          speed={-0.14}
          className="hidden md:block bottom-6 left-[4%] absolute w-24 opacity-60"
        >
          <SailboatSvg className="w-full h-full anim-bob" />
        </FloatingAccent>

        <div className="px-6 sm:px-10 lg:px-16 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-script text-3xl sm:text-4xl text-[#E4703A]">Saltwater afternoons</p>
            <h2 className="font-display text-3xl sm:text-5xl text-[#1D2A44] mt-1 tracking-tight">
              Things to <em className="italic">collect</em>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#1D2A44]/70 max-w-xs">
            <span className="hidden lg:inline">Keep scrolling to glide across the itinerary.</span>
            <span className="lg:hidden">Swipe sideways to explore every experience.</span>
          </p>
        </div>

        <div
          ref={expTrackRef}
          className="flex gap-6 sm:gap-8 lg:gap-10 px-6 sm:px-10 lg:px-16 overflow-x-auto lg:overflow-visible no-scrollbar pb-6 snap-x snap-mandatory lg:snap-none"
        >
          {EXPERIENCES.map((exp, idx) => (
            <div
              key={exp.id}
              className="w-[82vw] sm:w-[390px] lg:w-[440px] shrink-0 snap-start"
            >
              <ScrapbookFrame
                assetKey={exp.image}
                variant={exp.frameVariant}
                stampBg="sky"
                tilt={exp.tilt}
                aspectClass="aspect-[4/3]"
                caption={`${idx + 1 < 10 ? `0${idx + 1}` : idx + 1}. ${exp.title}`}
                subCaption={`${exp.timeOfDay} · ${exp.duration} · ${formatINR(exp.priceSample)} sample`}
              >
                <p className="text-sm text-[#1D2A44]/78 mt-2 leading-relaxed">{exp.summary}</p>
              </ScrapbookFrame>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== 7. GALLERY WALL ==================== */}
      <section
        data-anim-section
        className="relative w-full py-20 sm:py-28 px-6 sm:px-10 lg:px-16 bg-[#FFFFFF] overflow-x-clip"
      >
        <FloatingAccent
          speed={0.2}
          driftX={-24}
          className="hidden sm:block absolute top-14 left-[5%] w-28 opacity-65"
        >
          <EagleSvg className="w-full h-full anim-glide" />
        </FloatingAccent>
        <FloatingAccent
          speed={-0.18}
          className="hidden md:block bottom-14 right-[4%] w-20 opacity-75"
        >
          <PaperPlaneSvg className="w-full h-full anim-float" />
        </FloatingAccent>

        <div className="w-full max-w-[1440px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-script text-3xl sm:text-4xl text-[#E4703A]">Pinned on the wall</p>
              <h2 className="font-display text-3xl sm:text-5xl text-[#1D2A44] mt-1 tracking-tight">
                Our coastal <em className="italic">gallery</em>
              </h2>
              <p className="text-sm text-[#1D2A44]/70 mt-2">
                Click any framed print to inspect it up close.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1D2A44] border-b border-[#1D2A44] pb-1 hover:text-[#E4703A] hover:border-[#E4703A] transition-colors self-start whitespace-nowrap"
            >
              Open full gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12 items-center">
            {GALLERY_ITEMS.map((item, idx) => (
              <div
                key={item.id}
                data-gallery-card
                className={idx % 2 === 1 ? 'lg:mt-8' : 'lg:-mt-2'}
              >
                <ScrapbookFrame
                  assetKey={item.image}
                  variant={item.frameVariant}
                  stampBg="white"
                  tilt={item.tilt}
                  aspectClass={idx % 3 === 0 ? 'aspect-[4/5]' : 'aspect-[4/3]'}
                  caption={item.title}
                  subCaption={item.caption}
                  onClick={() => setLightboxIndex(idx)}
                  ariaLabel={`Enlarge photo: ${item.title}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 8. REVIEWS ==================== */}
      <section
        data-anim-section
        className="relative w-full py-20 sm:py-28 px-6 sm:px-10 lg:px-16 bg-[#FAF9F6] paper-grain overflow-x-clip"
      >
        <FloatingAccent
          speed={0.18}
          className="hidden sm:block absolute top-12 right-[6%] w-16 opacity-80"
        >
          <ButterflySvg className="w-full h-full" />
        </FloatingAccent>
        <FloatingAccent
          speed={-0.16}
          className="hidden md:block bottom-12 left-[4%] w-24 opacity-50"
        >
          <PalmLeafSvg className="w-full h-full" />
        </FloatingAccent>

        <div className="w-full max-w-[1440px] mx-auto">
          <div className="mb-12">
            <p className="font-script text-3xl sm:text-4xl text-[#E4703A]">Wish you were here</p>
            <h2 className="font-display text-3xl sm:text-5xl text-[#1D2A44] mt-1 tracking-tight">
              Postcards &amp; <em className="italic">sample notes</em>
            </h2>
            <p className="text-sm text-[#1D2A44]/68 mt-2">
              Illustrative demo guest postcards — hover or tap to pause the stack.
            </p>
          </div>

          <ReviewsSlider />
        </div>
      </section>

      {/* ==================== RESERVATION BAND ==================== */}
      <ReservationBand activeTab={reserveTab} onTabChange={onReserveTabChange} />

      <Lightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
}
