/**
 * Curated cities for pickers and the world clock. Each city maps to an
 * IANA timezone identifier; no fixed UTC offsets are stored anywhere.
 */

export type City = {
  id: string;
  city: string;
  country: string;
  timeZone: string;
  /** Approximate city-centre coordinates for offline sunrise/sunset. */
  lat?: number;
  lon?: number;
};

export const cities: City[] = [
  { id: "new-york", city: "New York", country: "United States", timeZone: "America/New_York", lat: 40.7128, lon: -74.006 },
  { id: "los-angeles", city: "Los Angeles", country: "United States", timeZone: "America/Los_Angeles", lat: 34.0522, lon: -118.2437 },
  { id: "chicago", city: "Chicago", country: "United States", timeZone: "America/Chicago", lat: 41.8781, lon: -87.6298 },
  { id: "toronto", city: "Toronto", country: "Canada", timeZone: "America/Toronto", lat: 43.6532, lon: -79.3832 },
  { id: "vancouver", city: "Vancouver", country: "Canada", timeZone: "America/Vancouver", lat: 49.2827, lon: -123.1207 },
  { id: "mexico-city", city: "Mexico City", country: "Mexico", timeZone: "America/Mexico_City", lat: 19.4326, lon: -99.1332 },
  { id: "sao-paulo", city: "São Paulo", country: "Brazil", timeZone: "America/Sao_Paulo", lat: -23.5505, lon: -46.6333 },
  { id: "buenos-aires", city: "Buenos Aires", country: "Argentina", timeZone: "America/Argentina/Buenos_Aires", lat: -34.6037, lon: -58.3816 },
  { id: "london", city: "London", country: "United Kingdom", timeZone: "Europe/London", lat: 51.5074, lon: -0.1278 },
  { id: "paris", city: "Paris", country: "France", timeZone: "Europe/Paris", lat: 48.8566, lon: 2.3522 },
  { id: "berlin", city: "Berlin", country: "Germany", timeZone: "Europe/Berlin", lat: 52.52, lon: 13.405 },
  { id: "madrid", city: "Madrid", country: "Spain", timeZone: "Europe/Madrid", lat: 40.4168, lon: -3.7038 },
  { id: "rome", city: "Rome", country: "Italy", timeZone: "Europe/Rome", lat: 41.9028, lon: 12.4964 },
  { id: "amsterdam", city: "Amsterdam", country: "Netherlands", timeZone: "Europe/Amsterdam", lat: 52.3676, lon: 4.9041 },
  { id: "stockholm", city: "Stockholm", country: "Sweden", timeZone: "Europe/Stockholm", lat: 59.3293, lon: 18.0686 },
  { id: "istanbul", city: "Istanbul", country: "Türkiye", timeZone: "Europe/Istanbul", lat: 41.0082, lon: 28.9784 },
  { id: "moscow", city: "Moscow", country: "Russia", timeZone: "Europe/Moscow", lat: 55.7558, lon: 37.6173 },
  { id: "cairo", city: "Cairo", country: "Egypt", timeZone: "Africa/Cairo", lat: 30.0444, lon: 31.2357 },
  { id: "lagos", city: "Lagos", country: "Nigeria", timeZone: "Africa/Lagos", lat: 6.5244, lon: 3.3792 },
  { id: "johannesburg", city: "Johannesburg", country: "South Africa", timeZone: "Africa/Johannesburg", lat: -26.2041, lon: 28.0473 },
  { id: "nairobi", city: "Nairobi", country: "Kenya", timeZone: "Africa/Nairobi", lat: -1.2921, lon: 36.8219 },
  { id: "dubai", city: "Dubai", country: "United Arab Emirates", timeZone: "Asia/Dubai", lat: 25.2048, lon: 55.2708 },
  { id: "riyadh", city: "Riyadh", country: "Saudi Arabia", timeZone: "Asia/Riyadh", lat: 24.7136, lon: 46.6753 },
  { id: "karachi", city: "Karachi", country: "Pakistan", timeZone: "Asia/Karachi", lat: 24.8607, lon: 67.0011 },
  { id: "delhi", city: "New Delhi", country: "India", timeZone: "Asia/Kolkata", lat: 28.6139, lon: 77.209 },
  { id: "mumbai", city: "Mumbai", country: "India", timeZone: "Asia/Kolkata", lat: 19.076, lon: 72.8777 },
  { id: "bengaluru", city: "Bengaluru", country: "India", timeZone: "Asia/Kolkata", lat: 12.9716, lon: 77.5946 },
  { id: "dhaka", city: "Dhaka", country: "Bangladesh", timeZone: "Asia/Dhaka", lat: 23.8103, lon: 90.4125 },
  { id: "kathmandu", city: "Kathmandu", country: "Nepal", timeZone: "Asia/Kathmandu", lat: 27.7172, lon: 85.324 },
  { id: "bangkok", city: "Bangkok", country: "Thailand", timeZone: "Asia/Bangkok", lat: 13.7563, lon: 100.5018 },
  { id: "singapore", city: "Singapore", country: "Singapore", timeZone: "Asia/Singapore", lat: 1.3521, lon: 103.8198 },
  { id: "hong-kong", city: "Hong Kong", country: "Hong Kong", timeZone: "Asia/Hong_Kong", lat: 22.3193, lon: 114.1694 },
  { id: "shanghai", city: "Shanghai", country: "China", timeZone: "Asia/Shanghai", lat: 31.2304, lon: 121.4737 },
  { id: "seoul", city: "Seoul", country: "South Korea", timeZone: "Asia/Seoul", lat: 37.5665, lon: 126.978 },
  { id: "tokyo", city: "Tokyo", country: "Japan", timeZone: "Asia/Tokyo", lat: 35.6762, lon: 139.6503 },
  { id: "jakarta", city: "Jakarta", country: "Indonesia", timeZone: "Asia/Jakarta", lat: -6.2088, lon: 106.8456 },
  { id: "sydney", city: "Sydney", country: "Australia", timeZone: "Australia/Sydney", lat: -33.8688, lon: 151.2093 },
  { id: "melbourne", city: "Melbourne", country: "Australia", timeZone: "Australia/Melbourne", lat: -37.8136, lon: 144.9631 },
  { id: "auckland", city: "Auckland", country: "New Zealand", timeZone: "Pacific/Auckland", lat: -36.8509, lon: 174.7645 },
  { id: "honolulu", city: "Honolulu", country: "United States", timeZone: "Pacific/Honolulu", lat: 21.3069, lon: -157.8583 },
  { id: "anchorage", city: "Anchorage", country: "United States", timeZone: "America/Anchorage", lat: 61.2181, lon: -149.9003 },
  { id: "utc", city: "UTC", country: "Coordinated Universal Time", timeZone: "UTC" },
];

