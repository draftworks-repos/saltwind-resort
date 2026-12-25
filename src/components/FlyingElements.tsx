import React from 'react';

interface SvgProps {
  className?: string;
}

/** Detailed gliding coastal eagle with layered feathered primaries */
export function EagleSvg({ className = '' }: SvgProps) {
  return (
    <svg
      viewBox="0 0 180 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g className="anim-wing">
        {/* Left wing layered silhouette */}
        <path
          d="M89 41C74 28 53 16 25 18C18 19 11 22 6 26C14 25 22 25 29 27C21 29 14 32 10 36C18 34 27 33 36 34C29 37 23 41 20 45C31 41 44 39 58 41C68 42 78 44 89 45V41Z"
          fill="#1D2A44"
        />
        {/* Left inner wing warmth */}
        <path
          d="M87 42C72 30 55 22 33 23C47 26 62 32 76 41L87 42Z"
          fill="#C49A50"
          fillOpacity="0.45"
        />
        {/* Right wing layered silhouette */}
        <path
          d="M91 41C106 28 127 16 155 18C162 19 169 22 174 26C166 25 158 25 151 27C159 29 166 32 170 36C162 34 153 33 144 34C151 37 157 41 160 45C149 41 136 39 122 41C112 42 102 44 91 45V41Z"
          fill="#1D2A44"
        />
        {/* Right inner wing warmth */}
        <path
          d="M93 42C108 30 125 22 147 23C133 26 118 32 104 41L93 42Z"
          fill="#C49A50"
          fillOpacity="0.45"
        />
        {/* Wingtip feather accents */}
        <path
          d="M12 24C21 21 31 20 42 22M168 24C159 21 149 20 138 22"
          stroke="#FAF9F6"
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeOpacity="0.5"
        />
      </g>
      {/* Tail fan */}
      <path d="M84 48L78 61C84 64 96 64 102 61L96 48H84Z" fill="#1D2A44" />
      <path d="M86 58C88.5 59.4 91.5 59.4 94 58" stroke="#FAF9F6" strokeWidth="1.2" strokeLinecap="round" />
      {/* Body & neck */}
      <ellipse cx="90" cy="43" rx="7.5" ry="10.5" fill="#1D2A44" />
      {/* Head crest */}
      <path d="M87 35C87 30 89 27 92.5 27.5C94.5 27.8 96 29.3 97.5 31L94.5 33.5L92.5 36H87Z" fill="#FAF9F6" />
      <path d="M97 30.2L100.5 32.1L95.5 33L97 30.2Z" fill="#E4703A" />
      <circle cx="93.2" cy="30.6" r="0.8" fill="#1D2A44" />
    </svg>
  );
}

/** Graceful coastal seagull */
export function SeagullSvg({ className = '' }: SvgProps) {
  return (
    <svg
      viewBox="0 0 110 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 27C18 14 35 12 49 23L55 28L61 23C75 12 92 14 104 27C92 22 79 22 68 30C63 34 58 35 55 35C52 35 47 34 42 30C31 22 18 22 6 27Z"
        fill="#FFFFFF"
        stroke="#1D2A44"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M6 27C10 25 14 23.5 18 23.5L13 28.5L6 27Z" fill="#1D2A44" />
      <path d="M104 27C100 25 96 23.5 92 23.5L97 28.5L104 27Z" fill="#1D2A44" />
      <path d="M51 31C53.5 30 56.5 30 59 31L55 37L51 31Z" fill="#E4703A" opacity="0.85" />
    </svg>
  );
}

