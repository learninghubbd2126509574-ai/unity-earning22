import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, GraduationCap, CheckCircle2, Headphones, Smartphone } from 'lucide-react';

import cobaltBanner from '../assets/images/ps_banner_royal_cobalt_1795983397136.jpg';
import emeraldBanner from '../assets/images/ps_banner_emerald_wave_1795983396871.jpg';
import slateBanner from '../assets/images/ps_banner_slate_architect_1795983397175.jpg';
import indigoBanner from '../assets/images/ps_banner_indigo_spotlight_1795983397403.jpg';
import bronzeBanner from '../assets/images/ps_banner_bronze_luxe_1795983397399.jpg';
import oceanBanner from '../assets/images/ps_banner_ocean_glass_1795983398783.jpg';

interface OfferPosterCarouselProps {
  onPosterClick?: (e: React.MouseEvent<HTMLElement>) => void;
}

type StyleVariant =
  | 'discount-split'
  | 'courses-matrix'
  | 'lifetime-centered'
  | 'support-split'
  | 'portal-badge'
  | 'mobile-columns'
  | 'income-editorial'
  | 'academy-seal';

interface BannerSlide {
  id: string;
  style: StyleVariant;
  image?: string;
  alt: string;
  fallbackGradient: string;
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
    style: 'courses-matrix',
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
    style: 'support-split',
    image: indigoBanner,
    alt: 'Unity Earning 24 Hours Live Support',
    fallbackGradient: 'from-[#0A0F2C] via-[#1E1B4B] to-[#312E81]',
  },
  {
    id: 'student-portal',
    style: 'portal-badge',
    image: bronzeBanner,
    alt: 'Unity Earning Personal Student Account Access',
    fallbackGradient: 'from-[#2A1221] via-[#3F1D2B] to-[#78350F]',
  },
  {
    id: 'mobile-access',
    style: 'mobile-columns',
    image: oceanBanner,
    alt: 'Unity Earning Smartphone Friendly Access',
    fallbackGradient: 'from-[#0C2D48] via-[#145DA0] to-[#0F172A]',
  },
  {
    id: 'income-track',
    style: 'income-editorial',
    alt: 'Unity Earning Income Guarantee Track',
    fallbackGradient: 'from-[#0F172A] via-[#1E293B] to-[#7F1D1D]',
  },
  {
    id: 'academy-overview',
    style: 'academy-seal',
    alt: 'Unity Earning E-Learning Platform',
    fallbackGradient: 'from-[#091E3A] via-[#0056D2] to-[#0F766E]',
  },
];