const cityByTimeZone = new Map<string, City>();
for (const city of cities) {
  if (!cityByTimeZone.has(city.timeZone)) cityByTimeZone.set(city.timeZone, city);
}

const countryByLocale: Record<"hi" | "es", Record<string, string>> = {
  hi: {
    "United States": "संयुक्त राज्य अमेरिका",
    Canada: "कनाडा",
    Mexico: "मेक्सिको",
    Brazil: "ब्राज़ील",
    Argentina: "अर्जेंटीना",
    "United Kingdom": "यूनाइटेड किंगडम",
    France: "फ़्रांस",
    Germany: "जर्मनी",
    Spain: "स्पेन",
    Italy: "इटली",
    Netherlands: "नीदरलैंड",
    Sweden: "स्वीडन",
    Türkiye: "तुर्किये",
    Russia: "रूस",
    Egypt: "मिस्र",
    Nigeria: "नाइजीरिया",
    "South Africa": "दक्षिण अफ़्रीका",
    Kenya: "केन्या",
    "United Arab Emirates": "संयुक्त अरब अमीरात",
    "Saudi Arabia": "सऊदी अरब",
    Pakistan: "पाकिस्तान",
    India: "भारत",
    Bangladesh: "बांग्लादेश",
    Nepal: "नेपाल",
    Thailand: "थाईलैंड",
    Singapore: "सिंगापुर",
    "Hong Kong": "हॉन्ग कॉन्ग",
    China: "चीन",
    "South Korea": "दक्षिण कोरिया",
    Japan: "जापान",
    Indonesia: "इंडोनेशिया",
    Australia: "ऑस्ट्रेलिया",
    "New Zealand": "न्यूज़ीलैंड",
    "Coordinated Universal Time": "समन्वित सार्वत्रिक समय",
  },
  es: {
    "United States": "Estados Unidos",
    Canada: "Canadá",
    Mexico: "México",
    Brazil: "Brasil",
    Argentina: "Argentina",
    "United Kingdom": "Reino Unido",
    France: "Francia",
    Germany: "Alemania",
    Spain: "España",
    Italy: "Italia",
    Netherlands: "Países Bajos",
    Sweden: "Suecia",
    Türkiye: "Turquía",
    Russia: "Rusia",
    Egypt: "Egipto",
    Nigeria: "Nigeria",
    "South Africa": "Sudáfrica",
    Kenya: "Kenia",
    "United Arab Emirates": "Emiratos Árabes Unidos",
    "Saudi Arabia": "Arabia Saudí",
    Pakistan: "Pakistán",
    India: "India",
    Bangladesh: "Bangladés",
    Nepal: "Nepal",
    Thailand: "Tailandia",
    Singapore: "Singapur",
    "Hong Kong": "Hong Kong",
    China: "China",
    "South Korea": "Corea del Sur",
    Japan: "Japón",
    Indonesia: "Indonesia",
    Australia: "Australia",
    "New Zealand": "Nueva Zelanda",
    "Coordinated Universal Time": "Tiempo Universal Coordinado",
  },
};

