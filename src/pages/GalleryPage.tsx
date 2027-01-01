import { useMemo, useState } from 'react';
import { Expand, Play } from 'lucide-react';
import { Lightbox } from '../components/Lightbox';
import { PageMeta } from '../components/PageMeta';
import { VideoModal } from '../components/VideoModal';
import { GALLERY_PHOTOS, THEYYAM_TYPES } from '../data/siteData';

const PHOTO_CATEGORIES = [
  'All',
  'Performance',
  'Costume & Makeup',
  'Artist Portrait',
  'Fire & Shrine',
] as const;

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof PHOTO_CATEGORIES)[number]>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
  };

  return (
    <>
      <PageMeta
        title="Gallery — Rama Raghava | Authentic Theyyam Photography & Ritual Videos"
        description="Curated masonry gallery of Theyyam photography and inline ritual performance videos: Koragaje, Panjuruli, Kallurti, Komaraya, and Pethalan."
      />

      {/* Page Header */}
      <section className="pt-36 pb-16 fire-hero-bg border-b border-[#E8A842]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10" data-aos="fade-up" data-aos-duration="850">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#E8A842] mb-4">
            Visual &amp; Motion Archive
          </p>
          <h1 className="font-ornate text-4xl sm:text-5xl lg:text-6xl text-[#FDF4E7] leading-tight">
            Photography
            <span className="block font-editorial italic font-normal text-[#E8A842] text-5xl sm:text-6xl lg:text-7xl mt-1">
              &amp; Ritual Performances
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base text-[#DEC6B0] leading-relaxed">
            Documentary photography of Rama Raghava, sacred shrines, fire rituals, and Theyyam
            performances in motion.
          </p>
        </div>
      </section>

      {/* Masonry Photography Section (9 Rich Photographs) */}
      <section className="py-20 fire-section-warm">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Category Filter Bar */}
          <div
            className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#E8A842]/20"
            data-aos="fade-up"
            data-aos-duration="800"
          >
            <div
              className="flex flex-wrap items-center gap-3"
              role="tablist"
              aria-label="Filter photographs"
            >
              {PHOTO_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`px-5 py-2 text-xs uppercase tracking-[0.22em] border transition-colors duration-300 ${
                      active
                        ? 'border-[#D9381E] bg-[#D9381E] text-[#FDF4E7]'
                        : 'border-[#E8A842]/35 text-[#DEC6B0] hover:border-[#E8A842] hover:text-[#FDF4E7]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <span className="text-xs uppercase tracking-[0.22em] text-[#DEC6B0]">
              {filteredPhotos.length} {filteredPhotos.length === 1 ? 'Photograph' : 'Photographs'}
            </span>
          </div>

          {/* Uniform 3-Column Museum Grid (zero uneven gaps) */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPhotos.map((photo, index) => (
              <figure
                key={photo.id}
                data-aos="zoom-in"
                data-aos-delay={(index % 3) * 80}
                data-aos-duration="900"
                className="group bg-[#230B07] border border-[#E8A842]/25 overflow-hidden flex flex-col h-full"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="relative block w-full aspect-[4/5] text-left overflow-hidden focus:outline-none bg-[#180704]"
                  aria-label={`Open ${photo.title} in lightbox`}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-[#230B07]/0 group-hover:bg-[#230B07]/35 transition-colors duration-500 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-12 h-12 rounded-full border border-[#E8A842] bg-[#230B07]/80 text-[#FDF4E7] flex items-center justify-center">
                      <Expand className="w-5 h-5" />
                    </span>
                  </div>
                </button>
                <figcaption className="p-5 flex-1 flex flex-col">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#E8A842]">
                    {photo.category}
                  </p>
                  <h3 className="font-editorial text-2xl text-[#FDF4E7] mt-1">{photo.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#DEC6B0]">{photo.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Custom Cinema Video Cards — ZERO YouTube/Instagram Branding! */}
      <section id="videos" className="py-20 lg:py-28 fire-section-deep border-t border-[#E8A842]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
            data-aos="fade-up"
            data-aos-duration="850"
          >
            <div className="max-w-3xl">
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#E8A842] mb-3">
                Ritual Cinema Showcase
              </p>
              <h2 className="font-ornate text-3xl sm:text-4xl lg:text-5xl text-[#FDF4E7]">
                Theyyam in Motion
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#DEC6B0]">
                Click any ritual below to launch the cinema player — arranged in order: Koragaje,
                Panjuruli, Kallurti, Komaraya, and Pethalan.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveVideoIndex(0)}
              className="shrink-0 inline-flex items-center gap-2.5 px-6 py-3 border border-[#E8A842]/55 hover:border-[#E8A842] hover:bg-[#E8A842]/10 text-xs uppercase tracking-[0.22em] text-[#FDF4E7] hover:text-[#F5C76B] transition-colors"
            >
              <Play className="w-3.5 h-3.5 fill-current text-[#D9381E]" />
              <span>Open Cinema Theater</span>
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {THEYYAM_TYPES.map((video, idx) => (
              <article
                key={video.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 90}
                data-aos-duration="900"
                className="group ornate-panel p-3 overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActiveVideoIndex(idx)}
                  aria-label={`Play ${video.title} performance video`}
                  className="relative block w-full aspect-video overflow-hidden bg-[#180704] focus:outline-none"
                >
                  <img
                    src={video.thumbnailSrc}
                    alt={`${video.title} — Theyyam performance`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#1C0906]/35 group-hover:bg-[#1C0906]/15 transition-colors duration-500 flex items-center justify-center">
                    <span className="w-14 h-14 rounded-full border border-[#FDF4E7]/85 bg-[#D9381E]/90 group-hover:bg-[#D9381E] group-hover:scale-110 flex items-center justify-center text-[#FDF4E7] shadow-[0_8px_28px_rgba(217,56,30,0.5)] transition-all duration-300">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>
                </button>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.26em] text-[#E8A842]">
                      {video.number} · {video.regionNote}
                    </span>
                    <h3 className="mt-1.5 font-editorial text-3xl text-[#FDF4E7] group-hover:text-[#E8A842] transition-colors">
                      {video.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#DEC6B0]">{video.subtitle}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveVideoIndex(idx)}
                    className="mt-5 self-start inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#E8A842] hover:text-[#FDF4E7] transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-current text-[#D9381E]" />
                    <span>Play Performance</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        photos={filteredPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />

      <VideoModal
        items={THEYYAM_TYPES}
        activeIndex={activeVideoIndex}
        onClose={() => setActiveVideoIndex(null)}
        onSelect={(idx) => setActiveVideoIndex(idx)}
      />
    </>
  );
}
