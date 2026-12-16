/**
 * Astro components can't render icons from a dynamic string, so we map the
 * icon names used in data files to imported Lucide components.
 */
import {
  AlarmClock,
  Briefcase,
  Cake,
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  CalendarPlus,
  CalendarRange,
  Clock3,
  Code,
  Earth,
  Globe,
  Hourglass,
  Sparkles,
  Timer,
  Users,
} from "@lucide/astro";
import type { IconName } from "@/data/categories";

export const iconMap: Record<IconName, typeof Earth> = {
  globe: Earth,
  "globe-lines": Globe,
  clock: Clock3,
  "calendar-days": CalendarDays,
  "calendar-range": CalendarRange,
  "calendar-plus": CalendarPlus,
  "calendar-clock": CalendarClock,
  "calendar-check": CalendarCheck,
  timer: Timer,
  hourglass: Hourglass,
  "alarm-clock": AlarmClock,
  users: Users,
  briefcase: Briefcase,
  cake: Cake,
  code: Code,
  sparkles: Sparkles,
};

export function getIcon(name: IconName) {
  return iconMap[name] ?? Clock3;
}
