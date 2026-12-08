<script setup>
import { ref, computed, watch } from 'vue';

const props = defineProps({
  destinations: {
    type: Array,
    required: true,
  },
  fleet: {
    type: Array,
    required: true,
  },
  climateOptions: {
    type: Array,
    required: true,
  },
  hotelOptions: {
    type: Array,
    required: true,
  },
  restaurantOptions: {
    type: Array,
    required: true,
  },
  initialDestId: {
    type: String,
    default: 'kedarnath',
  },
  initialTravelers: {
    type: Number,
    default: 4,
  },
});

const emit = defineEmits(['book-custom']);

const selectedDestId = ref(props.initialDestId || 'kedarnath');
const selectedFleetId = ref('suv');
const selectedClimateId = ref('ac');
const selectedHotelId = ref('deluxe');
const selectedRestaurantId = ref('fully-veg');
const tripMode = ref('round-trip');
const direction = ref('mumbai-to-dest');
const travelers = ref(props.initialTravelers || 4);

watch(
  () => props.initialDestId,
  (val) => {
    if (val) selectedDestId.value = val;
  }
);

watch(
  () => props.initialTravelers,
  (val) => {
    if (val && val > 0) travelers.value = val;
  }
);

const activeDest = computed(
  () => props.destinations.find((d) => d.id === selectedDestId.value) || props.destinations[0]
);

const activeFleet = computed(
  () => props.fleet.find((f) => f.id === selectedFleetId.value) || props.fleet[0]
);

const activeClimate = computed(
  () => props.climateOptions.find((c) => c.id === selectedClimateId.value) || props.climateOptions[0]
);

const activeHotel = computed(
  () => props.hotelOptions.find((h) => h.id === selectedHotelId.value) || props.hotelOptions[0]
);

const activeRestaurant = computed(
  () =>
    props.restaurantOptions.find((r) => r.id === selectedRestaurantId.value) ||
    props.restaurantOptions[0]
);

const routeTitle = computed(() => {
  if (tripMode.value === 'round-trip') {
    return `Mumbai ↔ ${activeDest.value.name} (Round Trip)`;
  }
  return direction.value === 'mumbai-to-dest'
    ? `Mumbai → ${activeDest.value.name} (One Way)`
    : `${activeDest.value.name} → Mumbai (One Way)`;
});

const estimate = computed(() => {
  const basePackage = activeDest.value.price;
  const fleetAdjusted = Math.round(
    basePackage * activeFleet.value.perKmMultiplier + activeFleet.value.baseFareOffset
  );
  const modeMultiplier = tripMode.value === 'round-trip' ? 1.75 : 1;
  const transportTotal = Math.round(fleetAdjusted * modeMultiplier * activeClimate.value.multiplier);

  const nights = activeDest.value.nightsCount || 3;
  const days = activeDest.value.daysCount || 4;
  const hotelTotal = activeHotel.value.pricePerGuestNight * travelers.value * nights;
  const restaurantTotal = activeRestaurant.value.pricePerGuestDay * travelers.value * days;

  const total = transportTotal + hotelTotal + restaurantTotal;

  return {
    transportTotal,
    hotelTotal,
    restaurantTotal,
    total,
    perPerson: Math.round(total / Math.max(1, travelers.value)),
    nights,
    days,
  };
});

const formatInr = (num) => `₹${Number(num).toLocaleString('en-IN')}`;

const submitCustomInquiry = () => {
  emit('book-custom', {
    destinationId: activeDest.value.id,
    routeLabel: routeTitle.value,
    vehicle: activeFleet.value.name,
    climate: activeClimate.value.name,
    hotel: activeHotel.value.name,
    restaurant: activeRestaurant.value.name,
    travelers: travelers.value,
    tripMode: tripMode.value,
    netTotal: estimate.value.total,
  });
};
</script>

