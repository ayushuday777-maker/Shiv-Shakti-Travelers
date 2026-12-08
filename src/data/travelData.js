export const BUSINESS_INFO = {
  name: 'Shiv Shakti Travels',
  tagline: 'Sacred Journeys, Crafted with Care',
  location: 'Mumbai, Maharashtra',
  address: 'Shop No. 14, Shiv Shakti Hub, Near Western Express Highway, Andheri East, Mumbai — 400069',
  phone: '7447556881',
  phoneDisplay: '+91 74475 56881',
  email: 'ayushupa888@gmail.com',
  whatsappPrimary: '7447556881',
  whatsappPrimaryDisplay: '+91 74475 56881',
  hours: 'Open 24×7 for Inquiries & Yatra Support',
};

export const DESTINATIONS = [
  {
    id: 'kedarnath',
    name: 'Kedarnath',
    region: 'Uttarakhand • Jyotirlinga',
    routeTitle: 'Mumbai ↔ Kedarnath',
    duration: '6 Days / 5 Nights',
    daysCount: 6,
    nightsCount: 5,
    distanceKm: '1,840 km',
    price: 22800,
    image: '/images/dest-kedarnath.jpg',
    badge: 'Most Popular',
    summary:
      'Traverse from Mumbai to the sacred Garhwal Himalayas for Kedarnath Jyotirlinga darshan with experienced hill chauffeurs, Sonprayag transfers, and return journey support.',
    highlights: [
      'Kedarnath Jyotirlinga Temple Darshan',
      'Guptkashi & Sonprayag Shuttle Support',
      'AC & Non-AC Vehicle Options Available',
      'Hotel Stays & Veg / Non-Veg Meal Plans',
    ],
  },
  {
    id: 'badrinath',
    name: 'Badrinath',
    region: 'Uttarakhand • Char Dham',
    routeTitle: 'Mumbai ↔ Badrinath',
    duration: '6 Days / 5 Nights',
    daysCount: 6,
    nightsCount: 5,
    distanceKm: '1,890 km',
    price: 23600,
    image: '/images/dest-badrinath.jpg',
    badge: 'Himalayan Circuit',
    summary:
      'Serene pilgrimage between Mumbai and Badrinath Dham nestled below Neelkanth Peak, including Mana Village, Tapt Kund, and Joshimath halts.',
    highlights: [
      'Shri Badrinath Temple & Tapt Kund',
      'Mana — India’s First Himalayan Village',
      'AC & Non-AC Bidirectional Mumbai Transfers',
      'Dharmashala, Deluxe & Resort Stay Options',
    ],
  },
  {
    id: 'haridwar',
    name: 'Haridwar',
    region: 'Uttarakhand • Ganga Gateway',
    routeTitle: 'Mumbai ↔ Haridwar',
    duration: '4 Days / 3 Nights',
    daysCount: 4,
    nightsCount: 3,
    distanceKm: '1,620 km',
    price: 16800,
    image: '/images/dest-haridwar.jpg',
    badge: 'Ganga Aarti',
    summary:
      'Witness the mesmerizing evening Ganga Aarti at Har Ki Pauri and visit Mansa Devi & Chandi Devi with flexible one-way or round-trip service to Mumbai.',
    highlights: [
      'Evening Ganga Aarti at Har Ki Pauri',
      'Mansa Devi & Chandi Devi Ropeway Access',
      'Optional Rishikesh Ram Jhula Extension',
      'Direct Mumbai ↔ Haridwar Family Packages',
    ],
  },
  {
    id: 'ujjain',
    name: 'Ujjain',
    region: 'Madhya Pradesh • Mahakaleshwar',
    routeTitle: 'Mumbai ↔ Ujjain',
    duration: '3 Days / 2 Nights',
    daysCount: 3,
    nightsCount: 2,
    distanceKm: '655 km',
    price: 11600,
    image: '/images/dest-ujjain.jpg',
    badge: 'Weekend Yatra',
    summary:
      'Overnight road & coach journeys from Mumbai to Mahakaleshwar Jyotirlinga, Mahakal Lok Corridor, and Shipra River Ram Ghat — and vice versa.',
    highlights: [
      'Shri Mahakaleshwar Jyotirlinga Darshan',
      'Mahakal Lok Corridor Evening Walk',
      'AC & Non-AC Overnight Express Options',
      'Fastest Overnight Mumbai ↔ Ujjain Route',
    ],
  },
  {
    id: 'vrindavan',
    name: 'Vrindavan',
    region: 'Uttar Pradesh • Braj Bhoomi',
    routeTitle: 'Mumbai ↔ Vrindavan',
    duration: '4 Days / 3 Nights',
    daysCount: 4,
    nightsCount: 3,
    distanceKm: '1,390 km',
    price: 15600,
    image: '/images/dest-mathura-vrindavan.jpg',
    badge: 'Devotional Favorite',
    summary:
      'Immerse yourself in Banke Bihari Temple, illuminated Prem Mandir, and ISKCON Vrindavan with seamless Mumbai ↔ Vrindavan bidirectional packages.',
    highlights: [
      'Banke Bihari & Radha Vallabh Darshan',
      'Illuminated Prem Mandir Evening Visit',
      'Nidhivan & Yamuna Keshi Ghat Aarti',
      'Combined Mathura–Vrindavan Local Cab',
    ],
  },
  {
    id: 'mathura',
    name: 'Mathura',
    region: 'Uttar Pradesh • Krishna Janmabhoomi',
    routeTitle: 'Mumbai ↔ Mathura',
    duration: '4 Days / 3 Nights',
    daysCount: 4,
    nightsCount: 3,
    distanceKm: '1,375 km',
    price: 15200,
    image: '/images/dest-mathura-vrindavan.jpg',
    badge: 'Braj Circuit',
    summary:
      'Direct sacred travel between Mumbai and Shri Krishna Janmabhoomi Mathura, Dwarkadhish Temple, Vishram Ghat, and Govardhan Parikrama.',
    highlights: [
      'Shri Krishna Janmabhoomi Temple Complex',
      'Vishram Ghat Evening Yamuna Aarti',
      'Dwarkadhish & Govardhan Hill Circuit',
      'Return & One-Way Mumbai Drops Available',
    ],
  },
];

