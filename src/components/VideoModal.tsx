import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { TheyyamTypeItem } from '../data/siteData';

interface VideoModalProps {
  items: TheyyamTypeItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function VideoModal({ items, activeIndex, onClose, onSelect }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onSelect((activeIndex - 1 + items.length) % items.length);
      if (e.key === 'ArrowRight') onSelect((activeIndex + 1) % items.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, items.length, onClose, onSelect]);

  const current = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !current) return;
    el.currentTime = current.startTime ?? 0;
    el.play().catch(() => {
      // Browser autoplay fallback; user can press play
    });
  }, [current]);

  if (activeIndex === null || !current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${current.title} performance video`}
      className="fixed inset-0 z-[100] bg-[#140503]/95 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#230B07] border border-[#E8A842]/35 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8A842]/20 bg-[#1C0906]">
          <div className="flex items-center gap-3">
            <span className="font-ornate text-lg text-[#E8A842]">{current.number}</span>
            <span className="h-4 w-[1px] bg-[#E8A842]/30" />
            <div>
              <h3 className="font-editorial text-xl sm:text-2xl text-[#FDF4E7] leading-none">
                {current.title}
              </h3>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#DEC6B0] mt-1">
                {current.subtitle} · {current.regionNote}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video theater"
            className="w-10 h-10 border border-[#E8A842]/40 text-[#FDF4E7] hover:text-[#E8A842] hover:border-[#E8A842] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Clean Local HTML5 Video Player — Zero YouTube/Instagram Titles or Logos */}
        <div className="relative w-full aspect-video bg-[#0B0302] flex items-center justify-center">
          <video
            ref={videoRef}
            key={current.id}
            src={current.videoSrc}
            poster={current.thumbnailSrc}
            controls
            autoPlay
            playsInline
            controlsList="nodownload"
            onLoadedMetadata={(e) => {
              if (current.startTime) {
                e.currentTarget.currentTime = current.startTime;
              }
            }}
            className="w-full h-full object-contain bg-[#0B0302]"
          />
        </div>

        {/* Bottom Switcher Bar */}
        <div className="px-6 py-4 bg-[#1C0906] border-t border-[#E8A842]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(idx)}
                className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] border transition-colors ${
                  idx === activeIndex
                    ? 'border-[#D9381E] bg-[#D9381E] text-[#FDF4E7]'
                    : 'border-[#E8A842]/30 text-[#DEC6B0] hover:border-[#E8A842] hover:text-[#FDF4E7]'
                }`}
              >
                {item.number} {item.title}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelect((activeIndex - 1 + items.length) % items.length)}
              aria-label="Previous video"
              className="w-9 h-9 border border-[#E8A842]/40 hover:border-[#E8A842] text-[#FDF4E7] hover:text-[#E8A842] flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelect((activeIndex + 1) % items.length)}
              aria-label="Next video"
              className="w-9 h-9 border border-[#E8A842]/40 hover:border-[#E8A842] text-[#FDF4E7] hover:text-[#E8A842] flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
