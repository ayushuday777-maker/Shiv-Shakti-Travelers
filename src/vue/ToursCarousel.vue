<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  destinations: {
    type: Array,
    required: true,
  },
  selectedDestinationId: {
    type: String,
    default: 'kedarnath',
  },
});

const emit = defineEmits(['select-tour']);

const direction = ref('from-mumbai'); // 'from-mumbai' | 'to-mumbai'
const viewMode = ref('carousel'); // 'carousel' | 'grid'
const activeIndex = ref(0);

const idx = props.destinations.findIndex((d) => d.id === props.selectedDestinationId);
if (idx >= 0) activeIndex.value = idx;

const total = computed(() => props.destinations.length);

const nextSlide = () => {
  activeIndex.value = (activeIndex.value + 1) % total.value;
};

const prevSlide = () => {
  activeIndex.value = (activeIndex.value - 1 + total.value) % total.value;
};

const formatInr = (val) => `₹${Number(val).toLocaleString('en-IN')}`;

const getRelativeOffset = (i) => {
  let diff = i - activeIndex.value;
  const len = total.value;
  if (diff > len / 2) diff -= len;
  if (diff < -len / 2) diff += len;
  return diff;
};

const cardStyle = (i) => {
  const offset = getRelativeOffset(i);
  const absOffset = Math.abs(offset);

  if (absOffset > 2) {
    return {
      opacity: 0,
      pointerEvents: 'none',
      transform: `translateX(${offset * 120}px) scale(0.7)`,
      zIndex: 0,
    };
  }

  const translateX = offset * 215;
  const scale = offset === 0 ? 1 : absOffset === 1 ? 0.87 : 0.76;
  const opacity = offset === 0 ? 1 : absOffset === 1 ? 0.92 : 0.65;
  const zIndex = 30 - absOffset * 10;

  return {
    transform: `translateX(${translateX}px) scale(${scale})`,
    opacity,
    zIndex,
  };
};

const getDisplayTitle = (dest) =>
  direction.value === 'from-mumbai'
    ? `Mumbai → ${dest.name}`
    : `${dest.name} → Mumbai`;

const handleCardClick = (dest, i) => {
  if (i !== activeIndex.value) {
    activeIndex.value = i;
    return;
  }
  inquireActive(dest);
};

const inquireActive = (dest) => {
  emit('select-tour', {
    destinationId: dest.id,
    routeLabel: getDisplayTitle(dest),
    direction: direction.value,
    price: dest.price,
    duration: dest.duration,
  });
};
</script>

