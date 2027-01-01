import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { CONTACT_INFO, SITE_META } from '../data/siteData';

export function Footer() {
  return (
    <footer className="bg-[#150604] border-t border-[#E8A842]/25 text-[#DEC6B0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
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
            <p className="mt-4 text-sm leading-relaxed max-w-sm text-[#DEC6B0]">
              Traditional Theyyam &amp; Deyyom ritual artistry rooted in the sacred shrines and
              living cultural heritage of Tulu Nadu and North Malabar.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.28em] text-[#E8A842] font-sans mb-4">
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
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Address Column (No Phone / No Email) */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] uppercase tracking-[0.28em] text-[#E8A842] font-sans mb-4">
              Address
            </h3>
            <div className="space-y-2 text-sm">
              <p className="text-[#FDF4E7] font-editorial text-2xl">{CONTACT_INFO.name}</p>
              <p className="flex items-start gap-2.5 text-[#FDF4E7]/90">
                <MapPin className="w-4 h-4 text-[#E8A842] shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.address}</span>
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-[#DEC6B0]/85 pl-6">
                Tulu Nadu &amp; North Malabar
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E8A842]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DEC6B0]/75">
          <p>
            © {new Date().getFullYear()} {SITE_META.brandTitle} · {CONTACT_INFO.address}
          </p>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#E8A842]/80">
            Tulu Nadu &amp; North Malabar
          </p>
        </div>
      </div>
    </footer>
  );
}
