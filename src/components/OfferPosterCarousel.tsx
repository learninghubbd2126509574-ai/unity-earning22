import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, GraduationCap, ShieldCheck, Layers, Award, Sparkles } from 'lucide-react';

interface OfferPosterCarouselProps {
  onPosterClick?: (e: React.MouseEvent<HTMLElement>) => void;
}

interface PosterSlide {
  id: string;
  title: string;
  subtitle: string;
  type: 'image' | 'custom-activate' | 'custom-lifetime';
  src?: string;
}

const POSTER_SLIDES: PosterSlide[] = [
  {
    id: 'activate-55',
    title: '55% OFF — Activate Your Account',
    subtitle: 'Limited Time Admission Opportunity · Unity Earning',
    type: 'custom-activate',
  },
  {
    id: 'skills-catalog',
    title: '12+ Practical Digital Skill Courses',
    subtitle: '55% OFF Admission · Unity Earning',
    type: 'image',
    src: '/src/assets/images/unity_offer_skills_catalog_1795980591354.jpg',
  },
  {
    id: 'lifetime-access',
    title: 'Lifetime All-In-One Access',
    subtitle: '55% Special Discount · Unity Earning',
    type: 'custom-lifetime',
  },
  {
    id: 'mentor-support',
    title: '24/7 Dedicated Mentor Support',
    subtitle: 'Unlock 55% Discount Today · Unity Earning',
    type: 'image',
    src: '/src/assets/images/unity_offer_mentor_support_1795980590508.jpg',
  },
  {
    id: 'company-overview',
    title: 'Unity Earning E-Learning Platform',
    subtitle: 'Practical IT Skills & Career Hub',
    type: 'image',
    src: '/src/assets/images/unity_company_overview_1795980589741.jpg',
  },
  {
    id: 'company-vision',
    title: 'Unity Earning Global Campus',
    subtitle: '63,000+ Learners Building Digital Careers',
    type: 'image',
    src: '/src/assets/images/unity_company_vision_1795980591321.jpg',
  },
];

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? '100%' : '-100%',
    opacity: 0.92,
  }),
  center: {
    x: '0%',
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? '-100%' : '100%',
    opacity: 0.92,
  }),
};

