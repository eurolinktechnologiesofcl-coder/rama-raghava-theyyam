import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { ADDRESS_HIGHLIGHT, HERO_SLIDES, SITE_META } from '../data/siteData';

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeSlide = HERO_SLIDES[current];

  return (
    <section
      aria-label="Featured Theyyam Fire Ritual Hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative min-h-[100svh] w-full pt-24 pb-8 sm:pt-28 sm:pb-12 lg:pt-20 lg:pb-0 bg-[#1C0906] overflow-hidden flex items-end lg:items-center"
    >
      {/* FULL-SECTION EDGE-TO-EDGE BACKGROUND IMAGE SLIDER */}
      <div className="absolute inset-0 select-none overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.src}
            alt={slide.alt}
            loading={idx === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 w-full h-full object-cover object-[70%_22%] sm:object-[64%_center] lg:object-center transition-opacity duration-1000 ${
              idx === current ? 'opacity-100 hero-zoom-active' : 'opacity-0'
            }`}
          />
        ))}

        {/* Mobile-first bottom-up fire scrim (keeps upper Theyyam image bright & visible on mobile) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C0906] via-[#1C0906]/78 to-[#1C0906]/30 lg:hidden" />

        {/* Desktop left-to-right editorial scrim */}
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#1C0906]/92 via-[#240B06]/65 to-[#1C0906]/25" />
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#1C0906] via-transparent to-[#1C0906]/45" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-10 pt-28 sm:pt-32 lg:py-20">
        <div className="max-w-2xl" data-aos="fade-up" data-aos-duration="900">
          <div className="flex items-center gap-2.5 sm:gap-3 mb-3.5 sm:mb-5">
            <span className="h-[1px] w-7 sm:w-10 bg-[#D9381E] shrink-0" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.3em] text-[#E8A842]">
              {SITE_META.brandTitle} · Tulu Nadu &amp; North Malabar
            </span>
          </div>

          <h1 className="font-ornate text-[2rem] sm:text-5xl lg:text-6xl xl:text-[4.5rem] leading-[1.12] tracking-[0.015em] text-[#FDF4E7] drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]">
            Where Tradition
            <span className="block font-editorial italic font-normal text-[#E8A842] text-[2.45rem] sm:text-6xl lg:text-7xl xl:text-[5.25rem] mt-0.5 sm:mt-1 tracking-normal drop-shadow-[0_2px_28px_rgba(217,56,30,0.55)]">
              Becomes Divine.
            </span>
          </h1>

          <p className="mt-4 sm:mt-6 max-w-xl text-sm sm:text-lg leading-relaxed text-[#FDF4E7]/85 font-light drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
            {SITE_META.heroSubheading}
          </p>

          {/* Primary Actions — Full-width stacked on small mobile, inline on sm+ */}
          <div className="mt-6 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-5">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 bg-[#D9381E] hover:bg-[#A6220E] text-[#FDF4E7] text-[11px] sm:text-xs uppercase tracking-[0.22em] shadow-[0_8px_28px_rgba(217,56,30,0.45)] transition-all duration-300"
            >
              <span>Film &amp; Documentary Enquiry</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/gallery"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#E8A842]/70 bg-[#1C0906]/55 hover:border-[#E8A842] hover:bg-[#E8A842]/15 text-[#FDF4E7] hover:text-[#F5C76B] text-[11px] sm:text-xs uppercase tracking-[0.22em] transition-colors duration-300"
            >
              Explore Archive
            </Link>
          </div>
        </div>

        {/* Highlighted Homepage Address + Slider Controls Row */}
        <div
          className="mt-8 sm:mt-12 lg:mt-14 pt-5 sm:pt-7 border-t border-[#E8A842]/30 flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-8"
          data-aos="fade-up"
          data-aos-delay="100"
          data-aos-duration="850"
        >
          {/* Highlighted Address Plaque (Rama Raghava · Rama Nilayam, Sulliya) */}
          <div className="w-full lg:w-auto inline-flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-6 px-4 sm:px-6 py-3.5 sm:py-4 bg-[#240B07]/90 border-l-4 border-[#D9381E] border-y border-r border-y-[#E8A842]/35 border-r-[#E8A842]/35 shadow-[0_12px_36px_rgba(0,0,0,0.55)]">
            <div className="flex items-baseline justify-between sm:block">
              <span className="block text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-[#E8A842]">
                {ADDRESS_HIGHLIGHT.label}
              </span>
              <p className="font-ornate text-base sm:text-xl text-[#FDF4E7] sm:mt-0.5 tracking-wide">
                {ADDRESS_HIGHLIGHT.name}
              </p>
            </div>
            <span className="hidden sm:block h-10 w-[1px] bg-[#E8A842]/30" />
            <div className="text-xs sm:text-sm flex flex-wrap items-center justify-between sm:block gap-1 sm:space-y-1">
              <p className="flex items-center gap-1.5 sm:gap-2 text-[#FDF4E7]/95 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#E8A842] shrink-0" />
                <span>{ADDRESS_HIGHLIGHT.address}</span>
              </p>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#DEC6B0]">
                {ADDRESS_HIGHLIGHT.region}
              </p>
            </div>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center justify-between lg:justify-end gap-4">
            <div className="flex items-center gap-2.5">
              <span className="font-editorial text-xl sm:text-2xl text-[#E8A842] tabular-nums">
                0{current + 1}
              </span>
              <span className="h-[1px] w-6 bg-[#E8A842]/50" />
              <span className="font-editorial text-base sm:text-lg text-[#DEC6B0] tabular-nums">
                0{HERO_SLIDES.length}
              </span>
              <span className="hidden sm:inline text-xs uppercase tracking-[0.2em] text-[#DEC6B0] ml-1">
                {activeSlide.tag}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 mr-1.5">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setCurrent(idx)}
                    aria-label={`View slide ${idx + 1}: ${slide.tag}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === current
                        ? 'w-6 sm:w-7 bg-[#D9381E]'
                        : 'w-2 bg-[#E8A842]/45 hover:bg-[#E8A842]'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous background photograph"
                className="w-9 h-9 sm:w-10 sm:h-10 border border-[#E8A842]/50 bg-[#1C0906]/65 hover:border-[#E8A842] text-[#FDF4E7] hover:text-[#E8A842] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next background photograph"
                className="w-9 h-9 sm:w-10 sm:h-10 border border-[#E8A842]/50 bg-[#1C0906]/65 hover:border-[#E8A842] text-[#FDF4E7] hover:text-[#E8A842] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