<template>
  <section id="calculator" class="py-16 md:py-22 bg-[#faf9f6] border-t border-black/5">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Clean Step Header -->
      <div class="text-center max-w-2xl mx-auto mb-10">
        <span
          class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-black/10 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#4b5563]"
        >
          2. Customize Package &amp; Facilities • Vue Calculator
        </span>
        <h2 class="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-[#111318]">
          Build Your <em class="italic font-medium">Exact Yatra Package</em>
        </h2>
        <p class="mt-2 text-sm text-[#5c6370]">
          Select your route, vehicle (AC or Non-AC), hotel stay, and dining plan to view an
          instant estimate and send your inquiry.
        </p>
      </div>

      <!-- Systematic 2-Column Builder -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <!-- Left Controls Card -->
        <div
          class="lg:col-span-7 min-w-0 rounded-[28px] bg-white border border-black/8 p-6 sm:p-8 shadow-xs space-y-5"
        >
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold text-[#374151] mb-1.5">
                1. Route (Mumbai ↔ City)
              </label>
              <select
                v-model="selectedDestId"
                class="w-full rounded-xl bg-[#faf9f6] border border-black/10 px-3.5 py-2.5 text-sm font-medium text-[#111318] focus:outline-none focus:border-[#111318]"
              >
                <option v-for="dest in destinations" :key="dest.id" :value="dest.id">
                  {{ dest.routeTitle }} ({{ dest.duration }})
                </option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-semibold text-[#374151] mb-1.5">
                2. Trip Direction
              </label>
              <div class="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  @click="tripMode = 'round-trip'"
                  :class="[
                    'py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer',
                    tripMode === 'round-trip'
                      ? 'bg-[#111318] text-white border-[#111318]'
                      : 'bg-[#faf9f6] text-[#4b5563] border-black/10 hover:text-[#111318]',
                  ]"
                >
                  Round Trip
                </button>
                <button
                  type="button"
                  @click="tripMode = 'one-way'"
                  :class="[
                    'py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer',
                    tripMode === 'one-way'
                      ? 'bg-[#111318] text-white border-[#111318]'
                      : 'bg-[#faf9f6] text-[#4b5563] border-black/10 hover:text-[#111318]',
                  ]"
                >
                  One-Way
                </button>
              </div>
            </div>
          </div>

          <div v-if="tripMode === 'one-way'" class="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              @click="direction = 'mumbai-to-dest'"
              :class="[
                'py-2 px-3 rounded-xl text-xs font-semibold border cursor-pointer',
                direction === 'mumbai-to-dest'
                  ? 'bg-[#111318] text-white border-[#111318]'
                  : 'bg-[#faf9f6] border-black/10 text-[#4b5563]',
              ]"
            >
              Mumbai → {{ activeDest.name }}
            </button>
            <button
              type="button"
              @click="direction = 'dest-to-mumbai'"
              :class="[
                'py-2 px-3 rounded-xl text-xs font-semibold border cursor-pointer',
                direction === 'dest-to-mumbai'
                  ? 'bg-[#111318] text-white border-[#111318]'
                  : 'bg-[#faf9f6] border-black/10 text-[#4b5563]',
              ]"
            >
              {{ activeDest.name }} → Mumbai
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label class="block text-xs font-semibold text-[#374151] mb-1.5">
                3. Vehicle
              </label>
              <select
                v-model="selectedFleetId"
                class="w-full rounded-xl bg-[#faf9f6] border border-black/10 px-3 py-2.5 text-sm font-medium text-[#111318] focus:outline-none focus:border-[#111318]"
              >
                <option v-for="item in fleet" :key="item.id" :value="item.id">
                  {{ item.name }}
                </option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-semibold text-[#374151] mb-1.5">
                4. AC / Non-AC
              </label>
              <div class="grid grid-cols-2 gap-2">
                <button
                  v-for="climate in climateOptions"
                  :key="climate.id"
                  type="button"
                  @click="selectedClimateId = climate.id"
                  :class="[
                    'py-2.5 px-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer',
                    selectedClimateId === climate.id
                      ? 'bg-[#111318] text-white border-[#111318]'
                      : 'bg-[#faf9f6] text-[#4b5563] border-black/10 hover:text-[#111318]',
                  ]"
                >
                  {{ climate.shortLabel }}
                </button>
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-[#374151] mb-1.5">
                5. Travelers
              </label>
              <div
                class="flex items-center justify-between rounded-xl bg-[#faf9f6] border border-black/10 px-3 py-2"
              >
                <button
                  type="button"
                  @click="travelers = Math.max(1, travelers - 1)"
                  class="w-7 h-7 rounded-full bg-white border border-black/10 hover:bg-[#111318] hover:text-white text-sm font-semibold cursor-pointer transition-colors"
                >
                  -
                </button>
                <span class="text-sm font-semibold text-[#111318]">{{ travelers }} Guests</span>
                <button
                  type="button"
                  @click="travelers = Math.min(45, travelers + 1)"
                  class="w-7 h-7 rounded-full bg-white border border-black/10 hover:bg-[#111318] hover:text-white text-sm font-semibold cursor-pointer transition-colors"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label class="block text-xs font-semibold text-[#374151] mb-1.5">
                6. Hotel Facility
              </label>
              <select
                v-model="selectedHotelId"
                class="w-full rounded-xl bg-[#faf9f6] border border-black/10 px-3 py-2.5 text-xs sm:text-sm font-medium text-[#111318] focus:outline-none focus:border-[#111318]"
              >
                <option v-for="hotel in hotelOptions" :key="hotel.id" :value="hotel.id">
                  {{ hotel.name }} — {{ hotel.priceLabel }}
                </option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-semibold text-[#374151] mb-1.5">
                7. Restaurant &amp; Dining Plan
              </label>
              <select
                v-model="selectedRestaurantId"
                class="w-full rounded-xl bg-[#faf9f6] border border-black/10 px-3 py-2.5 text-xs sm:text-sm font-medium text-[#111318] focus:outline-none focus:border-[#111318]"
              >
                <option v-for="rest in restaurantOptions" :key="rest.id" :value="rest.id">
                  {{ rest.category }} — {{ rest.priceLabel }}
                </option>
              </select>
            </div>
          </div>
        </div>

        <!-- Right Live Summary Card -->
        <div
          class="lg:col-span-5 min-w-0 rounded-[28px] bg-[#0d1321] text-white p-6 sm:p-8 flex flex-col justify-between shadow-xl"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold uppercase tracking-wider text-white/60">
                Your Package Summary
              </span>
              <span class="px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-white">
                {{ activeClimate.shortLabel }} • {{ activeDest.duration }}
              </span>
            </div>

            <h3 class="mt-3 text-xl font-semibold text-white">{{ routeTitle }}</h3>
            <p class="mt-1 text-xs text-white/70">
              {{ activeFleet.name }} ({{ activeClimate.name }}) • {{ travelers }} Guests
            </p>

            <div class="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
              <div class="flex items-center justify-between gap-2">
                <span class="text-white/75">Transport ({{ activeClimate.shortLabel }})</span>
                <span class="font-semibold">{{ formatInr(estimate.transportTotal) }}</span>
              </div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-white/75 truncate">
                  Hotel: {{ activeHotel.name }} ({{ estimate.nights }}N)
                </span>
                <span class="font-semibold shrink-0">{{ formatInr(estimate.hotelTotal) }}</span>
              </div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-white/75 truncate">
                  Dining: {{ activeRestaurant.category }} ({{ estimate.days }}D)
                </span>
                <span class="font-semibold shrink-0">{{ formatInr(estimate.restaurantTotal) }}</span>
              </div>
            </div>

            <div class="mt-6 p-4 rounded-2xl bg-white/8 border border-white/10 flex items-baseline justify-between">
              <div>
                <span class="block text-[11px] uppercase tracking-wider text-white/60">
                  Total Estimated Package
                </span>
                <span class="text-3xl font-bold tracking-tight text-white">
                  {{ formatInr(estimate.total) }}
                </span>
              </div>
              <span class="text-xs text-white/75">~{{ formatInr(estimate.perPerson) }} / guest</span>
            </div>
          </div>

          <div class="mt-6 flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              @click="submitCustomInquiry"
              class="flex-1 py-3.5 px-5 rounded-full bg-white text-[#0d1321] text-sm font-semibold hover:bg-[#f3f2ee] transition-colors cursor-pointer"
            >
              Send Inquiry
            </button>
            <a
              href="tel:+917447556881"
              class="py-3.5 px-5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-semibold text-center hover:bg-white/15 transition-colors"
            >
              Call 7447556881
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