const slideVariants = {
  enter: {
    x: '100%',
    opacity: 0.94,
  },
  center: {
    x: '0%',
    opacity: 1,
  },
  exit: {
    x: '-100%',
    opacity: 0.94,
  },
};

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

  const currentSlide = POSTER_SLIDES[currentIndex];
  const hasImage = Boolean(currentSlide.image && !failedImages[currentSlide.id]);

  const renderSlideLayout = (slide: BannerSlide) => {
    switch (slide.style) {
      case 'discount-split':
        return (
          <div className="relative z-10 h-full flex items-center justify-between px-5 sm:px-7 py-3 gap-4">
            <div className="shrink-0 pr-4 sm:pr-6 border-r border-amber-300/45">
              <div className="text-[10px] font-bold tracking-widest text-amber-300">
                SAVE UP TO
              </div>
              <div className="text-3xl sm:text-5xl font-extrabold text-white leading-none tabular-nums">
                55%
              </div>
              <div className="text-xs sm:text-sm font-extrabold tracking-widest text-amber-300 mt-0.5">
                OFFER ACTIVE
              </div>
            </div>

            <div className="flex-1 min-w-0 space-y-1">
              <div className="text-[10px] sm:text-[11px] font-bold text-blue-200 tracking-wide">
                Unity Earning
              </div>
              <h4 className="text-sm sm:text-lg font-extrabold text-white leading-tight">
                Special Admission Discount
              </h4>
              <p className="text-[10px] sm:text-xs text-slate-200 leading-snug line-clamp-2">
                Activate your student account today with instant verification.
              </p>
            </div>
          </div>
        );

      case 'courses-matrix':
        return (
          <div className="relative z-10 h-full flex flex-col justify-between px-5 sm:px-7 py-3.5">
            <div className="flex items-center justify-between border-b border-white/15 pb-1.5">
              <span className="text-[10px] sm:text-[11px] font-bold text-emerald-300 tracking-wide">
                Unity Earning · Curriculum
              </span>
              <span className="text-xs sm:text-sm font-extrabold text-white tabular-nums">
                16+ Courses Included
              </span>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 my-auto py-1 text-[10.5px] sm:text-xs font-semibold text-white">
              <div className="flex items-center gap-1.5 truncate">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                <span className="truncate">Digital Marketing</span>
              </div>
              <div className="flex items-center gap-1.5 truncate">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                <span className="truncate">Graphic Design</span>
              </div>
              <div className="flex items-center gap-1.5 truncate">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                <span className="truncate">Video Editing</span>
              </div>
              <div className="flex items-center gap-1.5 truncate">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                <span className="truncate">Data Entry & Typing</span>
              </div>
            </div>

            <div className="text-[10px] text-emerald-100/90 font-medium border-t border-white/15 pt-1">
              One Enrollment · All Practical Skill Tracks
            </div>
          </div>
        );

      case 'lifetime-centered':
        return (
          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-5 sm:px-8 py-3">
            <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.16em] text-slate-300 uppercase">
              Unity Earning Membership
            </div>
            <div className="w-14 h-px bg-white/30 my-1.5" />
            <h4 className="text-lg sm:text-2xl font-extrabold text-white tracking-tight leading-tight">
              Lifetime Account Access
            </h4>
            <p className="text-[10.5px] sm:text-xs text-slate-200 font-medium mt-1 max-w-sm">
              Permanent account ownership with free future course updates included.
            </p>
          </div>
        );

      case 'support-split':
        return (
          <div className="relative z-10 h-full flex items-center justify-between px-5 sm:px-7 py-3 gap-4">
            <div className="flex items-center gap-3 shrink-0">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-sky-300">
                <Headphones className="w-5.5 h-5.5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-white leading-none tabular-nums">
                  24/7
                </div>
                <div className="text-[10px] font-bold text-sky-200 mt-0.5">
                  Live Support
                </div>
              </div>
            </div>

            <div className="flex-1 min-w-0 pl-3 sm:pl-5 border-l border-white/20 space-y-1">
              <div className="text-[10px] font-bold text-sky-300">
                Unity Earning Guidance
              </div>
              <div className="text-xs sm:text-sm font-extrabold text-white leading-snug">
                Dedicated Trainer & Counselor
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-200 leading-snug line-clamp-2">
                Step-by-step personal assistance whenever you need help.
              </p>
            </div>
          </div>
        );

      case 'portal-badge':
        return (
          <div className="relative z-10 h-full flex items-center justify-between px-5 sm:px-7 py-3 gap-3">
            <div className="max-w-[66%] space-y-1">
              <div className="text-[10px] sm:text-[11px] font-bold text-amber-200">
                Unity Earning · Student Portal
              </div>
              <h4 className="text-base sm:text-xl font-extrabold text-white leading-tight">
                Personal Account Access
              </h4>
              <p className="text-[10px] sm:text-xs text-amber-50/85 font-medium leading-snug line-clamp-2">
                Verified student dashboard with structured lessons & progress tracking.
              </p>
            </div>

            <div className="shrink-0 bg-black/25 backdrop-blur-xs border border-amber-200/30 rounded-xl px-3.5 py-2.5 text-center">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-amber-200 mx-auto mb-1" />
              <div className="text-[9.5px] sm:text-[10px] font-bold text-white tracking-wide">
                Verified ID
              </div>
            </div>
          </div>
        );

      case 'mobile-columns':
        return (
          <div className="relative z-10 h-full flex flex-col justify-between px-5 sm:px-7 py-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-sky-300" />
                <span className="text-xs sm:text-sm font-extrabold text-white">
                  Unity Earning Mobile Workspace
                </span>
              </div>
              <span className="text-[10px] font-bold text-sky-200">Anywhere Access</span>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/20 text-center">
              <div className="bg-slate-950/35 rounded-lg py-2 px-1.5 border border-white/10">
                <div className="text-[10.5px] sm:text-xs font-extrabold text-white">100% Mobile</div>
                <div className="text-[9px] text-slate-200 mt-0.5">Friendly UI</div>
              </div>
              <div className="bg-slate-950/35 rounded-lg py-2 px-1.5 border border-white/10">
                <div className="text-[10.5px] sm:text-xs font-extrabold text-white">Flexible Time</div>
                <div className="text-[9px] text-slate-200 mt-0.5">Learn Daily</div>
              </div>
              <div className="bg-slate-950/35 rounded-lg py-2 px-1.5 border border-white/10">
                <div className="text-[10.5px] sm:text-xs font-extrabold text-white">Real Tasks</div>
                <div className="text-[9px] text-slate-200 mt-0.5">Guided Practice</div>
              </div>
            </div>
          </div>
        );

      case 'income-editorial':
        return (
          <div className="relative z-10 h-full flex items-center px-5 sm:px-7 py-3">
            <div className="space-y-1 max-w-[88%]">
              <div className="w-10 h-0.5 bg-amber-400 mb-1.5" />
              <div className="text-[10px] sm:text-[11px] font-bold text-amber-300 tracking-wide">
                Unity Earning · Career Assurance
              </div>
              <h4 className="text-base sm:text-xl font-extrabold text-white leading-tight">
                Income Guarantee & Skill Mastery
              </h4>
              <p className="text-[10.5px] sm:text-xs text-slate-200 font-medium leading-snug">
                Structured step-by-step training designed for real-world online earning confidence.
              </p>
            </div>
          </div>
        );

      case 'academy-seal':
      default:
        return (
          <div className="relative z-10 h-full flex flex-col justify-between px-5 sm:px-7 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center text-white shrink-0">
                <GraduationCap className="w-4.5 h-4.5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-extrabold text-white leading-none">
                  Unity Earning
                </div>
                <div className="text-[10px] text-blue-100 font-medium mt-0.5">
                  E-Learning Platform
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-white/20 pt-2.5 text-left tabular-nums">
              <div>
                <div className="text-xs sm:text-sm font-extrabold text-white">63,000+</div>
                <div className="text-[9.5px] text-blue-100">Active Learners</div>
              </div>
              <div>
                <div className="text-xs sm:text-sm font-extrabold text-amber-300">4.9 / 5</div>
                <div className="text-[9.5px] text-blue-100">Student Rating</div>
              </div>
              <div>
                <div className="text-xs sm:text-sm font-extrabold text-emerald-300">16+ Tracks</div>
                <div className="text-[9.5px] text-blue-100">Lifetime Access</div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="my-4 relative w-full max-w-[440px] sm:max-w-[460px] mx-auto">
      {/* Slimmer-Height Formal Photoshop-Style Offer Showcase (Zero manual switches, auto-slides every 3s) */}
      <div
        onClick={onPosterClick}
        title="Unity Earning Special Offer Showcase"
        className="relative w-full h-[146px] sm:h-[172px] rounded-xl overflow-hidden border border-slate-200/80 bg-[#0F172A] cursor-pointer shadow-sm"
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={currentSlide.id}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: 0.3 },
            }}
            className={`absolute inset-0 w-full h-full bg-gradient-to-br ${currentSlide.fallbackGradient} select-none font-['Plus_Jakarta_Sans',sans-serif]`}
          >
            {/* Clean Uncluttered Photoshop Studio Backdrop (Bundled via Vite ES import) */}
            {hasImage && (
              <img
                src={currentSlide.image}
                alt={currentSlide.alt}
                referrerPolicy="no-referrer"
                onError={() => setFailedImages((prev) => ({ ...prev, [currentSlide.id]: true }))}
                className="absolute inset-0 w-full h-full object-cover block"
              />
            )}

            {/* Measured Studio Contrast Scrim for crisp formal readability */}
            <div
              className={`absolute inset-0 ${
                currentSlide.style === 'mobile-columns'
                  ? 'bg-gradient-to-r from-[#061830]/88 via-[#0A2547]/78 to-[#061830]/68'
                  : hasImage
                  ? 'bg-gradient-to-r from-[#070E20]/70 via-[#070E20]/45 to-[#070E20]/25'
                  : 'bg-[radial-gradient(circle_at_85%_20%,rgba(255,255,255,0.12),transparent_55%)]'
              }`}
            />

            {renderSlideLayout(currentSlide)}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
