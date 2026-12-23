import React, { useState } from 'react';
import { Calculator, Sparkles, Clock, ArrowRight } from 'lucide-react';
import { MotionReveal } from './MotionReveal';

interface IncomeCalculatorProps {
  onOpenActivation: () => void;
  currentPrice?: number;
}

export const IncomeCalculator: React.FC<IncomeCalculatorProps> = ({ 
  onOpenActivation,
  currentPrice = 599
}) => {
  const [selectedSkill, setSelectedSkill] = useState<
    'form' | 'data' | 'typing' | 'selling' | 'email' | 'photo' | 'sim' | 'digital' | 'graphic' | 'video' | 'writing' | 'social'
  >('data');
  const [dailyHours, setDailyHours] = useState<number>(3);

  const rates = {
    form: { name: 'ফর্ম ফিলআপ', hourlyRate: 150, complexity: 'সহজ' },
    data: { name: 'ডাটা এন্ট্রি', hourlyRate: 200, complexity: 'সহজ' },
    typing: { name: 'টাইপিং জব', hourlyRate: 175, complexity: 'সহজ' },
    selling: { name: 'প্রোডাক্ট সেলিং', hourlyRate: 300, complexity: 'মাঝারি' },
    email: { name: 'ইমেইল মার্কেটিং', hourlyRate: 250, complexity: 'মাঝারি' },
    photo: { name: 'ফটো এডিটিং', hourlyRate: 220, complexity: 'মাঝারি' },
    sim: { name: 'সিম অফার সেলিং', hourlyRate: 240, complexity: 'সহজ' },
    digital: { name: 'ডিজিটাল মার্কেটিং', hourlyRate: 350, complexity: 'মাঝারি' },
    graphic: { name: 'গ্রাফিক ডিজাইন', hourlyRate: 300, complexity: 'মাঝারি' },
    video: { name: 'ভিডিও এডিটিং', hourlyRate: 400, complexity: 'এডভান্সড' },
    writing: { name: 'কন্টেন্ট রাইটিং', hourlyRate: 250, complexity: 'সহজ' },
    social: { name: 'সোশ্যাল মিডিয়া ম্যানেজমেন্ট', hourlyRate: 280, complexity: 'মাঝারি' },
  };

  const currentRate = rates[selectedSkill];
  const dailyIncome = currentRate.hourlyRate * dailyHours;
  const monthlyIncome = dailyIncome * 26; // 26 working days

  return (
    <div className="w-full max-w-4xl mx-auto px-1.5 sm:px-4 py-10 sm:py-16 overflow-x-clip font-['Hind_Siliguri']">
      <MotionReveal distance={20} className="card-premium bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-10 border border-[#E2E8F0] shadow-md">
        
        <div className="flex items-center gap-3.5 mb-8 pb-5 border-b border-[#E2E8F0]">
          <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center text-[#0056D2]">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-3xl font-black text-[#0F172A] tracking-tight">আয় ও উপার্জন ক্যালকুলেটর</h2>
            <p className="text-xs sm:text-sm text-[#475569] font-normal leading-relaxed">
              দৈনিক কাজের সময় নির্ধারণ করে আনুমানিক সম্ভাব্য মাসিক উপার্জন হিসাব করুন
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Controls Column */}
          <div className="md:col-span-7 min-w-0 space-y-6">
            
            {/* Skill Selector */}
            <div>
              <label className="block text-xs font-bold text-[#64748B] mb-2.5 uppercase tracking-wider">
                ১. কাজ / স্কিল নির্বাচন করুন:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {(Object.keys(rates) as Array<keyof typeof rates>).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedSkill(key)}
                    className={`p-3 rounded-xl text-xs font-bold text-left transition-all cursor-pointer border ${
                      selectedSkill === key
                        ? 'bg-[#0056D2] text-white border-[#0056D2] shadow-sm ring-2 ring-[#0056D2]/20'
                        : 'bg-[#FAFCFF] hover:bg-white text-[#0F172A] border-[#E2E8F0] hover:border-[#CBD5E1]'
                    }`}
                  >
                    <div>{rates[key].name}</div>
                    <div className={`text-[10px] font-medium mt-0.5 ${
                      selectedSkill === key ? 'text-white/80' : 'text-[#64748B]'
                    }`}>
                      {rates[key].complexity}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Daily Hours Slider */}
            <div className="bg-[#FAFCFF] p-5 rounded-2xl border border-[#E2E8F0]">
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-bold text-[#0F172A] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#0056D2]" />
                  <span>২. দৈনিক কাজের সময়:</span>
                </label>
                <span className="text-xs font-bold text-[#0056D2] bg-white px-3 py-1 rounded-lg border border-[#E2E8F0] shadow-2xs font-mono">
                  {dailyHours} ঘণ্টা / দিন
                </span>
              </div>
              
              <input
                type="range"
                min="1"
                max="8"
                step="1"
                value={dailyHours}
                onChange={(e) => setDailyHours(Number(e.target.value))}
                className="w-full accent-[#0056D2] cursor-pointer h-2 bg-[#E2E8F0] rounded-lg my-2"
              />
              <div className="flex justify-between text-[10px] text-[#64748B] mt-1 font-mono font-bold">
                <span>১ ঘণ্টা</span>
                <span>২ ঘণ্টা</span>
                <span>৪ ঘণ্টা</span>
                <span>৬ ঘণ্টা</span>
                <span>৮ ঘণ্টা</span>
              </div>
            </div>

          </div>

          {/* Results Display Column */}
          <div className="md:col-span-5 min-w-0 bg-[#FAFCFF] p-5 sm:p-7 rounded-2xl border border-[#E2E8F0] flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold text-[#64748B] uppercase tracking-wider mb-3">
                আনুমানিক আয় হিসাব:
              </div>

              <div className="space-y-3">
                <div className="bg-white p-4 rounded-xl border border-[#E2E8F0]">
                  <span className="text-[11px] text-[#64748B] font-medium block">দৈনিক সম্ভাব্য আয়:</span>
                  <div className="text-xl font-bold font-['Plus_Jakarta_Sans',sans-serif] text-[#0F172A] mt-0.5">
                    ৳ {dailyIncome.toLocaleString('bn-BD')} <span className="text-xs font-normal text-[#64748B]">টাকা</span>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-[#A7F3D0]">
                  <span className="text-[11px] text-[#059669] font-bold block">মাসিক আনুমানিক উপার্জন:</span>
                  <div className="text-2xl font-black font-['Plus_Jakarta_Sans',sans-serif] text-[#059669] mt-0.5">
                    ৳ {monthlyIncome.toLocaleString('bn-BD')} <span className="text-xs font-normal text-[#059669]">টাকা / মাস</span>
                  </div>
                </div>

                <div className="bg-[#ECFDF5] p-3 rounded-xl border border-[#A7F3D0] text-[#065F46] text-xs flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#059669] shrink-0" />
                  <div className="font-normal">
                    <span>আইডি এক্টিভ করলেই নিশ্চিত <strong>৳ ৩০০ ক্যাশব্যাক</strong> পাবেন!</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenActivation}
              className="btn-primary w-full h-12 mt-6 text-xs sm:text-sm font-bold cursor-pointer"
            >
              <span>{currentPrice} টাকায় মেম্বারশিপ নিন</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>

        </div>

      </MotionReveal>
    </div>
  );
};
