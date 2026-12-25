import React from 'react';
import type { ArtPlateId } from '../data/resort';
import { EagleSvg, PalmLeafSvg, SailboatSvg, SunSvg } from './FlyingElements';

/**
 * Art-directed coastal SVG/CSS scenes for MISSING asset slots and wide atmospheric
 * backdrops so no broken image or invented external URL ever appears.
 */
export function ArtPlate({
  id,
  className = '',
  title,
}: {
  id: ArtPlateId;
  className?: string;
  title?: string;
}) {
  if (id === 'reserve_bg') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden ${className}`}
        style={{
          background:
            'linear-gradient(172deg, #DCEBF5 0%, #FAF9F6 38%, #FBE3D0 76%, #E4703A33 100%)',
        }}
        aria-hidden="true"
      >
        <div className="absolute -top-12 right-[12%] w-44 h-44 sm:w-64 sm:h-64 opacity-80">
          <SunSvg className="w-full h-full" />
        </div>
        <div className="absolute bottom-[18%] left-[8%] w-32 sm:w-44 opacity-50 anim-bob">
          <SailboatSvg className="w-full h-full" />
        </div>
        <div className="absolute top-[16%] left-[14%] w-28 sm:w-36 opacity-55 anim-glide">
          <EagleSvg className="w-full h-full" />
        </div>
        {/* Soft horizon bands */}
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="absolute bottom-0 inset-x-0 w-full h-36 sm:h-48 opacity-75"
        >
          <path
            d="M0 120C220 82 440 148 720 112C1000 76 1210 132 1440 96V240H0V120Z"
            fill="#DCEBF5"
            fillOpacity="0.65"
          />
          <path
            d="M0 154C260 122 480 182 760 148C1040 114 1240 166 1440 136V240H0V154Z"
            fill="#1D2A44"
            fillOpacity="0.08"
          />
          <path
            d="M0 190C290 172 520 210 800 186C1060 164 1260 198 1440 182V240H0V190Z"
            fill="#1D2A44"
            fillOpacity="0.12"
          />
        </svg>
      </div>
    );
  }

  if (id === 'about_wide') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden ${className}`}
        style={{
          background:
            'linear-gradient(180deg, #DCEBF5 0%, #FAF9F6 52%, #FBE3D0 100%)',
        }}
      >
        <div className="absolute top-6 right-[14%] w-28 sm:w-40 opacity-85">
          <SunSvg className="w-full h-full" />
        </div>
        <div className="absolute top-[22%] left-[12%] w-28 sm:w-44 opacity-65 anim-glide">
          <EagleSvg className="w-full h-full" />
        </div>
        <div className="absolute top-[30%] right-[32%] w-20 sm:w-28 opacity-40 anim-glide">
          <EagleSvg className="w-full h-full" />
        </div>
        <div className="absolute bottom-10 left-[6%] w-28 sm:w-44 opacity-45">
          <PalmLeafSvg className="w-full h-full" />
        </div>
        <div className="absolute bottom-8 right-[4%] w-28 sm:w-44 opacity-45">
          <PalmLeafSvg className="w-full h-full" flip />
        </div>
        <div className="absolute bottom-[24%] left-[44%] w-28 sm:w-40 opacity-75 anim-bob">
          <SailboatSvg className="w-full h-full" />
        </div>
        <svg
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          className="absolute bottom-0 inset-x-0 w-full h-28 sm:h-40"
        >
          <path d="M0 95C320 68 580 120 880 86C1160 54 1320 90 1440 80V180H0V95Z" fill="#DCEBF5" />
          <path d="M0 128C260 112 520 146 820 122C1100 100 1280 132 1440 120V180H0V128Z" fill="#1D2A44" fillOpacity="0.14" />
          <path d="M0 156C300 144 620 168 940 150C1190 136 1340 158 1440 152V180H0V156Z" fill="#C49A50" fillOpacity="0.22" />
        </svg>
        <div className="relative z-10 h-full flex items-end justify-center pb-8 px-6 text-center">
          <p className="font-script text-3xl sm:text-5xl text-[#1D2A44]/85">
            {title || 'Between the headland & the morning tide'}
          </p>
        </div>
      </div>
    );
  }

  const plates: Record<Exclude<ArtPlateId, 'reserve_bg' | 'about_wide'>, React.ReactNode> = {
    gym: (
      <div className="relative w-full h-full bg-gradient-to-br from-[#DCEBF5] via-[#FAF9F6] to-[#FBE3D0] p-6 flex flex-col justify-between overflow-hidden">
        <div className="absolute -right-8 -top-8 w-36 h-36 opacity-50">
          <SunSvg className="w-full h-full" />
        </div>
        <span className="font-sans text-[11px] tracking-[0.16em] uppercase text-[#1D2A44]/60">
          Illustrated Plate · 03
        </span>
        <svg viewBox="0 0 260 150" className="w-full max-w-[240px] mx-auto my-auto" aria-hidden="true">
          <rect x="24" y="96" width="212" height="10" rx="2" fill="#C49A50" fillOpacity="0.35" stroke="#1D2A44" strokeWidth="1.5" />
          <line x1="62" y1="62" x2="198" y2="62" stroke="#1D2A44" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="52" y="42" width="12" height="40" rx="3" fill="#E4703A" stroke="#1D2A44" strokeWidth="1.5" />
          <rect x="38" y="49" width="10" height="26" rx="2" fill="#1D2A44" />
          <rect x="196" y="42" width="12" height="40" rx="3" fill="#E4703A" stroke="#1D2A44" strokeWidth="1.5" />
          <rect x="212" y="49" width="10" height="26" rx="2" fill="#1D2A44" />
          <path d="M18 122C66 112 114 130 162 120C202 112 226 120 242 118" stroke="#1D2A44" strokeWidth="1.3" opacity="0.35" fill="none" />
          <path d="M124 22L130 14L136 22" stroke="#C49A50" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </svg>
        <p className="font-display italic text-base text-[#1D2A44] text-center">
          Open-air timber pavilion
        </p>
      </div>
    ),
    kids: (
      <div className="relative w-full h-full bg-gradient-to-br from-[#FBE3D0] via-[#FAF9F6] to-[#DCEBF5] p-6 flex flex-col justify-between overflow-hidden">
        <span className="font-sans text-[11px] tracking-[0.16em] uppercase text-[#1D2A44]/60">
          Illustrated Plate · 05
        </span>
        <svg viewBox="0 0 260 150" className="w-full max-w-[235px] mx-auto my-auto" aria-hidden="true">
          {/* Paper bunting */}
          <path d="M16 28Q130 58 244 28" stroke="#1D2A44" strokeWidth="1.2" fill="none" opacity="0.6" />
          <polygon points="56,36 74,40 62,56" fill="#E4703A" opacity="0.85" />
          <polygon points="102,42 120,44 109,62" fill="#DCEBF5" stroke="#1D2A44" strokeWidth="1" />
          <polygon points="146,44 164,42 156,62" fill="#C49A50" opacity="0.7" />
          <polygon points="190,39 208,34 202,54" fill="#FBE3D0" stroke="#1D2A44" strokeWidth="1" />
          {/* Origami boat */}
          <polygon points="74,98 186,98 166,120 94,120" fill="#FFFFFF" stroke="#1D2A44" strokeWidth="1.6" strokeLinejoin="round" />
          <polygon points="130,62 162,98 130,98" fill="#DCEBF5" stroke="#1D2A44" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="130,62 98,98 130,98" fill="#E4703A" fillOpacity="0.28" stroke="#1D2A44" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M36 128C72 119 108 134 144 126C180 118 206 128 228 124" stroke="#1D2A44" strokeWidth="1.2" opacity="0.3" fill="none" />
        </svg>
        <p className="font-display italic text-base text-[#1D2A44] text-center">
          Paper boats &amp; shellcraft
        </p>
      </div>
    ),
    yoga: (
      <div className="relative w-full h-full bg-gradient-to-t from-[#FBE3D0] via-[#FAF9F6] to-[#DCEBF5] p-6 flex flex-col justify-between overflow-hidden">
        <span className="font-sans text-[11px] tracking-[0.16em] uppercase text-[#1D2A44]/60">
          Illustrated Plate · 06
        </span>
        <svg viewBox="0 0 260 150" className="w-full max-w-[235px] mx-auto my-auto" aria-hidden="true">
          <circle cx="130" cy="78" r="42" fill="#E4703A" fillOpacity="0.22" />
          <circle cx="130" cy="78" r="28" fill="#FBE3D0" stroke="#C49A50" strokeWidth="1.4" />
          {/* Wooden deck */}
          <rect x="26" y="102" width="208" height="8" rx="2" fill="#C49A50" fillOpacity="0.45" stroke="#1D2A44" strokeWidth="1.3" />
          {/* Unrolled yoga mat */}
          <path d="M72 112L188 112L204 128L56 128Z" fill="#DCEBF5" stroke="#1D2A44" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Horizon waves */}
          <path d="M18 90C54 84 82 96 116 90M144 90C178 84 210 96 242 90" stroke="#1D2A44" strokeWidth="1.2" opacity="0.4" fill="none" strokeLinecap="round" />
        </svg>
        <p className="font-display italic text-base text-[#1D2A44] text-center">
          Sunrise breath by the cliff
        </p>
      </div>
    ),
    exp_hike: (
      <div className="relative w-full h-full bg-gradient-to-br from-[#DCEBF5] via-[#FAF9F6] to-[#FBE3D0] p-6 flex flex-col justify-between overflow-hidden">
        <div className="flex justify-between items-center text-[11px] tracking-[0.16em] uppercase text-[#1D2A44]/60">
          <span>Field Sketch · 01</span>
          <span>6:15 AM</span>
        </div>
        <svg viewBox="0 0 320 180" className="w-full h-auto my-auto" aria-hidden="true">
          <circle cx="242" cy="52" r="26" fill="#E4703A" fillOpacity="0.28" stroke="#C49A50" strokeWidth="1.2" />
          <path d="M0 140C65 92 128 74 195 104C244 126 286 118 320 100V180H0V140Z" fill="#1D2A44" fillOpacity="0.14" />
          <path d="M0 156C78 118 142 126 206 146C254 162 290 144 320 132V180H0V156Z" fill="#C49A50" fillOpacity="0.28" />
          <path d="M32 164C92 132 138 118 164 98" stroke="#E4703A" strokeWidth="2.2" strokeDasharray="5 6" strokeLinecap="round" fill="none" />
          <circle cx="164" cy="96" r="4" fill="#1D2A44" />
        </svg>
        <p className="font-display italic text-lg text-[#1D2A44]">
          Cliff trail &amp; thermos chai
        </p>
      </div>
    ),
    exp_tide: (
      <div className="relative w-full h-full bg-gradient-to-br from-[#FAF9F6] via-[#DCEBF5] to-[#DCEBF5]/60 p-6 flex flex-col justify-between overflow-hidden">
        <div className="flex justify-between items-center text-[11px] tracking-[0.16em] uppercase text-[#1D2A44]/60">
          <span>Field Sketch · 03</span>
          <span>Low Tide</span>
        </div>
        <svg viewBox="0 0 320 180" className="w-full h-auto my-auto" aria-hidden="true">
          <ellipse cx="160" cy="108" rx="112" ry="42" fill="#FFFFFF" fillOpacity="0.7" stroke="#1D2A44" strokeWidth="1.4" />
          <ellipse cx="160" cy="108" rx="84" ry="28" fill="#DCEBF5" fillOpacity="0.65" stroke="#1D2A44" strokeWidth="1" strokeDasharray="4 4" />
          {/* Spiral shell */}
          <path d="M114 98C114 88 128 84 134 94C138 102 128 112 118 108C108 104 108 90 120 82" stroke="#E4703A" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Starfish */}
          <path d="M204 92L209 104L222 105L212 113L215 125L204 118L193 125L196 113L186 105L199 104Z" fill="#FBE3D0" stroke="#1D2A44" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
        <p className="font-display italic text-lg text-[#1D2A44]">
          Watercolour postcards &amp; shells
        </p>
      </div>
    ),
    exp_bonfire: (
      <div className="relative w-full h-full bg-gradient-to-b from-[#1D2A44] via-[#1D2A44]/90 to-[#E4703A]/75 p-6 flex flex-col justify-between overflow-hidden text-[#FAF9F6]">
        <div className="flex justify-between items-center text-[11px] tracking-[0.16em] uppercase text-[#FAF9F6]/70">
          <span>Field Sketch · 04</span>
          <span>7:30 PM</span>
        </div>
        <svg viewBox="0 0 320 180" className="w-full h-auto my-auto" aria-hidden="true">
          {/* Stars */}
          <circle cx="62" cy="36" r="2" fill="#FBE3D0" />
          <circle cx="248" cy="28" r="2.2" fill="#FBE3D0" />
          <circle cx="212" cy="54" r="1.4" fill="#FAF9F6" />
          <circle cx="102" cy="58" r="1.5" fill="#FAF9F6" />
          {/* Warm glow */}
          <circle cx="160" cy="112" r="48" fill="#E4703A" fillOpacity="0.28" />
          <circle cx="160" cy="118" r="30" fill="#FBE3D0" fillOpacity="0.25" />
          {/* Flame */}
          <path d="M160 66C146 88 134 102 142 122C146 130 174 130 178 122C186 102 174 88 160 66Z" fill="#E4703A" stroke="#FBE3D0" strokeWidth="1.4" />
          <path d="M160 92C154 102 150 110 154 120C156 124 164 124 166 120C170 110 166 102 160 92Z" fill="#FBE3D0" />
          {/* Logs */}
          <rect x="120" y="128" width="80" height="8" rx="4" transform="rotate(-8 120 128)" fill="#C49A50" />
          <rect x="120" y="122" width="80" height="8" rx="4" transform="rotate(8 120 122)" fill="#1D2A44" stroke="#C49A50" strokeWidth="1.2" />
        </svg>
        <p className="font-display italic text-lg text-[#FAF9F6]">
          Barefoot guitars under stars
        </p>
      </div>
    ),
    gallery_courtyard: (
      <div className="relative w-full h-full bg-gradient-to-br from-[#FAF9F6] via-[#DCEBF5]/60 to-[#FBE3D0]/70 p-6 flex flex-col justify-between overflow-hidden">
        <div className="flex justify-between items-center text-[11px] tracking-[0.16em] uppercase text-[#1D2A44]/60">
          <span>Postcard Sketch</span>
          <span>3:15 PM</span>
        </div>
        <svg viewBox="0 0 280 180" className="w-full h-auto my-auto" aria-hidden="true">
          <rect x="30" y="34" width="220" height="118" fill="#FFFFFF" stroke="#1D2A44" strokeWidth="1.4" />
          <polygon points="30,34 150,34 95,152 30,152" fill="#FBE3D0" fillOpacity="0.6" />
          <rect x="58" y="68" width="44" height="58" fill="#DCEBF5" stroke="#1D2A44" strokeWidth="1.3" />
          <rect x="176" y="62" width="42" height="90" fill="#1D2A44" fillOpacity="0.14" stroke="#1D2A44" strokeWidth="1.3" />
          <path d="M120 152C126 122 142 108 156 104" stroke="#C49A50" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <ellipse cx="156" cy="100" rx="18" ry="10" fill="#E4703A" fillOpacity="0.32" stroke="#1D2A44" strokeWidth="1.2" />
          <line x1="20" y1="152" x2="260" y2="152" stroke="#1D2A44" strokeWidth="1.6" />
        </svg>
        <p className="font-display italic text-lg text-[#1D2A44]">
          Courtyard hush &amp; lime walls
        </p>
      </div>
    ),
  };

  return <div className={`w-full h-full ${className}`}>{plates[id]}</div>;
}
