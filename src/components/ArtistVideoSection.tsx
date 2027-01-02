import { Flame } from 'lucide-react';
import { ARTIST_PROFILE } from '../data/siteData';

export function ArtistVideoSection() {
  const { eyebrow, title, subtitle, videoSrc, posterSrc } = ARTIST_PROFILE.performanceVideo;

  return (
    <section className="py-20 lg:py-28 fire-section-deep border-t border-[#E8A842]/20">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto" data-aos="fade-up" data-aos-duration="850">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <Flame className="w-4 h-4 text-[#D9381E]" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#E8A842]">{eyebrow}</span>
          </div>
          <h2 className="font-ornate text-3xl sm:text-4xl lg:text-5xl text-[#FDF4E7] leading-tight">
            {title}
          </h2>
          <div className="ornament-rule max-w-xs mx-auto mt-5">
            <span className="text-[#E8A842] text-xs">❖</span>
          </div>
          <p className="mt-4 text-sm sm:text-base text-[#DEC6B0] leading-relaxed">{subtitle}</p>
        </div>

        <div
          className="mt-12 max-w-3xl mx-auto ornate-panel p-3 sm:p-4"
          data-aos="zoom-in"
          data-aos-duration="900"
        >
          <div className="relative w-full aspect-video sm:aspect-[16/10] bg-[#0B0302] overflow-hidden">
            <video
              src={videoSrc}
              poster={posterSrc}
              controls
              playsInline
              controlsList="nodownload"
              className="w-full h-full object-contain bg-[#0B0302]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

