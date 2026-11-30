import { 
  CloudRain, Sun, Wind, Thermometer,
  Plane, AlertTriangle, Train, Calendar,
  TrendingDown, Users, Coins, Sparkles, Mountain, Compass
} from 'lucide-react';

export const FESTIVALS = [
  {
    id: 'f1',
    name: 'Hornbill Festival (Nagaland)',
    destination: 'Kohima, Nagaland',
    dates: 'Dec 1 – Dec 10, 2026',
    image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F4%2F44%2FBreathtaking_beauty_of_Dzukou_valley%252C_Nagaland.jpg%2F1280px-Breathtaking_beauty_of_Dzukou_valley%252C_Nagaland.jpg',
    description: 'The "Festival of Festivals" at Kisama Heritage Village celebrating 17 Naga tribes with folk dances, crafts, and music.'
  },
  {
    id: 'f2',
    name: 'Rann Utsav (White Desert)',
    destination: 'Kutch, Gujarat',
    dates: 'Nov 2026 – Feb 2027',
    image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2F6%2F65%2FGujarat_Gulfs.jpg',
    description: 'Full-moon desert tent city on the Great Rann salt flats featuring Kutchi folk music, Rogan art, and stargazing.'
  },
  {
    id: 'f3',
    name: 'Dev Deepawali (Kashi)',
    destination: 'Varanasi, Uttar Pradesh',
    dates: 'Nov 24, 2026',
    image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2F0%2F0e%2FVaranasi%252C_India%252C_Ghats%252C_Lamps_in_Dev_Deepawali.jpg',
    description: 'Over a million earthen diyas illuminate all 84 Ganga ghats in Varanasi during Kartik Purnima.'
  },
  {
    id: 'f4',
    name: 'Pongal & Jallikattu',
    destination: 'Madurai & Thanjavur, Tamil Nadu',
    dates: 'Jan 14 – Jan 17, 2027',
    image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2F2%2F21%2FJallikattu_man_versus_bull_game.jpg',
    description: 'Four-day Tamil harvest celebration featuring sweet Pongal cooking, kolam art, and Alanganallur Jallikattu.'
  }
];

export const SMART_INSIGHTS = [
  {
    id: 'i1',
    icon: Mountain,
    title: 'Himalayan Pass & ILP Window',
    description: 'Rohtang, Atal Tunnel & Ladakh peak from May–Oct. Apply online for Inner Line Permits (Tawang, Ziro, Sikkim) 48 hrs ahead.',
    color: 'text-amber-500',
    bg: 'bg-amber-50'
  },
  {
    id: 'i2',
    icon: Train,
    title: 'Heritage Mountain Railways',
    description: 'Book UNESCO Nilgiri, Darjeeling, and Kalka–Shimla Toy Train Vistadome seats 60 days ahead on IRCTC.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50'
  },
  {
    id: 'i3',
    icon: Wind,
    title: 'Western Ghats & North-East Season',
    description: 'Post-monsoon Oct–Mar delivers crystal-clear Dawki rivers in Meghalaya, blooming Munnar hills, and peak Hampi weather.',
    color: 'text-blue-500',
    bg: 'bg-blue-50'
  },
  {
    id: 'i4',
    icon: Sparkles,
    title: 'Sunrise Heritage Protocol',
    description: 'Arrive at Taj Mahal, Hampi Vittala Temple, and Mahabalipuram Shore Temple at 6:00 AM for golden light and zero crowds.',
    color: 'text-indigo-500',
    bg: 'bg-indigo-50'
  }
];

export const TRAVEL_STATS = {
  countries: 1, // India
  states: 23, // 23 Indian states & UTs
  cities: 14,
  trips: 4,
  budgetSaved: '₹48,500',
  distanceTraveled: '2,350 km',
  streak: 6,
  topCategory: 'UNESCO Heritage & Hills'
};

export const LIVE_WEATHER = [
  { city: 'Ooty (Nilgiris)', temp: '16°C', condition: 'Misty & Cool', icon: CloudRain, aqi: 18 },
  { city: 'Kodaikanal', temp: '17°C', condition: 'Fresh Breeze', icon: Wind, aqi: 15 },
  { city: 'Madurai', temp: '29°C', condition: 'Sunny & Clear', icon: Sun, aqi: 42 },
  { city: 'Mahabalipuram', temp: '28°C', condition: 'Coastal Breeze', icon: Wind, aqi: 38 },
];

export const TRAVEL_NEWS = [
  {
    id: 'n1',
    icon: Train,
    title: 'Nilgiri Mountain Railway Upgraded',
    description: 'Southern Railway adds panoramic glass-domed coaches with audio guides on the Coonoor-Ooty section.',
    time: '2 hours ago'
  },
  {
    id: 'n2',
    icon: Sparkles,
    title: 'Mahabalipuram Laser Projection',
    description: 'Archaeological Survey of India debuts 3D projection mapping on the Shore Temple celebrating Pallava maritime history.',
    time: '5 hours ago'
  },
  {
    id: 'n3',
    icon: Compass,
    title: 'Valparai Rainforest Sanctuary Trek',
    description: 'Forest Department opens new guided canopy walking trails in Anamalai Tiger Reserve, Western Ghats.',
    time: '1 day ago'
  }
];

export const COLLECTIONS = [
  { id: 'c1', title: 'Western Ghats Misty Hills', image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Fa4%2FNMR_Train_on_viaduct_05-02-26_33.jpeg' },
  { id: 'c2', title: 'Great Living Chola Temples', image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F8%2F81%2FThanjavur_2.jpg%2F1920px-Thanjavur_2.jpg' },
  { id: 'c3', title: 'Chettinad Palace Trails', image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2F9%2F9d%2FChettinad_Mansion_Kanadukathan.jpg' },
  { id: 'c4', title: 'Coromandel Coastal Wonders', image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F74%2FShore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg%2F1920px-Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg' },
  { id: 'c5', title: 'Sacred Island Pilgrimages', image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Ff%2Ff4%2FMeenakshi_Amman_West_Tower.jpg%2F1920px-Meenakshi_Amman_West_Tower.jpg' },
  { id: 'c6', title: 'Kaveri River Waterfalls & Gorges', image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2F5%2F52%2FHogenakkal_Falls_Close.jpg' },
];

export const SEASONAL_RECOMMENDATIONS = [
  {
    id: 'sr1',
    title: 'Western Ghats Tea Estates',
    subtitle: 'Misty pine ridges, waterfalls & toy trains',
    destinations: 'Ooty, Kodaikanal & Valparai',
    image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Fa4%2FNMR_Train_on_viaduct_05-02-26_33.jpeg'
  },
  {
    id: 'sr2',
    title: 'UNESCO Dravidian Heritage',
    subtitle: 'Millennia-old monolithic carvings & rock temples',
    destinations: 'Mahabalipuram, Thanjavur & Madurai',
    image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F74%2FShore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg%2F1920px-Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg'
  },
  {
    id: 'sr3',
    title: 'Chettinad Architectural Haven',
    subtitle: 'Burmese teak mansions, Athangudi tiles & royal feasts',
    destinations: 'Karaikudi, Kanadukathan & Pillayarpatti',
    image: '/api/v1/explore/image-proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2F9%2F9d%2FChettinad_Mansion_Kanadukathan.jpg'
  }
];
