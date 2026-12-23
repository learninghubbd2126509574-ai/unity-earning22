import React from 'react';
import { Award, Users, Smartphone, ShieldCheck, TrendingUp, CheckCircle2 } from 'lucide-react';
import { MotionReveal } from './MotionReveal';

interface KeyFeaturesSectionProps {
  onOpenActivation: () => void;
}

export function KeyFeaturesSection({ onOpenActivation }: KeyFeaturesSectionProps) {
  const features = [
    {
      icon: Award,
      title: 'লাইফটাইম মেম্বারশিপ',
      subtitle: 'Unlimited Access',
      desc: 'একবার মেম্বারশিপ ফি দিয়ে আজীবন সমস্ত বর্তমান ও ভবিষ্যৎ নতুন কোর্সের পূর্ণ অ্যাক্সেস পাওয়ার সুবিধা।',
      tag: 'আজীবন আপডেট',
    },
    {
      icon: TrendingUp,
      title: 'শেখার সাথে আয়ের সুযোগ',
      subtitle: 'Learn + Earn',
      desc: 'ডাটা এন্ট্রি, ফর্ম ফিলিং, কন্টেন্ট ও টাইপিং কাজ করে প্রথম দিন থেকেই মোবাইল দিয়ে আয় করার কার্যকর সিস্টেম।',
      tag: 'দৈনিক আয়ের সুযোগ',
    },
    {
      icon: Users,
      title: 'আকর্ষণীয় রেফারেল বোনাস',
      subtitle: 'Rewards & Bonus',
      desc: 'প্রতিটি সফল রেফারেলের জন্য ইনস্ট্যান্ট কমিশন এবং নিয়মিত টপ পারফর্মারদের জন্য এক্সক্লুসিভ ক্যাশ প্রাইজ ও গিফট।',
      tag: 'ইনস্ট্যান্ট কমিশন',
    },
    {
      icon: Smartphone,
      title: 'সহজ লোকাল ক্যাশআউট',
      subtitle: 'Local Withdrawals',
      desc: 'কোনো জটিলতা ছাড়াই অর্জিত টাকা সরাসরি আপনার ব্যক্তিগত বিকাশ বা নগদ অ্যাকাউন্টে দ্রুত ক্যাশআউট করুন।',
      tag: 'দ্রুত ক্যাশআউট',
    },
  ];

  return (
    <section className="w-full max-w-full overflow-x-clip py-12 sm:py-16 font-['Hind_Siliguri','Noto_Sans_Bengali',sans-serif]">
      <div className="max-w-6xl mx-auto px-1.5 sm:px-6">
        
        {/* Section Header */}
        <MotionReveal direction="up" distance={16} className="text-center max-w-3xl mx-auto mb-9 sm:mb-13">
          <div className="inline-flex items-center gap-2 mb-2.5">
            <span aria-hidden="true" className="w-5 h-px bg-[#0056D2]/60" />
            <span className="text-[11px] font-bold text-[#0056D2] tracking-wide">
              কেন ইউনিটি আর্নিং প্ল্যাটফর্ম বেছে নেবেন
            </span>
            <span aria-hidden="true" className="w-5 h-px bg-[#0056D2]/60" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] leading-[1.35] [text-wrap:balance]">
            প্রফেশনাল লার্নিং ইকোসিস্টেম ও সুবিধা
          </h2>

          <p className="text-xs sm:text-base text-slate-600 mt-2.5 font-normal leading-[1.7] max-w-2xl mx-auto">
            বাস্তবমুখী প্র্যাক্টিক্যাল ট্রেইনিং ও বিশ্বস্ত লার্নিং এনভায়রনমেন্ট — যা আপনার অনলাইন স্কিল ও ক্যারিয়ার ডেভেলপমেন্টে সেরা সুযোগ তৈরি করবে।
          </p>
        </MotionReveal>

        {/* 4-Column Executive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <MotionReveal
                key={idx}
                delay={idx * 0.07}
                direction="up"
                distance={20}
                className="p-5 sm:p-6 flex flex-col justify-between bg-white border border-slate-200 rounded-2xl group hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center text-[#0056D2] group-hover:bg-[#0056D2] group-hover:text-white transition-colors duration-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold text-[#059669]">
                      {feat.tag}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#0F172A] mb-0.5 group-hover:text-[#0056D2] transition-colors">
                    {feat.title}
                  </h3>
                  <div className="font-['Plus_Jakarta_Sans',sans-serif] text-[11px] font-semibold text-slate-500 mb-2.5">
                    {feat.subtitle}
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed font-normal">
                    {feat.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3.5 border-t border-slate-200/80 flex items-center gap-1.5 text-xs font-bold text-[#0056D2]">
                  <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                  <span>ভেরিফাইড মেম্বারশিপ বেনিফিট</span>
                </div>
              </MotionReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
