#!/usr/bin/env python
import os

pages_dir = 'src/pages'
page_status = {}

if os.path.exists(pages_dir):
    for f in sorted(os.listdir(pages_dir)):
        if f.endswith('.astro'):
            slug = f.replace('.astro', '')
            filepath = os.path.join(pages_dir, f)
            with open(filepath, 'r', encoding='utf-8', errors='replace') as fh:
                content = fh.read()
            page_status[slug] = {
                'file': f,
                'has_seo_title': 'seoTitle' in content,
                'has_seo_desc': 'seoDescription' in content,
                'has_h1': '<h1>' in content,
                'has_intro': 'intro=' in content,
                'has_howto': 'howTo=' in content,
                'has_faqs': 'faqs=' in content,
                'has_script': '<script>' in content,
                'has_copybutton': 'CopyButton' in content,
            }

print('=== TOOL PAGE SEO & STRUCTURE AUDIT ===')
print(f'Total .astro pages: {len(page_status)}')
print()

# Check each tool
for slug, status in sorted(page_status.items()):
    all_present = all(status.values())
    missing = [k for k, v in status.items() if not v]
    marker = 'OK' if all_present else 'ISSUE'
    print(f'{marker} {slug}: missing={missing if missing else "none"}')

print()
missing_pages = [t for t in [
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
] if t not in page_status]
print(f'Tools with NO .astro page: {len(missing_pages)}')
for t in sorted(missing_pages):
    print(f'  - {t}')