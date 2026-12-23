import React, { useState, useRef, useEffect } from 'react';
import { Bell, BellRing, X, GraduationCap, CheckCircle2, Flame, Gift, ArrowRight, Sparkles } from 'lucide-react';
import { triggerSuccessFeedback } from '../utils/confettiFeedback';

interface NavbarProps {
  onOpenActivation: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  onOpenAdmin: () => void;
  currentPrice: number;
  availableSeats: number;
  logoUrl?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenActivation,
  activeSection,
  setActiveSection,
  onOpenAdmin,
  currentPrice,
  availableSeats,
  logoUrl,
}) => {
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const notificationRef = useRef<HTMLDivElement>(null);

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

  const navItems = [
    { id: 'card', label: 'Offer Dashboard' },
    { id: 'courses', label: 'Course Catalog' },
    { id: 'reviews', label: 'Student Reviews' },
    { id: 'calculator', label: 'Income Calculator' },
    { id: 'faq', label: 'FAQ' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full max-w-full bg-[#F8FAFC]/95 backdrop-blur-md border-b border-indigo-200/70 font-['Hind_Siliguri','Noto_Sans_Bengali',sans-serif]">
      {/* Slim Royal Indigo Announcement Strip */}
      <div className="bg-gradient-to-r from-[#1E3A8A] via-[#0056D2] to-[#1E3A8A] text-white text-[11px] py-0.5 px-3 text-center font-['Plus_Jakarta_Sans',sans-serif]">
        <div className="max-w-6xl mx-auto truncate leading-snug">
          <span className="text-blue-100 font-medium">Membership Offer: </span>
          <strong className="text-amber-300 font-bold">300 Taka Instant Cashback</strong>
        </div>
      </div>

      {/* Slimmer Main 3-Zone Top Bar */}
      <div className="max-w-6xl mx-auto px-2.5 sm:px-6 h-12 sm:h-13 flex items-center justify-between gap-2 sm:gap-8">
        {/* Zone 1: Circular Logo + Black Heading (UNITY EARNING / E-Learning Platform) */}
        <button
          type="button"
          onClick={onOpenAdmin}
          className="cursor-pointer select-none flex items-center gap-2 sm:gap-2.5 group min-w-0 text-left"
          title="Unity Earning · অ্যাডমিন সেটিংস"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border border-slate-300 bg-gradient-to-tr from-[#1E3A8A] to-[#0056D2] flex items-center justify-center text-white shrink-0 shadow-xs group-hover:scale-105 transition-transform duration-200">
            {logoUrl ? (
              <img
                src={logoUrl}
                alt="Unity Earning Logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <GraduationCap className="w-4.5 h-4.5" />
            )}
          </div>

          <div className="flex flex-col justify-center font-['Plus_Jakarta_Sans',sans-serif]">
            <span className="font-bold text-[15px] sm:text-[17px] tracking-normal leading-none whitespace-nowrap text-[#0056D2]">
              Unity Earning
            </span>
            <span className="text-[12.5px] sm:text-[14px] font-semibold tracking-[0.045em] leading-tight mt-0.5 whitespace-nowrap text-[#0F172A]">
              E-Learning Platform
            </span>
          </div>
        </button>

        {/* Zone 2: Clean Typography Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 text-[13px] font-semibold text-slate-700 font-['Plus_Jakarta_Sans',sans-serif]">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveSection(item.id)}
              className={`py-1 cursor-pointer whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                activeSection === item.id
                  ? 'text-[#0056D2] font-bold border-[#0056D2]'
                  : 'border-transparent hover:text-[#0F172A]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Notification Bell */}
        <div className="flex items-center shrink-0">
          <div className="relative shrink-0" ref={notificationRef}>
            <button
              type="button"
              onClick={handleToggleNotifications}
              aria-label="অফার নোটিফিকেশন"
              title="লাইভ অফার নোটিফিকেশন"
              className={`relative w-8.5 h-8.5 rounded-lg flex items-center justify-center transition-colors cursor-pointer border ${
                isNotificationOpen
                  ? 'bg-[#EFF6FF] text-[#0056D2] border-[#0056D2]/40'
                  : 'bg-white hover:bg-slate-100 text-slate-700 hover:text-[#0056D2] border-slate-200'
              }`}
            >
              {hasUnread ? (
                <BellRing className="w-4 h-4 text-[#0056D2]" />
              ) : (
                <Bell className="w-4 h-4" />
              )}

              {hasUnread && (
                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 rounded-full bg-rose-600 text-white text-[9px] font-bold items-center justify-center border border-white">
                  ১
                </span>
              )}
            </button>

            {isNotificationOpen && (
              <div className="absolute right-0 top-full mt-2 w-[min(22rem,calc(100vw-24px))] sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-50">
                <div className="bg-[#0F172A] text-white p-3.5 sm:p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="p-1.5 rounded-lg bg-[#0056D2] text-white">
                      <Sparkles className="w-4 h-4" />
                    </span>
                    <div>
                      <h4 className="text-sm font-bold leading-snug text-white">নোটিফিকেশন সেন্টার</h4>
                      <span className="text-xs text-slate-300 block mt-0.5">
                        লাইভ আপডেট সচল রয়েছে
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsNotificationOpen(false)}
                    className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-3.5 space-y-3 max-h-[70vh] overflow-y-auto">
                  <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200">
                    <div className="flex items-center justify-between mb-1.5 text-xs font-bold">
                      <span className="text-[#0056D2]">আজকের বিশেষ অফার</span>
                      <span className="text-slate-500">লাইভ আপডেট</span>
                    </div>

                    <p className="text-[13px] sm:text-sm text-[#0F172A] font-semibold leading-relaxed">
                      রেগুলার ফি <span className="line-through text-rose-600 tabular-nums">৳১,১০০</span> টাকার পরিবর্তে এখন মাত্র{' '}
                      <span className="text-[#0056D2] font-bold text-base tabular-nums">৳{currentPrice}</span> টাকায় লাইফটাইম অ্যাডমিশন চলছে।
                    </p>

                    <p className="text-xs text-slate-600 mt-1">
                      সরাসরি সাশ্রয়: <strong className="text-[#059669] tabular-nums">৳{savingsAmount} টাকা</strong>
                    </p>

                    <button
                      type="button"
                      onClick={handleClaimOffer}
                      className="btn-primary mt-3 w-full py-2 px-3 text-xs cursor-pointer"
                    >
                      <span>অফারটি গ্রহণ করুন</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-start gap-2.5">
                    <div className="p-2 rounded-lg bg-[#059669] text-white shrink-0">
                      <Gift className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <h5 className="text-xs font-bold text-[#065F46]">৩০০ ৳ নিশ্চিত ইনস্ট্যান্ট ক্যাশব্যাক</h5>
                      <p className="text-xs text-[#047857] mt-0.5 leading-relaxed">
                        সফল অ্যাডমিশন নিলেই নগদ বা বিকাশ একাউন্টে ৩০০ টাকা ইনস্ট্যান্ট ক্যাশব্যাক বোনাস পাবেন।
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] flex items-start gap-2.5">
                    <div className="p-2 rounded-lg bg-amber-600 text-white shrink-0">
                      <Flame className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h5 className="text-xs font-bold text-[#92400E]">আসন সংখ্যা সীমিত</h5>
                        <span className="text-xs font-mono font-bold text-amber-900 tabular-nums">
                          {availableSeats} টি বাকি
                        </span>
                      </div>
                      <p className="text-xs text-amber-800 mt-0.5 leading-relaxed">
                        আজকের স্পেশাল কোটায় কেবল {availableSeats} টি সিট অবশিষ্ট রয়েছে।
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-2.5 bg-slate-50 border-t border-slate-100 text-center">
                  <span className="text-xs text-slate-600 font-medium inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
                    <span>রিয়েল-টাইম অ্যাডমিন সিস্টেম দ্বারা ভেরিফাইড</span>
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
