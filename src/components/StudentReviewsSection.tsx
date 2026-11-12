import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, MessageSquare, Send, CheckCircle2, Star, User } from 'lucide-react';
import { StudentReview, INITIAL_STUDENT_REVIEWS } from '../data/reviewsData';
import { triggerSuccessFeedback } from '../utils/confettiFeedback';
import { MotionReveal } from './MotionReveal';

const LOCAL_STORAGE_REVIEWS_KEY = 'unity_student_reviews_v2';

export function StudentReviewsSection() {
  const [reviews, setReviews] = useState<StudentReview[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_REVIEWS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // fallback
    }
    return INITIAL_STUDENT_REVIEWS;
  });

  const [authorName, setAuthorName] = useState('');
  const [newComment, setNewComment] = useState('');
  const [submittedToast, setSubmittedToast] = useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_REVIEWS_KEY, JSON.stringify(reviews));
    } catch {
      // fallback
    }
  }, [reviews]);

  useEffect(() => {
    if (!isAutoScrolling) return;

    const interval = setInterval(() => {
      if (scrollContainerRef.current) {
        const container = scrollContainerRef.current;
        if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: 320, behavior: 'smooth' });
        }
      }
    }, 4500);

    return () => clearInterval(interval);
  }, [isAutoScrolling]);

  const handleScroll = (direction: 'left' | 'right') => {
    setIsAutoScrolling(false);
    if (scrollContainerRef.current) {
      const amount = direction === 'left' ? -340 : 340;
      scrollContainerRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const name = authorName.trim() || 'শিক্ষার্থী মেম্বার';
    const newEntry: StudentReview = {
      id: `rev-${Date.now()}`,
      name,
      initials: name.substring(0, 1) || 'শ',
      rating: 5,
      timeAgo: 'এইমাত্র',
      comment: newComment.trim(),
      tag: 'ক্যাশব্যাক ভেরিফাইড',
      verifiedCashback: true,
    };

    setReviews([newEntry, ...reviews]);
    setNewComment('');
    setAuthorName('');
    setSubmittedToast(true);
    triggerSuccessFeedback({ x: 0.5, y: 0.5 });
    setTimeout(() => setSubmittedToast(false), 3500);
  };

  return (
    <section className="py-12 sm:py-16 font-['Hind_Siliguri']">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <MotionReveal distance={16} className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0056D2] bg-[#EFF6FF] px-3 py-1 rounded-full border border-[#BFDBFE] mb-2.5">
              <MessageSquare className="w-4 h-4 text-[#0056D2]" />
              <span>বাস্তব অভিজ্ঞতা ও ফিডব্যাক</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F172A] tracking-tight">
              শিক্ষার্থীদের মতামত ও রিভিউ
            </h2>
            <p className="text-xs sm:text-base text-[#475569] mt-1.5 font-normal">
              হাজারো শিক্ষার্থী ইউনিটি আর্নিং-এ যুক্ত হয়ে ঘরে বসেই ফ্রিল্যান্সিং স্কিল শিখছেন
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <button
              onClick={() => handleScroll('left')}
              className="btn-secondary w-10 h-10 rounded-xl p-0 cursor-pointer"
              title="পূর্ববর্তী রিভিউ"
            >
              <ChevronLeft className="w-5 h-5 text-[#0F172A]" />
            </button>
            <button
              onClick={() => handleScroll('right')}
              className="btn-secondary w-10 h-10 rounded-xl p-0 cursor-pointer"
              title="পরবর্তী রিভিউ"
            >
              <ChevronRight className="w-5 h-5 text-[#0F172A]" />
            </button>
          </div>
        </MotionReveal>

        {/* Carousel Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 no-scrollbar scroll-smooth"
        >
          {reviews.map((rev, idx) => (
            <MotionReveal
              key={rev.id}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={idx * 0.05}
              distance={30}
              className="min-w-[280px] sm:min-w-[340px] max-w-[340px] shrink-0"
            >
              <div className="h-full card-premium p-6 sm:p-7 bg-white border border-[#E2E8F0] rounded-2xl flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300">
              <div>
                {/* Rating & Verified Tag */}
                <div className="flex items-center justify-between mb-3.5">
                  <div className="flex items-center gap-1 text-[#F59E0B]">
                    {[...Array(rev.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#F59E0B]" />
                    ))}
                  </div>
                  {rev.verifiedCashback && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#059669] bg-[#ECFDF5] px-2.5 py-0.5 rounded-full border border-[#A7F3D0]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
                      <span>ভেরিফাইড</span>
                    </span>
                  )}
                </div>

                {/* Comment Text */}
                <p className="text-xs sm:text-sm text-[#0F172A] leading-relaxed mb-5 font-normal">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-3.5 border-t border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#0F172A]">
                    {rev.name}
                  </h4>
                  <p className="text-[11px] text-[#64748B]">
                    {rev.timeAgo}
                  </p>
                </div>
                {rev.tag && (
                  <span className="text-[11px] font-bold text-[#0056D2] bg-[#EFF6FF] px-2.5 py-0.5 rounded-md">
                    {rev.tag}
                  </span>
                )}
              </div>
            </div>
          </MotionReveal>
        ))}
        </div>

        {/* Leave a review box */}
        <MotionReveal distance={20} className="mt-10 card-premium p-6 sm:p-8 bg-white border border-[#E2E8F0] rounded-2xl max-w-2xl mx-auto shadow-sm">
          <h3 className="text-base sm:text-lg font-black text-[#0F172A] mb-1">
            আপনার অভিজ্ঞতা বা মতামত শেয়ার করুন
          </h3>
          <p className="text-xs sm:text-sm text-[#64748B] mb-5 font-normal">
            ইউনিটি আর্নিং প্ল্যাটফর্ম নিয়ে আপনার মূল্যবান মন্তব্য নিচে লিখে সাবমিট করুন
          </p>

          <form onSubmit={handleAddComment} className="space-y-4">
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="আপনার নাম (ঐচ্ছিক)"
              className="w-full bg-[#FAFCFF] border border-[#E2E8F0] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:border-[#0056D2] font-medium"
            />
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="আপনার মতামত বা অনুভূতি লিখুন..."
              rows={3}
              required
              className="w-full bg-[#FAFCFF] border border-[#E2E8F0] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:border-[#0056D2] font-medium"
            />
            <div className="flex items-center justify-between">
              {submittedToast ? (
                <span className="text-xs font-bold text-[#059669]">
                  ধন্যবাদ! আপনার মন্তব্য যুক্ত হয়েছে।
                </span>
              ) : (
                <span />
              )}
              <button
                type="submit"
                className="btn-primary h-10 px-5 text-xs font-bold cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>মতামত পোস্ট করুন</span>
              </button>
            </div>
          </form>
        </MotionReveal>

      </div>
    </section>
  );
}
