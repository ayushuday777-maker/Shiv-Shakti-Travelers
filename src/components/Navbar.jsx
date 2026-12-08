import { useState, useEffect } from 'react';
import { Menu, X, Phone, Send } from 'lucide-react';
import { BUSINESS_INFO } from '../data/travelData';

export default function Navbar({ onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Routes', href: '#routes' },
    { label: 'Package Builder', href: '#calculator' },
    { label: 'Fleet & Facilities', href: '#facilities' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(17,19,24,0.06)] border-b border-black/5'
          : 'bg-[#faf9f6]/90 backdrop-blur-sm border-b border-black/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-18 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-full bg-[#111318] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <span className="font-editorial text-lg font-semibold tracking-tight">ॐ</span>
            </div>
            <div className="leading-tight">
              <span className="block font-editorial text-lg sm:text-xl font-semibold tracking-tight text-[#111318]">
                {BUSINESS_INFO.name}
              </span>
              <span className="block text-[10px] uppercase tracking-[0.18em] text-[#5c6370]">
                Mumbai • Sacred Journeys
              </span>
            </div>
          </a>

          {/* Clean 4-Link Navigation */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#4b5563] hover:text-[#111318] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#111318] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={`tel:+91${BUSINESS_INFO.phone}`}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-black/10 text-xs font-semibold text-[#111318] hover:bg-[#f3f2ee] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              {BUSINESS_INFO.phone}
            </a>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111318] text-white text-xs font-semibold hover:bg-[#272b36] transition-colors cursor-pointer shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
              Send Inquiry
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={`tel:+91${BUSINESS_INFO.phone}`}
              aria-label="Call Shiv Shakti Travels"
              className="w-9 h-9 rounded-full bg-[#111318] text-white flex items-center justify-center"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation"
              className="w-9 h-9 rounded-full border border-black/10 flex items-center justify-center text-[#111318] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-black/5 px-4 py-5 space-y-3 shadow-xl">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3.5 py-2.5 rounded-xl bg-[#faf9f6] text-sm font-medium text-[#111318] hover:bg-[#f3f2ee]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-2 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 rounded-full bg-[#111318] text-white text-sm font-semibold cursor-pointer"
            >
              Send Inquiry
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
