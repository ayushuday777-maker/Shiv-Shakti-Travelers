import { useState } from 'react';
import { ArrowRight, ArrowLeftRight, Calendar, MapPin, Users, Compass } from 'lucide-react';
import { DESTINATIONS } from '../data/travelData';

export default function HeroSection({ onSearchRoute, onOpenBooking }) {
  const [fromMumbai, setFromMumbai] = useState(true);
  const [selectedCityId, setSelectedCityId] = useState('kedarnath');
  const [travelDate, setTravelDate] = useState('');
  const [travelers, setTravelers] = useState(4);

  const selectedCity = DESTINATIONS.find((d) => d.id === selectedCityId) || DESTINATIONS[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchRoute({
      destinationId: selectedCityId,
      fromMumbai,
      travelDate,
      travelers: Number(travelers) || 2,
    });
  };

  return (
    <section id="home" className="relative pt-3 pb-12 sm:pb-16 bg-[#faf9f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Hero */}
        <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden min-h-[500px] sm:min-h-[560px] flex items-center shadow-[0_24px_70px_rgba(17,19,24,0.14)]">
          <img
            src="/images/hero-kedarnath.jpg"
            alt="Sacred Himalayas and Kedarnath Sunrise — Shiv Shakti Travels Mumbai"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#faf9f6]/95 via-[#faf9f6]/75 to-transparent sm:via-[#faf9f6]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

          <div className="relative z-10 w-full max-w-2xl px-5 sm:px-12 lg:px-16 py-14 sm:py-18">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-black/10 text-[9.5px] sm:text-[11px] font-semibold tracking-[0.08em] sm:tracking-[0.14em] uppercase text-[#111318] shadow-sm max-w-full">
              <Compass className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>Mumbai • Sacred Bidirectional Yatra</span>
            </div>

            <h1 className="mt-5 font-editorial text-4xl sm:text-6xl lg:text-[62px] font-semibold tracking-tight text-[#111318] leading-[1.06]">
              Travel Sacred, <br />
              <em className="italic font-medium text-[#2b303c]">Live Better.</em>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#3b4252] max-w-lg leading-relaxed font-medium">
              Direct journeys between <strong>Mumbai</strong> and{' '}
              <strong>Mathura, Vrindavan, Ujjain, Haridwar, Badrinath &amp; Kedarnath</strong> —
              with AC &amp; Non-AC vehicles, hotels, and Veg / Non-Veg dining.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    destinationId: selectedCityId,
                    routeLabel: fromMumbai
                      ? `Mumbai → ${selectedCity.name}`
                      : `${selectedCity.name} → Mumbai`,
                    price: selectedCity.price,
                  })
                }
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#111318] text-white text-sm font-semibold hover:bg-[#272b36] transition-all shadow-lg cursor-pointer"
              >
                Send Inquiry
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#routes"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/90 backdrop-blur border border-black/10 text-[#111318] text-sm font-semibold hover:bg-white transition-all shadow-sm"
              >
                Explore Routes
              </a>
            </div>
          </div>
        </div>

        {/* Simple Quick Route & Package Bar */}
        <form
          onSubmit={handleSubmit}
          className="relative z-20 -mt-10 sm:-mt-12 mx-auto max-w-5xl bg-white rounded-3xl lg:rounded-full p-4 lg:p-2.5 shadow-[0_18px_50px_rgba(17,19,24,0.12)] border border-black/5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:items-center gap-3 lg:gap-2">
            <div className="sm:col-span-2 lg:flex-[1.5] min-w-0 flex items-center gap-2.5 px-3 py-2 rounded-2xl lg:rounded-full lg:border-r lg:border-black/10 hover:bg-[#faf9f6] transition-colors">
              <MapPin className="w-5 h-5 text-[#111318] shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6b7280]">
                    {fromMumbai ? 'From Mumbai To' : 'From City To Mumbai'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setFromMumbai(!fromMumbai)}
                    title="Swap direction (Vice Versa)"
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#f3f2ee] text-[10px] font-semibold text-[#111318] hover:bg-[#e5e4df] cursor-pointer"
                  >
                    <ArrowLeftRight className="w-2.5 h-2.5" />
                    Swap
                  </button>
                </div>
                <select
                  value={selectedCityId}
                  onChange={(e) => setSelectedCityId(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-[#111318] focus:outline-none cursor-pointer truncate"
                >
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {fromMumbai ? `Mumbai → ${d.name}` : `${d.name} → Mumbai`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="lg:flex-1 min-w-0 flex items-center gap-2.5 px-3 py-2 rounded-2xl lg:rounded-full lg:border-r lg:border-black/10 hover:bg-[#faf9f6] transition-colors">
              <Calendar className="w-5 h-5 text-[#111318] shrink-0" />
              <div className="flex-1 min-w-0">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6b7280]">
                  Departure Date
                </label>
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-[#111318] focus:outline-none"
                />
              </div>
            </div>

            <div className="lg:flex-[0.8] min-w-0 flex items-center gap-2.5 px-3 py-2 rounded-2xl lg:rounded-full hover:bg-[#faf9f6] transition-colors">
              <Users className="w-5 h-5 text-[#111318] shrink-0" />
              <div className="flex-1 min-w-0">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6b7280]">
                  Travelers
                </label>
                <select
                  value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value))}
                  className="w-full bg-transparent text-sm font-semibold text-[#111318] focus:outline-none cursor-pointer"
                >
                  {[1, 2, 4, 6, 8, 12, 17, 25].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Pilgrim' : 'Pilgrims'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="sm:col-span-2 lg:shrink-0 flex justify-end">
              <button
                type="submit"
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl lg:rounded-full bg-[#111318] text-white text-xs sm:text-sm font-semibold hover:bg-[#272b36] transition-all cursor-pointer whitespace-nowrap"
              >
                Customize Package
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
