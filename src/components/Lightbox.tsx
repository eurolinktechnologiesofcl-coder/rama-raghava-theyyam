import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../data/siteData';

interface LightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({ photos, activeIndex, onClose, onPrev, onNext }: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, onClose, onPrev, onNext]);

  if (activeIndex === null) return null;
  const photo = photos[activeIndex];
  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      className="fixed inset-0 z-[100] bg-[#140503]/95 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute top-6 right-6 w-11 h-11 border border-[#C8A253]/40 text-[#F4EDE2] hover:text-[#C8A253] hover:border-[#C8A253] flex items-center justify-center transition-colors z-10"
      >
        <X className="w-5 h-5" />
      </button>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Previous image"
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 border border-[#C8A253]/40 bg-[#0D0B0A]/80 text-[#F4EDE2] hover:text-[#C8A253] hover:border-[#C8A253] flex items-center justify-center transition-colors z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Next image"
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 border border-[#C8A253]/40 bg-[#0D0B0A]/80 text-[#F4EDE2] hover:text-[#C8A253] hover:border-[#C8A253] flex items-center justify-center transition-colors z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      <div
        className="max-w-4xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-h-[75vh] overflow-hidden border border-[#E8A842]/35 bg-[#2A0E09]">
          <img
            src={photo.src}
            alt={photo.title}
            className="max-h-[75vh] w-auto object-contain"
          />
        </div>
        <div className="mt-5 text-center max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#C8A253]">
            {photo.category} · {photo.location}
          </p>
          <h3 className="font-editorial text-2xl sm:text-3xl text-[#F4EDE2] mt-1">
            {photo.title}
          </h3>
          <p className="text-sm text-[#B9AFA1] mt-2 leading-relaxed">{photo.caption}</p>
        </div>
      </div>
    </div>
  );
}

