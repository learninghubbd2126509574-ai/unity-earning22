import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, GraduationCap, ShieldCheck, Layers, Award, CheckCircle2 } from 'lucide-react';

interface OfferPosterCarouselProps {
  onPosterClick?: (e: React.MouseEvent<HTMLElement>) => void;
}

interface PosterSlide {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  type: 'image' | 'custom-lifetime';
  src?: string;
}

const POSTER_SLIDES: PosterSlide[] = [
  {
    id: 'admission-offer',
    step: '01',
    title: '55% OFF — Special Admission Offer',
    subtitle: 'Limited Time Membership Enrollment · Unity Earning',
    type: 'image',
    src: '/src/assets/images/poster_01_admission_offer_1795982158099.jpg',
  },
  {
    id: 'digital-skills',
    step: '02',
    title: '12+ Practical Skill Courses',
    subtitle: 'Design · Marketing · Data Entry · Content',
    type: 'image',
    src: '/src/assets/images/poster_02_digital_skills_1795982159631.jpg',
  },
  {
    id: 'mobile-freedom',
    step: '03',
    title: 'Mobile-Friendly Learning Anywhere',
    subtitle: 'Learn & Complete Daily Tasks from Your Phone',
    type: 'image',
    src: '/src/assets/images/poster_03_mobile_freedom_1795982160384.jpg',
  },
  {
    id: 'creative-studio',
    step: '04',
    title: 'Video, Graphics & Content Studio',
    subtitle: 'Hands-On Practical Project Training',
    type: 'image',
    src: '/src/assets/images/poster_04_creative_studio_1795982160863.jpg',
  },
  {
    id: 'mentor-support',
    step: '05',
    title: '24/7 Dedicated Mentor Support',
    subtitle: 'Personal Career Guidance for Every Learner',
    type: 'image',
    src: '/src/assets/images/poster_05_mentor_support_1795982160887.jpg',
  },
  {
    id: 'career-community',
    step: '06',
    title: '63,000+ Learners Community',
    subtitle: 'Trusted E-Learning Hub & Career Network',
    type: 'image',
    src: '/src/assets/images/poster_06_career_community_1795982162464.jpg',
  },
  {
    id: 'lifetime-membership',
    step: '07',
    title: 'Lifetime All-In-One Membership',
    subtitle: 'One Admission · Unlimited Course Updates · Unity Earning',
    type: 'custom-lifetime',
  },
];

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? '100%' : '-100%',
    opacity: 0.94,
  }),
  center: {
    x: '0%',
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? '-100%' : '100%',
    opacity: 0.94,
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

  // Auto-scroll right-to-left every 2.5 seconds
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      goNext();
    }, 2500);
    return () => clearInterval(timer);
  }, [isPaused, goNext]);

  const currentSlide = POSTER_SLIDES[currentIndex];

  const renderSlideContent = (slide: PosterSlide) => {
    if (slide.type === 'custom-lifetime') {
      return (
        <div className="w-full h-full bg-[#FAFCFF] text-[#0F172A] relative overflow-hidden grid grid-cols-12 select-none font-['Plus_Jakarta_Sans',sans-serif]">
          {/* Left Editorial Typographic Canvas */}
          <div className="col-span-7 px-3.5 sm:px-6 py-3 flex flex-col justify-center bg-white border-r border-slate-200">
            <div className="text-[8px] sm:text-[10px] font-bold tracking-[0.16em] text-[#0056D2] uppercase">
              UNITY EARNING PLATFORM
            </div>
            <h4 className="text-xs sm:text-lg font-extrabold tracking-tight leading-[1.15] text-[#0F172A] mt-1">
              LIFETIME ALL-IN-ONE ACCESS
            </h4>
            <div className="mt-2 sm:mt-3 grid grid-cols-2 gap-x-2 gap-y-1 text-[8px] sm:text-[10px] font-semibold text-slate-700">
              <div className="flex items-center gap-1 truncate">
                <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#059669] shrink-0" />
                <span className="truncate">12+ Skill Courses</span>
              </div>
              <div className="flex items-center gap-1 truncate">
                <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#059669] shrink-0" />
                <span className="truncate">Free Updates</span>
              </div>
              <div className="flex items-center gap-1 truncate">
                <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#059669] shrink-0" />
                <span className="truncate">24/7 Mentorship</span>
              </div>
              <div className="flex items-center gap-1 truncate">
                <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#059669] shrink-0" />
                <span className="truncate">Verified ID Access</span>
              </div>
            </div>
          </div>

          {/* Right Royal Cobalt Pass Block */}
          <div className="col-span-5 bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#0056D2] text-white px-3 sm:px-5 py-3 flex flex-col items-center justify-center text-center relative">
            <div className="text-xl sm:text-3xl font-extrabold tracking-tight leading-none text-white">
              55% OFF
            </div>
            <div className="text-[8px] sm:text-[10px] font-bold tracking-[0.14em] uppercase text-amber-300 mt-1">
              LIFETIME PASS
            </div>
            <div className="mt-2.5 pt-2 border-t border-white/20 w-full flex items-center justify-center gap-3 text-blue-100">
              <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <Award className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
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
        <div className="text-sm sm:text-lg font-extrabold tracking-tight">{slide.title}</div>
        <div className="text-[11px] text-blue-100 mt-0.5">{slide.subtitle}</div>
      </div>
    );
  };

  return (
    <div
      className="my-4 group relative w-full max-w-[440px] sm:max-w-[460px] mx-auto"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Sleek YouTube-Thumbnail-Sized 16:9 Carousel Frame */}
      <div
        onClick={onPosterClick}
        title="Unity Earning Special Offer Showcase"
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
          className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-slate-950/65 hover:bg-slate-950/90 text-white flex items-center justify-center opacity-70 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer z-20"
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
          className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-slate-950/65 hover:bg-slate-950/90 text-white flex items-center justify-center opacity-70 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer z-20"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Systematic Progress Indicator Below Thumbnail Frame */}
      <div className="mt-2 flex items-center justify-between gap-2 px-0.5">
        <span className="text-[11px] font-medium text-slate-600 truncate font-['Plus_Jakarta_Sans',sans-serif] tabular-nums">
          <strong className="text-[#0056D2] font-bold">{currentSlide.step}/07</strong> · {currentSlide.title}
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
