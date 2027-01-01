import { Flame, MapPin } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { CONTACT_INFO } from '../data/siteData';

export function ContactPage() {
  return (
    <>
      <PageMeta
        title="Contact — Rama Raghava | Rama Nilayam, Sulliya"
        description="Rama Raghava, Rama Nilayam, Sulliya — Theyyam of Tulu Nadu & North Malabar."
      />

      {/* Page Header */}
      <section className="pt-36 pb-14 fire-hero-bg border-b border-[#E8A842]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10" data-aos="fade-up" data-aos-duration="850">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#E8A842] mb-4">
            Rama Nilayam, Sulliya
          </p>
          <h1 className="font-ornate text-4xl sm:text-5xl lg:text-6xl text-[#FDF4E7] leading-tight">
            Contact
            <span className="block font-editorial italic font-normal text-[#E8A842] text-5xl sm:text-6xl lg:text-7xl mt-1">
              Rama Raghava
            </span>
          </h1>
        </div>
      </section>

      {/* Address Plaque + Sacred Theyyam Visual (No Form) */}
      <section className="py-16 lg:py-24 fire-section-warm">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Ornate Address Plaque */}
          <div className="lg:col-span-6" data-aos="fade-up" data-aos-duration="900">
            <div className="ornate-panel p-8 sm:p-12">
              <div className="flex items-center gap-2.5 mb-4">
                <Flame className="w-4 h-4 text-[#D9381E]" />
                <span className="text-[11px] uppercase tracking-[0.3em] text-[#E8A842]">
                  Address
                </span>
              </div>

              <h2 className="font-ornate text-3xl sm:text-4xl lg:text-5xl text-[#FDF4E7]">
                {CONTACT_INFO.name}
              </h2>

              <div className="ornament-rule my-7">
                <span className="text-[#E8A842] text-xs">❖</span>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-[#D9381E] shrink-0 mt-1" />
                <div>
                  <p className="font-editorial text-2xl sm:text-3xl text-[#FDF4E7]">
                    {CONTACT_INFO.address}
                  </p>
                  <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#E8A842] mt-2">
                    Tulu Nadu &amp; North Malabar
                  </p>
                </div>
              </div>

              <p className="mt-8 pt-6 border-t border-[#E8A842]/20 text-sm sm:text-base leading-relaxed text-[#DEC6B0]">
                {CONTACT_INFO.responseNote}
              </p>
            </div>
          </div>

          {/* Right: Framed Firelit Theyyam Photograph */}
          <div className="lg:col-span-6" data-aos="zoom-in" data-aos-duration="900">
            <div className="relative max-w-md mx-auto aspect-[4/5] overflow-hidden bg-[#230B07] film-frame">
              <img
                src="/images/contact-theyyam-lamp.jpg"
                alt="Theyyam performer beside a glowing brass Nilavilakku oil lamp at a stone shrine"
                className="w-full h-full object-cover object-top"
              />
              <span className="pointer-events-none absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#E8A842]/80" />
              <span className="pointer-events-none absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[#E8A842]/80" />
              <span className="pointer-events-none absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-[#E8A842]/80" />
              <span className="pointer-events-none absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[#E8A842]/80" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