<template>
  <section id="routes" class="py-16 md:py-22 bg-white overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Single Unified Routes & Tours Header -->
      <div class="text-center max-w-2xl mx-auto">
        <span
          class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f3f2ee] text-[11px] font-semibold tracking-[0.16em] uppercase text-[#4b5563]"
        >
          1. Choose Your Sacred Route
        </span>

        <h2 class="mt-4 text-3xl sm:text-5xl font-semibold tracking-tight text-[#111318] leading-[1.12]">
          Mumbai ↔ <em class="italic font-medium text-[#2f3542]">All 6 Sacred Cities</em>
        </h2>

        <p class="mt-3 text-sm sm:text-base text-[#5c6370]">
          Travel from Mumbai to Mathura, Vrindavan, Ujjain, Haridwar, Badrinath, or Kedarnath — and
          vice versa — with AC &amp; Non-AC options.
        </p>

        <!-- Clean Direction + View Switcher -->
        <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
          <div class="inline-flex flex-wrap justify-center gap-1 p-1 rounded-3xl sm:rounded-full bg-[#f3f2ee] border border-black/5">
            <button
              type="button"
              @click="direction = 'from-mumbai'"
              :class="[
                'px-3.5 sm:px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer',
                direction === 'from-mumbai'
                  ? 'bg-[#111318] text-white shadow-sm'
                  : 'text-[#5c6370] hover:text-[#111318]',
              ]"
            >
              Mumbai → Cities
            </button>
            <button
              type="button"
              @click="direction = 'to-mumbai'"
              :class="[
                'px-3.5 sm:px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer',
                direction === 'to-mumbai'
                  ? 'bg-[#111318] text-white shadow-sm'
                  : 'text-[#5c6370] hover:text-[#111318]',
              ]"
            >
              Cities → Mumbai (Vice Versa)
            </button>
          </div>

          <div class="hidden md:inline-flex p-1 rounded-full bg-[#f3f2ee] border border-black/5">
            <button
              type="button"
              @click="viewMode = 'carousel'"
              :class="[
                'px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer',
                viewMode === 'carousel'
                  ? 'bg-white text-[#111318] shadow-xs'
                  : 'text-[#5c6370] hover:text-[#111318]',
              ]"
            >
              Carousel
            </button>
            <button
              type="button"
              @click="viewMode = 'grid'"
              :class="[
                'px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer',
                viewMode === 'grid'
                  ? 'bg-white text-[#111318] shadow-xs'
                  : 'text-[#5c6370] hover:text-[#111318]',
              ]"
            >
              All 6 Grid
            </button>
          </div>
        </div>
      </div>

      <!-- Mode A: Desktop Coverflow Carousel -->
      <div v-if="viewMode === 'carousel'">
        <div class="hidden md:flex relative h-[480px] items-center justify-center mt-10 select-none">
          <div
            v-for="(dest, idx) in destinations"
            :key="dest.id"
            @click="handleCardClick(dest, idx)"
            :style="cardStyle(idx)"
            class="absolute w-[310px] h-[435px] rounded-[28px] overflow-hidden shadow-[0_22px_50px_rgba(17,19,24,0.16)] transition-all duration-500 ease-out cursor-pointer bg-[#111318] group"
          >
            <img
              :src="dest.image"
              :alt="dest.name"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15"></div>

            <div class="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
              <span class="px-3 py-1 rounded-full bg-white/90 backdrop-blur text-[11px] font-semibold text-[#111318]">
                {{ dest.badge }}
              </span>
              <span class="px-3 py-1 rounded-full bg-[#111318]/85 backdrop-blur text-[11px] font-semibold text-white border border-white/15">
                AC / Non-AC
              </span>
            </div>

            <div class="absolute bottom-0 inset-x-0 p-5 text-white">
              <div class="flex items-baseline justify-between gap-2">
                <h3 class="text-xl font-semibold tracking-tight leading-snug">
                  {{ getDisplayTitle(dest) }}
                </h3>
                <div class="text-right shrink-0">
                  <span class="block text-[10px] uppercase tracking-wider text-white/70">From</span>
                  <span class="text-base font-bold text-white">{{ formatInr(dest.price) }}</span>
                </div>
              </div>

              <p class="mt-2 text-xs text-white/80 line-clamp-2 leading-relaxed">
                {{ dest.summary }}
              </p>

              <div class="mt-3 flex items-center gap-2 text-[11px] text-white/90">
                <span class="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm">{{ dest.duration }}</span>
                <span class="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm">{{ dest.distanceKm }}</span>
              </div>

              <button
                type="button"
                @click.stop="inquireActive(dest)"
                class="mt-4 w-full py-2.5 rounded-full bg-white text-[#111318] text-xs font-semibold hover:bg-[#f3f2ee] transition-colors cursor-pointer"
              >
                Send Inquiry
              </button>
            </div>
          </div>
        </div>

        <!-- Carousel Controls (Desktop) -->
        <div class="hidden md:flex mt-4 items-center justify-center gap-5">
          <button
            type="button"
            @click="prevSlide"
            aria-label="Previous tour"
            class="w-10 h-10 rounded-full border border-black/15 flex items-center justify-center text-[#111318] hover:bg-[#111318] hover:text-white transition-colors cursor-pointer"
          >
            ←
          </button>
          <button
            type="button"
            @click="viewMode = 'grid'"
            class="px-5 py-2 rounded-full text-xs font-semibold text-[#111318] hover:bg-[#f3f2ee] transition-colors cursor-pointer"
          >
            See All 6 Routes Together →
          </button>
          <button
            type="button"
            @click="nextSlide"
            aria-label="Next tour"
            class="w-10 h-10 rounded-full border border-black/15 flex items-center justify-center text-[#111318] hover:bg-[#111318] hover:text-white transition-colors cursor-pointer"
          >
            →
          </button>
        </div>

        <!-- Mobile Snap Carousel -->
        <div class="md:hidden mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
          <div
            v-for="dest in destinations"
            :key="dest.id"
            class="snap-center shrink-0 w-[82vw] max-w-[320px] h-[400px] rounded-[24px] overflow-hidden relative shadow-lg bg-[#111318]"
          >
            <img :src="dest.image" :alt="dest.name" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15"></div>

            <div class="absolute top-4 left-4 right-4 flex items-center justify-between">
              <span class="px-3 py-1 rounded-full bg-white/90 text-[11px] font-semibold text-[#111318]">
                {{ dest.badge }}
              </span>
              <span class="px-3 py-1 rounded-full bg-[#111318]/85 text-[11px] font-semibold text-white">
                AC / Non-AC
              </span>
            </div>

            <div class="absolute bottom-0 inset-x-0 p-5 text-white">
              <div class="flex items-baseline justify-between gap-2">
                <h3 class="text-lg font-semibold">{{ getDisplayTitle(dest) }}</h3>
                <div class="text-right">
                  <span class="block text-[10px] text-white/70">From</span>
                  <span class="text-sm font-bold">{{ formatInr(dest.price) }}</span>
                </div>
              </div>
              <p class="mt-1.5 text-xs text-white/80 line-clamp-2">{{ dest.summary }}</p>
              <div class="mt-2.5 flex items-center gap-2 text-[11px]">
                <span class="px-2.5 py-1 rounded-full bg-white/15">{{ dest.duration }}</span>
                <span class="px-2.5 py-1 rounded-full bg-white/15">{{ dest.distanceKm }}</span>
              </div>
              <button
                type="button"
                @click="inquireActive(dest)"
                class="mt-3.5 w-full py-2.5 rounded-full bg-white text-[#111318] text-xs font-semibold cursor-pointer"
              >
                Send Inquiry
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Mode B: All 6 Routes Clean Grid -->
      <div v-else class="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="dest in destinations"
          :key="dest.id"
          class="rounded-[24px] bg-[#faf9f6] border border-black/8 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
        >
          <div class="relative h-48 overflow-hidden">
            <img :src="dest.image" :alt="dest.name" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"></div>
            <div class="absolute top-3 left-3 right-3 flex items-center justify-between">
              <span class="px-3 py-1 rounded-full bg-white/90 text-[11px] font-semibold text-[#111318]">
                {{ dest.region }}
              </span>
              <span class="px-3 py-1 rounded-full bg-[#111318] text-white text-[11px] font-semibold">
                AC / Non-AC
              </span>
            </div>
            <div class="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
              <div>
                <h3 class="text-lg font-semibold">{{ getDisplayTitle(dest) }}</h3>
                <p class="text-xs text-white/80">{{ dest.duration }} • {{ dest.distanceKm }}</p>
              </div>
              <div class="text-right">
                <span class="block text-[10px] text-white/75">From</span>
                <span class="text-base font-bold">{{ formatInr(dest.price) }}</span>
              </div>
            </div>
          </div>
          <div class="p-5 flex-1 flex flex-col justify-between">
            <p class="text-xs text-[#5c6370] leading-relaxed">{{ dest.summary }}</p>
            <button
              type="button"
              @click="inquireActive(dest)"
              class="mt-4 w-full py-2.5 rounded-full bg-[#111318] text-white text-xs font-semibold hover:bg-[#272b36] transition-colors cursor-pointer"
            >
              Send Inquiry
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
