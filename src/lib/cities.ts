/**
 * Curated cities for pickers and the world clock. Each city maps to an
 * IANA timezone identifier; no fixed UTC offsets are stored anywhere.
 */

export type City = {
  id: string;
  city: string;
  country: string;
  timeZone: string;
};

export const cities: City[] = [
  { id: "new-york", city: "New York", country: "United States", timeZone: "America/New_York" },
  { id: "los-angeles", city: "Los Angeles", country: "United States", timeZone: "America/Los_Angeles" },
  { id: "chicago", city: "Chicago", country: "United States", timeZone: "America/Chicago" },
  { id: "toronto", city: "Toronto", country: "Canada", timeZone: "America/Toronto" },
  { id: "vancouver", city: "Vancouver", country: "Canada", timeZone: "America/Vancouver" },
  { id: "mexico-city", city: "Mexico City", country: "Mexico", timeZone: "America/Mexico_City" },
  { id: "sao-paulo", city: "São Paulo", country: "Brazil", timeZone: "America/Sao_Paulo" },
  { id: "buenos-aires", city: "Buenos Aires", country: "Argentina", timeZone: "America/Argentina/Buenos_Aires" },
  { id: "london", city: "London", country: "United Kingdom", timeZone: "Europe/London" },
  { id: "paris", city: "Paris", country: "France", timeZone: "Europe/Paris" },
  { id: "berlin", city: "Berlin", country: "Germany", timeZone: "Europe/Berlin" },
  { id: "madrid", city: "Madrid", country: "Spain", timeZone: "Europe/Madrid" },
  { id: "rome", city: "Rome", country: "Italy", timeZone: "Europe/Rome" },
  { id: "amsterdam", city: "Amsterdam", country: "Netherlands", timeZone: "Europe/Amsterdam" },
  { id: "stockholm", city: "Stockholm", country: "Sweden", timeZone: "Europe/Stockholm" },
  { id: "istanbul", city: "Istanbul", country: "Türkiye", timeZone: "Europe/Istanbul" },
  { id: "moscow", city: "Moscow", country: "Russia", timeZone: "Europe/Moscow" },
  { id: "cairo", city: "Cairo", country: "Egypt", timeZone: "Africa/Cairo" },
  { id: "lagos", city: "Lagos", country: "Nigeria", timeZone: "Africa/Lagos" },
  { id: "johannesburg", city: "Johannesburg", country: "South Africa", timeZone: "Africa/Johannesburg" },
  { id: "nairobi", city: "Nairobi", country: "Kenya", timeZone: "Africa/Nairobi" },
  { id: "dubai", city: "Dubai", country: "United Arab Emirates", timeZone: "Asia/Dubai" },
  { id: "riyadh", city: "Riyadh", country: "Saudi Arabia", timeZone: "Asia/Riyadh" },
  { id: "karachi", city: "Karachi", country: "Pakistan", timeZone: "Asia/Karachi" },
  { id: "delhi", city: "New Delhi", country: "India", timeZone: "Asia/Kolkata" },
  { id: "mumbai", city: "Mumbai", country: "India", timeZone: "Asia/Kolkata" },
  { id: "bengaluru", city: "Bengaluru", country: "India", timeZone: "Asia/Kolkata" },
  { id: "dhaka", city: "Dhaka", country: "Bangladesh", timeZone: "Asia/Dhaka" },
  { id: "kathmandu", city: "Kathmandu", country: "Nepal", timeZone: "Asia/Kathmandu" },
  { id: "bangkok", city: "Bangkok", country: "Thailand", timeZone: "Asia/Bangkok" },
  { id: "singapore", city: "Singapore", country: "Singapore", timeZone: "Asia/Singapore" },
  { id: "hong-kong", city: "Hong Kong", country: "Hong Kong", timeZone: "Asia/Hong_Kong" },
  { id: "shanghai", city: "Shanghai", country: "China", timeZone: "Asia/Shanghai" },
  { id: "seoul", city: "Seoul", country: "South Korea", timeZone: "Asia/Seoul" },
  { id: "tokyo", city: "Tokyo", country: "Japan", timeZone: "Asia/Tokyo" },
  { id: "jakarta", city: "Jakarta", country: "Indonesia", timeZone: "Asia/Jakarta" },
  { id: "sydney", city: "Sydney", country: "Australia", timeZone: "Australia/Sydney" },
  { id: "melbourne", city: "Melbourne", country: "Australia", timeZone: "Australia/Melbourne" },
  { id: "auckland", city: "Auckland", country: "New Zealand", timeZone: "Pacific/Auckland" },
  { id: "honolulu", city: "Honolulu", country: "United States", timeZone: "Pacific/Honolulu" },
  { id: "anchorage", city: "Anchorage", country: "United States", timeZone: "America/Anchorage" },
  { id: "utc", city: "UTC", country: "Coordinated Universal Time", timeZone: "UTC" },
];

const cityByTimeZone = new Map<string, City>();
for (const city of cities) {
  if (!cityByTimeZone.has(city.timeZone)) cityByTimeZone.set(city.timeZone, city);
}

export function getCity(id: string): City | undefined {
  return cities.find((city) => city.id === id);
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
