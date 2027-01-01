import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Film,
  MapPin,
  Play,
} from 'lucide-react';
import { HeroSlider } from '../components/HeroSlider';
import { PageMeta } from '../components/PageMeta';
import { VideoModal } from '../components/VideoModal';
import {
  ABOUT_THEYYAM_ARTICLE,
  ADDRESS_HIGHLIGHT,
  ARTIST_PROFILE,
  THEYYAM_TYPES,
} from '../data/siteData';

export function HomePage() {
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);
  const [activeChapterId, setActiveChapterId] = useState(ABOUT_THEYYAM_ARTICLE.sections[0].id);
  const [featuredArtistPhoto, setFeaturedArtistPhoto] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setFeaturedArtistPhoto((prev) => (prev + 1) % ARTIST_PROFILE.showcasePhotos.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  const activeChapter =
    ABOUT_THEYYAM_ARTICLE.sections.find((s) => s.id === activeChapterId) ??
    ABOUT_THEYYAM_ARTICLE.sections[0];

  return (
    <>
      <PageMeta
        title="Rama Raghava — Where Tradition Becomes Divine | Theyyam of Tulu Nadu"
        description="Rama Raghava (Rama Nilayam, Sulliya) — Authentic Theyyam & Deyyom ritual artist portfolio from Tulu Nadu and North Malabar for cinema and documentary production."
      />

      {/* 1. FULL-SECTION FIRE HERO SLIDER */}
      <HeroSlider />

      {/* 2. ABOUT ARTIST — Decorative 3-Image Interactive Collage */}
      <section className="py-20 lg:py-28 fire-section-warm border-t border-[#E8A842]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left: Clean Single-Frame 3-Image Slider with Dots at Bottom */}
            <div className="lg:col-span-5" data-aos="fade-right" data-aos-duration="900">
              <div className="max-w-md mx-auto lg:mx-0">
                <div className="group relative aspect-[3/4] overflow-hidden bg-[#230B07] film-frame">
                  {ARTIST_PROFILE.showcasePhotos.map((photo, idx) => (
                    <img
                      key={photo.id}
                      src={photo.src}
                      alt={photo.title}
                      width={683}
                      height={1024}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-700 ${
                        idx === featuredArtistPhoto ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  ))}

                  {/* Decorative Gold Corner Filigree */}
                  <span className="pointer-events-none absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#E8A842]/80" />
                  <span className="pointer-events-none absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[#E8A842]/80" />
                  <span className="pointer-events-none absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-[#E8A842]/80" />
                  <span className="pointer-events-none absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[#E8A842]/80" />

                  {/* Subtle Prev/Next Arrows on Hover */}
                  <button
                    type="button"
                    onClick={() =>
                      setFeaturedArtistPhoto(
                        (prev) =>
                          (prev - 1 + ARTIST_PROFILE.showcasePhotos.length) %
                          ARTIST_PROFILE.showcasePhotos.length
                      )
                    }
                    aria-label="Previous artist photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#1C0906]/70 border border-[#E8A842]/50 text-[#FDF4E7] hover:text-[#E8A842] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setFeaturedArtistPhoto(
                        (prev) => (prev + 1) % ARTIST_PROFILE.showcasePhotos.length
                      )
                    }
                    aria-label="Next artist photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#1C0906]/70 border border-[#E8A842]/50 text-[#FDF4E7] hover:text-[#E8A842] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {/* Caption Bar */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C0906]/95 via-[#1C0906]/60 to-transparent px-5 pt-10 pb-4">
                    <span className="text-[10px] uppercase tracking-[0.26em] text-[#E8A842]">
                      {ARTIST_PROFILE.showcasePhotos[featuredArtistPhoto].label}
                    </span>
                    <p className="font-editorial text-xl text-[#FDF4E7] leading-snug mt-0.5">
                      {ARTIST_PROFILE.showcasePhotos[featuredArtistPhoto].title}
                    </p>
                  </div>
                </div>

                {/* Clean Slider Dots Below Image */}
                <div
                  className="mt-4 flex items-center justify-center gap-2.5"
                  role="tablist"
                  aria-label="Artist photographs"
                >
                  {ARTIST_PROFILE.showcasePhotos.map((photo, idx) => {
                    const isActive = idx === featuredArtistPhoto;
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show ${photo.label}`}
                        onClick={() => setFeaturedArtistPhoto(idx)}
                        className={`h-2.5 rounded-full transition-all duration-300 ${
                          isActive
                            ? 'w-8 bg-[#D9381E] shadow-[0_0_12px_rgba(217,56,30,0.65)]'
                            : 'w-2.5 bg-[#E8A842]/40 hover:bg-[#E8A842]'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Decorative Artist Introduction Panel */}
            <div className="lg:col-span-7" data-aos="fade-up" data-aos-duration="900">
              <div className="ornate-panel p-8 sm:p-10">
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#E8A842] mb-3">
                  Chapter I · About the Artist
                </p>
                <h2 className="font-ornate text-3xl sm:text-4xl lg:text-[2.75rem] text-[#FDF4E7] leading-tight">
                  {ARTIST_PROFILE.displayName}
                  <span className="block font-editorial italic font-normal text-[#E8A842] text-3xl sm:text-4xl mt-1">
                    Living Vessel of Sacred Art
                  </span>
                </h2>

                <div className="ornament-rule my-6">
                  <span className="text-[#E8A842] text-xs">❖</span>
                </div>

                <p className="text-base leading-relaxed text-[#FDF4E7]/90 font-light">
                  {ARTIST_PROFILE.shortIntro}
                </p>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#DEC6B0]">
                  {ARTIST_PROFILE.biographyParagraphs[1]}
                </p>

                <div className="mt-8 pt-6 border-t border-[#E8A842]/20 flex flex-wrap items-center justify-between gap-4">
                  <Link
                    to="/about"
                    className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#D9381E] hover:bg-[#A6220E] text-[#FDF4E7] text-xs uppercase tracking-[0.24em] shadow-[0_8px_24px_rgba(217,56,30,0.35)] transition-all duration-300"
                  >
                    <span>Explore Full Biography</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>

                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#E8A842]">
                    {ADDRESS_HIGHLIGHT.address}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TYPES OF THEYYAM (Exact 5 forms in order: Koragaje, Panjuruli, Kallurti, Komaraya, Pethalan — plays inline!) */}
      <section className="py-24 lg:py-32 fire-section-deep border-t border-[#E8A842]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
            data-aos="fade-up"
            data-aos-duration="850"
          >
            <div className="max-w-3xl">
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#E8A842] mb-4">
                Chapter II · Sacred Forms
              </p>
              <h2 className="font-ornate text-3xl sm:text-4xl lg:text-5xl text-[#FDF4E7]">
                Types of Theyyam
              </h2>
              <p className="mt-4 text-base text-[#DEC6B0] leading-relaxed">
                Select any ritual form below to watch the performance video directly in the cinema
                player.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveVideoIndex(0)}
              className="shrink-0 inline-flex items-center gap-2.5 px-6 py-3 border border-[#E8A842]/55 hover:border-[#E8A842] hover:bg-[#E8A842]/10 text-xs uppercase tracking-[0.22em] text-[#FDF4E7] hover:text-[#F5C76B] transition-colors"
            >
              <Play className="w-3.5 h-3.5 fill-current text-[#D9381E]" />
              <span>Play All in Theater</span>
            </button>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {THEYYAM_TYPES.map((item, idx) => (
              <article
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 100}
                data-aos-duration="900"
                className="group border-t border-[#E8A842]/30 pt-7 flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-ornate text-2xl text-[#E8A842]">{item.number}</span>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#DEC6B0]">
                    {item.regionNote}
                  </span>
                </div>

                {/* Clean Custom Video Poster — Plays Inline in Cinema Modal */}
                <button
                  type="button"
                  onClick={() => setActiveVideoIndex(idx)}
                  aria-label={`Play ${item.title} performance video`}
                  className="relative block w-full text-left aspect-[16/10] overflow-hidden bg-[#2F100A] film-frame focus:outline-none"
                >
                  <img
                    src={item.thumbnailSrc}
                    alt={`${item.title} — Theyyam ritual performance`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#1C0906]/35 group-hover:bg-[#1C0906]/15 transition-colors duration-500 flex items-center justify-center">
                    <span className="w-14 h-14 rounded-full border border-[#FDF4E7]/85 bg-[#D9381E]/90 group-hover:bg-[#D9381E] group-hover:scale-110 flex items-center justify-center text-[#FDF4E7] shadow-[0_8px_28px_rgba(217,56,30,0.5)] transition-all duration-300">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>
                </button>

                <h3 className="mt-6 font-editorial text-3xl sm:text-4xl text-[#FDF4E7] group-hover:text-[#E8A842] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.22em] text-[#D9381E] mt-1.5">
                  {item.subtitle}
                </p>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#DEC6B0] flex-1">
                  {item.description}
                </p>

                <div className="mt-7 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveVideoIndex(idx)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E8A842]/55 hover:border-[#D9381E] hover:bg-[#D9381E] text-xs uppercase tracking-[0.22em] text-[#FDF4E7] transition-all duration-300"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Watch Video</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT THEYYAM — Interactive Cultural Monograph with New Shrine Photography */}
      <section className="py-24 lg:py-32 fire-section-warm border-t border-[#E8A842]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto" data-aos="fade-up" data-aos-duration="900">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#E8A842] mb-4">
              Chapter III · {ABOUT_THEYYAM_ARTICLE.eyebrow}
            </p>
            <h2 className="font-ornate text-3xl sm:text-5xl text-[#FDF4E7]">
              {ABOUT_THEYYAM_ARTICLE.title}
            </h2>
            <div className="ornament-rule max-w-xs mx-auto mt-6">
              <span className="font-editorial italic text-[#E8A842] text-lg">Satyam</span>
            </div>
          </div>

          {/* Editorial Split: New Tulu Nadu Sano Photograph + Lead & Pull Quote */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6" data-aos="zoom-in" data-aos-duration="900">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#230B07] film-frame">
                <img
                  src={ABOUT_THEYYAM_ARTICLE.featuredImage}
                  alt={ABOUT_THEYYAM_ARTICLE.featuredImageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <span className="pointer-events-none absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#E8A842]/80" />
                <span className="pointer-events-none absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[#E8A842]/80" />
              </div>
              <p className="mt-3 text-xs italic font-editorial text-[#DEC6B0]">
                Sacred Sano shrine illuminated by brass oil lamps and burning coconut-frond torches
                in Tulu Nadu.
              </p>
            </div>

            <div className="lg:col-span-6" data-aos="fade-up" data-aos-duration="900">
              <p className="drop-cap font-editorial text-xl sm:text-2xl leading-[1.68] text-[#FDF4E7]/95">
                {ABOUT_THEYYAM_ARTICLE.lead}
              </p>

              <blockquote className="mt-8 border-l-2 border-[#D9381E] pl-6 py-1">
                <p className="font-editorial italic text-xl sm:text-2xl text-[#E8A842] leading-snug">
                  “In Tulunadu, Theyyam is also known as Satyam (Truth). Theyya worship in Tulunadu
                  is Satyopasana.”
                </p>
              </blockquote>
            </div>
          </div>

          {/* Interactive Chapter Selector */}
          <div className="mt-14 max-w-6xl mx-auto" data-aos="fade-up" data-aos-duration="900">
            <div
              className="flex flex-wrap gap-2.5 border-b border-[#E8A842]/25 pb-5"
              role="tablist"
              aria-label="Theyyam of Tulu Nadu Chapters"
            >
              {ABOUT_THEYYAM_ARTICLE.sections.map((sec, idx) => {
                const isActive = sec.id === activeChapter.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveChapterId(sec.id)}
                    className={`px-5 py-2.5 text-xs uppercase tracking-[0.2em] border transition-all duration-300 ${
                      isActive
                        ? 'border-[#D9381E] bg-[#D9381E] text-[#FDF4E7]'
                        : 'border-[#E8A842]/30 text-[#DEC6B0] hover:border-[#E8A842] hover:text-[#FDF4E7]'
                    }`}
                  >
                    0{idx + 1} · {sec.shortTitle}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 ornate-panel p-8 sm:p-10">
              <h3 className="font-editorial text-3xl sm:text-4xl text-[#FDF4E7]">
                {activeChapter.heading}
              </h3>
              <p className="mt-4 text-base sm:text-lg leading-[1.9] text-[#DEC6B0]">
                {activeChapter.body}
              </p>
            </div>
          </div>

          {/* Shared Deities Strip */}
          <div
            className="mt-8 max-w-6xl mx-auto border border-[#E8A842]/25 bg-[#230B07] p-7 sm:p-9"
            data-aos="fade-up"
            data-aos-duration="900"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#E8A842]">
                  Shared Sacred Lineage · North Kerala &amp; Tulu Region
                </p>
                <p className="mt-2 text-sm text-[#DEC6B0] max-w-2xl">
                  {ABOUT_THEYYAM_ARTICLE.closingNote}
                </p>
              </div>
              <a
                href={ABOUT_THEYYAM_ARTICLE.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#E8A842] hover:text-[#FDF4E7] transition-colors"
              >
                <span>Source: Polika</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {ABOUT_THEYYAM_ARTICLE.sharedDeities.map((deity) => (
                <span
                  key={deity}
                  className="px-4 py-2 border border-[#E8A842]/30 text-xs uppercase tracking-[0.18em] text-[#FDF4E7]/90"
                >
                  {deity}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FILM & DOCUMENTARY ENQUIRIES (With New Cinematic Fire Theyyam Image) */}
      <section className="py-24 lg:py-32 fire-cta-bg border-t border-[#E8A842]/25">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7" data-aos="fade-up" data-aos-duration="900">
              <div className="flex items-center gap-3 mb-4">
                <Clapperboard className="w-4 h-4 text-[#D9381E]" />
                <span className="text-[11px] uppercase tracking-[0.3em] text-[#E8A842]">
                  Chapter IV · Cinema &amp; Documentary Production
                </span>
              </div>

              <h2 className="font-ornate text-3xl sm:text-4xl lg:text-5xl text-[#FDF4E7] leading-tight">
                For Filmmakers, Directors
                <span className="block font-editorial italic font-normal text-[#E8A842] text-4xl sm:text-5xl lg:text-6xl mt-1">
                  &amp; Cultural Documentarians
                </span>
              </h2>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#DEC6B0] max-w-2xl">
                Bring authentic Tulu Nadu and North Malabar Theyyam performance, traditional
                Mukhathezhuthu makeup, ceremonial headgear craftsmanship, and cultural accuracy to
                your feature film, documentary, or photographic essay.
              </p>

              {/* Highlighted Artist Address Card */}
              <div className="mt-8 inline-flex items-center gap-4 px-5 py-3.5 border border-[#E8A842]/35 bg-[#1C0906]/75">
                <MapPin className="w-5 h-5 text-[#D9381E] shrink-0" />
                <div>
                  <span className="block font-ornate text-base text-[#FDF4E7]">
                    {ADDRESS_HIGHLIGHT.name}
                  </span>
                  <span className="text-xs text-[#E8A842] tracking-wide">
                    {ADDRESS_HIGHLIGHT.address} · {ADDRESS_HIGHLIGHT.region}
                  </span>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-[#D9381E] hover:bg-[#A6220E] text-[#FDF4E7] text-xs uppercase tracking-[0.24em] shadow-[0_8px_28px_rgba(217,56,30,0.4)] transition-colors duration-300"
                >
                  <Film className="w-4 h-4" />
                  <span>Submit Production Enquiry</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5" data-aos="zoom-in" data-aos-duration="950">
              <div className="relative max-w-sm mx-auto aspect-[4/5] overflow-hidden bg-[#2F100A] film-frame">
                <img
                  src="/images/theyyam-film-enquiries.jpg"
                  alt="Cinematic firelit Theyyam performer amidst glowing embers for film and documentary"
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
                <span className="pointer-events-none absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#E8A842]/80" />
                <span className="pointer-events-none absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[#E8A842]/80" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inline Video Theater Modal */}
      <VideoModal
        items={THEYYAM_TYPES}
        activeIndex={activeVideoIndex}
        onClose={() => setActiveVideoIndex(null)}
        onSelect={(idx) => setActiveVideoIndex(idx)}
      />
    </>
  );
}