/** Detailed patterned butterfly in tangerine, gold, and navy */
export function ButterflySvg({ className = '' }: SvgProps) {
  return (
    <svg
      viewBox="0 0 88 74"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g className="anim-flutter">
        {/* Upper wings */}
        <path
          d="M44 37C36 22 17 9 9 19C2 28 11 43 29 44C35 44 41 41 44 37Z"
          fill="#E4703A"
          stroke="#1D2A44"
          strokeWidth="1.4"
        />
        <path
          d="M44 37C52 22 71 9 79 19C86 28 77 43 59 44C53 44 47 41 44 37Z"
          fill="#E4703A"
          stroke="#1D2A44"
          strokeWidth="1.4"
        />
        {/* Lower wings */}
        <path
          d="M44 39C36 44 20 50 22 61C24 69 37 66 42 52C43.5 47 44 43 44 39Z"
          fill="#FBE3D0"
          stroke="#1D2A44"
          strokeWidth="1.4"
        />
        <path
          d="M44 39C52 44 68 50 66 61C64 69 51 66 46 52C44.5 47 44 43 44 39Z"
          fill="#FBE3D0"
          stroke="#1D2A44"
          strokeWidth="1.4"
        />
        {/* Delicate wing veins & spots */}
        <circle cx="20" cy="24" r="3.4" fill="#FAF9F6" opacity="0.88" />
        <circle cx="68" cy="24" r="3.4" fill="#FAF9F6" opacity="0.88" />
        <circle cx="29" cy="34" r="2.2" fill="#C49A50" />
        <circle cx="59" cy="34" r="2.2" fill="#C49A50" />
        <circle cx="30" cy="56" r="2.2" fill="#E4703A" opacity="0.7" />
        <circle cx="58" cy="56" r="2.2" fill="#E4703A" opacity="0.7" />
      </g>
      {/* Body & antennae */}
      <ellipse cx="44" cy="41" rx="2.4" ry="12" fill="#1D2A44" />
      <path d="M43 30C40 22 36 18 32 16" stroke="#1D2A44" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M45 30C48 22 52 18 56 16" stroke="#1D2A44" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="31.5" cy="15.8" r="1.4" fill="#1D2A44" />
      <circle cx="56.5" cy="15.8" r="1.4" fill="#1D2A44" />
    </svg>
  );
}

/** Striped vintage hot air balloon */
export function HotAirBalloonSvg({ className = '' }: SvgProps) {
  return (
    <svg
      viewBox="0 0 112 152"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Envelope base */}
      <path
        d="M56 8C26 8 10 31 10 58C10 83 32 101 41 114H71C80 101 102 83 102 58C102 31 86 8 56 8Z"
        fill="#FAF9F6"
        stroke="#1D2A44"
        strokeWidth="1.8"
      />
      {/* Left tangerine gore */}
      <path
        d="M56 8C37 8 24 31 24 58C24 83 39 101 46 114H56C56 114 40 83 40 58C40 31 47 8 56 8Z"
        fill="#E4703A"
      />
      {/* Right peach gore */}
      <path
        d="M56 8C75 8 88 31 88 58C88 83 73 101 66 114H56C56 114 72 83 72 58C72 31 65 8 56 8Z"
        fill="#FBE3D0"
      />
      {/* Decorative gold scallop band */}
      <path
        d="M12 63C25 58 39 68 56 63C73 58 87 68 100 63"
        stroke="#C49A50"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Center seam */}
      <path d="M56 8V114" stroke="#1D2A44" strokeWidth="1.2" opacity="0.55" />
      <path d="M40 58C40 31 47 8 56 8C65 8 72 31 72 58C72 83 61 101 56 114C51 101 40 83 40 58Z" stroke="#1D2A44" strokeWidth="1.2" opacity="0.4" />
      {/* Burner ring & rigging */}
      <rect x="40" y="114" width="32" height="4.5" rx="1.5" fill="#1D2A44" />
      <path d="M44 118.5L47 131M68 118.5L65 131M51 118.5L52 131M61 118.5L60 131" stroke="#1D2A44" strokeWidth="1.2" />
      {/* Woven basket */}
      <rect x="44" y="131" width="24" height="15" rx="2" fill="#C49A50" stroke="#1D2A44" strokeWidth="1.6" />
      <path d="M44 136H68M44 141H68M52 131V146M60 131V146" stroke="#1D2A44" strokeWidth="0.9" opacity="0.5" />
    </svg>
  );
}

