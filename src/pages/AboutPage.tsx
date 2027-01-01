import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Expand, MapPin } from 'lucide-react';
import { ArtistMediaSlider } from '../components/ArtistMediaSlider';
import { Lightbox } from '../components/Lightbox';
import { PageMeta } from '../components/PageMeta';
import { ABOUT_THEYYAM_ARTICLE, ARTIST_PROFILE, type GalleryPhoto } from '../data/siteData';

const ABOUT_ONLY_IMAGES = ARTIST_PROFILE.showcasePhotos.filter(
  (item) => item.mediaType === 'image'
);

const ABOUT_LIGHTBOX_PHOTOS: GalleryPhoto[] = ABOUT_ONLY_IMAGES.map((item) => ({
  id: item.id,
  src: item.src,
  title: item.title,
  category: item.id === 'artist-1' ? 'Artist Portrait' : 'Performance',
  caption: item.caption,
  location: 'Rama Kalepadi · Tulu Nadu & North Malabar',
}));

export function AboutPage() {
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activePillar = ARTIST_PROFILE.craftPillars[activePillarIdx];

  return (
    <>
      <PageMeta
        title="About Rama Kalepadi — Raghava Rama"
        description="Meet Rama Kalepadi of Rama Nilayam, Sulliya — authentic Theyyam & Kola ritual performer from Tulu Nadu and North Malabar."
      />

      {/* Compact Decorative Header */}
      <section className="pt-32 pb-12 fire-hero-bg border-b border-[#E8A842]/25">
        <div className="max-w-7xl mx-auto px-6 lg:px-10" data-aos="fade-up" data-aos-duration="850">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#E8A842] mb-3">
                Artist Dossier &amp; Kola Performances
              </p>
              <h1 className="font-ornate text-4xl sm:text-5xl text-[#FDF4E7] leading-tight">
                {ARTIST_PROFILE.displayName}
                <span className="block font-editorial italic font-normal text-[#E8A842] text-3xl sm:text-5xl mt-1">
                  The Artist &amp; His Sacred Kola
                </span>
              </h1>
            </div>

            <div className="ornate-panel px-6 py-4 inline-flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[#D9381E]" />
              <div className="text-xs">
                <span className="block text-[#FDF4E7] font-medium">Rama Nilayam, Sulliya</span>
                <span className="text-[#DEC6B0]">Tulu Nadu &amp; North Malabar</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1 (Compact): Interactive Portrait + Video Stage & Biography */}
      <section className="py-16 lg:py-20 fire-section-warm">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Interactive Photos + Ritual Video Stage */}
          <div className="lg:col-span-5" data-aos="fade-right" data-aos-duration="900">
            <ArtistMediaSlider
              maxWidthClass="max-w-sm mx-auto"
              onOpenImageLightbox={(idx) => {
                if (idx < ABOUT_LIGHTBOX_PHOTOS.length) setLightboxIndex(idx);
              }}
            />
          </div>

          {/* Right: Ornate Biography Card */}
          <div className="lg:col-span-7" data-aos="fade-up" data-aos-duration="900">
            <div className="ornate-panel p-8 sm:p-10">
              <p className="text-xs uppercase tracking-[0.26em] text-[#D9381E] mb-2">
                {ARTIST_PROFILE.roleTitle}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#FDF4E7] leading-tight">
                From Quiet Devotion to Firelit Transformation
              </h2>

              <div className="ornament-rule my-6">
                <span className="text-[#E8A842] text-xs">❖</span>
              </div>

              <div className="space-y-4 text-base leading-[1.85] text-[#FDF4E7]/90 font-light">
                <p className="drop-cap">{ARTIST_PROFILE.shortIntro}</p>
                {ARTIST_PROFILE.biographyParagraphs.map((para, idx) => (
                  <p key={idx} className="text-[#DEC6B0] text-sm sm:text-base">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 (Dedicated Decorative Dossier): Profile Sheet + Cultural Lineage */}
      <section className="py-16 lg:py-20 fire-section-deep border-t border-[#E8A842]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6" data-aos="fade-up" data-aos-duration="850">
            <div className="ornate-panel p-8 h-full">
              <h3 className="text-[11px] uppercase tracking-[0.28em] text-[#E8A842] font-sans mb-5">
                Artist Profile &amp; Lineage Details
              </h3>
              <dl className="divide-y divide-[#E8A842]/15 text-sm">
                {ARTIST_PROFILE.editableDetails.map((item) => (
                  <div
                    key={item.label}
                    className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1"
                  >
                    <dt className="text-[#DEC6B0] text-xs uppercase tracking-[0.16em]">
                      {item.label}
                    </dt>
                    <dd className="text-[#FDF4E7] sm:text-right font-medium">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div
            className="lg:col-span-6"
            data-aos="fade-up"
            data-aos-delay="120"
            data-aos-duration="850"
          >
            <div className="ornate-panel p-8 h-full flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#E8A842] mb-3">
                  Sacred Lineage
                </p>
                <h3 className="font-editorial text-3xl text-[#FDF4E7]">
                  Rooted in Tulu Nadu &amp; North Malabar
                </h3>
                <div className="h-[1px] w-16 bg-[#D9381E] my-5" />
                <p className="text-sm sm:text-base leading-[1.85] text-[#DEC6B0]">
                  {ABOUT_THEYYAM_ARTICLE.sections[0].body}
                </p>
                <p className="mt-4 text-sm sm:text-base leading-[1.85] text-[#DEC6B0]">
                  {ABOUT_THEYYAM_ARTICLE.sections[1].body}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Photos & Performance Video Showcase (All 3 Photos + Live Video Together) */}
      <section className="py-16 lg:py-24 fire-section-warm border-t border-[#E8A842]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto" data-aos="fade-up" data-aos-duration="850">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#E8A842] mb-3">
              The Artist &amp; His Kola
            </p>
            <h2 className="font-ornate text-3xl sm:text-4xl lg:text-5xl text-[#FDF4E7]">
              Moments of Transformation
            </h2>
            <div className="ornament-rule max-w-xs mx-auto mt-5">
              <span className="text-[#E8A842] text-xs">❖</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ARTIST_PROFILE.showcasePhotos.map((item, idx) => (
              <figure
                key={item.id}
                data-aos="zoom-in"
                data-aos-delay={idx * 90}
                data-aos-duration="900"
                className="group ornate-panel overflow-hidden flex flex-col p-3"
              >
                {item.mediaType === 'video' && item.videoSrc ? (
                  <div className="relative w-full aspect-[2/3] overflow-hidden bg-[#140503]">
                    <video
                      src={item.videoSrc}
                      poster={item.src}
                      controls
                      playsInline
                      controlsList="nodownload"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="relative block w-full aspect-[2/3] overflow-hidden focus:outline-none"
                    aria-label={`Open ${item.title} in lightbox`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      width={683}
                      height={1024}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#1C0906]/0 group-hover:bg-[#1C0906]/35 transition-colors duration-500 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-12 h-12 rounded-full border border-[#E8A842] bg-[#1C0906]/80 text-[#FDF4E7] flex items-center justify-center">
                        <Expand className="w-5 h-5" />
                      </span>
                    </div>
                  </button>
                )}
                <figcaption className="p-4 flex-1 flex flex-col">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#E8A842]">
                    {item.label}
                  </span>
                  <h3 className="mt-1.5 font-editorial text-xl text-[#FDF4E7]">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#DEC6B0]">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Interactive Craft & Ritual Explorer */}
      <section className="py-16 lg:py-24 fire-section-deep border-t border-[#E8A842]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl" data-aos="fade-up" data-aos-duration="850">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#E8A842] mb-3">
              Anatomy of the Ritual
            </p>
            <h2 className="font-ornate text-3xl sm:text-4xl lg:text-5xl text-[#FDF4E7]">
              Costume, Makeup &amp; Performance
            </h2>
          </div>

          <div
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
            data-aos="fade-up"
            data-aos-duration="900"
          >
            <div className="lg:col-span-5 flex flex-col gap-3">
              {ARTIST_PROFILE.craftPillars.map((pillar, idx) => {
                const active = idx === activePillarIdx;
                return (
                  <button
                    key={pillar.title}
                    type="button"
                    onClick={() => setActivePillarIdx(idx)}
                    className={`text-left p-5 border transition-all duration-300 ${
                      active
                        ? 'border-[#D9381E] bg-[#2F100A] shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
                        : 'border-[#E8A842]/25 bg-[#230B07]/55 hover:border-[#E8A842]/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-ornate text-lg text-[#E8A842]">{pillar.numeral}</span>
                      <span className="font-editorial text-xl sm:text-2xl text-[#FDF4E7]">
                        {pillar.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 ornate-panel p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <span className="font-ornate text-4xl text-[#E8A842]">{activePillar.numeral}</span>
                <h3 className="mt-4 font-editorial text-3xl sm:text-4xl text-[#FDF4E7]">
                  {activePillar.title}
                </h3>
                <div className="h-[1px] w-16 bg-[#D9381E] my-5" />
                <p className="text-base sm:text-lg leading-[1.85] text-[#FDF4E7]/90">
                  {activePillar.description}
                </p>
                <p className="mt-4 text-sm sm:text-base leading-[1.85] text-[#DEC6B0]">
                  {activePillar.detail}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8A842]/20 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs uppercase tracking-[0.22em] text-[#DEC6B0]">
                  Rama Nilayam, Sulliya · Tulu Nadu
                </span>
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 px-6 py-3 bg-[#D9381E] hover:bg-[#A6220E] text-[#FDF4E7] text-xs uppercase tracking-[0.24em] transition-colors"
                >
                  <span>Contact Artist</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        photos={ABOUT_LIGHTBOX_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() =>
          setLightboxIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + ABOUT_LIGHTBOX_PHOTOS.length) % ABOUT_LIGHTBOX_PHOTOS.length
          )
        }
        onNext={() =>
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % ABOUT_LIGHTBOX_PHOTOS.length
          )
        }
      />
    </>
  );
}
