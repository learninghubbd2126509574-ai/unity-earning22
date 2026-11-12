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
    <section className="py-12 sm:py-16 font-['Hind_Siliguri']">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <MotionReveal distance={16} className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0056D2] bg-[#EFF6FF] px-3 py-1 rounded-full border border-[#BFDBFE] mb-3">
            <ShieldCheck className="w-4 h-4 text-[#0056D2]" />
            <span>কেন ইউনিটি আর্নিং প্ল্যাটফর্ম বেছে নেবেন?</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F172A] tracking-tight">
            প্রফেশনাল লার্নিং ইকোসিস্টেম ও সুবিধা
          </h2>

          <p className="text-xs sm:text-base text-[#475569] mt-2 font-normal leading-relaxed max-w-2xl mx-auto">
            বাস্তবমুখী প্র্যাক্টিক্যাল ট্রেইনিং ও বিশ্বস্ত লার্নিং এনভায়রনমেন্ট — যা আপনার অনলাইন স্কিল ও ক্যারিয়ার ডেভেলপমেন্টে সেরা সুযোগ তৈরি করবে।
          </p>
        </MotionReveal>

        {/* 4-Column Coursera Style Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            const direction = idx % 2 === 0 ? 'left' : 'right';
            return (
              <MotionReveal
                key={idx}
                delay={idx * 0.08}
                direction={direction}
                distance={40}
                className="card-premium p-6 sm:p-7 flex flex-col justify-between bg-white border border-[#E2E8F0] rounded-2xl group hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center text-[#0056D2] group-hover:scale-105 group-hover:bg-[#0056D2] group-hover:text-white transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-extrabold text-[#059669] bg-[#ECFDF5] px-2.5 py-0.5 rounded-full border border-[#A7F3D0]">
                      {feat.tag}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#0F172A] mb-0.5 group-hover:text-[#0056D2] transition-colors">
                    {feat.title}
                  </h3>
                  <div className="font-['Plus_Jakarta_Sans',sans-serif] text-[11.5px] font-semibold text-[#0056D2] mb-2.5">
                    {feat.subtitle}
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed font-normal">
                    {feat.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3.5 border-t border-[#E2E8F0] flex items-center gap-1.5 text-xs font-bold text-[#0056D2]">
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
