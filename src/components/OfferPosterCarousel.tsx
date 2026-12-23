import React, { useState, useEffect } from 'react';

import bannerDiscount from '../assets/images/be_banner_01_discount_1798020698673.jpg';
import bannerCashback from '../assets/images/be_banner_02_cashback_1798020699121.jpg';
import bannerCourses from '../assets/images/be_banner_03_courses_1798020699026.jpg';
import bannerLifetime from '../assets/images/be_banner_04_lifetime_1798020700027.jpg';
import bannerSupport from '../assets/images/be_banner_05_support_1798020701671.jpg';
import bannerMobile from '../assets/images/be_banner_06_mobile_1798020702591.jpg';

interface OfferPosterCarouselProps {
  onPosterClick?: (e: React.MouseEvent<HTMLElement>) => void;
  logoUrl?: string;
  currentPrice?: number;
}

interface BannerSlide {
  id: string;
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  fallbackBg: string;
}

const BANNER_SLIDES: BannerSlide[] = [
  {
    id: 'discount',
    src: bannerDiscount,
    alt: 'Unity Earning — 55% Off Special Admission Offer',
    eyebrow: 'UNITY EARNING',
    title: '55% OFF',
    subtitle: 'SPECIAL ADMISSION OFFER',
    fallbackBg: 'from-[#0D3EA8] via-[#0B2259] to-[#081533]',
  },
  {
    id: 'cashback',
    src: bannerCashback,
    alt: 'Unity Earning — Instant Cashback Member Bonus Reward',
    eyebrow: 'UNITY EARNING',
    title: 'INSTANT CASHBACK',
    subtitle: 'MEMBER BONUS REWARD',
    fallbackBg: 'from-[#075E45] via-[#063E31] to-[#07261F]',
  },
  {
    id: 'courses',
    src: bannerCourses,
    alt: 'Unity Earning — 16+ Career and Digital Skills Courses',
    eyebrow: 'UNITY EARNING',
    title: '16+ COURSES',
    subtitle: 'CAREER & DIGITAL SKILLS',
    fallbackBg: 'from-[#071B42] via-[#082052] to-[#0B347F]',
  },
  {
    id: 'lifetime',
    src: bannerLifetime,
    alt: 'Unity Earning — Lifetime Access with Free Future Updates',
    eyebrow: 'UNITY EARNING',
    title: 'LIFETIME ACCESS',
    subtitle: 'FREE FUTURE UPDATES',
    fallbackBg: 'from-[#092140] via-[#0C2A4D] to-[#113158]',
  },
  {
    id: 'support',
    src: bannerSupport,
    alt: 'Unity Earning — 24/7 Support Mentor and Counselor Guide',
    eyebrow: 'UNITY EARNING',
    title: '24/7 SUPPORT',
    subtitle: 'MENTOR & COUNSELOR GUIDE',
    fallbackBg: 'from-[#065E73] via-[#0A3D52] to-[#163449]',
  },
  {
    id: 'mobile',
    src: bannerMobile,
    alt: 'Unity Earning — Mobile Learning, Learn From Anywhere',
    eyebrow: 'UNITY EARNING',
    title: 'MOBILE LEARNING',
    subtitle: 'LEARN FROM ANYWHERE',
    fallbackBg: 'from-[#0A2B6E] via-[#0B3589] to-[#1354C4]',
  },
];

export const OfferPosterCarousel: React.FC<OfferPosterCarouselProps> = ({
  onPosterClick,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});

  // Auto-slide right-to-left every 3 seconds with zero manual controls
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const handleImageError = (id: string) => {
    setFailedSlides((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="my-3.5 w-full">
      <div className="p-1 rounded-2xl bg-slate-50/90 border border-slate-200 shadow-xs">
        <div
          onClick={onPosterClick}
          title="Unity Earning Official Offer Showcase"
          className="relative w-full aspect-[23/10] rounded-xl overflow-hidden border border-slate-300/70 bg-[#0B1736] cursor-pointer select-none"
        >
        <div
          className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          style={{ transform: `translate3d(-${currentIndex * 100}%, 0, 0)` }}
        >
          {BANNER_SLIDES.map((slide) => (
            <div
              key={slide.id}
              className={`relative w-full h-full shrink-0 overflow-hidden bg-gradient-to-br ${slide.fallbackBg}`}
            >
              {failedSlides[slide.id] ? (
                <div className="w-full h-full flex flex-col justify-center px-6 sm:px-10 font-['Plus_Jakarta_Sans',sans-serif]">
                  <span className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-amber-300/90">
                    {slide.eyebrow}
                  </span>
                  <span className="mt-1 text-2xl sm:text-4xl font-extrabold tracking-tight text-white tabular-nums">
                    {slide.title}
                  </span>
                  <span className="mt-1.5 text-xs sm:text-sm font-medium tracking-[0.14em] text-blue-100/90">
                    {slide.subtitle}
                  </span>
                </div>
              ) : (
                <img
                  src={slide.src}
                  alt={slide.alt}
                  referrerPolicy="no-referrer"
                  loading={slide.id === 'discount' ? 'eager' : 'lazy'}
                  onError={() => handleImageError(slide.id)}
                  className="w-full h-full object-cover object-center block"
                />
              )}
            </div>
          ))}
        </div>
        </div>
      </div>
    </div>
  );
};
