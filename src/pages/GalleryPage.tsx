import { useState } from 'react';
import { Play } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { VideoModal } from '../components/VideoModal';
import { THEYYAM_TYPES } from '../data/siteData';

export function GalleryPage() {
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);

  return (
    <>
      <PageMeta
        title="Main Theiyams — Raghava Rama"
        description="Main Theiyams of Tulunadu — Koragaje, Panjuruli, Kallurti, Komaraya, and Pethalan."
      />

      {/* Compact Header */}
      <section className="pt-32 pb-10 fire-hero-bg border-b border-[#E8A842]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10" data-aos="fade-up" data-aos-duration="800">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#E8A842] mb-2">
            Gallery · Tulunadu
          </p>
          <h1 className="font-ornate text-4xl sm:text-5xl text-[#FDF4E7] leading-tight">
            Main Theiyams
          </h1>
        </div>
      </section>

      {/* Only 5 Videos with 1-Line Name Only */}
      <section id="videos" className="py-16 lg:py-24 fire-section-deep">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {THEYYAM_TYPES.map((video, idx) => (
              <article
                key={video.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 80}
                data-aos-duration="850"
                className="group ornate-panel p-3 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setActiveVideoIndex(idx)}
                  aria-label={`Play ${video.title}`}
                  className="relative block w-full aspect-video overflow-hidden bg-[#180704] focus:outline-none"
                >
                  <img
                    src={video.thumbnailSrc}
                    alt={video.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#1C0906]/35 group-hover:bg-[#1C0906]/15 transition-colors duration-500 flex items-center justify-center">
                    <span className="w-14 h-14 rounded-full border border-[#FDF4E7]/85 bg-[#D9381E]/90 group-hover:bg-[#D9381E] group-hover:scale-110 flex items-center justify-center text-[#FDF4E7] shadow-[0_8px_28px_rgba(217,56,30,0.5)] transition-all duration-300">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>
                </button>

                <div className="px-3 pt-4 pb-2 flex items-center justify-between">
                  <h2 className="font-editorial text-2xl sm:text-3xl text-[#FDF4E7] group-hover:text-[#E8A842] transition-colors truncate">
                    {video.title}
                  </h2>
                  <span className="font-ornate text-sm text-[#E8A842]/80 shrink-0 ml-3">
                    {video.number}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <VideoModal
        items={THEYYAM_TYPES}
        activeIndex={activeVideoIndex}
        onClose={() => setActiveVideoIndex(null)}
        onSelect={(idx) => setActiveVideoIndex(idx)}
      />
    </>
  );
}
