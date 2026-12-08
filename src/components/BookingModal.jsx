import { useState, useEffect } from 'react';
import { X, MessageCircle, Phone, Mail, CheckCircle2, Send } from 'lucide-react';
import {
  BUSINESS_INFO,
  DESTINATIONS,
  FLEET_OPTIONS,
  CLIMATE_OPTIONS,
  HOTEL_OPTIONS,
  RESTAURANT_OPTIONS,
} from '../data/travelData';

export default function BookingModal({ isOpen, initialPayload, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [routeLabel, setRouteLabel] = useState('Mumbai ↔ Kedarnath');
  const [vehicle, setVehicle] = useState('Premium Family SUV');
  const [climate, setClimate] = useState('AC Facility');
  const [hotel, setHotel] = useState('Deluxe 3-Star Pilgrimage Hotel');
  const [restaurant, setRestaurant] = useState('Fully Veg Restaurant Plan');
  const [travelDate, setTravelDate] = useState('');
  const [travelers, setTravelers] = useState(4);
  const [confirmedRef, setConfirmedRef] = useState('');

  useEffect(() => {
    if (!initialPayload) return;
    if (initialPayload.routeLabel) setRouteLabel(initialPayload.routeLabel);
    if (initialPayload.vehicle) setVehicle(initialPayload.vehicle);
    if (initialPayload.climate) setClimate(initialPayload.climate);
    if (initialPayload.hotel) setHotel(initialPayload.hotel);
    if (initialPayload.restaurant) setRestaurant(initialPayload.restaurant);
    if (initialPayload.travelers) setTravelers(initialPayload.travelers);
    if (initialPayload.travelDate) setTravelDate(initialPayload.travelDate);
    setConfirmedRef('');
  }, [initialPayload, isOpen]);

  if (!isOpen) return null;

  const selectedHotelObj = HOTEL_OPTIONS.find((h) => h.name === hotel) || HOTEL_OPTIONS[2];
  const selectedRestObj =
    RESTAURANT_OPTIONS.find((r) => r.name === restaurant) || RESTAURANT_OPTIONS[1];
  const formatInr = (n) => (n ? `₹${Number(n).toLocaleString('en-IN')}` : null);
  const estimatedFare = formatInr(initialPayload?.netTotal || initialPayload?.price);

  const buildMessage = () =>
    `Namaste Shiv Shakti Travels!%0A` +
    `Name: ${encodeURIComponent(name || 'Pilgrim Guest')}%0A` +
    `Phone: ${encodeURIComponent(phone || 'Not shared')}%0A` +
    `Route: ${encodeURIComponent(routeLabel)}%0A` +
    `Vehicle: ${encodeURIComponent(vehicle)} (${encodeURIComponent(climate)})%0A` +
    `Hotel Facility: ${encodeURIComponent(selectedHotelObj.name)} (${encodeURIComponent(
      selectedHotelObj.priceLabel
    )})%0A` +
    `Restaurant / Meals: ${encodeURIComponent(selectedRestObj.name)} (${encodeURIComponent(
      selectedRestObj.priceLabel
    )})%0A` +
    `Travelers: ${encodeURIComponent(String(travelers))}%0A` +
    `Preferred Date: ${encodeURIComponent(travelDate || 'Flexible')}%0A` +
    `${estimatedFare ? `Estimated Package: ${encodeURIComponent(estimatedFare)}%0A` : ''}` +
    `Please share availability and final itinerary.`;

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomCode = `SST-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedRef(randomCode);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-[28px] max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-black/10">
        <div className="px-6 py-5 border-b border-black/8 flex items-center justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6b7280]">
              <Send className="w-3.5 h-3.5 text-[#111318]" />
              Tour &amp; Package Inquiry
            </span>
            <h3 className="font-editorial text-2xl font-semibold text-[#111318]">Send Inquiry</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry modal"
            className="w-9 h-9 rounded-full bg-[#f3f2ee] text-[#111318] flex items-center justify-center hover:bg-[#e5e4df] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {confirmedRef ? (
            <div className="text-center py-4 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <div>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                  Inquiry Ref #{confirmedRef}
                </span>
                <h4 className="mt-3 text-xl font-semibold text-[#111318]">
                  Inquiry Ready to Dispatch!
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-[#5c6370]">
                  Tap below to send your customized inquiry ({routeLabel} • {climate} •{' '}
                  {selectedHotelObj.name} • {selectedRestObj.category}) directly to Shiv Shakti
                  Travels on WhatsApp.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/91${BUSINESS_INFO.whatsappPrimary}?text=${buildMessage()}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 px-4 rounded-full bg-emerald-600 text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-emerald-700"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Inquiry on WhatsApp ({BUSINESS_INFO.whatsappPrimary})
                </a>
              </div>

              <div className="pt-2 flex items-center justify-center gap-4 text-xs text-[#5c6370]">
                <a
                  href={`tel:+91${BUSINESS_INFO.phone}`}
                  className="inline-flex items-center gap-1 hover:text-[#111318]"
                >
                  <Phone className="w-3.5 h-3.5" /> Call {BUSINESS_INFO.phone}
                </a>
                <a
                  href={`mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
                    `Yatra Inquiry ${confirmedRef}: ${routeLabel}`
                  )}`}
                  className="inline-flex items-center gap-1 hover:text-[#111318]"
                >
                  <Mail className="w-3.5 h-3.5" /> Email Desk
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {estimatedFare && (
                <div className="p-3.5 rounded-2xl bg-[#faf9f6] border border-black/8 flex items-center justify-between">
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#6b7280]">
                      Selected Route Estimate
                    </span>
                    <span className="text-sm font-semibold text-[#111318]">{routeLabel}</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[11px] font-semibold text-[#6b7280]">
                      Est. Fare
                    </span>
                    <span className="text-lg font-bold text-[#111318]">{estimatedFare}</span>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#374151] mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter full name"
                  className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#111318]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1">
                    Mobile / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit number"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#111318]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1">
                    Travel Date
                  </label>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#111318]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#374151] mb-1">Route</label>
                <select
                  value={routeLabel}
                  onChange={(e) => setRouteLabel(e.target.value)}
                  className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#111318]"
                >
                  <option value={routeLabel}>{routeLabel}</option>
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.routeTitle}>
                      {d.routeTitle}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#374151] mb-1">
                    Vehicle
                  </label>
                  <select
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#111318]"
                  >
                    {FLEET_OPTIONS.map((v) => (
                      <option key={v.id} value={v.name}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1">
                    AC / Non-AC
                  </label>
                  <select
                    value={climate}
                    onChange={(e) => setClimate(e.target.value)}
                    className="w-full rounded-xl border border-black/15 px-3 py-2.5 text-sm focus:outline-none focus:border-[#111318]"
                  >
                    {CLIMATE_OPTIONS.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.shortLabel}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1">
                    Hotel Facility
                  </label>
                  <select
                    value={hotel}
                    onChange={(e) => setHotel(e.target.value)}
                    className="w-full rounded-xl border border-black/15 px-3 py-2.5 text-xs focus:outline-none focus:border-[#111318]"
                  >
                    {HOTEL_OPTIONS.map((h) => (
                      <option key={h.id} value={h.name}>
                        {h.name} ({h.priceLabel})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1">
                    Restaurant Facility
                  </label>
                  <select
                    value={restaurant}
                    onChange={(e) => setRestaurant(e.target.value)}
                    className="w-full rounded-xl border border-black/15 px-3 py-2.5 text-xs focus:outline-none focus:border-[#111318]"
                  >
                    {RESTAURANT_OPTIONS.map((r) => (
                      <option key={r.id} value={r.name}>
                        {r.category} ({r.priceLabel})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#374151] mb-1">
                  Pilgrims
                </label>
                <input
                  type="number"
                  min={1}
                  max={45}
                  value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value) || 1)}
                  className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#111318]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#111318] text-white text-sm font-semibold hover:bg-[#272b36] transition-colors cursor-pointer"
              >
                Send Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
