import React, { useState, useEffect } from 'react';

import cobaltBanner from '../assets/images/ps_banner_royal_cobalt_1795983397136.jpg';
import emeraldBanner from '../assets/images/ps_banner_emerald_wave_1795983396871.jpg';
import slateBanner from '../assets/images/ps_banner_slate_architect_1795983397175.jpg';
import indigoBanner from '../assets/images/ps_banner_indigo_spotlight_1795983397403.jpg';
import bronzeBanner from '../assets/images/ps_banner_bronze_luxe_1795983397399.jpg';
import oceanBanner from '../assets/images/ps_banner_ocean_glass_1795983398783.jpg';
import crimsonBanner from '../assets/images/ps_banner_crimson_velvet_1796669276224.jpg';
import sapphireBanner from '../assets/images/ps_banner_sapphire_prism_1796669276708.jpg';

interface OfferPosterCarouselProps {
  onPosterClick?: (e: React.MouseEvent<HTMLElement>) => void;
}

type StyleVariant =
  | 'discount-split'
  | 'courses-editorial'
  | 'lifetime-centered'
  | 'support-editorial'
  | 'portal-editorial'
  | 'mobile-light'
  | 'income-editorial'
  | 'academy-editorial';

interface BannerSlide {
  id: string;
  style: StyleVariant;
  image: string;
  alt: string;
  fallbackGradient: string;
  isLightSurface?: boolean;
}

const POSTER_SLIDES: BannerSlide[] = [
  {
    id: 'discount-55',
    style: 'discount-split',
    image: cobaltBanner,
    alt: 'Unity Earning 55% Special Discount',
    fallbackGradient: 'from-[#0B1736] via-[#172554] to-[#1E3A8A]',
  },
  {
    id: 'courses-16',
    style: 'courses-editorial',
    image: emeraldBanner,
    alt: 'Unity Earning 16+ Practical Skill Courses',
    fallbackGradient: 'from-[#022C22] via-[#064E3B] to-[#0F766E]',
  },
  {
    id: 'lifetime-pass',
    style: 'lifetime-centered',
    image: slateBanner,
    alt: 'Unity Earning Lifetime Account Access',
    fallbackGradient: 'from-[#0F172A] via-[#1E293B] to-[#334155]',
  },
  {
    id: 'support-24',
    style: 'support-editorial',
    image: indigoBanner,
    alt: 'Unity Earning 24/7 Mentor & Counselor Support',
    fallbackGradient: 'from-[#0A0F2C] via-[#1E1B4B] to-[#312E81]',
  },
  {
    id: 'student-portal',
    style: 'portal-editorial',
    image: bronzeBanner,
    alt: 'Unity Earning Personal Student Portal',
    fallbackGradient: 'from-[#2A1221] via-[#3F1D2B] to-[#78350F]',
  },
  {
    id: 'mobile-access',
    style: 'mobile-light',
    image: oceanBanner,
    alt: 'Unity Earning Mobile Friendly Learning Platform',
    fallbackGradient: 'from-[#E2E8F0] via-[#F1F5F9] to-[#CBD5E1]',
    isLightSurface: true,
  },
  {
    id: 'income-track',
    style: 'income-editorial',
    image: crimsonBanner,
    alt: 'Unity Earning Income Guarantee Track',
    fallbackGradient: 'from-[#0F172A] via-[#1E293B] to-[#7F1D1D]',
  },
  {
    id: 'academy-overview',
    style: 'academy-editorial',
    image: sapphireBanner,
    alt: 'Unity Earning E-Learning Platform Overview',
    fallbackGradient: 'from-[#091E3A] via-[#0F294A] to-[#1E3A5F]',
  },
];

