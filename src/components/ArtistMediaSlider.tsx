import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Play } from 'lucide-react';
import { ARTIST_PROFILE } from '../data/siteData';

interface ArtistMediaSliderProps {
  onOpenImageLightbox?: (imageIndex: number) => void;
  maxWidthClass?: string;
}

export function ArtistMediaSlider({
  onOpenImageLightbox,
  maxWidthClass = 'max-w-md mx-auto lg:mx-0',
}: ArtistMediaSliderProps) {
  const items = ARTIST_PROFILE.showcasePhotos;
  const videoSlideIndex = items.findIndex((item) => item.mediaType === 'video');
  const [activeIdx, setActiveIdx] = useState(0);

  const activeItem = items[activeIdx];
  const isVideoActive = activeItem.mediaType === 'video';

  // Auto-advance across photo slides, pause while the user is on the video slide
  useEffect(() => {
    if (isVideoActive) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => {
        const next = (prev + 1) % items.length;
        // Cycle cleanly through photo slides automatically; user can click video dot/button anytime
        if (items[next].mediaType === 'video') return 0;
        return next;
      });
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isVideoActive, items]);

  const handlePrev = () => setActiveIdx((prev) => (prev - 1 + items.length) % items.length);
  const handleNext = () => setActiveIdx((prev) => (prev + 1) % items.length);

  return (
    <div className={maxWidthClass}>
      <div className="group relative aspect-[3/4] overflow-hidden bg-[#140503] film-frame">
        {isVideoActive && activeItem.videoSrc ? (
          <video
            key={activeItem.id}
            src={activeItem.videoSrc}
            poster={activeItem.src}
            controls
            autoPlay
            playsInline
            controlsList="nodownload"
            className="w-full h-full object-cover bg-[#140503]"
          />
        ) : (
          <>
            {items.map((item, idx) =>
              item.mediaType === 'image' ? (
                <img
                  key={item.id}
                  src={item.src}
                  alt={item.title}
                  width={683}
                  height={1024}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-700 ${
                    idx === activeIdx ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ) : null
            )}

            {/* Optional Expand-to-Lightbox button for image slides */}
            {onOpenImageLightbox && (
              <button
                type="button"
                onClick={() => onOpenImageLightbox(activeIdx)}
                aria-label={`Inspect ${activeItem.title} in full screen`}
                className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full border border-[#E8A842]/70 bg-[#1C0906]/75 text-[#FDF4E7] hover:border-[#E8A842] hover:text-[#E8A842] flex items-center justify-center transition-all"
              >
                <Expand className="w-4 h-4" />
              </button>
            )}

            {/* Caption Bar (only over photos so video controls stay unobstructed) */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C0906]/95 via-[#1C0906]/60 to-transparent px-5 pt-10 pb-4">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#E8A842]">
                {activeItem.label}
              </span>
              <p className="font-editorial text-xl text-[#FDF4E7] leading-snug mt-0.5">
                {activeItem.title}
              </p>
            </div>
          </>
        )}

        {/* Decorative Gold Corner Filigree */}
        <span className="pointer-events-none absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#E8A842]/80" />
        <span className="pointer-events-none absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[#E8A842]/80" />
        <span className="pointer-events-none absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-[#E8A842]/80" />
        <span className="pointer-events-none absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[#E8A842]/80" />

        {/* Subtle Prev/Next Arrows on Hover */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-[#1C0906]/75 border border-[#E8A842]/50 text-[#FDF4E7] hover:text-[#E8A842] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-[#1C0906]/75 border border-[#E8A842]/50 text-[#FDF4E7] hover:text-[#E8A842] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Clean Slider Dots + Video Toggle Below Frame */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <div
          className="flex items-center gap-2.5"
          role="tablist"
          aria-label="Artist photos and video"
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show ${item.label}`}
                onClick={() => setActiveIdx(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-8 bg-[#D9381E] shadow-[0_0_12px_rgba(217,56,30,0.65)]'
                    : 'w-2.5 bg-[#E8A842]/40 hover:bg-[#E8A842]'
                }`}
              />
            );
          })}
        </div>

        {videoSlideIndex !== -1 && (
          <button
            type="button"
            onClick={() => setActiveIdx(isVideoActive ? 0 : videoSlideIndex)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-[10px] uppercase tracking-[0.2em] transition-colors ${
              isVideoActive
                ? 'border-[#D9381E] bg-[#D9381E] text-[#FDF4E7]'
                : 'border-[#E8A842]/50 text-[#E8A842] hover:border-[#D9381E] hover:bg-[#D9381E] hover:text-[#FDF4E7]'
            }`}
          >
            <Play className="w-3 h-3 fill-current" />
            <span>{isVideoActive ? 'Back to Photos' : 'Watch Video'}</span>
          </button>
        )}
      </div>
    </div>
  );
}