export const CLIMATE_OPTIONS = [
  {
    id: 'ac',
    name: 'AC Facility',
    shortLabel: 'AC',
    multiplier: 1.0,
    badge: 'Climate Controlled',
    description: 'Chilled dual-zone air-conditioned travel for highways and plains.',
  },
  {
    id: 'non-ac',
    name: 'Non-AC Facility',
    shortLabel: 'Non-AC',
    multiplier: 0.85,
    badge: 'Economical • 15% Lower Fare',
    description: 'Natural fresh-air ventilation, ideal for budget trips and cool mountain routes.',
  },
];

export const FLEET_OPTIONS = [
  {
    id: 'sedan',
    name: 'Executive Sedan',
    models: 'Dzire / Aura / Etios',
    capacity: 'Up to 4 Guests',
    perKmMultiplier: 1.0,
    baseFareOffset: 0,
    features: [
      'AC & Non-AC Variants',
      'GPS Tracked & Verified',
      'Luggage Carrier',
      'Senior-Friendly Ride',
    ],
  },
  {
    id: 'suv',
    name: 'Premium Family SUV',
    models: 'Innova Crysta / Hycross / Ertiga',
    capacity: 'Up to 6–7 Guests',
    perKmMultiplier: 1.32,
    baseFareOffset: 2500,
    features: [
      'AC & Non-AC Options',
      'Hill-Terrain Power',
      'Extra Boot Space',
      '24×7 Highway Support',
    ],
  },
  {
    id: 'tempo',
    name: 'Luxury Tempo Traveller',
    models: '12 to 17 Seater Pushback',
    capacity: 'Up to 17 Guests',
    perKmMultiplier: 1.78,
    baseFareOffset: 5500,
    features: [
      'AC & Non-AC Coaches',
      'Reclining Maharaja Seats',
      'Music & Charging Ports',
      'Group Yatra Ideal',
    ],
  },
  {
    id: 'coach',
    name: 'Sleeper / Executive Coach',
    models: '27 to 45 Seater BharatBenz',
    capacity: 'Group & Ashram Yatras',
    perKmMultiplier: 2.35,
    baseFareOffset: 9000,
    features: [
      'AC & Non-AC Seater/Sleeper',
      'Full Air Suspension',
      'Dedicated Tour Marshal',
      'Lowest Per-Head Cost',
    ],
  },
];

