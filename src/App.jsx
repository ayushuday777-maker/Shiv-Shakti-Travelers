import { useState, useMemo, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustStrip from './components/TrustStrip';
import FleetAndTeamSection from './components/FleetAndTeamSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import VueIsland from './components/VueIsland';
import ToursCarousel from './vue/ToursCarousel.vue';
import TripBuilderWidget from './vue/TripBuilderWidget.vue';
import {
  DESTINATIONS,
  FLEET_OPTIONS,
  CLIMATE_OPTIONS,
  HOTEL_OPTIONS,
  RESTAURANT_OPTIONS,
} from './data/travelData';

export default function App() {
  const [selectedDestId, setSelectedDestId] = useState('kedarnath');
  const [selectedTravelers, setSelectedTravelers] = useState(4);
  const [bookingModalState, setBookingModalState] = useState({
    isOpen: false,
    payload: null,
  });

  const openBooking = useCallback((payload = null) => {
    setBookingModalState({ isOpen: true, payload });
  }, []);

  const closeBooking = useCallback(() => {
    setBookingModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleHeroSearch = useCallback((searchPayload) => {
    setSelectedDestId(searchPayload.destinationId);
    setSelectedTravelers(searchPayload.travelers);
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const toursVueProps = useMemo(
    () => ({
      destinations: DESTINATIONS,
      selectedDestinationId: selectedDestId,
    }),
    [selectedDestId]
  );

  const toursVueEvents = useMemo(
    () => ({
      'select-tour': (tourPayload) => openBooking(tourPayload),
    }),
    [openBooking]
  );

  const builderVueProps = useMemo(
    () => ({
      destinations: DESTINATIONS,
      fleet: FLEET_OPTIONS,
      climateOptions: CLIMATE_OPTIONS,
      hotelOptions: HOTEL_OPTIONS,
      restaurantOptions: RESTAURANT_OPTIONS,
      initialDestId: selectedDestId,
      initialTravelers: selectedTravelers,
    }),
    [selectedDestId, selectedTravelers]
  );

  const builderVueEvents = useMemo(
    () => ({
      'book-custom': (customPayload) => openBooking(customPayload),
    }),
    [openBooking]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6] text-[#111318]">
      <Navbar onOpenBooking={openBooking} />

      <main className="flex-1">
        {/* Hero & Quick Jump */}
        <HeroSection onSearchRoute={handleHeroSearch} onOpenBooking={openBooking} />

        {/* Compact Value Strip */}
        <TrustStrip />

        {/* Step 1: Single Unified Sacred Routes Section (Vue 3 Carousel / All-6 Grid) */}
        <VueIsland component={ToursCarousel} props={toursVueProps} events={toursVueEvents} />

        {/* Step 2: Single Unified Package, AC/Non-AC, Hotel & Restaurant Builder (Vue 3) */}
        <VueIsland
          component={TripBuilderWidget}
          props={builderVueProps}
          events={builderVueEvents}
        />

        {/* Step 3: Clean Tabbed Fleet, Hotels/Restaurants & Mumbai Team Reference */}
        <FleetAndTeamSection onBookVehicle={openBooking} />

        {/* Step 4: Direct Mumbai Contact & Single Inquiry CTA */}
        <ContactSection onOpenBooking={openBooking} />
      </main>

      <Footer />

      <BookingModal
        isOpen={bookingModalState.isOpen}
        initialPayload={bookingModalState.payload}
        onClose={closeBooking}
      />

      <FloatingWhatsApp />
    </div>
  );
}
