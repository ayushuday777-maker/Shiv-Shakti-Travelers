import { useState } from 'react';
import {
  Car,
  Check,
  Users,
  BedDouble,
  UtensilsCrossed,
  BookOpen,
} from 'lucide-react';
import {
  FLEET_OPTIONS,
  HOTEL_OPTIONS,
  RESTAURANT_OPTIONS,
  TEAM_MEMBERS,
  JOURNAL_ARTICLES,
} from '../data/travelData';

export default function FleetAndTeamSection({ onBookVehicle }) {
  const [activeTab, setActiveTab] = useState('facilities'); // 'facilities' | 'fleet' | 'team'
  const paidHotels = HOTEL_OPTIONS.filter((h) => h.pricePerGuestNight > 0);
  const diningPlans = RESTAURANT_OPTIONS.filter((r) => r.pricePerGuestDay > 0);

  return (
    <section id="facilities" className="py-16 md:py-22 bg-white border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Clean Tab Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f3f2ee] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4b5563]">
              3. Facilities, Fleet &amp; Team
            </span>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-[#111318]">
              Everything You Need for a Smooth Yatra
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-[#faf9f6] border border-black/8 w-fit">
            <button
              type="button"
              onClick={() => setActiveTab('facilities')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'facilities'
                  ? 'bg-[#111318] text-white shadow-xs'
                  : 'text-[#5c6370] hover:text-[#111318]'
              }`}
            >
              Hotels &amp; Restaurants
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('fleet')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'fleet'
                  ? 'bg-[#111318] text-white shadow-xs'
                  : 'text-[#5c6370] hover:text-[#111318]'
              }`}
            >
              Fleet (AC &amp; Non-AC)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('team')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'team'
                  ? 'bg-[#111318] text-white shadow-xs'
                  : 'text-[#5c6370] hover:text-[#111318]'
              }`}
            >
              Mumbai Team &amp; Tips
            </button>
          </div>
        </div>

        {/* Tab 1: Hotels & Restaurant Options */}
        {activeTab === 'facilities' && (
          <div className="space-y-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <BedDouble className="w-4 h-4 text-[#111318]" />
                <h3 className="text-lg font-semibold text-[#111318]">
                  Hotel Accommodation Facilities (AC &amp; Non-AC Rooms)
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {paidHotels.map((hotel) => (
                  <div
                    key={hotel.id}
                    className="rounded-[24px] bg-[#faf9f6] border border-black/8 p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-white border border-black/10 text-[11px] font-semibold text-[#111318]">
                          {hotel.tag}
                        </span>
                        <span className="text-sm font-bold text-[#111318]">{hotel.priceLabel}</span>
                      </div>
                      <h4 className="mt-3 text-lg font-semibold text-[#111318]">{hotel.name}</h4>
                      <ul className="mt-4 space-y-2">
                        {hotel.amenities.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-[#4b5563]">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onBookVehicle({
                          routeLabel: 'Mumbai ↔ Sacred Cities',
                          hotel: hotel.name,
                        })
                      }
                      className="mt-5 w-full py-2.5 rounded-full bg-[#111318] text-white text-xs font-semibold hover:bg-[#272b36] transition-colors cursor-pointer"
                    >
                      Send Inquiry
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <UtensilsCrossed className="w-4 h-4 text-[#111318]" />
                <h3 className="text-lg font-semibold text-[#111318]">
                  Restaurant Facilities (Fully Veg • Fully Non-Veg • Both Available)
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {diningPlans.map((rest) => (
                  <div
                    key={rest.id}
                    className="rounded-[24px] bg-[#faf9f6] border border-black/8 p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-semibold ${rest.badgeColor}`}
                        >
                          {rest.category}
                        </span>
                        <span className="text-sm font-bold text-[#111318]">{rest.priceLabel}</span>
                      </div>
                      <h4 className="mt-3 text-lg font-semibold text-[#111318]">{rest.name}</h4>
                      <ul className="mt-4 space-y-2">
                        {rest.amenities.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-[#4b5563]">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onBookVehicle({
                          routeLabel: 'Mumbai ↔ Sacred Cities',
                          restaurant: rest.name,
                        })
                      }
                      className="mt-5 w-full py-2.5 rounded-full bg-[#111318] text-white text-xs font-semibold hover:bg-[#272b36] transition-colors cursor-pointer"
                    >
                      Send Inquiry
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: AC & Non-AC Fleet */}
        {activeTab === 'fleet' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 rounded-[28px] overflow-hidden relative min-h-[300px] shadow-md">
              <img
                src="/images/fleet-offer.jpg"
                alt="Shiv Shakti Travels AC and Non-AC Fleet"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute bottom-6 inset-x-6 text-white">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-[11px] font-semibold uppercase tracking-wider">
                  <Car className="w-3.5 h-3.5" /> AC &amp; Non-AC Available
                </span>
                <h3 className="mt-2.5 text-2xl font-semibold">Clean, GPS-Tracked Vehicles</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-white/80">
                  Both AC and economical Non-AC options across sedans, SUVs, Tempo Travellers, and
                  group coaches.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FLEET_OPTIONS.map((veh) => (
                <div
                  key={veh.id}
                  className="rounded-[24px] bg-[#faf9f6] border border-black/8 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-semibold text-[#111318]">{veh.name}</h3>
                        <p className="text-xs text-[#6b7280]">{veh.models}</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-white border border-black/10 text-[11px] font-semibold text-[#111318]">
                        {veh.capacity}
                      </span>
                    </div>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200 text-[10px] font-semibold">
                        AC Available
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-[10px] font-semibold">
                        Non-AC Available
                      </span>
                    </div>

                    <ul className="mt-3.5 space-y-1.5">
                      {veh.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-xs text-[#374151]">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onBookVehicle({
                        routeLabel: `Mumbai ↔ Sacred Cities (${veh.name})`,
                        vehicle: veh.name,
                      })
                    }
                    className="mt-4 w-full py-2.5 rounded-full bg-[#111318] text-white text-xs font-semibold hover:bg-[#272b36] transition-colors cursor-pointer"
                  >
                    Send Inquiry
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Mumbai Team & Travel Tips */}
        {activeTab === 'team' && (
          <div className="space-y-8">
            <div className="rounded-[28px] bg-[#faf9f6] border border-black/8 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-[20px] overflow-hidden shadow-md aspect-[4/3] relative">
                  <img
                    src="/images/team-shivshakti.jpg"
                    alt="Shiv Shakti Travels Mumbai Team"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-xl bg-white/90 backdrop-blur flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#111318]">Mumbai Operations Desk</span>
                    <span className="text-emerald-700 font-semibold">24×7 Support</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4b5563]">
                  <Users className="w-4 h-4" /> Dedicated Yatra Coordinators
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {TEAM_MEMBERS.map((member) => (
                    <div
                      key={member.name}
                      className="rounded-2xl bg-white p-4 border border-black/6"
                    >
                      <h3 className="text-sm font-semibold text-[#111318]">{member.name}</h3>
                      <p className="text-[11px] font-medium text-amber-700">{member.role}</p>
                      <p className="mt-1 text-[11px] font-semibold text-[#4b5563]">
                        {member.experience}
                      </p>
                      <p className="mt-1.5 text-xs text-[#6b7280] leading-relaxed">{member.bio}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {JOURNAL_ARTICLES.map((art) => (
                <div
                  key={art.id}
                  className="rounded-2xl bg-[#faf9f6] border border-black/8 p-5 space-y-2"
                >
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-700">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{art.category}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-[#111318]">{art.title}</h4>
                  <p className="text-xs text-[#5c6370] leading-relaxed">{art.excerpt}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
