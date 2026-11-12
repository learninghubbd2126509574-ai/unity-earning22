import React, { useState } from 'react';
import {
  Check,
  Send,
  Sparkles,
  Copy,
  ArrowRight,
  ShieldCheck,
  Clock,
  Zap,
  Calculator,
  CheckCircle2,
  Users,
  Calendar,
  Smartphone,
  Headphones,
  Play,
  RefreshCw,
  Award,
  Flame,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { triggerSuccessFeedback, triggerBigOfferCelebration } from '../utils/confettiFeedback';
import { getTodayBengaliDate } from '../utils/dateUtils';
import { useOfferCountdown } from '../utils/timerUtils';
import { MotionReveal } from './MotionReveal';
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
  const [clickedActive, setClickedActive] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const todayDate = getTodayBengaliDate();
  const countdown = useOfferCountdown();

  const embedUrl = getYouTubeEmbedUrl(videoUrl, true);
  const videoThumbnail = getYouTubeThumbnailUrl(videoUrl);

  const TELEGRAM_LINK = 'https://t.me/unityearning12';
  const WHATSAPP_CHANNEL_LINK = 'https://whatsapp.com/channel/0029VbB4RqI3mFY5nkzbCs0p';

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
    const paymentEl = document.getElementById('payment-section');
    const numbersCard = document.getElementById('payment-numbers-card');
    if (paymentEl) {
      paymentEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const target = numbersCard || paymentEl;
      target.classList.add('ring-4', 'ring-[#315CF5]', 'shadow-2xl');
      setTimeout(() => {
        target.classList.remove('ring-4', 'ring-[#315CF5]', 'shadow-2xl');
      }, 3000);
    } else {
      onOpenActivation();
    }
  };

  const coursesList = [
    { name: 'ফর্ম ফিলআপ', id: 'form-filling', icon: '📝' },
    { name: 'ডাটা এন্ট্রি', id: 'data-entry', icon: '⌨️' },
    { name: 'টাইপিং জব', id: 'typing-job', icon: '📄' },
    { name: 'প্রোডাক্ট সেলিং', id: 'product-selling', icon: '🛍️' },
    { name: 'ইমেইল মার্কেটিং', id: 'email-marketing', icon: '📧' },
    { name: 'ফটো এডিটিং', id: 'photo-editing', icon: '🖼️' },
    { name: 'সিম অফার সেলিং', id: 'sim-offer-selling', icon: '📶' },
    { name: 'ডিজিটাল মার্কেটিং', id: 'digital-marketing', icon: '📈' },
    { name: 'গ্রাফিক ডিজাইন', id: 'graphic-design', icon: '🎨' },
    { name: 'ভিডিও এডিটিং', id: 'video-editing', icon: '🎬' },
    { name: 'কন্টেন্ট রাইটিং', id: 'content-writing', icon: '✍️' },
    { name: 'সোশ্যাল মিডিয়া ম্যানেজমেন্ট', id: 'social-media-management', icon: '📱' },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-2.5 sm:px-6 pt-4 sm:pt-8 font-['Hind_Siliguri']">
      
      {/* Hero Header Area - Coursera & Udemy Tier Banner */}
      <MotionReveal direction="left" distance={40} className="text-center max-w-4xl mx-auto mb-6 sm:mb-12">
        <div className="flex items-center justify-center gap-2 mb-3 flex-wrap">
          <span className="font-['Plus_Jakarta_Sans',sans-serif] text-xs font-black uppercase tracking-wider text-[#0056D2] bg-[#EFF6FF] px-3 py-1 rounded-full border border-[#BFDBFE] flex items-center gap-1.5 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#0056D2]" />
            <span>UNITY EARNING OFFICIAL</span>
          </span>
          <span className="text-[#CBD5E1]">·</span>
          <span className="text-xs font-bold text-[#059669] bg-[#ECFDF5] px-3 py-1 rounded-full border border-[#A7F3D0] flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
            <span>গভর্নমেন্ট আইডি ভেরিফাইড ই-লার্নিং হাব</span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl lg:text-[44px] font-black text-[#0F172A] tracking-tight leading-snug sm:leading-tight">
          প্র্যাক্টিক্যাল আইটি স্কিল শিখুন, স্বাবলম্বী হোন ও ক্যারিয়ার গড়া শুরু করুন
        </h1>

        <p className="text-xs sm:text-lg text-[#475569] mt-2.5 max-w-3xl mx-auto font-normal leading-relaxed">
          এক মেম্বারশিপেই ১২+ আধুনিক ফ্রিল্যান্সিং কোর্স, পার্সোনাল মেন্টর সাপোর্ট, দৈনিক মোবাইল আর্নিং গাইড এবং আজীবন ফ্রি কোর্স আপডেট।
        </p>

        {/* Coursera / Udemy Style Trust Metrics Bar */}
        <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-[#475569] font-medium">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#0056D2]" />
            <span><strong className="text-[#0F172A] font-extrabold">৬৩,০০০+</strong> শিক্ষার্থী যুক্ত</span>
          </div>
          <span className="hidden sm:inline text-slate-300">|</span>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            <span><strong className="text-[#0F172A] font-extrabold">৪.৯/৫ ★</strong> (১২,৫০০+ রিভিউ)</span>
          </div>
          <span className="hidden sm:inline text-slate-300">|</span>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#059669]" />
            <span><strong className="text-[#0F172A] font-extrabold">২৪/৭</strong> ডেডিকেটেড মেন্টর সাপোর্ট</span>
          </div>
        </div>
      </MotionReveal>

      {/* Main 2-Column Responsive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
        
        {/* LEFT COLUMN (lg:col-span-7): Pricing, Offer Status, CTAs & Payment */}
        <div className="lg:col-span-7 space-y-5 sm:space-y-6">
          
          {/* Main Offer Pricing Card */}
          <MotionReveal direction="right" distance={40} className="card-premium p-3.5 sm:p-8 bg-white border border-[#E2E8F0] rounded-2xl sm:rounded-3xl relative shadow-md">
            
            {/* 1. Highlighted Special Offer Badge at the Top (সবার উপরে স্পেশাল অফার লেখা থাকবে) */}
            <div className="mb-6 bg-gradient-to-r from-[#059669] via-[#0056D2] to-[#059669] p-0.5 rounded-2xl shadow-sm">
              <div className="bg-white rounded-[14px] py-2.5 px-4 sm:px-5 flex items-center justify-between gap-2 flex-wrap sm:flex-nowrap">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#059669]"></span>
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-[#0F172A]">
                    স্পেশাল অফার
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = (rect.left + rect.width / 2) / window.innerWidth;
                    const y = (rect.top + rect.height / 2) / window.innerHeight;
                    triggerBigOfferCelebration({ x, y });
                  }}
                  title="৫৫% অফারে ফ্রি ফায়ারওয়ার্কস আতশবাজি দেখতে ক্লিক করুন!"
                  className="flex items-center gap-1.5 bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white text-xs sm:text-sm font-black px-3.5 py-1 rounded-xl shadow-md cursor-pointer transition-transform hover:scale-105 active:scale-95"
                >
                  <Flame className="w-4 h-4 fill-amber-200 text-amber-200" />
                  <span>৫৫% স্পেশাল ছাড় সচল!</span>
                </button>
              </div>
            </div>

            {/* 2. English Neumorphic Countdown Timer Block */}
            <div className="p-4 sm:p-5 neumorphic-timer-dark rounded-2xl text-white my-4 font-['Plus_Jakarta_Sans',sans-serif]">
              <div className="flex items-center justify-between mb-3 text-slate-300 px-1">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-400 animate-pulse" />
                  <span className="font-extrabold text-white text-xs sm:text-sm tracking-wider uppercase">
                    HURRY! EXPIRES IN
                  </span>
                </div>
                <span className="text-[10px] font-bold text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20 tracking-wider uppercase">
                  LIMITED OFFER
                </span>
              </div>

              {/* 3 Digital Clock Cards - English Labels */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 text-center">
                <div className="neumorphic-timer-tile p-2.5 sm:p-3 rounded-2xl">
                  <div className="font-mono tabular-nums font-black text-2xl sm:text-3xl text-white tracking-wider">
                    {String(countdown.hours).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] text-slate-300 font-extrabold tracking-widest mt-1 uppercase">HOURS</div>
                </div>

                <div className="neumorphic-timer-tile p-2.5 sm:p-3 rounded-2xl">
                  <div className="font-mono tabular-nums font-black text-2xl sm:text-3xl text-white tracking-wider">
                    {String(countdown.minutes).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] text-slate-300 font-extrabold tracking-widest mt-1 uppercase">MINUTES</div>
                </div>

                <div className="neumorphic-timer-tile p-2.5 sm:p-3 rounded-2xl">
                  <div className="font-mono tabular-nums font-black text-2xl sm:text-3xl text-amber-300 tracking-wider">
                    {String(countdown.seconds).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] text-amber-300 font-extrabold tracking-widest mt-1 uppercase">SECONDS</div>
                </div>
              </div>
            </div>

            {/* 2.5 Attached 55% OFF Official Promo Banner Directly Below Timer (Soft Neumorphic Frame) */}
            <div 
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = (rect.left + rect.width / 2) / window.innerWidth;
                const y = (rect.top + rect.height / 2) / window.innerHeight;
                triggerBigOfferCelebration({ x, y });
              }}
              title="55% Discount Activate Your Account — ক্লিক করে উৎসব দেখুন!"
              className="my-5 p-2 sm:p-3 rounded-3xl bg-[#F2F5FB] border border-white shadow-[8px_8px_20px_rgba(166,180,200,0.35),-8px_-8px_20px_rgba(255,255,255,0.95)] hover:shadow-[12px_12px_28px_rgba(166,180,200,0.45),-12px_-12px_28px_rgba(255,255,255,1)] transition-all duration-300 cursor-pointer group"
            >
              <div className="overflow-hidden rounded-2xl border border-blue-100/60 shadow-xs">
                <img 
                  src="/assets/aistudio/2899d0c1-7242-4a73-99a6-0d3025ee2c41_f033c99a.png" 
                  alt="UNITY EARNING 55% OFF Activate Your Account Promo Banner" 
                  className="w-full h-auto object-cover group-hover:scale-[1.012] transition-transform duration-300 block"
                />
              </div>
            </div>

            {/* 3. Soft Neumorphic Admission Fee Showcase Card - Clean Spacing & Structured Hierarchy */}
            <div className="my-6 relative font-['Plus_Jakarta_Sans',sans-serif]">
              <div className="relative p-5 sm:p-7 rounded-3xl bg-[#F2F5FB] border border-white shadow-[10px_10px_26px_rgba(166,180,200,0.4),-10px_-10px_26px_rgba(255,255,255,0.95)] space-y-5">
                
                {/* Header Tag & Strikethrough Row */}
                <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]/80 flex-wrap gap-2">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E5ECF6] shadow-[inset_2px_2px_4px_rgba(166,180,200,0.4),inset_-2px_-2px_4px_rgba(255,255,255,0.9)] text-[#0056D2] text-[11px] sm:text-xs font-black tracking-widest uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-[#0056D2]" />
                    <span>ADMISSION FEE</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="text-xs sm:text-sm font-semibold text-[#64748B]">
                      Regular Fee:
                    </span>
                    <span className="text-xs sm:text-sm font-black text-red-600 line-through decoration-red-500 decoration-2 font-mono tabular-nums">
                      ৳1,100
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = (rect.left + rect.width / 2) / window.innerWidth;
                        const y = (rect.top + rect.height / 2) / window.innerHeight;
                        triggerBigOfferCelebration({ x, y });
                      }}
                      title="55% OFF ক্লিক করে আতশবাজি দেখুন!"
                      className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-extrabold text-white bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-amber-500 px-2.5 py-0.5 rounded-md shadow-xs tracking-wider uppercase cursor-pointer transition-transform hover:scale-105 active:scale-95"
                    >
                      <span>55% OFF 🎉</span>
                    </button>
                  </div>
                </div>

                {/* Hero Numeric Price Presentation */}
                <div className="text-center py-2 select-none">
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-4xl sm:text-5xl md:text-6xl font-black text-[#0056D2] leading-none">
                      ৳
                    </span>
                    <span className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tight text-[#0F172A] leading-none tabular-nums">
                      {currentPrice}
                    </span>
                    <span className="text-base sm:text-xl font-extrabold text-[#64748B] tracking-wider uppercase ml-1">
                      TAKA
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-[#059669] font-black mt-2 text-center tracking-wider uppercase">
                    LIFETIME ALL-IN-ONE WORK ACCESS GUARANTEED
                  </p>
                </div>

                {/* Cashback & Seats Badges Row (Clean 2-Column Grid on SM, Stacked on XS) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                  {/* Card A: Instant 300 TK Cashback (Premium Glassy Look) */}
                  <div className="group relative overflow-hidden p-3.5 rounded-2xl bg-gradient-to-br from-[#059669]/5 to-white border border-[#A7F3D0] flex items-center justify-center gap-2.5 shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#059669]/0 via-white/40 to-[#059669]/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    <div className="relative w-2.5 h-2.5 rounded-full bg-[#059669] shadow-[0_0_10px_rgba(5,150,105,0.6)]">
                      <span className="absolute inset-0 rounded-full bg-[#059669] animate-ping opacity-60"></span>
                    </div>
                    <span className="relative text-[11px] sm:text-xs font-black text-[#065F46] tracking-wide uppercase">
                      INSTANT <strong className="text-sm font-black tracking-tight">৳300</strong> CASHBACK
                    </span>
                  </div>

                  {/* Card B: Seats Remaining (Premium Glassy Look) */}
                  <div className="group relative overflow-hidden p-3.5 rounded-2xl bg-gradient-to-br from-amber-500/5 to-white border border-amber-200 flex items-center justify-center gap-2.5 shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 via-white/40 to-amber-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    <div className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.6)]"></span>
                    </div>
                    <span className="relative text-[11px] sm:text-xs font-bold text-amber-950 tracking-wide uppercase">
                      SEATS LEFT: <strong className="font-mono text-amber-950 font-black text-sm sm:text-base ml-0.5">{availableSeats}</strong>
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* 4. Single Prominent Action Button: ACTIVATE ACCOUNT NOW */}
            <div className="mt-6 font-['Plus_Jakarta_Sans',sans-serif]">
              <button
                type="button"
                onClick={handleAccountActiveClick}
                className="btn-primary w-full h-14 sm:h-15 text-base sm:text-lg font-black cursor-pointer shadow-lg hover:shadow-2xl flex items-center justify-center gap-3 transition-all active:scale-[0.99] tracking-wider uppercase"
              >
                <ShieldCheck className="w-6 h-6 shrink-0" />
                <span>ACTIVATE ACCOUNT NOW</span>
              </button>
            </div>

          </MotionReveal>

          {/* Payment Instructions & Numbers Section */}
          <div id="payment-section" className="scroll-mt-20">
            <MotionReveal distance={20} className="card-premium p-6 sm:p-7 bg-white border border-[#E4E7EC] rounded-2xl transition-all duration-300">
              
              {/* Payment Numbers Card - Prominently Displayed at Top */}
              <div id="payment-numbers-card" className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#EFF6FF] via-white to-[#ECFDF5] border-2 border-[#0056D2]/30 mb-6 shadow-sm transition-all duration-500">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#0056D2]/15 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-3 w-3 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0056D2] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-[#0056D2]"></span>
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-[#0F172A]">
                      পেমেন্ট নম্বর (Send Money)
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-[#059669] bg-[#059669]/10 px-2.5 py-1 rounded-full border border-[#059669]/20 font-mono">
                    অ্যাডমিশন ফি: ৳{currentPrice}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#64748B] mb-3 font-medium">
                  নিচের যেকোনো নম্বরে <strong className="text-[#0F172A]">Send Money</strong> করুন এবং নম্বরটি কপি করে নিন:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Nagad Card */}
                  <div className="p-3.5 rounded-xl border-2 border-orange-200 bg-white shadow-xs flex items-center justify-between hover:border-orange-400 transition-colors">
                    <div>
                      <span className="text-[11px] font-black text-[#EA580C] uppercase tracking-wider block">
                        নগদ (পার্সোনাল)
                      </span>
                      <span className="font-mono tabular-nums font-black text-base sm:text-lg text-[#0F172A]">
                        {nagadNumber}
                      </span>
                    </div>
                    <button
                      onClick={(e) => handleCopy(nagadNumber, e)}
                      className="btn-secondary h-9 px-3 text-xs font-bold cursor-pointer hover:bg-orange-50 hover:border-orange-300"
                    >
                      {copiedNumber === nagadNumber ? (
                        <>
                          <Check className="w-4 h-4 text-[#059669]" />
                          <span className="text-[#059669] font-black">কপি হয়েছে</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#64748B]" />
                          <span>কপি</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Upay Card */}
                  <div className="p-3.5 rounded-xl border-2 border-blue-200 bg-white shadow-xs flex items-center justify-between hover:border-blue-400 transition-colors">
                    <div>
                      <span className="text-[11px] font-black text-[#0056D2] uppercase tracking-wider block">
                        উপায় (পার্সোনাল)
                      </span>
                      <span className="font-mono tabular-nums font-black text-base sm:text-lg text-[#0F172A]">
                        {upayNumber}
                      </span>
                    </div>
                    <button
                      onClick={(e) => handleCopy(upayNumber, e)}
                      className="btn-secondary h-9 px-3 text-xs font-bold cursor-pointer hover:bg-blue-50 hover:border-blue-300"
                    >
                      {copiedNumber === upayNumber ? (
                        <>
                          <Check className="w-4 h-4 text-[#059669]" />
                          <span className="text-[#059669] font-black">কপি হয়েছে</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#64748B]" />
                          <span>কপি</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-xs text-[#667085]">
                    টাকা পাঠানোর পর নিচের বাটনে ক্লিক করে ট্রানজেকশন তথ্য জমা দিন:
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      triggerSuccessFeedback({ x: 0.5, y: 0.5 });
                      onOpenActivation();
                    }}
                    className="btn-primary w-full sm:w-auto h-10 px-5 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer shadow-sm shrink-0"
                  >
                    <ShieldCheck className="w-4 h-4 text-white" />
                    <span>পেমেন্ট তথ্য সাবমিট করুন</span>
                  </button>
                </div>
              </div>

              {/* Video Instruction Section (below the numbers) */}
              <div className="pt-2 border-t border-[#E4E7EC]">
                <div className="flex items-center justify-between pb-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E11D48]" />
                    <h3 className="text-base sm:text-lg font-bold text-[#101828]">
                      বিকাশ পেমেন্ট নির্দেশিকা
                    </h3>
                  </div>
                  <span className="text-xs text-[#667085]">
                    ভিডিও টিউটোরিয়াল
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#667085] mb-4">
                  বিকাশের মাধ্যমে কীভাবে সহজেই কোর্স ফি পরিশোধ করবেন এবং ভর্তি সম্পন্ন করবেন তা ধাপে ধাপে দেখতে নিচের ভিডিও নির্দেশিকাটি অনুসরণ করুন।
                </p>

                {/* Video Container (16:9 Aspect Ratio) */}
                <div className="w-full aspect-video rounded-xl overflow-hidden bg-[#101828] border border-[#E4E7EC] relative group mb-4">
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
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-102"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#101828]" />
                      )}
                      <div className="absolute inset-0 bg-[#101828]/40 group-hover:bg-[#101828]/25 transition-colors flex flex-col items-center justify-center p-4">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#315CF5] group-hover:bg-[#254EDB] text-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-108 mb-2">
                          <Play className="w-6 h-6 fill-white translate-x-0.5" />
                        </div>
                        <span className="text-white font-bold text-xs sm:text-sm">
                          ভিডিও দেখুন
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {isPlayingVideo && (
                  <div className="flex justify-end mb-2">
                    <button
                      type="button"
                      onClick={() => setIsPlayingVideo(false)}
                      className="text-xs font-semibold text-[#667085] hover:text-[#101828] flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>ভিডিও মিনিমাইজ করুন</span>
                    </button>
                  </div>
                )}
              </div>

          </MotionReveal>
        </div>

        </div>

        {/* RIGHT COLUMN (lg:col-span-5): 12 Courses Bento Grid & Platform Highlights */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* 12 Courses Bento Box */}
          <MotionReveal distance={20} className="card-premium p-6 sm:p-7 bg-white border border-[#E4E7EC] rounded-2xl">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E4E7EC]">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#315CF5] shrink-0" />
                <h3 className="text-sm sm:text-base font-bold text-[#101828]">
                  মেম্বারশিপে অন্তর্ভুক্ত ১২+ কোর্স:
                </h3>
              </div>
              <span className="text-[11px] font-bold text-[#315CF5] bg-[#EEF3FF] px-2.5 py-0.5 rounded-md">
                এক ফি-তেই সব
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              {coursesList.map((course) => (
                <button
                  key={course.id}
                  onClick={() => onSelectCourse && onSelectCourse(course.id)}
                  className="p-2.5 rounded-xl border border-[#E4E7EC] hover:border-[#315CF5] hover:bg-[#EEF3FF]/40 transition-all text-left flex items-center justify-between text-xs font-semibold text-[#101828] group cursor-pointer"
                >
                  <span className="truncate">
                    <span className="mr-1.5">{course.icon}</span>
                    {course.name}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#667085] group-hover:text-[#315CF5] group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>
              ))}
            </div>
          </MotionReveal>

          {/* Membership Benefits Card */}
          <MotionReveal distance={20} className="card-premium p-6 sm:p-7 bg-white border border-[#E4E7EC] rounded-2xl space-y-3.5">
            <div className="flex items-center gap-2 pb-2 border-b border-[#E4E7EC]">
              <Award className="w-4 h-4 text-[#315CF5]" />
              <h3 className="text-sm sm:text-base font-bold text-[#101828]">
                প্ল্যাটফর্ম মেম্বারশিপের সুবিধাসমূহ
              </h3>
            </div>

            <div className="space-y-3 text-xs sm:text-[13px] text-[#667085]">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#079669] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#101828]">লাইফটাইম মেম্বারশিপ:</strong> একবার ফি দিয়ে আজীবন সব কোর্সের অ্যাক্সেস ও ফ্রি আপডেট।
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Headphones className="w-4 h-4 text-[#315CF5] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#101828]">ডেডিকেটেড মেন্টর সাপোর্ট:</strong> কাজ করতে যেকোনো সমস্যায় সরাসরি অভিজ্ঞ মেন্টরের সাহায্য।
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Smartphone className="w-4 h-4 text-[#315CF5] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#101828]">মোবাইল ফ্রেন্ডলি কাজ:</strong> কম্পিউটার না থাকলেও শুধু স্মার্টফোন দিয়ে সব কাজ করা সম্ভব।
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Zap className="w-4 h-4 text-[#079669] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#101828]">দৈনিক ক্যাশআউট:</strong> উপার্জিত টাকা প্রতিদিন নিজের বিকাশ বা নগদ অ্যাকাউন্টে উত্তোলন করুন।
                </span>
              </div>
            </div>

            {/* Income Calculator Quick Action */}
            {onOpenCalculator && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenCalculator}
                  className="btn-secondary w-full h-11 text-xs sm:text-sm cursor-pointer"
                >
                  <Calculator className="w-4 h-4 text-[#315CF5]" />
                  <span>দৈনিক সম্ভাব্য আয় ক্যালকুলেট করুন</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </MotionReveal>

          {/* Quiet Admin Access Link */}
          <div className="flex justify-end pr-1">
            <button
              type="button"
              onClick={onOpenAdmin}
              className="text-[11px] text-[#667085] hover:text-[#101828] transition-colors cursor-pointer"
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