const cityByLocale: Record<"hi" | "es", Record<string, string>> = {
  hi: {
    "new-york": "न्यूयॉर्क",
    "los-angeles": "लॉस एंजिल्स",
    chicago: "शिकागो",
    toronto: "टोरंटो",
    vancouver: "वैंकूवर",
    "mexico-city": "मेक्सिको सिटी",
    "sao-paulo": "साओ पाउलो",
    "buenos-aires": "ब्यूनस आयर्स",
    london: "लंदन",
    paris: "पेरिस",
    berlin: "बर्लिन",
    madrid: "मैड्रिड",
    rome: "रोम",
    amsterdam: "एम्स्टर्डम",
    stockholm: "स्टॉकहोम",
    istanbul: "इस्तांबुल",
    moscow: "मॉस्को",
    cairo: "काहिरा",
    lagos: "लागोस",
    johannesburg: "जोहान्सबर्ग",
    nairobi: "नैरोबी",
    dubai: "दुबई",
    riyadh: "रियाद",
    karachi: "कराची",
    delhi: "नई दिल्ली",
    mumbai: "मुंबई",
    bengaluru: "बेंगलुरु",
    dhaka: "ढाका",
    kathmandu: "काठमांडू",
    bangkok: "बैंकॉक",
    singapore: "सिंगापुर",
    "hong-kong": "हॉन्ग कॉन्ग",
    shanghai: "शंघाई",
    seoul: "सियोल",
    tokyo: "टोक्यो",
    jakarta: "जकार्ता",
    sydney: "सिडनी",
    melbourne: "मेलबर्न",
    auckland: "ऑकलैंड",
    honolulu: "होनोलूलू",
    anchorage: "एंकरेज",
  },
  es: {
    "new-york": "Nueva York",
    "los-angeles": "Los Ángeles",
    chicago: "Chicago",
    toronto: "Toronto",
    vancouver: "Vancouver",
    "mexico-city": "Ciudad de México",
    "sao-paulo": "São Paulo",
    "buenos-aires": "Buenos Aires",
    london: "Londres",
    paris: "París",
    berlin: "Berlín",
    madrid: "Madrid",
    rome: "Roma",
    amsterdam: "Ámsterdam",
    stockholm: "Estocolmo",
    istanbul: "Estambul",
    moscow: "Moscú",
    cairo: "El Cairo",
    lagos: "Lagos",
    johannesburg: "Johannesburgo",
    nairobi: "Nairobi",
    dubai: "Dubái",
    riyadh: "Riad",
    karachi: "Karachi",
    delhi: "Nueva Delhi",
    mumbai: "Mumbai",
    bengaluru: "Bengaluru",
    dhaka: "Daca",
    kathmandu: "Katmandú",
    bangkok: "Bangkok",
    singapore: "Singapur",
    "hong-kong": "Hong Kong",
    shanghai: "Shanghái",
    seoul: "Seúl",
    tokyo: "Tokio",
    jakarta: "Yakarta",
    sydney: "Sídney",
    melbourne: "Melbourne",
    auckland: "Auckland",
    honolulu: "Honolulu",
    anchorage: "Anchorage",
  },
};