export const OfferPosterCarousel: React.FC<OfferPosterCarouselProps> = ({ onPosterClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Auto-switch right-to-left every 3 seconds with zero manual switch controls
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % POSTER_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const renderSlideLayout = (slide: BannerSlide) => {
    switch (slide.style) {
      case 'discount-split':
        return (
          <div className="relative z-10 h-full flex items-center justify-between px-5 sm:px-7 py-3 gap-5">
            <div className="shrink-0 pr-5 border-r border-[#E2C275]/45">
              <div className="text-[10px] font-semibold tracking-[0.16em] text-[#E2C275] uppercase">
                Save Up To
              </div>
              <div className="text-3xl sm:text-5xl font-extrabold text-white leading-none tabular-nums mt-0.5">
                55%
              </div>
              <div className="text-[10px] sm:text-xs font-semibold tracking-[0.14em] text-[#E2C275] mt-1 uppercase">
                Limited Rate
              </div>
            </div>

            <div className="flex-1 min-w-0 space-y-1">
              <div className="text-[10px] sm:text-[11px] font-semibold text-blue-200 tracking-wide">
                Unity Earning
              </div>
              <h4 className="text-sm sm:text-lg font-bold text-white leading-snug">
                Special Admission Discount
              </h4>
              <p className="text-[11px] sm:text-xs text-slate-200/90 leading-snug line-clamp-2">
                Single membership at 599 BDT with instant account verification.
              </p>
            </div>
          </div>
        );

      case 'courses-editorial':
        return (
          <div className="relative z-10 h-full flex flex-col justify-between px-5 sm:px-7 py-3.5 sm:py-4">
            <div className="flex items-center justify-between border-b border-white/15 pb-2">
              <span className="text-[10px] sm:text-[11px] font-semibold text-emerald-200/90 tracking-wide">
                Unity Earning · Curriculum
              </span>
              <span className="text-[11px] sm:text-xs font-bold text-white tabular-nums">
                16+ Courses Included
              </span>
            </div>

            <div className="my-auto">
              <h4 className="text-base sm:text-xl font-bold text-white tracking-tight leading-tight">
                Complete Career Skill Tracks
              </h4>
              <p className="text-[11px] sm:text-xs text-emerald-100/85 mt-1">
                Practical training designed for real online client &amp; remote work.
              </p>
            </div>

            <div className="text-[10px] sm:text-[11px] text-white/85 font-medium border-t border-white/15 pt-2 truncate">
              Digital Marketing · Graphic Design · Video Editing · Data Entry
            </div>
          </div>
        );

      case 'lifetime-centered':
        return (
          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 sm:px-8 py-3">
            <div className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-slate-300 uppercase">
              Unity Earning Membership
            </div>
            <div className="w-12 h-px bg-[#E2C275]/60 my-2" />
            <h4 className="text-lg sm:text-2xl font-bold text-white tracking-tight leading-tight">
              Lifetime Account Access
            </h4>
            <p className="text-[11px] sm:text-xs text-slate-200/90 font-normal mt-1.5 max-w-sm leading-snug">
              Permanent enrollment with free future curriculum updates included.
            </p>
          </div>
        );

      case 'support-editorial':
        return (
          <div className="relative z-10 h-full flex items-center justify-between px-5 sm:px-7 py-3 gap-5">
            <div className="shrink-0 pr-5 border-r border-white/20">
              <div className="text-2xl sm:text-4xl font-extrabold text-white leading-none tabular-nums">
                24/7
              </div>
              <div className="text-[10px] sm:text-[11px] font-semibold text-sky-200 mt-1">
                Live Guidance
              </div>
            </div>

            <div className="flex-1 min-w-0 space-y-1">
              <div className="text-[10px] sm:text-[11px] font-semibold text-sky-200/90 tracking-wide">
                Unity Earning Support
              </div>
              <h4 className="text-sm sm:text-lg font-bold text-white leading-snug">
                Dedicated Mentor &amp; Counselor
              </h4>
              <p className="text-[11px] sm:text-xs text-slate-200/90 leading-snug line-clamp-2">
                Personal step-by-step assistance from active trainers whenever needed.
              </p>
            </div>
          </div>
        );

      case 'portal-editorial':
        return (
          <div className="relative z-10 h-full flex flex-col justify-center px-5 sm:px-7 py-3">
            <div className="max-w-[76%] space-y-1.5">
              <div className="text-[10px] sm:text-[11px] font-semibold text-[#E2C275] tracking-wide">
                Unity Earning · Student Portal
              </div>
              <h4 className="text-base sm:text-xl font-bold text-white leading-tight">
                Personal Account Access
              </h4>
              <p className="text-[11px] sm:text-xs text-stone-200/90 font-normal leading-snug line-clamp-2">
                Verified dashboard with structured video lessons and daily task tracking.
              </p>
            </div>
          </div>
        );

      case 'mobile-light':
        return (
          <div className="relative z-10 h-full flex flex-col justify-between px-5 sm:px-7 py-3.5 sm:py-4 text-[#0F172A]">
            <div className="flex items-center justify-between border-b border-slate-900/12 pb-2">
              <span className="text-[10px] sm:text-[11px] font-bold text-[#0056D2] tracking-wide">
                Unity Earning · Mobile Workspace
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600">
                Anywhere Access
              </span>
            </div>

            <div className="my-auto">
              <h4 className="text-base sm:text-xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                Learn &amp; Work From Smartphone
              </h4>
              <p className="text-[11px] sm:text-xs text-slate-700 mt-1">
                No desktop required — practice and complete tasks directly from your phone.
              </p>
            </div>

            <div className="text-[10px] sm:text-[11px] text-slate-700 font-semibold border-t border-slate-900/12 pt-2 truncate tabular-nums">
              100% Mobile Ready · Flexible Schedule · Guided Practice
            </div>
          </div>
        );

      case 'income-editorial':
        return (
          <div className="relative z-10 h-full flex items-center px-5 sm:px-7 py-3">
            <div className="max-w-[80%] space-y-1.5">
              <div className="w-8 h-px bg-[#E2C275]" />
              <div className="text-[10px] sm:text-[11px] font-semibold text-[#E2C275] tracking-wide">
                Unity Earning · Career Assurance
              </div>
              <h4 className="text-base sm:text-xl font-bold text-white leading-tight">
                Income Guarantee &amp; Skill Mastery
              </h4>
              <p className="text-[11px] sm:text-xs text-slate-200/90 font-normal leading-snug line-clamp-2">
                Structured workflow training built for reliable online earning confidence.
              </p>
            </div>
          </div>
        );

      case 'academy-editorial':
      default:
        return (
          <div className="relative z-10 h-full flex flex-col justify-between px-5 sm:px-7 py-3.5 sm:py-4">
            <div>
              <div className="text-sm sm:text-base font-extrabold text-white tracking-tight leading-none">
                Unity Earning
              </div>
              <div className="text-[10.5px] sm:text-xs text-slate-300 font-medium mt-1">
                E-Learning Platform
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/20 pt-2.5 text-left tabular-nums">
              <div>
                <div className="text-xs sm:text-sm font-bold text-white">63,000+</div>
                <div className="text-[10px] text-slate-300">Active Learners</div>
              </div>
              <span aria-hidden="true" className="h-6 w-px bg-white/20 shrink-0" />
              <div>
                <div className="text-xs sm:text-sm font-bold text-[#E2C275]">4.9 / 5</div>
                <div className="text-[10px] text-slate-300">Student Rating</div>
              </div>
              <span aria-hidden="true" className="h-6 w-px bg-white/20 shrink-0" />
              <div>
                <div className="text-xs sm:text-sm font-bold text-white">16+ Tracks</div>
                <div className="text-[10px] text-slate-300">Lifetime Access</div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="my-4 relative w-full max-w-[440px] sm:max-w-[460px] mx-auto">
      {/* Continuous Track Photoshop-Style Studio Banner Carousel (Zero manual controls, auto-slides every 3s) */}
      <div
        onClick={onPosterClick}
        title="Unity Earning Special Offer Showcase"
        className="relative w-full h-[146px] sm:h-[172px] rounded-xl overflow-hidden border border-slate-200 bg-[#0F172A] cursor-pointer shadow-sm"
      >
        <div
          className="flex h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
          style={{ transform: `translate3d(-${currentIndex * 100}%, 0, 0)` }}
        >
          {POSTER_SLIDES.map((slide) => {
            const hasImage = Boolean(slide.image && !failedImages[slide.id]);

            return (
              <div
                key={slide.id}
                className={`relative w-full h-full shrink-0 overflow-hidden bg-gradient-to-br ${slide.fallbackGradient} select-none font-['Plus_Jakarta_Sans',sans-serif]`}
              >
                {hasImage && (
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((prev) => ({ ...prev, [slide.id]: true }))}
                    className="absolute inset-0 w-full h-full object-cover block"
                  />
                )}

                {/* Measured Studio Contrast Scrim */}
                <div
                  className={`absolute inset-0 ${
                    slide.isLightSurface
                      ? 'bg-gradient-to-r from-white/92 via-white/80 to-white/40'
                      : 'bg-gradient-to-r from-[#070E20]/72 via-[#070E20]/45 to-[#070E20]/20'
                  }`}
                />

                {renderSlideLayout(slide)}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
