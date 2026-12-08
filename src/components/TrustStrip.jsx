import { Wind, UtensilsCrossed, Headset, Route } from 'lucide-react';

export default function TrustStrip() {
  const items = [
    {
      icon: Wind,
      title: 'AC & Non-AC Fleet',
      subtitle: 'Budget & Luxury Travel Options',
    },
    {
      icon: UtensilsCrossed,
      title: 'Hotels & Dining',
      subtitle: 'Fully Veg, Non-Veg & Both Available',
    },
    {
      icon: Headset,
      title: '24/7 Live Support',
      subtitle: 'Call / WhatsApp 7447556881',
    },
    {
      icon: Route,
      title: 'And Vice Versa',
      subtitle: 'Mumbai ↔ Sacred Cities',
    },
  ];

  return (
    <section className="py-8 bg-[#faf9f6] border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y-0 lg:divide-x divide-black/10">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col items-center text-center px-3 py-2 group"
              >
                <div className="w-11 h-11 rounded-2xl bg-white border border-black/10 flex items-center justify-center text-[#111318] shadow-xs group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5 stroke-[1.75]" />
                </div>
                <h3 className="mt-3 text-sm sm:text-base font-semibold text-[#111318]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#6b7280]">{item.subtitle}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