export const OfferPosterCarousel: React.FC<OfferPosterCarouselProps> = ({ onPosterClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % POSTER_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + POSTER_SLIDES.length) % POSTER_SLIDES.length);
  }, []);

  // Auto-scroll right-to-left every 2.5 seconds (2-3 seconds per poster)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      goNext();
    }, 2500);
    return () => clearInterval(timer);
  }, [isPaused, goNext]);

  const currentSlide = POSTER_SLIDES[currentIndex];

  const renderSlideContent = (slide: PosterSlide) => {
    if (slide.type === 'custom-activate') {
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#071330] via-[#0B2559] to-[#0056D2] text-white relative overflow-hidden flex items-center justify-between px-4 sm:px-7 py-3 select-none font-['Plus_Jakarta_Sans',sans-serif]">
          <div className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-[#2563EB]/30 blur-2xl pointer-events-none" />
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:24px_24px]" />

          <div className="relative z-10 max-w-[62%] space-y-1 sm:space-y-1.5">
            <div className="text-[9px] sm:text-[11px] font-extrabold tracking-[0.16em] text-blue-200 uppercase">
              UNITY EARNING
            </div>
            <div className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-none text-white">
              55% OFF
            </div>
            <div className="text-xs sm:text-lg font-extrabold tracking-tight leading-tight text-amber-300">
              ACTIVATE YOUR ACCOUNT
            </div>
            <p className="text-[9px] sm:text-[11px] font-semibold text-slate-200 tracking-wide uppercase pt-0.5">
              LIMITED TIME ADMISSION OPPORTUNITY
            </p>
          </div>

          <div className="relative z-10 flex flex-col gap-1.5 w-[35%] bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-2.5 sm:p-3">
            <div className="flex items-center justify-between text-[9px] font-bold text-blue-100 border-b border-white/15 pb-1">
              <span>LEARNING HUB</span>
              <span>ACTIVE</span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-semibold text-white">
                <GraduationCap className="w-3 h-3 text-amber-300 shrink-0" />
                <span className="truncate">12+ Skill Tracks</span>
              </div>
              <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-semibold text-white">
                <ShieldCheck className="w-3 h-3 text-emerald-300 shrink-0" />
                <span className="truncate">Verified Access</span>
              </div>
              <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-semibold text-white">
                <Award className="w-3 h-3 text-blue-200 shrink-0" />
                <span className="truncate">24/7 Mentorship</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (slide.type === 'custom-lifetime') {
      return (
        <div className="w-full h-full bg-[#FFFFFF] text-[#0F172A] relative overflow-hidden grid grid-cols-12 select-none font-['Plus_Jakarta_Sans',sans-serif]">
          <div className="col-span-7 p-4 sm:p-6 flex flex-col justify-center relative border-r border-slate-100">
            <div className="text-[9px] sm:text-[11px] font-extrabold tracking-[0.14em] text-[#0056D2] uppercase mb-1">
              UNITY EARNING PLATFORM
            </div>
            <h4 className="text-sm sm:text-xl font-extrabold tracking-tight leading-tight text-[#0F172A]">
              LIFETIME ALL-IN-ONE ACCESS
            </h4>
            <p className="text-[9px] sm:text-[11px] text-slate-600 font-medium mt-1.5 leading-snug">
              Full curriculum access, mobile-friendly lessons & continuous career updates.
            </p>
          </div>

          <div className="col-span-5 bg-gradient-to-br from-[#0056D2] to-[#1E40AF] text-white p-3 sm:p-5 flex flex-col items-center justify-center text-center relative">
            <div className="text-xl sm:text-3xl font-extrabold tracking-tight leading-none">
              55% OFF
            </div>
            <div className="text-[9px] sm:text-[11px] font-bold tracking-widest uppercase text-blue-100 mt-1">
              SPECIAL DISCOUNT
            </div>
            <div className="mt-2.5 pt-2 border-t border-white/20 w-full flex items-center justify-center gap-2.5 text-blue-100">
              <Layers className="w-3.5 h-3.5" />
              <Sparkles className="w-3.5 h-3.5" />
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      );
    }

    if (slide.src && !failedImages[slide.id]) {
      return (
        <img
          src={slide.src}
          alt={slide.title}
          referrerPolicy="no-referrer"
          onError={() => setFailedImages((prev) => ({ ...prev, [slide.id]: true }))}
          className="w-full h-full object-cover block select-none"
        />
      );
    }

    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0F172A] to-[#0056D2] text-white flex flex-col items-center justify-center p-4 text-center font-['Plus_Jakarta_Sans',sans-serif]">
        <GraduationCap className="w-7 h-7 text-blue-200 mb-1.5" />
        <div className="text-base sm:text-xl font-extrabold tracking-tight">{slide.title}</div>
        <div className="text-[11px] text-blue-100 mt-0.5">{slide.subtitle}</div>
      </div>
    );
  };

  return (
    <div
      className="my-4 group relative max-w-[440px] sm:max-w-[460px] mx-auto"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Sleek YouTube-Thumbnail-Sized 16:9 Carousel Frame */}
      <div
        onClick={onPosterClick}
        title="55% Discount Offer Showcase — ক্লিক করুন"
        className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-200 bg-slate-900 cursor-pointer shadow-xs"
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentSlide.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: 0.3 },
            }}
            className="absolute inset-0 w-full h-full"
          >
            {renderSlideContent(currentSlide)}
          </motion.div>
        </AnimatePresence>

        {/* Subtle Prev / Next Controls */}
        <button
          type="button"
          aria-label="পূর্ববর্তী অফার ছবি"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-slate-950/65 hover:bg-slate-950/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer z-20"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          aria-label="পরবর্তী অফার ছবি"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-slate-950/65 hover:bg-slate-950/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer z-20"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Minimalist Progress Indicator Below Thumbnail Frame */}
      <div className="mt-2 flex items-center justify-between gap-2 px-0.5">
        <span className="text-[11px] font-medium text-slate-500 truncate font-['Plus_Jakarta_Sans',sans-serif]">
          {currentSlide.title}
        </span>

        <div className="flex items-center gap-1 shrink-0">
          {POSTER_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`স্লাইড ${idx + 1}`}
              onClick={() => {
                setDirection(idx >= currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex
                  ? 'w-4 bg-[#0056D2]'
                  : 'w-1.5 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