export const HOTEL_OPTIONS = [
  {
    id: 'none',
    name: 'Transport Only (No Hotel)',
    pricePerGuestNight: 0,
    priceLabel: '₹0 (Vehicle Only)',
    tag: 'Flexible',
    amenities: ['Point-to-point transport only', 'Drop at your preferred stay'],
  },
  {
    id: 'dharmashala',
    name: 'Standard Dharmashala / Guest House',
    pricePerGuestNight: 950,
    priceLabel: '₹950 / guest / night',
    tag: 'Budget Stay',
    amenities: [
      'Clean Non-AC / AC Room Option',
      '24×7 Hot Water Supply',
      'Walking Distance to Temple / Ghat',
      'Senior-Friendly Ground / Lift Access',
    ],
  },
  {
    id: 'deluxe',
    name: 'Deluxe 3-Star Pilgrimage Hotel',
    pricePerGuestNight: 2200,
    priceLabel: '₹2,200 / guest / night',
    tag: 'Most Chosen',
    amenities: [
      'AC & Non-AC Room Availability',
      'Attached Modern Bath & Wi-Fi',
      'Temple Pickup / Drop Shuttle',
      '24×7 Room Service & Housekeeping',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Resort & Suite Stay',
    pricePerGuestNight: 4200,
    priceLabel: '₹4,200 / guest / night',
    tag: 'Luxury',
    amenities: [
      'Scenic Mountain / River Ghat View',
      'Room Heater & Dual Climate AC',
      'Doctor-on-Call & Wellness Desk',
      'Priority Darshan Assistance',
    ],
  },
];

export const RESTAURANT_OPTIONS = [
  {
    id: 'none',
    name: 'Self Dining (No Meal Plan)',
    category: 'Pay As You Eat',
    pricePerGuestDay: 0,
    priceLabel: '₹0 (Self Dining)',
    badgeColor: 'bg-gray-100 text-gray-800',
    amenities: [
      'Scheduled halts at verified clean highway restaurants',
      'Freedom to order directly on route',
    ],
  },
  {
    id: 'fully-veg',
    name: 'Fully Veg Restaurant Plan',
    category: '100% Pure Veg',
    pricePerGuestDay: 550,
    priceLabel: '₹550 / guest / day',
    badgeColor: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
    amenities: [
      '100% Pure Vegetarian & Satvik Kitchen',
      'No-Onion / No-Garlic Jain Meal Option',
      'Morning Tea, Breakfast, Lunch & Dinner Thali',
      'RO Filtered Drinking Water Included',
    ],
  },
  {
    id: 'fully-non-veg',
    name: 'Fully Non-Veg Restaurant Plan',
    category: 'Dedicated Non-Veg',
    pricePerGuestDay: 750,
    priceLabel: '₹750 / guest / day',
    badgeColor: 'bg-rose-50 text-rose-800 border border-rose-200',
    amenities: [
      'Dedicated Non-Veg Partner Restaurants',
      'Chicken, Mutton, Fish & Egg Regional Combos',
      'Breakfast, Lunch & Dinner Included',
      'Hygienic Separate Kitchen & Utensils',
    ],
  },
  {
    id: 'both-available',
    name: 'Both Veg & Non-Veg Available',
    category: 'Veg & Non-Veg Both',
    pricePerGuestDay: 680,
    priceLabel: '₹680 / guest / day',
    badgeColor: 'bg-amber-50 text-amber-900 border border-amber-200',
    amenities: [
      'Separate Pure Veg & Non-Veg Cooking Counters',
      'Ideal for Mixed-Preference Families & Groups',
      'Full Buffet / A-la-Carte Choice Daily',
      'Custom Spice Level & Kids Meal Support',
    ],
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Ayush Upadhyay',
    role: 'Founder & Lead Yatra Coordinator',
    experience: '10+ Years in Pilgrimage Logistics',
    bio: 'Oversees every Mumbai departure personally, ensuring senior-citizen comfort, transparent pricing, and custom hotel & dining arrangements.',
  },
  {
    name: 'Raghavendra Mishra',
    role: 'Himalayan & North Route Specialist',
    experience: '12+ Years Mountain Fleet Ops',
    bio: 'Coordinates Kedarnath, Badrinath, and Haridwar mountain legs with certified Uttarakhand hill drivers and backup support.',
  },
  {
    name: 'Prakash Sharma',
    role: 'Senior Chauffeur Captain',
    experience: '450,000+ Safe Highway Kms',
    bio: 'Leads our verified Mumbai driver team with zero-rash-driving standards across Ujjain, Mathura, and Vrindavan highways.',
  },
];

export const JOURNAL_ARTICLES = [
  {
    id: 'kedarnath-badrinath-guide',
    title: 'Complete Mumbai to Kedarnath & Badrinath Yatra Planning Guide',
    category: 'Himalayan Yatra',
    readTime: '4 min read',
    image: '/images/dest-badrinath.jpg',
    excerpt:
      'Best months to travel, registration essentials, senior citizen pacing, and choosing AC/Non-AC transport with hotel & Satvik veg dining.',
    content: [
      'Planning a Do Dham pilgrimage from Mumbai to Kedarnath and Badrinath requires thoughtful pacing—especially for elders and families.',
      'We recommend scheduling Haridwar as your serene acclimatization halt before ascending toward Guptkashi, Sonprayag, and Joshimath.',
      'With Shiv Shakti Travels, choose AC or Non-AC vehicles, pre-booked Dharmashala or 3-Star hotel rooms, and Pure Veg dining with 24×7 coordinator support on 7447556881.',
    ],
  },
  {
    id: 'mathura-vrindavan-circuit',
    title: 'Mathura & Vrindavan Darshan: Ideal 4-Day Temple Itinerary',
    category: 'Braj Bhoomi',
    readTime: '3 min read',
    image: '/images/dest-mathura-vrindavan.jpg',
    excerpt:
      'From early morning Mangala Aarti at Banke Bihari to Prem Mandir’s evening light show—how to cover Braj smoothly.',
    content: [
      'Mathura and Vrindavan sit just 15 km apart, making them perfect for a single serene spiritual itinerary starting from Mumbai.',
      'Start Day 1 at Shri Krishna Janmabhoomi and Dwarkadhish Temple in Mathura, ending with Yamuna Aarti at Vishram Ghat.',
      'Dedicate Day 2 to Vrindavan’s Banke Bihari Temple, ISKCON, Nidhivan, and the luminous evening display at Prem Mandir before returning comfortably.',
    ],
  },
  {
    id: 'ujjain-mahakal-tips',
    title: 'Mumbai to Ujjain Mahakaleshwar: Comfort Tips for Weekend Pilgrims',
    category: 'Jyotirlinga Express',
    readTime: '3 min read',
    image: '/images/dest-ujjain.jpg',
    excerpt:
      'How to plan a smooth Friday-night-to-Monday-morning Mahakal darshan, hotel stay, and dining from Mumbai.',
    content: [
      'Ujjain is one of the most accessible Jyotirlinga destinations from Mumbai, roughly 655 km along well-maintained express corridors.',
      'Our overnight AC & Non-AC SUV and Tempo Traveller departures from Mumbai reach Ujjain fresh in the morning, giving families ample time for Mahakaleshwar darshan and Shipra Aarti.',
      'Send your inquiry on WhatsApp (7447556881) to customize hotels and Fully Veg, Non-Veg, or mixed restaurant meals for your group.',
    ],
  },
];
