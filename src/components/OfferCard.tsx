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
  Flame,
  Gift,
  Sparkles,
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
}) => {
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [showPaymentSection, setShowPaymentSection] = useState(false);
  const countdown = useOfferCountdown();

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
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 pt-4 sm:pt-8 overflow-x-clip font-['Hind_Siliguri','Noto_Sans_Bengali',sans-serif]">
      
      {/* Compact Executive Hero Header */}
      <MotionReveal direction="left" distance={28} className="text-center max-w-3xl mx-auto mb-5 sm:mb-9 font-['Plus_Jakarta_Sans',sans-serif]">
        <h1 className="font-bold text-[#0F172A] leading-[1.24] sm:leading-[1.18] flex flex-col items-center tracking-tight">
          <span className="block text-[17px] sm:text-[26px] lg:text-[31px] font-semibold text-slate-700">
            Learn Practical IT Skills,
          </span>
          <span className="block text-[19px] sm:text-[30px] lg:text-[36px] font-extrabold text-[#0F172A] mt-0.5">
            Build a Self-Reliant Career
          </span>
        </h1>

        <p className="text-xs sm:text-[15px] text-slate-600 mt-2.5 max-w-xl mx-auto font-normal leading-[1.6]">
          16+ career-focused courses, dedicated mentor guidance, and lifetime course updates in one membership.
        </p>

        {/* Compact Single-Line Proof Strip */}
        <div className="mt-3.5 pt-3 border-t border-slate-200/80 flex items-center justify-center gap-2 sm:gap-4 text-[11px] sm:text-[13px] text-slate-600 font-medium tabular-nums">
          <span className="whitespace-nowrap">
            <strong className="text-[#0F172A] font-bold">63,000+</strong> Learners
          </span>
          <span aria-hidden="true" className="h-3 w-px bg-slate-300 shrink-0" />
          <span className="whitespace-nowrap">
            <strong className="text-[#0F172A] font-bold">4.9/5</strong> (12,500+ Reviews)
          </span>
          <span aria-hidden="true" className="h-3 w-px bg-slate-300 shrink-0" />
          <span className="whitespace-nowrap">
            <strong className="text-[#0F172A] font-bold">24/7</strong> Support
          </span>
        </div>
      </MotionReveal>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        
        {/* LEFT COLUMN (lg:col-span-7): Offer Card, 50m Timer, YouTube-Sized Carousel & Payment */}
        <div className="lg:col-span-7 min-w-0 space-y-6">
          
          {/* Primary Offer Card */}
          <MotionReveal
            direction="right"
            distance={36}
            className="bg-white border border-slate-200 rounded-2xl sm:rounded-3xl p-4 sm:p-7 shadow-sm font-['Plus_Jakarta_Sans',sans-serif]"
          >
            {/* 1. Top Special Offer Row */}
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100 flex-wrap">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4.5 h-4.5 text-[#0056D2]" />
                <span className="text-sm sm:text-base font-bold text-[#0F172A]">
                  Special Offer
                </span>
              </div>

              <button
                type="button"
                onClick={handleCelebrate}
                title="Click to view 55% OFF fireworks"
                className="inline-flex items-center gap-1.5 bg-gradient-to-r from-rose-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm cursor-pointer transition-transform hover:scale-[1.03] active:scale-95 whitespace-nowrap shrink-0"
              >
                <Flame className="w-3.5 h-3.5 fill-amber-200 text-amber-200" />
                <span>55% Special Discount Active!</span>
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

            {/* 3. Sleek YouTube-Thumbnail-Sized 6-Poster Carousel */}
            <OfferPosterCarousel onPosterClick={handleCelebrate} />

            {/* 4. Formal Admission Price & Refined Cashback / Seat / Activation Controls */}
            <div className="pt-4 border-t border-slate-100 space-y-4 font-['Plus_Jakarta_Sans',sans-serif]">
              
              {/* Regular Fee + 55% OFF Celebration Row */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs font-extrabold text-[#0056D2] tracking-widest uppercase">
                  ADMISSION FEE
                </span>

                <div className="flex items-center gap-2.5">
                  <span className="text-xs sm:text-sm font-medium text-slate-500">
                    Regular Fee:
                  </span>
                  <span className="text-sm font-bold text-rose-600 line-through decoration-rose-500 decoration-2 font-mono tabular-nums">
                    ৳1,100
                  </span>
                  <button
                    type="button"
                    onClick={handleCelebrate}
                    title="55% OFF ক্লিক করে আতশবাজি দেখুন!"
                    className="inline-flex items-center gap-1 text-[11px] font-extrabold text-white bg-gradient-to-r from-rose-600 to-orange-500 hover:from-rose-500 hover:to-amber-500 px-3 py-1 rounded-lg shadow-xs tracking-wider uppercase cursor-pointer transition-transform hover:scale-105 active:scale-95 whitespace-nowrap shrink-0"
                  >
                    <span>55% OFF 🎉</span>
                  </button>
                </div>
              </div>

              {/* Hero Amount Typography */}
              <div className="text-center py-3 bg-[#F8FAFC] rounded-2xl border border-slate-200/80 px-4">
                <div className="flex items-baseline justify-center gap-2 font-['Plus_Jakarta_Sans',sans-serif]">
                  <span className="text-5xl sm:text-7xl font-extrabold tracking-tight text-[#0F172A] leading-none tabular-nums">
                    {currentPrice}
                  </span>
                  <span className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A] leading-none uppercase">
                    BDT
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-[#059669] font-bold mt-2 tracking-wider uppercase">
                  LIFETIME ALL-IN-ONE WORK ACCESS GUARANTEED
                </p>
              </div>

              {/* Formal Summary Ledger: Welcome Cashback & Enrollment Quota */}
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border-y border-slate-200 bg-slate-50/60 font-['Plus_Jakarta_Sans',sans-serif]">
                {/* Item 1: Instant Cashback */}
                <button
                  type="button"
                  onClick={onOpenActivation}
                  className="group w-full py-3.5 px-3 sm:px-4 flex items-center justify-between gap-3 hover:bg-slate-100/80 transition-colors duration-150 cursor-pointer text-left"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium text-slate-500 leading-tight">
                      Guaranteed Joining Bonus
                    </div>
                    <div className="text-sm font-bold text-[#0F172A] leading-snug mt-0.5 tabular-nums">
                      300 BDT Instant Cashback
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#059669] shrink-0 whitespace-nowrap">
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>

                {/* Item 2: Available Seats */}
                <button
                  type="button"
                  onClick={handleAccountActiveClick}
                  className="group w-full py-3.5 px-3 sm:px-4 flex items-center justify-between gap-3 hover:bg-slate-100/80 transition-colors duration-150 cursor-pointer text-left"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium text-slate-500 leading-tight">
                      Limited Enrollment Quota
                    </div>
                    <div className="text-sm font-bold text-[#0F172A] leading-snug mt-0.5 tabular-nums">
                      {availableSeats} Seats Remaining
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0056D2] shrink-0 whitespace-nowrap">
                    <span>Reserve</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              </div>

              {/* Primary Activation CTA Button */}
              <button
                type="button"
                onClick={handleAccountActiveClick}
                className="w-full h-13 sm:h-14 px-6 bg-[#0056D2] hover:bg-[#0044A8] active:bg-[#00398F] text-white text-sm sm:text-[15px] font-semibold rounded-xl flex items-center justify-center gap-2.5 shadow-sm transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <ShieldCheck className="w-4.5 h-4.5 shrink-0" />
                <span>Activate Account Now</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </MotionReveal>

          {/* Dedicated English Activation Benefits Section */}
          <MotionReveal
            direction="left"
            distance={24}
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
          <MotionReveal distance={24} className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm">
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
          <MotionReveal distance={24} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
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
