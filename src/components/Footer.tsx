import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO, SITE_META } from '../data/siteData';

export function Footer() {
  return (
    <footer className="bg-[#150604] border-t border-[#E8A842]/25 text-[#DEC6B0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-block">
              <span className="font-ornate text-2xl tracking-[0.14em] text-[#FDF4E7]">
                {SITE_META.brandTitle}
              </span>
              <span className="block text-[10px] uppercase tracking-[0.28em] text-[#E8A842] mt-1">
                {SITE_META.brandSubtitle}
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed max-w-sm text-[#DEC6B0]">
              Authentic Theyyam &amp; Deyyom ritual artistry presented for cinema, documentary
              filmmaking, and cultural archival collaborations across Tulu Nadu and North Malabar.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.28em] text-[#E8A842] font-sans mb-5">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-[#FDF4E7] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FDF4E7] transition-colors">
                  About Artist &amp; Craft
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#FDF4E7] transition-colors">
                  Photography &amp; Video Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FDF4E7] transition-colors">
                  Film &amp; Documentary Enquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Production Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] uppercase tracking-[0.28em] text-[#E8A842] font-sans mb-5">
              Production Contact
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="text-[#FDF4E7] font-editorial text-xl">{CONTACT_INFO.name}</li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E8A842] shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#E8A842] shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#E8A842] shrink-0" />
                <span>{CONTACT_INFO.phone}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#E8A842]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DEC6B0]/75">
          <p>
            © {new Date().getFullYear()} {SITE_META.brandTitle} · {CONTACT_INFO.address}. Cultural
            heritage of Tulu Nadu &amp; North Malabar.
          </p>
          <p className="italic font-editorial text-sm text-[#E8A842]/90">
            “Where Tradition Becomes Divine.”
          </p>
        </div>
      </div>
    </footer>
  );
}
