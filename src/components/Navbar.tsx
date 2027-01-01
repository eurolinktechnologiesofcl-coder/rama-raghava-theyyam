import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SITE_META } from '../data/siteData';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled || mobileOpen
          ? 'bg-[#1C0906]/95 border-b border-[#E8A842]/25 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
          : 'bg-[#1C0906]/70 border-b border-[#E8A842]/10'
      }`}
    >
      {/* Interactive Fire Scroll Progress Bar */}
      <div
        className="h-[2px] bg-gradient-to-r from-[#D9381E] via-[#E8A842] to-[#F5C76B] transition-[width] duration-150"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="group flex flex-col leading-none focus:outline-none"
          aria-label="Theyyam Artist Portfolio Home"
        >
          <span className="font-ornate text-xl sm:text-2xl tracking-[0.14em] text-[#FDF4E7] group-hover:text-[#E8A842] transition-colors duration-300">
            {SITE_META.brandTitle}
          </span>
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#E8A842]/90 mt-1">
            {SITE_META.brandSubtitle}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-10">
          {NAV_ITEMS.slice(0, 3).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative text-xs uppercase tracking-[0.24em] py-2 transition-colors duration-300 ${
                  isActive ? 'text-[#E8A842]' : 'text-[#FDF4E7]/85 hover:text-[#FDF4E7]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1px] transition-transform duration-300 origin-left ${
                      isActive ? 'bg-[#D9381E] scale-x-100' : 'bg-[#E8A842] scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}

          {/* Contact CTA echoing the hand-drawn sketch top-right Contact slot */}
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `text-xs uppercase tracking-[0.24em] px-5 py-2.5 border transition-colors duration-300 ${
                isActive
                  ? 'border-[#D9381E] bg-[#D9381E] text-[#FDF4E7]'
                  : 'border-[#E8A842]/55 text-[#FDF4E7] hover:border-[#D9381E] hover:bg-[#D9381E]/20 hover:text-[#F5C76B]'
              }`
            }
          >
            Contact
          </NavLink>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 text-[#F4EDE2] hover:text-[#C8A253] transition-colors"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-[#1C0906] border-b border-[#E8A842]/25 px-6 pb-8 pt-2"
        >
          <ul className="flex flex-col divide-y divide-[#E8A842]/15">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block py-4 font-editorial text-2xl tracking-wide transition-colors ${
                      isActive ? 'text-[#C8A253]' : 'text-[#F4EDE2]/85 hover:text-[#C8A253]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

