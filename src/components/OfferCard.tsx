import React, { useState } from 'react';
import {
  Check,
  Copy,
  ArrowRight,
  ShieldCheck,
  Clock,
  Zap,
  Calculator,
  CheckCircle2,
  Smartphone,
  Headphones,
  Play,
  RefreshCw,
  Award,
  Gift,
  Star,
  CalendarCheck,
  Users,
  GraduationCap,
  Wallet,
} from 'lucide-react';
import { triggerSuccessFeedback, triggerBigOfferCelebration } from '../utils/confettiFeedback';
import { useOfferCountdown } from '../utils/timerUtils';
import { MotionReveal } from './MotionReveal';
import { OfferPosterCarousel } from './OfferPosterCarousel';
import {
  DEFAULT_VIDEO_URL,
  DEFAULT_NAGAD_NUMBER,
  DEFAULT_UPAY_NUMBER,
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
} from '../utils/pricing';

interface OfferCardProps {
  onOpenActivation: () => void;
  onSelectCourse?: (courseId: string) => void;
  onOpenCalculator?: () => void;
  currentPrice: number;
  availableSeats: number;
  onOpenAdmin: () => void;
  videoUrl?: string;
  nagadNumber?: string;
  upayNumber?: string;
  logoUrl?: string;
}

export const OfferCard: React.FC<OfferCardProps> = ({
  onOpenActivation,
  onSelectCourse,
  onOpenCalculator,
  currentPrice,
  availableSeats,
  onOpenAdmin,
  videoUrl = DEFAULT_VIDEO_URL,
  nagadNumber = DEFAULT_NAGAD_NUMBER,
  upayNumber = DEFAULT_UPAY_NUMBER,
  logoUrl,
}) => {
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [showPaymentSection, setShowPaymentSection] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const countdown = useOfferCountdown();

  const todayLabel = new Date().toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

  const embedUrl = getYouTubeEmbedUrl(videoUrl, true);
  const videoThumbnail = getYouTubeThumbnailUrl(videoUrl);

  const handleCopy = (num: string, e: React.MouseEvent) => {
    navigator.clipboard.writeText(num);
    setCopiedNumber(num);
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    triggerSuccessFeedback({ x, y });
    setTimeout(() => setCopiedNumber(null), 2500);
  };

  const handleAccountActiveClick = () => {
    triggerSuccessFeedback({ x: 0.5, y: 0.4 });
    setShowPaymentSection(true);
    setTimeout(() => {
      const paymentEl = document.getElementById('payment-section');
      const numbersCard = document.getElementById('payment-numbers-card');
      if (paymentEl) {
        paymentEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const target = numbersCard || paymentEl;
        target.classList.add('ring-2', 'ring-[#0056D2]');
        setTimeout(() => {
          target.classList.remove('ring-2', 'ring-[#0056D2]');
        }, 2500);
      }
    }, 60);
  };

  const handleCelebrate = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    triggerBigOfferCelebration({ x, y });
  };

  const coursesList = [
    { name: 'ফর্ম ফিলআপ', id: 'form-filling' },
    { name: 'ডাটা এন্ট্রি', id: 'data-entry' },
    { name: 'টাইপিং জব', id: 'typing-job' },
    { name: 'প্রোডাক্ট সেলিং', id: 'product-selling' },
    { name: 'ইমেইল মার্কেটিং', id: 'email-marketing' },
    { name: 'ফটো এডিটিং', id: 'photo-editing' },
    { name: 'সিম অফার সেলিং', id: 'sim-offer-selling' },
    { name: 'ডিজিটাল মার্কেটিং', id: 'digital-marketing' },
    { name: 'গ্রাফিক ডিজাইন', id: 'graphic-design' },
    { name: 'ভিডিও এডিটিং', id: 'video-editing' },
    { name: 'কন্টেন্ট রাইটিং', id: 'content-writing' },
    { name: 'সোশ্যাল মিডিয়া ম্যানেজমেন্ট', id: 'social-media-management' },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-1.5 sm:px-6 pt-3.5 sm:pt-8 overflow-x-clip font-['Hind_Siliguri','Noto_Sans_Bengali',sans-serif]">
      
      {/* Executive Hero Header */}
      <MotionReveal direction="up" distance={16} className="text-center max-w-3xl mx-auto mb-5 sm:mb-10 pt-1 sm:pt-2 px-1.5 sm:px-0 font-['Plus_Jakarta_Sans',sans-serif]">
        <div className="inline-flex items-center gap-2.5 mb-2.5 sm:mb-3">
          <span aria-hidden="true" className="w-5 sm:w-7 h-px bg-[#0056D2]/60" />
          <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] text-[#0056D2] uppercase">
            Unity Earning Platform
          </span>
          <span aria-hidden="true" className="w-5 sm:w-7 h-px bg-[#0056D2]/60" />
        </div>

        <h1 className="font-extrabold leading-[1.16] sm:leading-[1.14] tracking-[-0.025em] flex flex-col items-center">
          <span className="block text-[21px] sm:text-[32px] lg:text-[40px] text-[#0F172A]">
            Learn Practical IT Skills,
          </span>
          <span className="block text-[21px] sm:text-[32px] lg:text-[40px] text-[#0056D2] mt-0.5">
            Build a Self-Reliant Career
          </span>
        </h1>

        <p className="text-[12.5px] sm:text-[15px] text-slate-600 mt-3 max-w-lg mx-auto font-normal leading-[1.6]">
          16+ career-focused courses, dedicated mentor guidance, and lifetime course updates in one structured membership.
        </p>

        {/* Executive Single-Line Trust Metrics */}
        <div className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-slate-200/90 flex items-center justify-center divide-x divide-slate-200 max-w-md mx-auto tabular-nums">
          <div className="flex-1 px-2 sm:px-4 text-center">
            <span className="block text-[13px] sm:text-base font-extrabold text-[#0F172A] leading-tight">
              63,000+
            </span>
            <span className="block text-[10px] sm:text-[11px] font-medium text-slate-500 mt-0.5 whitespace-nowrap">
              Active Learners
            </span>
          </div>
          <div className="flex-1 px-2 sm:px-4 text-center">
            <span className="block text-[13px] sm:text-base font-extrabold text-[#0F172A] leading-tight">
              4.9 / 5
            </span>
            <span className="block text-[10px] sm:text-[11px] font-medium text-slate-500 mt-0.5 whitespace-nowrap">
              12,500+ Reviews
            </span>
          </div>
          <div className="flex-1 px-2 sm:px-4 text-center">
            <span className="block text-[13px] sm:text-base font-extrabold text-[#0F172A] leading-tight">
              24 / 7
            </span>
            <span className="block text-[10px] sm:text-[11px] font-medium text-slate-500 mt-0.5 whitespace-nowrap">
              Mentor Support
            </span>
          </div>
        </div>
      </MotionReveal>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        
        {/* LEFT COLUMN (lg:col-span-7): Offer Card, 50m Timer, YouTube-Sized Carousel & Payment */}
        <div className="lg:col-span-7 min-w-0 space-y-6">
          
          {/* Primary Offer Card */}
          <MotionReveal
            direction="up"
            distance={20}
            delay={0.06}
            className="bg-white border border-slate-200 rounded-xl sm:rounded-3xl p-3 sm:p-7 shadow-sm font-['Plus_Jakarta_Sans',sans-serif]"
          >
            {/* 1. Top Special Offer Row */}
            <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
              <div className="min-w-0">
                <span className="text-sm sm:text-base font-bold text-[#0F172A] block leading-tight">
                  Special Offer
                </span>
                <span className="text-[11px] sm:text-xs font-medium text-slate-500 font-['Hind_Siliguri','Noto_Sans_Bengali',sans-serif]">
                  স্পেশাল মেম্বারশিপ অফার · ৫৫% ছাড়
                </span>
              </div>

              <button
                type="button"
                onClick={handleCelebrate}
                title="55% Special Discount"
                className="text-[11px] sm:text-xs font-bold text-[#0056D2] bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] px-3 py-1.5 rounded-lg cursor-pointer transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                55% OFF Active
              </button>
            </div>

            {/* 2. Formal 50-Minute Countdown Timer Row */}
            <div className="py-3.5 border-b border-slate-100 flex items-center justify-between gap-3 font-['Plus_Jakarta_Sans',sans-serif]">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F172A]">
                  <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0056D2] shrink-0" />
                  <span className="truncate">Offer Expires In</span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 truncate">
                  Limited-time admission window
                </p>
              </div>

              <div className="flex items-center divide-x divide-slate-200 border border-slate-200 rounded-lg bg-slate-50/70 shrink-0 tabular-nums">
                <div className="px-2.5 sm:px-3.5 py-1.5 text-center min-w-[44px] sm:min-w-[54px]">
                  <span className="block font-mono font-bold text-base sm:text-lg text-[#0F172A] leading-tight">
                    {String(countdown.hours).padStart(2, '0')}
                  </span>
                  <span className="block text-[10px] font-medium text-slate-500 leading-none mt-0.5">
                    Hrs
                  </span>
                </div>

                <div className="px-2.5 sm:px-3.5 py-1.5 text-center min-w-[44px] sm:min-w-[54px]">
                  <span className="block font-mono font-bold text-base sm:text-lg text-[#0F172A] leading-tight">
                    {String(countdown.minutes).padStart(2, '0')}
                  </span>
                  <span className="block text-[10px] font-medium text-slate-500 leading-none mt-0.5">
                    Min
                  </span>
                </div>

                <div className="px-2.5 sm:px-3.5 py-1.5 text-center min-w-[44px] sm:min-w-[54px]">
                  <span className="block font-mono font-bold text-base sm:text-lg text-[#0056D2] leading-tight">
                    {String(countdown.seconds).padStart(2, '0')}
                  </span>
                  <span className="block text-[10px] font-medium text-slate-500 leading-none mt-0.5">
                    Sec
                  </span>
                </div>
              </div>
            </div>

            {/* 3. Branded Bilingual 8-Slide Commercial Offer Banner Carousel */}
            <OfferPosterCarousel
              onPosterClick={handleCelebrate}
              logoUrl={logoUrl}
              currentPrice={currentPrice}
            />

            {/* 4. Product-Style Student Account Pricing & Activation Card */}
            <div className="pt-4 border-t border-slate-100 space-y-3.5 font-['Plus_Jakarta_Sans',sans-serif]">
              
              {/* Comfortable Inner Padding for Header, Price & Activation Date */}
              <div className="px-1 sm:px-2 space-y-3">
                {/* Account Header Row: Interactive Party Logo + Title + Rating */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCelebrate}
                    title="Tap for a celebration!"
                    aria-label="Unity Earning celebration"
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-slate-50 border border-slate-200/90 hover:border-[#0056D2]/60 active:scale-95 flex items-center justify-center shrink-0 overflow-hidden cursor-pointer transition-all shadow-2xs"
                  >
                    {logoUrl && !logoFailed ? (
                      <img
                        src={logoUrl}
                        alt="Unity Earning Student Account"
                        referrerPolicy="no-referrer"
                        onError={() => setLogoFailed(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <GraduationCap className="w-5 h-5 text-[#0056D2]" />
                    )}
                  </button>

                  <span
                    aria-hidden="true"
                    className="w-px h-7 sm:h-8 bg-slate-200/90 shrink-0"
                  />

                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg sm:text-[21px] font-extrabold text-[#0F172A] leading-tight tracking-tight truncate">
                      Student Account
                    </h2>
                    <div className="mt-0.5 flex items-center gap-1.5 text-xs sm:text-[13px] tabular-nums">
                      <Star className="w-3.5 h-3.5 text-[#0056D2] fill-[#0056D2] shrink-0" />
                      <span className="font-bold text-[#0F172A]">4.9</span>
                      <span className="text-slate-500 font-medium">(12,500+ ratings)</span>
                    </div>
                  </div>
                </div>

                {/* Balanced Admission Fee Box directly below Student Account */}
                <div className="space-y-2.5 rounded-xl bg-slate-50/80 border border-slate-200/80 px-3.5 sm:px-4 py-3.5">
                  {/* Label + Highlighted 55% OFF Row */}
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200/70">
                    <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.12em] text-[#0056D2] uppercase">
                      Admission Fee
                    </span>
                    <button
                      type="button"
                      onClick={handleCelebrate}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-gradient-to-r from-[#F43F5E] to-[#F97316] text-white text-[11px] sm:text-xs font-extrabold tracking-wide shadow-xs hover:brightness-105 active:scale-95 transition-all cursor-pointer tabular-nums"
                    >
                      55% OFF
                    </button>
                  </div>

                  {/* Main Price Row with Wallet Icon & Crisp .00 Decimal */}
                  <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 tabular-nums">
                    <Wallet className="w-5 h-5 sm:w-6 sm:h-6 text-[#0056D2] shrink-0" />
                    <span className="inline-flex items-baseline leading-none">
                      <span className="text-[32px] sm:text-[38px] font-extrabold tracking-tight text-[#0F172A]">
                        {currentPrice.toLocaleString('en-US')}
                      </span>
                      <span className="text-lg sm:text-xl font-bold text-slate-500">
                        .00
                      </span>
                      <span className="ml-1.5 text-sm sm:text-base font-bold text-slate-600">
                        BDT
                      </span>
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-rose-600/85 line-through decoration-rose-600 decoration-2 leading-none">
                      1,100 BDT
                    </span>
                  </div>

                  {/* Dynamic Today's Instant Activation Row */}
                  <div className="flex items-center gap-2 text-[12.5px] sm:text-[13.5px] text-slate-700 pt-0.5">
                    <CalendarCheck className="w-4 h-4 text-[#059669] shrink-0" />
                    <span>
                      Instant activation today,{' '}
                      <strong className="font-bold text-[#0F172A]">{todayLabel}</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Streamlined 2-Column Cashback & Seat Summary (Calm & Uncluttered) */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onOpenActivation}
                  className="group w-full rounded-xl border border-emerald-200/80 bg-emerald-50/40 hover:bg-emerald-50/80 px-3 py-2.5 sm:px-3.5 sm:py-3 transition-colors cursor-pointer text-left"
                >
                  <div className="flex items-center justify-between gap-1 text-[11px] font-semibold text-[#059669]">
                    <span className="inline-flex items-center gap-1 min-w-0">
                      <Gift className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">Cashback</span>
                    </span>
                    <ArrowRight className="w-3 h-3 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <div className="mt-1 text-[15px] sm:text-[17px] font-extrabold text-[#0F172A] leading-tight tabular-nums">
                    300 BDT
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleAccountActiveClick}
                  className="group w-full rounded-xl border border-blue-200/80 bg-blue-50/40 hover:bg-blue-50/80 px-3 py-2.5 sm:px-3.5 sm:py-3 transition-colors cursor-pointer text-left"
                >
                  <div className="flex items-center justify-between gap-1 text-[11px] font-semibold text-[#0056D2]">
                    <span className="inline-flex items-center gap-1 min-w-0">
                      <Users className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">Seats Left</span>
                    </span>
                    <ArrowRight className="w-3 h-3 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <div className="mt-1 text-[15px] sm:text-[17px] font-extrabold text-[#0F172A] leading-tight tabular-nums">
                    {availableSeats} Available
                  </div>
                </button>
              </div>

              {/* Primary Activation CTA Button */}
              <button
                type="button"
                onClick={handleAccountActiveClick}
                className="w-full h-12 sm:h-13 px-6 bg-[#0056D2] hover:bg-[#0044A8] active:bg-[#00398F] text-white text-sm sm:text-[15px] font-semibold rounded-xl flex items-center justify-center gap-2 shadow-sm transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <ShieldCheck className="w-4.5 h-4.5 shrink-0" />
                <span>Activate Now</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </MotionReveal>

          {/* Dedicated English Activation Benefits Section */}
          <MotionReveal
            direction="up"
            distance={20}
            delay={0.05}
            className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-sm font-['Plus_Jakarta_Sans',sans-serif]"
          >
            <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-slate-200">
              <div className="min-w-0">
                <span className="text-xs font-bold text-[#0056D2] block">
                  Activation Benefits
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A] mt-0.5 leading-snug">
                  What You Receive Upon Activation
                </h3>
              </div>
              <span className="text-xs font-bold text-[#059669] shrink-0 tabular-nums">
                9 Core Benefits
              </span>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 pt-2">
              {[
                'Activate Student Account',
                'Instant 300 Taka Cashback',
                'Lifetime Account Access',
                'Dedicated Trainer Guideline',
                'Counselor Guideline',
                'Personal Account Access',
                '24 Hours Support',
                'Income Guarantee',
                '16+ Courses Access',
              ].map((benefit, idx, arr) => {
                const isLastOdd = idx === arr.length - 1;
                return (
                  <li
                    key={benefit}
                    className={`flex items-center justify-between gap-3 py-2.5 border-b border-slate-100 ${
                      isLastOdd ? 'sm:col-span-2 border-b-0 pt-3' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                      <span className="text-[13px] sm:text-sm font-semibold text-[#0F172A] leading-snug">
                        {benefit}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-slate-400 tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </li>
                );
              })}
            </ul>
          </MotionReveal>

          {/* Payment Instructions & Numbers Section (Revealed on Activate Account Now click) */}
          {showPaymentSection && (
            <div id="payment-section" className="scroll-mt-20">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-sm space-y-6">
              {/* Payment Numbers Block */}
              <div id="payment-numbers-card" className="rounded-xl transition-all duration-300">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 flex-wrap gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
                    পেমেন্ট নম্বর (Send Money)
                  </h3>
                  <span className="text-xs font-bold text-[#059669] font-mono tabular-nums">
                    অ্যাডমিশন ফি: ৳{currentPrice}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 mb-3.5 font-normal leading-relaxed">
                  নিচের যেকোনো নম্বরে <strong className="text-[#0F172A] font-semibold">Send Money</strong> করুন এবং নম্বরটি কপি করে নিন:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Nagad Card */}
                  <div className="p-3.5 rounded-xl border border-orange-200 bg-[#FFF7ED]/60 flex items-center justify-between gap-2 min-w-0">
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold text-[#EA580C] block">
                        নগদ (পার্সোনাল)
                      </span>
                      <span className="font-mono tabular-nums font-bold text-base sm:text-lg text-[#0F172A] break-all">
                        {nagadNumber}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => handleCopy(nagadNumber, e)}
                      className="btn-secondary h-9 px-3 text-xs font-bold cursor-pointer shrink-0"
                    >
                      {copiedNumber === nagadNumber ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#059669]" />
                          <span className="text-[#059669]">কপি</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-slate-500" />
                          <span>কপি</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Upay Card */}
                  <div className="p-3.5 rounded-xl border border-blue-200 bg-[#EFF6FF]/60 flex items-center justify-between gap-2 min-w-0">
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold text-[#0056D2] block">
                        উপায় (পার্সোনাল)
                      </span>
                      <span className="font-mono tabular-nums font-bold text-base sm:text-lg text-[#0F172A] break-all">
                        {upayNumber}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => handleCopy(upayNumber, e)}
                      className="btn-secondary h-9 px-3 text-xs font-bold cursor-pointer"
                    >
                      {copiedNumber === upayNumber ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#059669]" />
                          <span className="text-[#059669]">কপি</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-slate-500" />
                          <span>কপি</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-xs text-slate-600 leading-relaxed">
                    টাকা পাঠানোর পর ট্রানজেকশন তথ্য জমা দিয়ে আপনার আইডি সক্রিয় করুন:
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      triggerSuccessFeedback({ x: 0.5, y: 0.5 });
                      onOpenActivation();
                    }}
                    className="btn-emerald w-full sm:w-auto h-10 px-5 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <ShieldCheck className="w-4 h-4 text-white" />
                    <span>পেমেন্ট তথ্য সাবমিট করুন</span>
                  </button>
                </div>
              </div>

              {/* Video Instruction Section */}
              <div className="pt-5 border-t border-slate-200">
                <div className="flex items-center justify-between pb-2">
                  <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
                    বিকাশ পেমেন্ট নির্দেশিকা
                  </h3>
                  <span className="text-xs text-slate-500 font-medium">
                    ভিডিও টিউটোরিয়াল
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 mb-4 font-normal leading-relaxed">
                  বিকাশের মাধ্যমে কীভাবে সহজেই কোর্স ফি পরিশোধ করবেন তা ধাপে ধাপে দেখতে নিচের ভিডিও নির্দেশিকাটি অনুসরণ করুন।
                </p>

                <div className="w-full aspect-video rounded-xl overflow-hidden bg-[#0F172A] border border-slate-200 relative group">
                  {isPlayingVideo ? (
                    <iframe
                      src={embedUrl}
                      title="বিকাশ পেমেন্ট নির্দেশিকা"
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div
                      onClick={() => setIsPlayingVideo(true)}
                      className="w-full h-full cursor-pointer relative flex items-center justify-center select-none"
                    >
                      {videoThumbnail ? (
                        <img
                          src={videoThumbnail}
                          alt="বিকাশ পেমেন্ট ভিডিও নির্দেশিকা"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#0F172A]" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/20 transition-colors flex flex-col items-center justify-center p-4">
                        <div className="w-13 h-13 rounded-full bg-[#0056D2] group-hover:bg-[#00419E] text-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-105 mb-2">
                          <Play className="w-5 h-5 fill-white translate-x-0.5" />
                        </div>
                        <span className="text-white font-bold text-xs sm:text-sm">
                          ভিডিও টিউটোরিয়াল দেখুন
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {isPlayingVideo && (
                  <div className="flex justify-end mt-2.5">
                    <button
                      type="button"
                      onClick={() => setIsPlayingVideo(false)}
                      className="text-xs font-semibold text-slate-600 hover:text-[#0F172A] flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>ভিডিও মিনিমাইজ করুন</span>
                    </button>
                  </div>
                )}
              </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN (lg:col-span-5): 12 Courses & Membership Benefits */}
        <div className="lg:col-span-5 min-w-0 space-y-6">
          
          {/* 12 Courses Index */}
          <MotionReveal direction="up" distance={20} delay={0.06} className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200 gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Zap className="w-4 h-4 text-[#0056D2] shrink-0" />
                <h3 className="text-sm sm:text-base font-bold text-[#0F172A] truncate">
                  মেম্বারশিপে অন্তর্ভুক্ত ১২+ কোর্স
                </h3>
              </div>
              <span className="text-xs font-bold text-[#0056D2] shrink-0">
                এক ফি-তেই সব
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              {coursesList.map((course, index) => (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => onSelectCourse && onSelectCourse(course.id)}
                  className="min-w-0 overflow-hidden p-2.5 sm:p-3 rounded-xl border border-slate-200 hover:border-[#0056D2] hover:bg-[#EFF6FF]/50 transition-colors text-left flex items-center justify-between gap-1.5 text-[12px] sm:text-[13px] font-semibold text-[#0F172A] group cursor-pointer"
                >
                  <span className="truncate leading-snug">
                    <span className="text-slate-400 font-mono text-[11px] mr-1.5 tabular-nums">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    {course.name}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0056D2] group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>
              ))}
            </div>
          </MotionReveal>

          {/* Membership Benefits Card */}
          <MotionReveal direction="up" distance={20} delay={0.1} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-200">
              <Award className="w-4 h-4 text-[#0056D2]" />
              <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
                প্ল্যাটফর্ম মেম্বারশিপের সুবিধাসমূহ
              </h3>
            </div>

            <div className="space-y-3.5 text-[13px] sm:text-sm text-slate-600 leading-[1.7]">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-1" />
                <span>
                  <strong className="text-[#0F172A] font-semibold">লাইফটাইম মেম্বারশিপ:</strong> একবার ফি দিয়ে আজীবন সব কোর্সের অ্যাক্সেস ও ফ্রি আপডেট।
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Headphones className="w-4 h-4 text-[#0056D2] shrink-0 mt-1" />
                <span>
                  <strong className="text-[#0F172A] font-semibold">ডেডিকেটেড মেন্টর সাপোর্ট:</strong> কাজ করতে যেকোনো সমস্যায় সরাসরি অভিজ্ঞ মেন্টরের সাহায্য।
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Smartphone className="w-4 h-4 text-[#0056D2] shrink-0 mt-1" />
                <span>
                  <strong className="text-[#0F172A] font-semibold">মোবাইল ফ্রেন্ডলি কাজ:</strong> কম্পিউটার না থাকলেও শুধু স্মার্টফোন দিয়ে সব কাজ করা সম্ভব।
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Zap className="w-4 h-4 text-[#059669] shrink-0 mt-1" />
                <span>
                  <strong className="text-[#0F172A] font-semibold">দৈনিক ক্যাশআউট:</strong> উপার্জিত টাকা প্রতিদিন নিজের বিকাশ বা নগদ অ্যাকাউন্টে উত্তোলন করুন।
                </span>
              </div>
            </div>

            {onOpenCalculator && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenCalculator}
                  className="btn-secondary w-full h-11 text-xs sm:text-sm cursor-pointer"
                >
                  <Calculator className="w-4 h-4 text-[#0056D2]" />
                  <span>দৈনিক সম্ভাব্য আয় ক্যালকুলেট করুন</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </MotionReveal>

          {/* Admin Access */}
          <div className="flex justify-end pr-1">
            <button
              type="button"
              onClick={onOpenAdmin}
              className="text-[11px] text-slate-500 hover:text-[#0F172A] transition-colors cursor-pointer"
              title="অ্যাডমিন প্যানেল"
            >
              Admin Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
