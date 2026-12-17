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
export function labelForZone(timeZone: string): { title: string; subtitle: string } {
  const city = cityByTimeZone.get(timeZone);
  if (city) return { title: city.city, subtitle: city.country };
  if (timeZone === "UTC") return { title: "UTC", subtitle: "Coordinated Universal Time" };
  const readable = timeZone.replaceAll("_", " ");
  const segments = readable.split("/");
  return {
    title: segments[segments.length - 1],
    subtitle: segments.length > 1 ? segments.slice(0, -1).join(" / ") : "IANA timezone",
  };
}
