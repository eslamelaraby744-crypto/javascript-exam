/* ============================================================
   data.js — small curated local dataset
   Nager.Date gives us 90+ countries but no cities, so for the
   most commonly searched destinations we ship a short list of
   major cities with coordinates. Any country not listed here
   simply falls back to its capital (fetched live from
   REST Countries in CountriesService).
   ============================================================ */

const MAJOR_CITIES = {
  EG: [
    { name: "Cairo", lat: 30.0444, lon: 31.2357 },
    { name: "Alexandria", lat: 31.2001, lon: 29.9187 },
    { name: "Giza", lat: 30.0131, lon: 31.2089 },
    { name: "Luxor", lat: 25.6872, lon: 32.6396 },
    { name: "Sharm El Sheikh", lat: 27.9158, lon: 34.33 },
  ],
  US: [
    { name: "New York", lat: 40.7128, lon: -74.006 },
    { name: "Los Angeles", lat: 34.0522, lon: -118.2437 },
    { name: "Chicago", lat: 41.8781, lon: -87.6298 },
    { name: "Miami", lat: 25.7617, lon: -80.1918 },
    { name: "San Francisco", lat: 37.7749, lon: -122.4194 },
  ],
  GB: [
    { name: "London", lat: 51.5074, lon: -0.1278 },
    { name: "Manchester", lat: 53.4808, lon: -2.2426 },
    { name: "Edinburgh", lat: 55.9533, lon: -3.1883 },
    { name: "Liverpool", lat: 53.4084, lon: -2.9916 },
  ],
  FR: [
    { name: "Paris", lat: 48.8566, lon: 2.3522 },
    { name: "Marseille", lat: 43.2965, lon: 5.3698 },
    { name: "Lyon", lat: 45.764, lon: 4.8357 },
    { name: "Nice", lat: 43.7102, lon: 7.262 },
  ],
  DE: [
    { name: "Berlin", lat: 52.52, lon: 13.405 },
    { name: "Munich", lat: 48.1351, lon: 11.582 },
    { name: "Hamburg", lat: 53.5511, lon: 9.9937 },
    { name: "Frankfurt", lat: 50.1109, lon: 8.6821 },
  ],
  IT: [
    { name: "Rome", lat: 41.9028, lon: 12.4964 },
    { name: "Milan", lat: 45.4642, lon: 9.19 },
    { name: "Venice", lat: 45.4408, lon: 12.3155 },
    { name: "Florence", lat: 43.7696, lon: 11.2558 },
  ],
  ES: [
    { name: "Madrid", lat: 40.4168, lon: -3.7038 },
    { name: "Barcelona", lat: 41.3874, lon: 2.1686 },
    { name: "Seville", lat: 37.3891, lon: -5.9845 },
    { name: "Valencia", lat: 39.4699, lon: -0.3763 },
  ],
  JP: [
    { name: "Tokyo", lat: 35.6762, lon: 139.6503 },
    { name: "Osaka", lat: 34.6937, lon: 135.5023 },
    { name: "Kyoto", lat: 35.0116, lon: 135.7681 },
    { name: "Sapporo", lat: 43.0621, lon: 141.3544 },
  ],
  CN: [
    { name: "Beijing", lat: 39.9042, lon: 116.4074 },
    { name: "Shanghai", lat: 31.2304, lon: 121.4737 },
    { name: "Guangzhou", lat: 23.1291, lon: 113.2644 },
    { name: "Shenzhen", lat: 22.5431, lon: 114.0579 },
  ],
  IN: [
    { name: "New Delhi", lat: 28.6139, lon: 77.209 },
    { name: "Mumbai", lat: 19.076, lon: 72.8777 },
    { name: "Bangalore", lat: 12.9716, lon: 77.5946 },
    { name: "Chennai", lat: 13.0827, lon: 80.2707 },
  ],
  AE: [
    { name: "Dubai", lat: 25.2048, lon: 55.2708 },
    { name: "Abu Dhabi", lat: 24.4539, lon: 54.3773 },
    { name: "Sharjah", lat: 25.3463, lon: 55.4209 },
  ],
  SA: [
    { name: "Riyadh", lat: 24.7136, lon: 46.6753 },
    { name: "Jeddah", lat: 21.4858, lon: 39.1925 },
    { name: "Mecca", lat: 21.3891, lon: 39.8579 },
  ],
  TR: [
    { name: "Istanbul", lat: 41.0082, lon: 28.9784 },
    { name: "Ankara", lat: 39.9334, lon: 32.8597 },
    { name: "Izmir", lat: 38.4237, lon: 27.1428 },
    { name: "Antalya", lat: 36.8969, lon: 30.7133 },
  ],
  RU: [
    { name: "Moscow", lat: 55.7558, lon: 37.6173 },
    { name: "Saint Petersburg", lat: 59.9311, lon: 30.3609 },
  ],
  BR: [
    { name: "Sao Paulo", lat: -23.5505, lon: -46.6333 },
    { name: "Rio de Janeiro", lat: -22.9068, lon: -43.1729 },
    { name: "Brasilia", lat: -15.8267, lon: -47.9218 },
  ],
  CA: [
    { name: "Toronto", lat: 43.6532, lon: -79.3832 },
    { name: "Vancouver", lat: 49.2827, lon: -123.1207 },
    { name: "Montreal", lat: 45.5017, lon: -73.5673 },
  ],
  AU: [
    { name: "Sydney", lat: -33.8688, lon: 151.2093 },
    { name: "Melbourne", lat: -37.8136, lon: 144.9631 },
    { name: "Brisbane", lat: -27.4698, lon: 153.0251 },
  ],
  MX: [
    { name: "Mexico City", lat: 19.4326, lon: -99.1332 },
    { name: "Cancun", lat: 21.1619, lon: -86.8515 },
    { name: "Guadalajara", lat: 20.6597, lon: -103.3496 },
  ],
  GR: [
    { name: "Athens", lat: 37.9838, lon: 23.7275 },
    { name: "Thessaloniki", lat: 40.6401, lon: 22.9444 },
    { name: "Santorini", lat: 36.3932, lon: 25.4615 },
  ],
  KR: [
    { name: "Seoul", lat: 37.5665, lon: 126.978 },
    { name: "Busan", lat: 35.1796, lon: 129.0756 },
  ],
  TH: [
    { name: "Bangkok", lat: 13.7563, lon: 100.5018 },
    { name: "Phuket", lat: 7.8804, lon: 98.3923 },
    { name: "Chiang Mai", lat: 18.7883, lon: 98.9853 },
  ],
  ID: [
    { name: "Jakarta", lat: -6.2088, lon: 106.8456 },
    { name: "Denpasar (Bali)", lat: -8.65, lon: 115.2167 },
  ],
  MY: [
    { name: "Kuala Lumpur", lat: 3.139, lon: 101.6869 },
    { name: "Penang", lat: 5.4141, lon: 100.3288 },
  ],
  SG: [{ name: "Singapore", lat: 1.3521, lon: 103.8198 }],
  ZA: [
    { name: "Johannesburg", lat: -26.2041, lon: 28.0473 },
    { name: "Cape Town", lat: -33.9249, lon: 18.4241 },
  ],
};

// Small curated pool used to build believable mock events when the
// live Events API is unavailable (see EventsService.mock()).
const EVENT_TEMPLATES = [
  { title: "Live Jazz Night", category: "Music", icon: "fa-music" },
  { title: "International Food Festival", category: "Food & Drink", icon: "fa-utensils" },
  { title: "City Marathon", category: "Sports", icon: "fa-person-running" },
  { title: "Contemporary Art Exhibition", category: "Arts", icon: "fa-palette" },
  { title: "Open-Air Cinema Night", category: "Film", icon: "fa-film" },
  { title: "Local Craft Market", category: "Shopping", icon: "fa-store" },
  { title: "Stand-up Comedy Show", category: "Comedy", icon: "fa-face-laugh" },
  { title: "Championship Football Match", category: "Sports", icon: "fa-futbol" },
  { title: "Street Food Night Market", category: "Food & Drink", icon: "fa-bowl-food" },
  { title: "Symphony Orchestra Concert", category: "Music", icon: "fa-music" },
];
