import React, { useState } from 'react';
import { Check, Star } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/catalog';

export const ReviewsAndNewsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      return;
    }
    setStatus('subscribed');
    setEmail('');
  };

  return (
    <>
      {/* Customer Reviews */}
      <section className="py-10 sm:py-12 md:py-16 border-b border-[#e5e5e2] bg-[#f9f9f7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-7 sm:mb-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#7a5823] font-semibold">
                Verified Patronage
              </p>
              <h2 className="font-editorial text-[24px] sm:text-[28px] md:text-[36px] leading-[1.2] text-[#111111] mt-1">
                Client Reflections
              </h2>
            </div>
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.08em] text-[#5f5e5e] tabular-nums">
              4.9 / 5.0 Average Across 840+ Verified Pieces
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {CUSTOMER_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="bg-white border border-[#e5e5e2] rounded-[4px] p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div className="flex items-center gap-0.5 text-[#7a5823]">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] text-[#5f5e5e]">{review.date}</span>
                  </div>

                  <p className="text-sm text-[#111111] leading-relaxed">
                    “{review.comment}”
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#e5e5e2]">
                  <p className="text-xs font-semibold text-[#111111]">{review.author}</p>
                  <p className="text-[11px] text-[#5f5e5e] mt-0.5">
                    {review.location} · {review.garment}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-10 sm:py-12 md:py-16 border-b border-[#e5e5e2] bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#7a5823] font-semibold">
              Private Dispatch
            </p>
            <h2 className="font-editorial text-[24px] sm:text-[28px] md:text-[36px] text-[#111111] mt-1.5 text-balance">
              Receive Seasonal Releases &amp; Archive Access
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#5f5e5e] leading-relaxed">
              Join our journal for early access to limited textile runs, atelier lookbooks, and a complimentary 10% welcome privilege with code{' '}
              <span className="font-semibold text-[#111111]">WELCOME10</span>.
            </p>

            {status === 'subscribed' ? (
              <div className="mt-6 inline-flex items-center gap-2 px-5 py-3 bg-[#f9f9f7] border border-[#3e4a3e] rounded-[4px] text-xs font-semibold text-[#3e4a3e]">
                <Check className="w-4 h-4 shrink-0" />
                <span>You are subscribed to Noir Étoile Atelier dispatches.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                noValidate
                className="mt-6 flex flex-col sm:flex-row gap-2.5 max-w-lg mx-auto"
              >
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 min-h-[48px] h-12 px-4 bg-[#f9f9f7] border border-[#e5e5e2] focus:border-[#111111] rounded-[4px] text-sm text-[#111111] placeholder:text-[#8a8a85] focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[48px] h-12 px-7 bg-[#111111] text-white hover:bg-[#2a2a2a] rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}

            {status === 'error' && (
              <p className="mt-2.5 text-xs text-[#ba1a1a]">
                Please enter a valid email address.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
