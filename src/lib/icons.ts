/**
 * Astro components can't render icons from a dynamic string, so we map the
 * icon names used in data files to imported Lucide components.
 */
import {
  CalendarCheck,
  CalendarDays,
  Code,
  Earth,
  Sparkles,
  Timer,
  Users,
  Clock3,
} from "@lucide/astro";
import type { IconName } from "@/data/categories";

export const iconMap = {
  globe: Earth,
  "calendar-days": CalendarDays,
  timer: Timer,
  users: Users,
  "calendar-check": CalendarCheck,
  code: Code,
  sparkles: Sparkles,
} as const;

export function getIcon(name: IconName) {
  return iconMap[name] ?? Clock3;
}
