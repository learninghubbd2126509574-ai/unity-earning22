import React, { useState, useRef, useEffect } from 'react';
import { Bell, BellRing, X, GraduationCap, Sparkles, CheckCircle2, Flame, Gift, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { TelegramIcon } from './TelegramIcon';
import { triggerSuccessFeedback } from '../utils/confettiFeedback';

interface NavbarProps {
  onOpenActivation: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  onOpenAdmin: () => void;
  currentPrice: number;
  availableSeats: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenActivation,
  activeSection,
  setActiveSection,
  onOpenAdmin,
  currentPrice,
  availableSeats,
}) => {
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const notificationRef = useRef<HTMLDivElement>(null);

  // Close notification popover when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setIsNotificationOpen(false);
      }
    };
    if (isNotificationOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isNotificationOpen]);

  const handleToggleNotifications = () => {
    setIsNotificationOpen((prev) => !prev);
    if (!isNotificationOpen) {
      setHasUnread(false);
    }
  };

  const handleClaimOffer = () => {
    setIsNotificationOpen(false);
    triggerSuccessFeedback({ x: 0.8, y: 0.1 });
    onOpenActivation();
  };

  const savingsAmount = Math.max(0, 1100 - currentPrice);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E4E7EC] shadow-[0_1px_3px_0_rgba(16,24,40,0.04)] font-['Hind_Siliguri']">
      {/* 1. Promotional Announcement Bar - Slim micro-ticker (Centered in middle) */}
      <div className="bg-[#101828] text-white text-[11px] sm:text-xs py-1.5 px-3 sm:px-6 border-b border-slate-800">
        <div className="max-w-6xl mx-auto flex items-center justify-center text-center gap-2">
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
          </span>
          <span className="text-slate-200">
            মেম্বারশিপ অফার: <strong className="text-amber-300 font-bold">৩০০ ৳ ইনস্ট্যান্ট ক্যাশব্যাক</strong> নিশ্চিত!
          </span>
        </div>
      </div>

      {/* 2. Main Brand Navbar - Sleek & Professional Executive Header (h-14 sm:h-16) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
        {/* Standout Logo & Corporate Brand Identity */}
        <div
          onClick={onOpenAdmin}
          className="cursor-pointer select-none flex items-center gap-3 group min-w-0"
          title="অ্যাডমিন প্যানেল"
        >
          {/* Brand Emblem Icon - 3D Blue Gradient Tile with Glow */}
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-[#0056D2] via-[#1E40AF] to-[#2563EB] flex items-center justify-center text-white shadow-md shadow-[#0056D2]/25 border border-white/30 group-hover:scale-105 group-hover:shadow-lg transition-all duration-300 shrink-0">
            <GraduationCap className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
          </div>

          {/* Full Prominent Brand Typography */}
          <div className="flex flex-col justify-center min-w-0">
            <div className="font-['Plus_Jakarta_Sans',sans-serif] font-black text-base sm:text-xl tracking-tight leading-none text-[#0F172A] flex items-center gap-1.5 uppercase">
              <span className="tracking-tight">UNITY</span>
              <span className="text-[#0056D2]">EARNING</span>
            </div>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-[9px] sm:text-[10px] font-extrabold tracking-wider text-[#0056D2] uppercase leading-none">
                E-LEARNING PLATFORM
              </span>
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links - Structured & Clean */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-[#475569]">
          <button
            onClick={() => setActiveSection('card')}
            className={`transition-all py-1.5 cursor-pointer whitespace-nowrap ${
              activeSection === 'card'
                ? 'text-[#0056D2] font-bold border-b-2 border-[#0056D2]'
                : 'hover:text-[#0F172A]'
            }`}
          >
            অফার ড্যাশবোর্ড
          </button>
          <button
            onClick={() => setActiveSection('courses')}
            className={`transition-all py-1.5 cursor-pointer whitespace-nowrap ${
              activeSection === 'courses'
                ? 'text-[#0056D2] font-bold border-b-2 border-[#0056D2]'
                : 'hover:text-[#0F172A]'
            }`}
          >
            কোর্স ক্যাটালগ
          </button>
          <button
            onClick={() => setActiveSection('reviews')}
            className={`transition-all py-1.5 cursor-pointer whitespace-nowrap ${
              activeSection === 'reviews'
                ? 'text-[#0056D2] font-bold border-b-2 border-[#0056D2]'
                : 'hover:text-[#0F172A]'
            }`}
          >
            শিক্ষার্থীদের মতামত
          </button>
          <button
            onClick={() => setActiveSection('calculator')}
            className={`transition-all py-1.5 cursor-pointer whitespace-nowrap ${
              activeSection === 'calculator'
                ? 'text-[#0056D2] font-bold border-b-2 border-[#0056D2]'
                : 'hover:text-[#0F172A]'
            }`}
          >
            আয় ক্যালকুলেটর
          </button>
          <button
            onClick={() => setActiveSection('faq')}
            className={`transition-all py-1.5 cursor-pointer whitespace-nowrap ${
              activeSection === 'faq'
                ? 'text-[#0056D2] font-bold border-b-2 border-[#0056D2]'
                : 'hover:text-[#0F172A]'
            }`}
          >
            প্রশ্নোত্তর
          </button>
        </nav>

        {/* Right Controls: Reorganized High-Quality Support Links & Notification Bell */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Structured Support Links Pill Group */}
          <div className="hidden sm:flex items-center gap-2 bg-[#F8FAFC] p-1 rounded-xl border border-[#E2E8F0]">
            <a
              href="https://whatsapp.com/channel/0029VbB4RqI3mFY5nkzbCs0p"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-emerald h-8 px-3 text-[11px] font-bold rounded-lg flex items-center gap-1.5 shadow-2xs hover:shadow-sm"
              title="অফিসিয়াল WhatsApp চ্যানেল"
            >
              <WhatsAppIcon size={14} className="w-3.5 h-3.5 text-white" />
              <span className="hidden md:inline">WhatsApp</span>
            </a>

            <a
              href="https://t.me/unityearning12"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-telegram h-8 px-3 text-[11px] font-bold rounded-lg flex items-center gap-1.5 shadow-2xs hover:shadow-sm"
              title="অফিসিয়াল Telegram সাপোর্ট"
            >
              <TelegramIcon size={14} className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Telegram</span>
            </a>
          </div>

          {/* Notification Bell Section - Tactile Button */}
          <div className="relative shrink-0" ref={notificationRef}>
            <button
              onClick={handleToggleNotifications}
              aria-label="অফার নোটিফিকেশন"
              title="লাইভ অফার নোটিফিকেশন"
              className={`relative p-2 sm:p-2.5 rounded-xl transition-all cursor-pointer border ${
                isNotificationOpen
                  ? 'bg-[#EFF6FF] text-[#0056D2] border-[#0056D2]/40 shadow-xs'
                  : 'bg-white hover:bg-slate-50 text-slate-700 hover:text-[#0056D2] border-[#E2E8F0] shadow-2xs'
              }`}
            >
            {hasUnread ? (
              <BellRing className="w-4.5 h-4.5 sm:w-5 sm:h-5 animate-bounce text-[#0056D2]" />
            ) : (
              <Bell className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
            )}

            {/* Glowing Unread Indicator Badge */}
            {hasUnread && (
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-rose-600 text-white text-[8px] font-black items-center justify-center">
                  ১
                </span>
              </span>
            )}
          </button>

          {/* Notification Popover Dropdown Card */}
          {isNotificationOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              {/* Header */}
              <div className="bg-[#0F172A] text-white p-3.5 sm:p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-lg bg-[#0056D2] text-white">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <div>
                    <h4 className="text-sm font-extrabold leading-none">নোটিফিকেশন সেন্টার</h4>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      লাইভ আপডেট সচল
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setIsNotificationOpen(false)}
                  className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Notification Content List */}
              <div className="p-3 sm:p-4 space-y-3 max-h-[75vh] overflow-y-auto">
                {/* 1. Primary Dynamic Price Offer Notification */}
                <div className="p-3.5 rounded-xl bg-gradient-to-br from-blue-50 via-white to-blue-50/50 border border-blue-200/80 shadow-xs">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-black text-[#0056D2] bg-[#EFF6FF] px-2.5 py-0.5 rounded-full">
                      <Flame className="w-3.5 h-3.5 fill-[#0056D2]" />
                      <span>আজকের বিশেষ অফার</span>
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium">লাইভ আপডেট</span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#0F172A] font-bold leading-snug">
                    রেগুলার ফি <span className="line-through text-red-500 font-extrabold">৳১,১০০</span> টাকার পরিবর্তে এখন মাত্র{' '}
                    <span className="text-[#0056D2] font-black text-base sm:text-lg">৳{currentPrice}</span> টাকায় লাইফটাইম অ্যাডমিশন চলছে!
                  </p>

                  <p className="text-[11px] text-[#64748B] mt-1">
                    অ্যাডমিন কর্তৃক নির্ধারিত ছাড়: আপনি পাচ্ছেন সরাসরি{' '}
                    <strong className="text-[#059669]">৳{savingsAmount} টাকা</strong> ছাড়।
                  </p>

                  <button
                    onClick={handleClaimOffer}
                    className="mt-3 w-full py-2 px-3 rounded-xl bg-[#0056D2] hover:bg-[#00419E] text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
                  >
                    <span>অফারটি গ্রহণ করুন</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* 2. ৳300 Instant Cashback Alert */}
                <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-start gap-2.5">
                  <div className="p-2 rounded-lg bg-[#059669] text-white shrink-0 mt-0.5">
                    <Gift className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <h5 className="text-xs font-black text-[#065F46]">৩০০ ৳ নিশ্চিত ইনস্ট্যান্ট ক্যাশব্যাক</h5>
                    <p className="text-[11px] text-[#047857] mt-0.5 leading-relaxed">
                      আজকের দিনে যেকোনো কোর্সে সফল অ্যাডমিশন নিলেই পাচ্ছেন নগদ বা বিকাশ একাউন্টে ৩০০ টাকা ইনস্ট্যান্ট ক্যাশব্যাক বোনাস।
                    </p>
                  </div>
                </div>

                {/* 3. Limited Seats Live Alert */}
                <div className="p-3 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] flex items-start gap-2.5">
                  <div className="p-2 rounded-lg bg-amber-500 text-white shrink-0 mt-0.5">
                    <Flame className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h5 className="text-xs font-black text-[#92400E]">আসন সংখ্যা সীমিত</h5>
                      <span className="text-[11px] font-mono font-black text-amber-900 bg-white px-2 py-0.5 rounded border border-amber-300">
                        {availableSeats} টি বাকি
                      </span>
                    </div>
                    <p className="text-[11px] text-amber-800 mt-0.5 leading-relaxed">
                      আজকের স্পেশাল ডিসকাউন্ট কোটায় কেবল {availableSeats} টি সিট অবশিষ্ট রয়েছে। কোটা পূর্ণ হলে রেগুলার ফি কার্যকর হবে।
                    </p>
                  </div>
                </div>
              </div>

              {/* Popover Footer */}
              <div className="p-2.5 bg-slate-50 border-t border-slate-100 text-center">
                <span className="text-[11px] text-slate-500 font-semibold flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
                  <span>সকল অফার রিয়েল-টাইম অ্যাডমিন সিস্টেম দ্বারা ভেরিফাইড</span>
                </span>
              </div>
            </div>
          )}
          </div>
        </div>
      </div>
    </header>
  );
};