function activeLocale(locale?: string): "en" | "hi" | "es" {
  const raw =
    locale ??
    (typeof document !== "undefined" ? document.documentElement.lang : "en") ??
    "en";
  const code = raw.toLowerCase().slice(0, 2);
  return code === "hi" || code === "es" ? code : "en";
}

/** Localized city and country names for pickers, clocks, and labels. */
export function localizedCityName(
  city: City,
  locale?: string,
): { city: string; country: string } {
  const code = activeLocale(locale);
  if (code === "en") return { city: city.city, country: city.country };
  return {
    city: cityByLocale[code][city.id] ?? city.city,
    country: countryByLocale[code][city.country] ?? city.country,
  };
}

/** Localized "popular cities" / "all zones" labels shared by timezone pickers. */
export function localizedZoneGroup(
  group: "popular" | "all",
  locale?: string,
): string {
  const code = activeLocale(locale);
  if (code === "hi") {
    return group === "popular" ? "लोकप्रिय शहर" : "सभी IANA टाइमज़ोन";
  }
  if (code === "es") {
    return group === "popular" ? "Ciudades populares" : "Todas las zonas horarias IANA";
  }
  return group === "popular" ? "Popular cities" : "All IANA timezones";
}

export function getCity(id: string): City | undefined {
  return cities.find((city) => city.id === id);
}

/** Coordinates for a timezone when a curated city with lat/lon is known. */
export function getCityCoords(timeZone: string): { lat: number; lon: number } | null {
  const city = cityByTimeZone.get(timeZone);
  if (city && typeof city.lat === "number" && typeof city.lon === "number") {
    return { lat: city.lat, lon: city.lon };
  }
  return null;
}

/** Best human label for an IANA timezone: a known city name, or the zone ID. */
export function labelForZone(timeZone: string, locale?: string): { title: string; subtitle: string } {
  const city = cityByTimeZone.get(timeZone);
  if (city) {
    const loc = localizedCityName(city, locale);
    return { title: loc.city, subtitle: loc.country };
  }
  if (timeZone === "UTC") return { title: "UTC", subtitle: "Coordinated Universal Time" };
  const readable = timeZone.replaceAll("_", " ");
  const segments = readable.split("/");
  const code = activeLocale(locale);
  const ianaLabel =
    code === "hi" ? "IANA टाइमज़ोन" : code === "es" ? "zona horaria IANA" : "IANA timezone";
  return {
    title: segments[segments.length - 1],
    subtitle: segments.length > 1 ? segments.slice(0, -1).join(" / ") : ianaLabel,
  };
}
