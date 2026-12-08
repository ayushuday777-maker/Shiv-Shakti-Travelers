import { Phone, Mail, MapPin, MessageCircle, Clock, Send } from 'lucide-react';
import { BUSINESS_INFO } from '../data/travelData';

export default function ContactSection({ onOpenBooking }) {
  return (
    <section id="contact" className="py-16 md:py-22 bg-[#faf9f6] border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Mumbai Contact Card */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-black/10 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4b5563]">
                4. Direct Contact • Mumbai
              </span>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-[#111318]">
                {BUSINESS_INFO.name}
              </h2>
              <p className="mt-1.5 text-sm text-[#5c6370]">
                Reach our Mumbai desk directly by phone, WhatsApp, or email for instant support.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-black/6">
                <MapPin className="w-5 h-5 text-[#111318] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6b7280]">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-[#111318]">{BUSINESS_INFO.location}</p>
                  <p className="text-xs text-[#5c6370] mt-0.5">{BUSINESS_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-black/6">
                <Phone className="w-5 h-5 text-[#111318] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6b7280]">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={`tel:+91${BUSINESS_INFO.phone}`}
                    className="block text-sm font-semibold text-[#111318] hover:underline"
                  >
                    {BUSINESS_INFO.phoneDisplay} ({BUSINESS_INFO.phone})
                  </a>
                  <a
                    href={`https://wa.me/91${BUSINESS_INFO.whatsappPrimary}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block mt-1 text-xs font-semibold text-emerald-700 hover:underline"
                  >
                    Chat on WhatsApp →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-black/6">
                <Mail className="w-5 h-5 text-[#111318] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6b7280]">
                    Email
                  </p>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="text-sm font-semibold text-[#111318] hover:underline break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-black/6">
                <Clock className="w-5 h-5 text-[#111318] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6b7280]">
                    Availability
                  </p>
                  <p className="text-sm font-semibold text-[#111318]">24×7 Support</p>
                  <p className="text-xs text-[#5c6370] mt-0.5">Mumbai ↔ All 6 Sacred Cities</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Single Inquiry Call-to-Action Card */}
          <div className="lg:col-span-5 rounded-[28px] bg-[#111318] text-white p-7 sm:p-9 shadow-xl space-y-5">
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold">
              Ready to Plan Your Yatra?
            </h3>
            <p className="text-sm text-white/75 leading-relaxed">
              Send one simple inquiry with your preferred dates, AC or Non-AC vehicle, hotel tier,
              and Veg / Non-Veg meal choice.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-white text-[#111318] text-sm font-semibold hover:bg-[#f3f2ee] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Send Inquiry
              </button>
              <a
                href={`https://wa.me/91${BUSINESS_INFO.whatsappPrimary}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