/** Wooden coastal sailboat with curved canvas sails */
export function SailboatSvg({ className = '' }: SvgProps) {
  return (
    <svg
      viewBox="0 0 136 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Mast */}
      <path d="M62 14V83" stroke="#1D2A44" strokeWidth="2.4" strokeLinecap="round" />
      {/* Pennant */}
      <path d="M62 14L44 18.5L62 23V14Z" fill="#E4703A" />
      {/* Main sail */}
      <path
        d="M65 20C90 32 104 54 106 77H65V20Z"
        fill="#FFFFFF"
        stroke="#1D2A44"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M65 46H95M65 62H103" stroke="#C49A50" strokeWidth="1.2" opacity="0.65" />
      {/* Jib sail */}
      <path
        d="M59 27C41 42 29 59 25 77H59V27Z"
        fill="#DCEBF5"
        stroke="#1D2A44"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Hull */}
      <path
        d="M16 83H118C113 94 103 99 88 99H38C25 99 19 92 16 83Z"
        fill="#1D2A44"
      />
      <path d="M22 88H114" stroke="#E4703A" strokeWidth="2.6" />
      {/* Water ripples */}
      <path
        d="M8 104C22 100 35 108 50 104C65 100 79 108 94 104C108 100 120 106 128 104"
        stroke="#1D2A44"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}

/** Crisp folded paper plane with dashed flight trail */
export function PaperPlaneSvg({ className = '' }: SvgProps) {
  return (
    <svg
      viewBox="0 0 132 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Dashed flight trail */}
      <path
        d="M4 66C18 58 29 48 44 42"
        stroke="#E4703A"
        strokeWidth="1.5"
        strokeDasharray="4 5"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Upper wing */}
      <path
        d="M124 12L46 34L66 44L124 12Z"
        fill="#FFFFFF"
        stroke="#1D2A44"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* Folded belly */}
      <path
        d="M124 12L66 44L72 60L124 12Z"
        fill="#DCEBF5"
        stroke="#1D2A44"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* Lower wing */}
      <path
        d="M124 12L72 60L84 48L108 58L124 12Z"
        fill="#FBE3D0"
        stroke="#1D2A44"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Warm scrapbook radiant sun */
export function SunSvg({ className = '' }: SvgProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g className="anim-spin-slow" style={{ transformOrigin: '60px 60px' }}>
        {Array.from({ length: 16 }).map((_, idx) => {
          const angle = idx * 22.5;
          const isLong = idx % 2 === 0;
          return (
            <line
              key={idx}
              x1="60"
              y1={isLong ? '8' : '15'}
              x2="60"
              y2="25"
              stroke={isLong ? '#E4703A' : '#C49A50'}
              strokeWidth={isLong ? '2.4' : '1.6'}
              strokeLinecap="round"
              transform={`rotate(${angle} 60 60)`}
            />
          );
        })}
      </g>
      <circle cx="60" cy="60" r="28" fill="#FBE3D0" stroke="#C49A50" strokeWidth="1.6" />
      <circle cx="60" cy="60" r="21" fill="#E4703A" fillOpacity="0.26" />
      <circle cx="60" cy="60" r="14" fill="#E4703A" fillOpacity="0.32" />
    </svg>
  );
}

/** Detailed botanical palm leaf with sweeping leaflets */
export function PalmLeafSvg({ className = '', flip = false }: SvgProps & { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 160 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <g className="anim-sway">
        {/* Main stem */}
        <path
          d="M14 182C32 132 68 78 136 16"
          stroke="#1D2A44"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Leaflets left */}
        <path
          d="M36 146C22 126 14 106 16 86C28 104 38 122 44 138M52 122C34 98 26 76 29 54C44 74 54 96 60 112M70 96C50 72 44 50 48 28C63 50 72 72 77 88M92 70C74 48 70 30 74 12C88 32 95 50 98 63M114 44C102 28 99 16 102 6C112 20 118 32 120 40"
          fill="#DCEBF5"
          stroke="#1D2A44"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Leaflets right */}
        <path
          d="M42 138C64 134 86 130 108 136C86 144 64 148 44 148M58 114C82 108 108 102 130 108C106 118 82 122 60 122M76 88C102 80 126 76 148 80C124 92 98 96 76 96M96 63C118 56 136 52 152 54C134 65 114 69 96 70M116 39C132 32 144 28 154 28C142 38 129 42 116 44"
          fill="#1D2A44"
          fillOpacity="0.16"
          stroke="#1D2A44"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/** Scroll-drifting wrapper that never intercepts clicks or covers text */
export function FloatingAccent({
  children,
  className = '',
  speed = 0.25,
  driftX = 0,
  rotate = 0,
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  driftX?: number;
  rotate?: number;
}) {
  return (
    <div
      data-float-speed={speed}
      data-float-x={driftX}
      data-float-rot={rotate}
      className={`pointer-events-none select-none will-change-transform ${className}`}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}
