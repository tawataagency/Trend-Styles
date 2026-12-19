import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/banners';
import { useStore } from '../context/StoreContext';
import { toPersianDigits } from '../utils/format';

export function HeroSlider() {
  const navigate = useNavigate();
  const { setActiveCategory, hasOpenOverlay } = useStore();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const containerRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);

  const slideCount = HERO_SLIDES.length;

  const goTo = useCallback(
    (idx: number) => {
      setActiveIdx(((idx % slideCount) + slideCount) % slideCount);
    },
    [slideCount]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (slideCount <= 1 || isPaused || hasOpenOverlay || !isInView) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setActiveIdx((prev) => (prev + 1) % slideCount);
      }
    }, 5500);

    return () => window.clearInterval(timer);
  }, [slideCount, isPaused, hasOpenOverlay, isInView]);

  const handleSlideAction = (slide: (typeof HERO_SLIDES)[number]) => {
    if (slide.targetProductId) {
      navigate(`/product/${slide.targetProductId}`);
    } else if (slide.targetCategory) {
      setActiveCategory(slide.targetCategory);
      document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const delta = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(delta) > 40) {
        if (delta > 0) {
          goTo(activeIdx + 1);
        } else {
          goTo(activeIdx - 1);
        }
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const current = HERO_SLIDES[activeIdx];
  const isFullBleedHero = current.id === 'slide-new-collection';

  return (
    <section
      ref={containerRef}
      aria-label="بنر اصلی فروشگاه ترند استایل"
      className="relative hero-geo-pattern pb-6 sm:pb-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
        <div
          className="relative rounded-[26px] sm:rounded-[32px] overflow-hidden shadow-lg shadow-[#9e5a68]/10 border border-[#ebd2d8] h-[260px] sm:h-[350px] lg:h-[410px] bg-[var(--brand-blush)] select-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Light Blush Background Gradient */}
          <div
            className={`absolute inset-0 bg-gradient-to-l ${current.gradientBg} transition-colors duration-500`}
          />

          {isFullBleedHero ? (
            <>
              {/* Desktop: show boutique rack cleanly on the left side over soft blush right half */}
              <img
                src={current.image}
                alt={current.title}
                className="hidden sm:block absolute inset-y-0 left-0 w-[56%] h-full object-cover object-[22%_center] transition-opacity duration-500"
                referrerPolicy="no-referrer"
              />
              {/* Mobile: soft right-to-left blended image */}
              <img
                src={current.image}
                alt=""
                aria-hidden="true"
                className="sm:hidden absolute inset-0 w-full h-full object-cover object-[18%_center] opacity-35"
                referrerPolicy="no-referrer"
              />
            </>
          ) : (
            <div className="hidden sm:flex absolute inset-y-0 left-0 w-[46%] p-6 lg:p-8 items-center justify-center">
              <div className="w-full h-full max-w-[330px] rounded-3xl bg-white p-2.5 shadow-xl shadow-[#9e5a68]/10 border border-[#ecd5db] flex items-center justify-center overflow-hidden">
                <img
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-contain rounded-2xl transition-opacity duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          )}

          {/* Mobile subtle image for non-full-bleed slides */}
          {!isFullBleedHero && (
            <img
              src={current.image}
              alt=""
              aria-hidden="true"
              className="sm:hidden absolute inset-y-0 left-0 w-[58%] h-full object-cover object-center opacity-35"
              referrerPolicy="no-referrer"
            />
          )}

          {/* Soft Blush Scrim ensuring crisp dark-espresso readability on the right */}
          <div
            className={`absolute inset-0 bg-gradient-to-l ${
              isFullBleedHero
                ? 'from-[#f7dadf] via-[#f7dadf]/90 to-[#f7dadf]/35 sm:from-[#f7dadf] sm:via-[#f7dadf]/96 sm:to-transparent'
                : 'from-[#f7dadf] via-[#fae7eb]/90 to-transparent sm:from-[#f7dadf]/95 sm:via-[#fae7eb]/65 sm:to-transparent'
            }`}
            aria-hidden="true"
          />

          {/* Decorative subtle inner double-ring inspired by logo */}
          <div
            className="pointer-events-none hidden lg:block absolute -top-20 -right-20 w-72 h-72 rounded-full border border-white/60"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none hidden lg:block absolute -top-14 -right-14 w-60 h-60 rounded-full border border-[#9e5a68]/15"
            aria-hidden="true"
          />

          {/* Slide Text & CTA Content (Dark Espresso on Soft Blush) */}
          <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-12 lg:px-16 max-w-xl text-[var(--brand-text)]">
            <span className="text-[11px] sm:text-xs font-bold text-[var(--brand-primary)] tracking-wide mb-2">
              {current.eyebrow}
            </span>
            <h1 className="text-xl sm:text-3xl lg:text-4xl font-extrabold leading-tight [text-wrap:balance] text-[var(--brand-text)]">
              {current.title}
            </h1>
            <p className="text-xs sm:text-sm lg:text-base text-[#5a464c] mt-2.5 sm:mt-3 leading-relaxed line-clamp-2 sm:line-clamp-none">
              {current.subtitle}
            </p>
            <div className="mt-4 sm:mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleSlideAction(current)}
                className="px-5 py-2.5 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs sm:text-sm font-bold shadow-md shadow-[#9e5a68]/25 transition-colors cursor-pointer whitespace-nowrap"
              >
                {current.ctaLabel}
              </button>
              <span className="hidden sm:inline-block text-[11px] font-medium text-[var(--brand-muted)] tabular-nums">
                {toPersianDigits(activeIdx + 1)} / {toPersianDigits(slideCount)}
              </span>
            </div>
          </div>

          {/* Desktop Prev / Next Slide Controls */}
          {slideCount > 1 && (
            <>
              <button
                type="button"
                onClick={() => goTo(activeIdx - 1)}
                aria-label="اسلاید قبلی"
                className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-[var(--brand-text)] items-center justify-center border border-[#e7c9d1] shadow-sm transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => goTo(activeIdx + 1)}
                aria-label="اسلاید بعدی"
                className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-[var(--brand-text)] items-center justify-center border border-[#e7c9d1] shadow-sm transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Curved Bottom Pagination Notch */}
          {slideCount > 1 && (
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 bg-[var(--brand-background)] rounded-t-2xl px-4 py-2 flex items-center gap-1.5 shadow-sm"
              role="tablist"
              aria-label="انتخاب اسلاید بنر"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`اسلاید ${toPersianDigits(idx + 1)}: ${slide.title}`}
                    onClick={() => goTo(idx)}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'w-5 bg-[var(--brand-primary)]'
                        : 'w-2 bg-[#dfc3ca] hover:bg-[#c39ca5]'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
