#!/usr/bin/env python
import os

pages_dir = 'src/pages'
existing_pages = set()
if os.path.exists(pages_dir):
    for f in os.listdir(pages_dir):
        if f.endswith('.astro'):
            slug = f.replace('.astro', '')
            existing_pages.add(slug)

print('=== CHRONOVA 50-TOOL AUDIT ===')
print(f'Tools with .astro pages: {len(existing_pages)}')
print(f'Tools missing .astro pages: {50 - len(existing_pages)}')
print()

# List tools with pages
print('TOOLS WITH .ASTRO PAGES (Phase 1-2):')
for slug in sorted(existing_pages):
    print(f'  + {slug}')

print()
print('TOOLS MISSING .ASTRO PAGES (Phase 3-50):')
all_tools = [
    'world-clock', 'timezone-converter', 'time-difference', 'meeting-planner',
    'days-between-dates', 'age-calculator', 'date-calculator', 'business-days-calculator',
    'stopwatch', 'timer', 'countdown', 'monthly-calendar', 'week-number',
    'leap-year', 'unix-timestamp-converter',
    'utc-converter', 'utc-offset-finder', 'timezone-search', 'day-night-clock',
    'dst-checker', 'add-days', 'subtract-days', 'date-difference', 'day-of-week',
    'year-progress', 'yearly-calendar', 'calendar-generator', 'holiday-finder',
    'long-weekend-finder', 'printable-calendar',
    'timestamp-to-date', 'date-to-timestamp', 'iso-8601-converter', 'milliseconds-converter',
    'discord-timestamp-generator', 'event-countdown', 'birthday-countdown', 'anniversary-countdown',
    'time-duration-calculator', 'time-unit-converter', 'date-reminder', 'world-time-comparison',
    'working-hours-calculator', 'meeting-time-converter', 'shareable-event-time',
    'time-until', 'time-since', 'yearly-progress', 'calendar-week-converter', 'time-format-converter'
]
missing = [t for t in all_tools if t not in existing_pages]
for slug in sorted(missing):
    print(f'  - {slug}')