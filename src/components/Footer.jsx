import { Phone, Mail, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/travelData';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-black/10 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#111318] text-white flex items-center justify-center">
              <span className="font-editorial text-base font-semibold">ॐ</span>
            </div>
            <div>
              <span className="block font-editorial text-lg font-semibold text-[#111318]">
                {BUSINESS_INFO.name}
              </span>
              <span className="block text-[11px] text-[#6b7280]">
                {BUSINESS_INFO.location} • React + Vue.js Experience
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:+91${BUSINESS_INFO.phone}`}
              aria-label="Call Shiv Shakti Travels"
              className="w-9 h-9 rounded-full bg-[#111318] text-white flex items-center justify-center hover:scale-105 transition-transform"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href={`https://wa.me/91${BUSINESS_INFO.whatsappPrimary}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`WhatsApp ${BUSINESS_INFO.whatsappPrimary}`}
              className="w-9 h-9 rounded-full bg-[#111318] text-white flex items-center justify-center hover:scale-105 transition-transform"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              aria-label="Email Shiv Shakti Travels"
              className="w-9 h-9 rounded-full bg-[#111318] text-white flex items-center justify-center hover:scale-105 transition-transform"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-[#4b5563]">
            <a href="#routes" className="hover:text-[#111318]">
              Routes
            </a>
            <a href="#calculator" className="hover:text-[#111318]">
              Package Builder
            </a>
            <a href="#facilities" className="hover:text-[#111318]">
              Fleet &amp; Facilities
            </a>
            <a href="#contact" className="hover:text-[#111318]">
              Contact
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-black/8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6b7280]">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}, Mumbai. All rights reserved.
          </p>
          <p>
            Phone &amp; WhatsApp: {BUSINESS_INFO.phone} • {BUSINESS_INFO.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
