import { useState } from 'react';
import { MessageCircle, X, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/travelData';

export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div className="w-72 rounded-2xl bg-white border border-black/10 shadow-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#111318]">{BUSINESS_INFO.name}</p>
              <p className="text-[11px] text-emerald-700 font-medium">
                Instant Yatra Inquiry Desk
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-7 h-7 rounded-full bg-[#f3f2ee] flex items-center justify-center text-[#111318] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <a
            href={`https://wa.me/91${BUSINESS_INFO.whatsappPrimary}?text=${encodeURIComponent(
              'Namaste! I would like to send an inquiry for a Mumbai pilgrimage package.'
            )}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-colors"
          >
            <div>
              <span className="block text-xs font-semibold text-emerald-950">WhatsApp Desk</span>
              <span className="text-[11px] text-emerald-700">{BUSINESS_INFO.whatsappPrimary}</span>
            </div>
            <MessageCircle className="w-4 h-4 text-emerald-600" />
          </a>

          <a
            href={`tel:+91${BUSINESS_INFO.phone}`}
            className="flex items-center justify-center gap-2 w-full py-2 rounded-full bg-[#111318] text-white text-xs font-semibold"
          >
            <Phone className="w-3.5 h-3.5" />
            Call {BUSINESS_INFO.phone}
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="WhatsApp & Call Support"
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 text-white text-xs font-semibold shadow-xl hover:bg-emerald-700 transition-all cursor-pointer"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp • Send Inquiry</span>
      </button>
    </div>
  );
}
