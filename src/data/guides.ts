export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  readingTime: string;
  updated: string;
  intro: string;
  sections: GuideSection[];
  takeaways: string[];
  relatedTools: string[];
};

export const guides: Guide[] = [
  {
    slug: "ist-vs-utc-indian-standard-time",
    title: "IST vs UTC: Understanding Indian Standard Time",
    description:
      "What Indian Standard Time (IST) is, how it relates to UTC and GMT, why India uses a half-hour offset, and how to convert IST to other timezones without mistakes.",
    readingTime: "5 min read",
    updated: "December 2026",
    intro:
      "Indian Standard Time (IST) is the timezone used across all of India and Sri Lanka. It is written as UTC+05:30 — a five-and-a-half-hour lead over Coordinated Universal Time. That half-hour offset surprises people used to whole-hour timezones, and it is the source of many meeting-planning slips.",
    sections: [
      {
        heading: "What exactly is IST?",
        paragraphs: [
          "IST stands for Indian Standard Time and uses the IANA timezone identifier Asia/Kolkata. It is UTC+05:30 all year round: India does not observe daylight saving time, so the offset never changes.",
          "Sri Lanka also uses UTC+05:30 (Asia/Colombo), so IST and Sri Lanka Standard Time are effectively the same clock time. Note that “IST” is also sometimes used for Israel Standard Time (UTC+02:00) and Irish Standard Time (UTC+01:00), so in international contexts it is safer to write the offset explicitly or use the IANA name.",
        ],
      },
      {
        heading: "Why the half-hour offset?",
        paragraphs: [
          "After independence, India chose a single national time to unify the country instead of keeping separate regional times such as Bombay Time and Calcutta Time. The 82.5°E longitude through Mirzapur was picked as the reference meridian, giving UTC+05:30 — roughly the midpoint between the far west and far east of the country.",
          "That compromise keeps solar noon reasonably close to 12:00 across India, though in the far east the sun rises and sets noticeably earlier than in the west. Nepal went a step further and uses UTC+05:45 (Asia/Kathmandu).",
        ],
      },
      {
        heading: "Converting IST to UTC and other zones",
        paragraphs: [
          "To convert from IST to UTC, subtract 5 hours and 30 minutes. To convert from UTC to IST, add 5 hours and 30 minutes. From there, apply the other zone's offset to UTC, remembering that many places change offset for daylight saving time while India does not.",
          "For example: 9:00 AM IST is 3:30 AM UTC. In New York during standard time (UTC−05:00) that is 10:30 PM the previous day; during daylight saving (UTC−04:00) it is 11:30 PM the previous day. Because India never shifts, the gap to US and European cities changes by an hour twice a year.",
        ],
        bullets: [
          "IST = UTC+05:30, all year, no daylight saving.",
          "IST − 5:30 = UTC; UTC + 5:30 = IST.",
          "IANA identifier: Asia/Kolkata.",
          "Common business overlap with London: 9:30 AM–6:30 PM IST covers 9:00 AM–5:00 PM GMT.",
        ],
      },
      {
        heading: "Avoiding mistakes when scheduling",
        paragraphs: [
          "Never assume a time written as “9 AM IST” lines up with a whole hour in a converter built for full-hour offsets. Use a tool that handles IANA zones and fractional offsets, and double-check dates when the conversion crosses midnight — a morning meeting in India can fall on the previous evening in the Americas.",
        ],
      },
    ],
    takeaways: [
      "IST is UTC+05:30 and has no daylight saving.",
      "Subtract 5 hours 30 minutes to get UTC; add 5 hours 30 minutes to get IST.",
      "Use the IANA name Asia/Kolkata when sharing times to avoid ambiguity with Israel or Ireland.",
    ],
    relatedTools: ["world-clock", "timezone-converter", "time-difference", "utc-converter"],
  },
  {
    slug: "iso-week-numbers-explained",
    title: "ISO Week Numbers Explained (and Why Week 1 Is Tricky)",
    description:
      "How ISO 8601 week numbers work, why the year of a week can differ from the calendar year, and how to find the ISO week for any date.",
    readingTime: "5 min read",
    updated: "December 2026",
    intro:
      "Week numbers look simple until the turn of the year. The international standard ISO 8601 defines weeks as starting on Monday, with week 1 being the week that contains the year's first Thursday. That single rule causes some December dates to belong to week 1 of the next year, and some January dates to belong to the last week of the previous year.",
    sections: [
      {
        heading: "The rules of ISO weeks",
        paragraphs: [
          "ISO 8601 defines a week as seven days from Monday to Sunday. Week 1 of a given year is the week containing the first Thursday of that year — equivalently, the week containing 4 January. Every ISO year therefore has either 52 or 53 weeks.",
          "A useful consequence: a year has 53 ISO weeks when 1 January falls on a Thursday, or when it is a leap year and 1 January falls on a Wednesday. Otherwise it has 52.",
        ],
        bullets: [
          "Weeks run Monday → Sunday.",
          "Week 1 contains the first Thursday of the year (and always contains 4 January).",
          "The ISO week-year can differ from the calendar year around 29 December–4 January.",
        ],
      },
      {
        heading: "Why the week-year matters",
        paragraphs: [
          "Suppose 30 December 2024 falls on a Monday. The week containing it also contains Thursday 2 January 2025, so it is actually week 1 of 2025 — written 2025-W01 rather than 2024-W53.",
          "This matters for payroll, project planning, manufacturing, and software that stores week numbers. Storing just “week 1” without the week-year loses information, and sorting week numbers from different years can put dates in the wrong order.",
        ],
      },
      {
        heading: "Finding the ISO week for a date",
        paragraphs: [
          "The calculation finds the Thursday of the date's week, takes that Thursday's calendar year as the ISO week-year, and divides the number of days since 1 January by 7. Computers make light work of it, but doing it by hand is error-prone near New Year.",
          "If you need the week number for timesheets, sprints, or content calendars, a converter that shows both the week number and the ISO week-year avoids the classic year-boundary trap.",
        ],
      },
    ],
    takeaways: [
      "ISO weeks start on Monday and week 1 contains the first Thursday of the year.",
      "Always pair a week number with its ISO week-year near New Year.",
      "Years have 52 or 53 ISO weeks depending on which weekday 1 January falls on.",
    ],
    relatedTools: ["week-number", "calendar-week-converter", "yearly-calendar", "monthly-calendar"],
  },
  {
    slug: "daylight-saving-time-explained",
    title: "Daylight Saving Time Explained: Clocks Forward, Clocks Back",
    description:
      "What daylight saving time is, when clocks change in the US, Europe, and elsewhere, why the fall-back hour can be ambiguous, and how to avoid scheduling mistakes.",
    readingTime: "6 min read",
    updated: "December 2026",
    intro:
      "Twice a year, many countries shift their clocks by an hour to make better use of daylight. In spring, clocks move forward and an hour disappears from the local calendar; in autumn, clocks move back and an hour repeats. Understanding those transitions is essential for scheduling calls, writing software, and storing timestamps correctly.",
    sections: [
      {
        heading: "When clocks change",
        paragraphs: [
          "In the United States and Canada, daylight saving time usually starts on the second Sunday in March and ends on the first Sunday in November. Clocks move forward at 2:00 AM local time in spring and back at 2:00 AM in autumn.",
          "In the European Union and the United Kingdom, DST starts on the last Sunday in March and ends on the last Sunday in October, switching at 01:00 UTC. Because the two regions change on different dates, there are usually a few weeks each spring and autumn when the time difference between London and New York is one hour less than usual.",
          "Not every country observes DST. India, China, Japan, most of Africa, and parts of South America keep a single offset year-round. Australia and New Zealand observe DST on southern-hemisphere dates, so their clocks shift while northern-hemisphere countries are on standard time.",
        ],
      },
      {
        heading: "Spring forward vs fall back",
        paragraphs: [
          "When clocks spring forward, local wall-clock times between 2:00 AM and 2:59 AM simply do not exist on that date. A meeting scheduled for 2:30 AM in that zone is invalid on transition day unless you specify how to resolve it.",
          "When clocks fall back, local times between 1:00 AM and 1:59 AM occur twice. A timestamp like “1:30 AM” on that date is ambiguous: it could be the first occurrence (still daylight time) or the second (standard time). Most calendar tools pick the first occurrence, but the two options are an hour apart in UTC.",
        ],
      },
      {
        heading: "How timezone databases handle it",
        paragraphs: [
          "Modern software uses the IANA timezone database (such as America/New_York or Europe/London) rather than storing a fixed offset. The database knows the DST rules for each region and the exact instant of every transition. A fixed offset like “UTC−5” cannot represent a place that switches to UTC−4 in summer.",
          "When storing a moment, store it as UTC (a Unix timestamp or an ISO 8601 string with Z). When showing it, convert to the user's IANA timezone. That way a 9:00 AM meeting in New York shows 1:00 PM in London in winter and 2:00 PM in summer — automatically.",
        ],
      },
      {
        heading: "Practical scheduling tips",
        paragraphs: [
          "When booking across regions in March, April, October, or November, confirm which side has already changed clocks. Use a planner that resolves the exact date you picked, and prefer times that fall outside the 1:00–3:00 AM local transition window when possible.",
        ],
        bullets: [
          "US/Canada: second Sunday in March → first Sunday in November.",
          "EU/UK: last Sunday in March → last Sunday in October.",
          "Store UTC; convert using IANA timezone names, not fixed offsets.",
        ],
      },
    ],
    takeaways: [
      "Spring-forward creates a skipped local hour; fall-back repeats one.",
      "Regions change clocks on different dates, so cross-timezone gaps shift for weeks.",
      "Use IANA timezone names and UTC storage to avoid transition bugs.",
    ],
    relatedTools: ["dst-checker", "timezone-converter", "meeting-planner", "world-clock"],
  },
  {
    slug: "unix-timestamps-explained",
    title: "Unix Timestamps Explained (Seconds, Milliseconds, and Timezones)",
    description:
      "What Unix epoch time is, why a timestamp has no timezone, the difference between seconds and milliseconds, and how to avoid year-2038 and parsing mistakes.",
    readingTime: "5 min read",
    updated: "December 2026",
    intro:
      "A Unix timestamp is a single number that represents an instant: the number of seconds elapsed since 00:00:00 UTC on 1 January 1970 — the Unix epoch. It is compact, unambiguous, and timezone-free, which is why it underpins databases, logs, tokens, and APIs everywhere.",
    sections: [
      {
        heading: "A timestamp is an instant, not a clock time",
        paragraphs: [
          "The same Unix timestamp corresponds to different local clock readings around the world. The number 1700000000 is 14 November 2023 at 22:13:20 UTC, which is 15 November at 03:43:20 in India and still 14 November at 17:13:20 in New York. The timestamp itself does not contain or need a timezone.",
          "When a system “converts a timestamp to a date”, it is choosing a timezone for display. That is why knowing whether a tool uses UTC or local time matters when copying values between systems.",
        ],
      },
      {
        heading: "Seconds vs milliseconds",
        paragraphs: [
          "Classic Unix time is in seconds. Many languages and platforms — JavaScript's Date.now(), Java's System.currentTimeMillis(), and lots of JSON APIs — use milliseconds, which are 1,000 times larger. Multiplying or dividing by 1,000 by mistake puts dates in 1970 or thousands of years in the future.",
          "As a sanity check, a seconds timestamp in 2026 has 10 digits (around 1.7–1.8 billion), while a milliseconds timestamp has 13 digits. Some systems use microseconds (16 digits) or nanoseconds (19 digits).",
        ],
        bullets: [
          "Seconds: ~10 digits in the 2020s (1,700,000,000).",
          "Milliseconds: ~13 digits (1,700,000,000,000).",
          "Negative timestamps represent instants before 1970.",
        ],
      },
      {
        heading: "Leap years, leap seconds, and 2038",
        paragraphs: [
          "Unix time ignores leap seconds: every day is treated as exactly 86,400 seconds. That keeps arithmetic simple, and timezone libraries handle local calendar quirks such as daylight saving separately.",
          "On systems that store Unix time in a signed 32-bit integer, the maximum value is 2,147,483,647 — which runs out at 03:14:07 UTC on 19 January 2038. Modern 64-bit systems and almost all web platforms are unaffected, but embedded devices and older databases still deserve an audit.",
        ],
      },
      {
        heading: "Working with timestamps safely",
        paragraphs: [
          "Store instants in UTC using timestamps or ISO 8601 strings with an explicit offset (Z or +00:00). Convert to local time only at the edges — when displaying to a person, or when interpreting a date and time someone typed in a specific timezone.",
        ],
      },
    ],
    takeaways: [
      "Unix time counts seconds since 1970-01-01T00:00:00Z and has no timezone.",
      "Check digits: 10 for seconds, 13 for milliseconds.",
      "32-bit Unix time overflows on 19 January 2038; prefer 64-bit storage.",
    ],
    relatedTools: ["unix-timestamp-converter", "timestamp-to-date", "date-to-timestamp", "milliseconds-converter"],
  },
  {
    slug: "how-to-calculate-working-days",
    title: "How to Calculate Working Days (Without Counting Holidays Twice)",
    description:
      "Methods for counting business days between dates, the difference between inclusive and exclusive counting, and how to handle weekends and public holidays.",
    readingTime: "5 min read",
    updated: "December 2026",
    intro:
      "Whether you are estimating a project deadline, checking a notice period, or counting vacation days, “how many working days between these dates?” hides a few decisions: are the start and end dates included, are weekends excluded, and which public holidays apply?",
    sections: [
      {
        heading: "Inclusive vs exclusive counting",
        paragraphs: [
          "Calendar difference is simple: 5 January to 12 January is 7 days, because you subtract the two dates. Working-day counts often use inclusive counting instead: a task that starts on Monday and finishes on Friday spans 5 working days, not 4.",
          "Mixing the two is the most common off-by-one error. Decide up front whether a range is [start, end) exclusive of the end, or [start, end] inclusive of both, and state it wherever the result is used.",
        ],
        bullets: [
          "Exclusive end: difference between dates — good for “days until” an event.",
          "Inclusive end: both dates count — good for leave requests, sprints, and project effort.",
        ],
      },
      {
        heading: "Removing weekends",
        paragraphs: [
          "With a Monday–Friday working week, every full week contributes 5 working days and 2 weekend days. For partial weeks, you count the days in the range and subtract how many Saturdays and Sundays fall inside it.",
          "Many regions use different weekends — Friday–Saturday in parts of the Middle East, or a six-day week in some industries. If your schedule is not Monday–Friday, use a calculator where you can choose the working weekdays.",
        ],
      },
      {
        heading: "Handling public holidays",
        paragraphs: [
          "Public holidays vary by country and even by state or city, and some follow lunar or movable rules. A working-days calculator cannot know which holidays apply to you unless you provide them or pick a supported country list.",
          "When counting for payroll or legal deadlines, check the official holiday list for the relevant jurisdiction and year. Watch out for holidays that fall on a weekend: depending on local rules, the day off may be observed on the nearest weekday, which changes the count.",
        ],
      },
      {
        heading: "Quick example",
        paragraphs: [
          "Suppose a project runs from Monday 2 March to Friday 13 March inclusive. That is 12 calendar days covering one full weekend (2 days) and two weekends in part? Counting it directly: 2–6 March is 5 working days and 9–13 March is another 5 working days, for 10 working days in total. If 4 March is a public holiday, subtract one more.",
        ],
      },
    ],
    takeaways: [
      "State whether the end date is inclusive before counting.",
      "Full weeks add 5 working days for a Monday–Friday schedule.",
      "Public holidays must be applied explicitly — they vary by place and year.",
    ],
    relatedTools: ["business-days-calculator", "working-hours-calculator", "date-duration-calculator", "days-between-dates"],
  },
  {
    slug: "scheduling-meetings-across-timezones",
    title: "How to Schedule Meetings Across Timezones Without Mistakes",
    description:
      "A practical checklist for finding meeting times that work across timezones, handling daylight saving, fractional offsets, and sharing the result clearly.",
    readingTime: "6 min read",
    updated: "December 2026",
    intro:
      "Coordinating a call between New York, London, Berlin, and Bengaluru is rarely hard because the math is difficult — it is hard because of the details: daylight saving dates, half-hour offsets, working-hour windows, and ambiguous dates like “next Tuesday”.",
    sections: [
      {
        heading: "1. Anchor on a single reference timezone",
        paragraphs: [
          "Pick one participant's timezone as the reference — usually the person organising the meeting — and define the meeting in that timezone. Every other local time is derived from the same instant. This avoids the classic error of writing “9 AM” in an invite where each person assumes their own timezone.",
        ],
      },
      {
        heading: "2. Resolve the date, not just the offset",
        paragraphs: [
          "Offsets change on different dates around the world. London and Berlin switch on the last Sunday in March, while New York switches two weeks earlier. A 14:00 UTC call is 9:00 AM in New York during standard time but 10:00 AM during daylight saving.",
          "Use the actual date of the meeting to look up each city's offset, rather than relying on what the offset is today. A timezone database or planner that takes the date into account handles this automatically.",
        ],
      },
      {
        heading: "3. Find the overlap in working hours",
        paragraphs: [
          "Map the meeting date hour by hour in each city and check which hours fall inside everyone's working window — for example 09:00 to 17:00 local time. Hours where everyone is inside are the strongest candidates; partial overlaps are fallbacks when no perfect slot exists.",
          "Rotating the awkward hour — early for one region this time, late next time — is often fairest for recurring meetings. Share the meeting in each participant's local time so nobody has to convert it themselves.",
        ],
        bullets: [
          "Asia–Europe overlaps usually work best in the European morning / Asian afternoon.",
          "Europe–Americas overlaps work best in the European late afternoon / American morning.",
          "Asia–Americas rarely has a comfortable same-day slot; early morning or late night is common.",
        ],
      },
      {
        heading: "4. Handle fractional offsets and midnight crossings",
        paragraphs: [
          "India (UTC+05:30), Nepal (UTC+05:45), and parts of Australia (UTC+09:30, +10:30) are offset by half or quarter hours. A meeting at 09:00 New York time lands at 19:30 in India — not 19:00 or 20:00. Always show minutes when these zones are involved.",
          "Also watch the date: a late-afternoon call in New York can be early the next morning in Tokyo or Sydney. Include the weekday alongside the date so “Tuesday evening vs Wednesday morning” confusion is avoided.",
        ],
      },
      {
        heading: "5. Share a link with the resolved details",
        paragraphs: [
          "When you confirm the slot, include the date, the time in each city, and the timezone names or offsets. Sending a link to a check answers “is this still right in March?” — and avoids a second round of messages.",
        ],
      },
    ],
    takeaways: [
      "Anchor the meeting to one reference timezone and convert to the meeting date.",
      "Resolve offsets for the specific date because DST dates differ by region.",
      "Show minutes for half-hour and quarter-hour timezones, and include weekdays.",
    ],
    relatedTools: ["meeting-planner", "world-clock", "meeting-time-converter", "shareable-event-time", "meeting-cost-calculator"],
  },
  {
    slug: "12-hour-vs-24-hour-time",
    title: "12-Hour vs 24-Hour Time: How to Convert and Avoid Confusion",
    description:
      "How 12-hour AM/PM time and 24-hour military time relate, how noon and midnight are labelled, and quick conversion rules.",
    readingTime: "4 min read",
    updated: "December 2026",
    intro:
      "The 24-hour clock is used in most of the world, in aviation, in the military, and in computing. The 12-hour clock with AM and PM is common in the United States, Canada, Australia (especially in speech), and a few other places. Converting between them is straightforward once you remember that midnight is 12:00 AM and noon is 12:00 PM.",
    sections: [
      {
        heading: "The rules",
        paragraphs: [
          "In 24-hour time, the day runs from 00:00 (midnight) to 23:59, then resets to 00:00. In 12-hour time, each day runs 12:00 AM → 11:59 AM, then 12:00 PM → 11:59 PM.",
          "To convert from 24-hour to 12-hour: hours 00–11 become 12 AM or the same hour with AM (00 → 12 AM; 09 → 9 AM); hours 12–23 become 12 PM or the hour minus 12 with PM (12 → 12 PM; 17 → 5 PM; 23 → 11 PM).",
        ],
        bullets: [
          "00:00 = 12:00 AM (midnight at the start of the day).",
          "12:00 = 12:00 PM (noon).",
          "23:59 = 11:59 PM (one minute before midnight).",
          "13:00 = 1:00 PM.",
        ],
      },
      {
        heading: "Where things go wrong",
        paragraphs: [
          "Two mistakes cause most confusion. The first is writing “12:00 AM” for noon or “12:00 PM” for midnight — remember that 12 AM is the hour starting at midnight, and 12 PM is the hour starting at noon. The second is forgetting the day boundary: 12:30 AM is half an hour after midnight at the start of the day, while 12:30 PM is half an hour after noon.",
          "Some systems omit the colon in 24-hour time (0930 hours) or append a timezone letter (e.g. 1400Z for UTC). That is fine in operational contexts; for ordinary scheduling, using “09:30” or “2:30 PM” with a clear timezone is less error-prone.",
        ],
      },
      {
        heading: "Writing times clearly",
        paragraphs: [
          "When communicating across regions, spell out AM/PM and the timezone, or use the 24-hour clock with an offset. “17:00 UTC” is unambiguous; “5 o'clock” is not — it could be 5 AM or 5 PM in whichever timezone the reader assumes.",
        ],
      },
    ],
    takeaways: [
      "00:00 is 12 AM and 12:00 is 12 PM — noon.",
      "Subtract 12 from hours 13–23 for PM; add PM to hours 1–11 for AM.",
      "Pair a written time with a timezone or UTC offset when sharing across regions.",
    ],
    relatedTools: ["time-format-converter", "time-difference", "timer", "utc-converter"],
  },
  {
    slug: "how-to-use-pomodoro-technique",
    title: "How to Use the Pomodoro Technique for Deep Work",
    description:
      "A practical guide to the Pomodoro Technique: why 25-minute sprints with short breaks work, how to adapt the lengths, and how to avoid common mistakes.",
    readingTime: "5 min read",
    updated: "December 2026",
    intro:
      "The Pomodoro Technique is a simple way to get focused work done without relying on willpower. You work for a short, fixed interval — traditionally 25 minutes — then take a brief break, and after several intervals take a longer one. The timer turns “just start” into a concrete commitment.",
    sections: [
      {
        heading: "The classic rhythm",
        paragraphs: [
          "One Pomodoro is 25 minutes of focused work followed by a 5-minute break. After four Pomodoros, take a longer break of 15 to 30 minutes. During a Pomodoro you work on one task only; if a distraction or new task appears, write it down and deal with it in the next break.",
          "The short break is part of the method, not an optional extra. Standing up, looking away from the screen, and drinking water helps you start the next sprint with fresh attention.",
        ],
      },
      {
        heading: "Adapting the lengths to your work",
        paragraphs: [
          "25 minutes is a starting point, not a rule. Deep programming or writing often suits 45- or 50-minute sprints with 10-minute breaks, while admin or studying might work better in 25-minute blocks. The key is to pick a duration that feels sustainable and protect it from interruptions.",
          "If you finish a task early, use the remaining minutes to review, plan, or prepare the next step instead of ending the sprint. If a task will take several Pomodoros, estimate how many before you begin — it makes projects easier to plan.",
        ],
        bullets: [
          "Choose the timer length before you start.",
          "One task per sprint; keep a distraction list nearby.",
          "Adjust the long-break interval if you use 50-minute sprints.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "The most common mistake is skipping breaks after a sprint, which erodes focus by mid-afternoon. Another is multitasking within a Pomodoro — checking messages “just for a second” breaks the commitment and stretches the task far beyond its estimate. Finally, don't treat an interrupted sprint as wasted: note the interruption, reset if needed, and start again.",
        ],
      },
    ],
    takeaways: [
      "Work in fixed focus sprints with real breaks between them.",
      "Take a longer break after several sprints.",
      "Protect the sprint from interruptions by writing down distractions.",
    ],
    relatedTools: ["pomodoro-timer", "timer", "sleep-calculator", "stopwatch"],
  },
  {
    slug: "pomodoro-vs-50-min-focus",
    title: "Pomodoro vs 50-Minute Focus: Which Sprint Length Works?",
    description:
      "Compare the classic 25-minute Pomodoro with 50-minute focus sprints, when to use each, and how to choose the rhythm that fits your work.",
    readingTime: "6 min read",
    updated: "December 2026",
    intro:
      "Focus techniques work by giving you a fixed sprint length and a real break afterward. The classic Pomodoro uses 25 minutes of work plus a 5-minute break; a growing alternative uses 50 minutes of work plus a 10-minute break. Neither is objectively better — the right length depends on the kind of task and how long your attention holds.",
    sections: [
      {
        heading: "The 25-minute Pomodoro",
        paragraphs: [
          "Twenty-five minutes is short enough to start even when you're resisting a task, and long enough to make real progress. The 5-minute break is a genuine pause — stand up, look away from the screen, drink water — not a chance to check social media.",
          "It works well for admin, email, studying, and tasks you're procrastinating on. The downside is that deep creative or programming work can feel interrupted right when you're getting into flow.",
        ],
        bullets: [
          "Best for: starting hard tasks, admin, email, studying.",
          "Cycle: 25 minutes work, 5 minutes break, repeat.",
          "Longer break after every 4 sprints.",
        ],
      },
      {
        heading: "The 50-minute focus sprint",
        paragraphs: [
          "Fifty minutes matches the length of many meetings, lectures, and natural work blocks. A 10-minute break gives enough time to step away properly without losing the thread of a harder task.",
          "It suits writing, coding, design, and any work that needs a runway to reach depth. The risk is that fatigue builds faster, so the break matters more.",
        ],
        bullets: [
          "Best for: deep work, writing, coding, design.",
          "Cycle: 50 minutes work, 10 minutes break, repeat.",
          "Use a timer so you don't watch the clock.",
        ],
      },
      {
        heading: "How to choose",
        paragraphs: [
          "If you're avoiding starting, use 25 minutes — the barrier to begin is lower. If you're already in flow but need structure, use 50 minutes. You can also mix both: 25-minute sprints in the morning when energy is lower, 50-minute sprints after lunch for deeper work.",
          "Track how you feel at the end of the day, not how many sprints you completed. A technique that leaves you exhausted isn't sustainable.",
        ],
      },
    ],
    takeaways: [
      "25-minute Pomodoro is best for starting and shallow tasks.",
      "50-minute sprints suit deep creative or technical work.",
      "Match the sprint to the task, and take the break seriously.",
    ],
    relatedTools: ["pomodoro-timer", "timer", "sleep-calculator"],
  },
  {
    slug: "how-to-read-a-time-card",
    title: "How to Read a Time Card",
    description:
      "A plain-language guide to reading time cards and timesheets: clock-in and clock-out times, break deductions, overtime, and how total hours turn into pay.",
    readingTime: "5 min read",
    updated: "December 2026",
    intro:
      "A time card records when you start and stop work each day. Reading one correctly matters for pay, overtime, and spotting mistakes. This guide walks through the parts of a time card, how breaks and overtime are handled, and what to check before signing off.",
    sections: [
      {
        heading: "What a time card shows",
        paragraphs: [
          "Each row is one workday: the date, clock-in time, clock-out time, and any unpaid break. From these you get the day's worked hours — elapsed time minus breaks.",
          "Overnight shifts (for example 22:00 to 06:00) cross midnight, so the end time is after the start time on the clock but belongs to the next calendar day. Good time tools handle this automatically.",
        ],
        bullets: [
          "Clock-in = when work starts.",
          "Clock-out = when work ends.",
          "Break time is subtracted from the total.",
        ],
      },
      {
        heading: "Breaks and overtime",
        paragraphs: [
          "Paid breaks count as worked time; unpaid meal breaks do not. A 30-minute unpaid lunch means an 09:00–17:00 day with lunch is 7.5 worked hours, not 8.",
          "Overtime usually starts after a threshold such as 8 hours a day or 40 hours a week, and is often paid at 1.5× the normal rate. Rules vary by country, employer, and contract, so check yours.",
        ],
      },
      {
        heading: "Before you sign",
        paragraphs: [
          "Add each day's worked hours to get the week's total. Compare it against your payslip. Common errors are missed clock-outs, breaks deducted twice, and shifts spanning midnight recorded as negative hours.",
          "If something looks wrong, raise it with payroll before it's paid out — corrections are easier before payroll runs.",
        ],
      },
    ],
    takeaways: [
      "Worked hours = elapsed time minus unpaid breaks.",
      "Overnight shifts cross midnight — check they're not recorded as negative.",
      "Verify breaks and overtime against your contract before signing.",
    ],
    relatedTools: ["timesheet-calculator", "time-card-pay-calculator"],
  },
  {
    slug: "caffeine-and-sleep",
    title: "Caffeine & Sleep: How Long It Stays in Your System",
    description:
      "How caffeine half-life works, when to stop drinking coffee to protect your sleep, and how to read a caffeine decay curve without giving up your morning cup.",
    readingTime: "5 min read",
    updated: "December 2026",
    intro:
      "Caffeine has a half-life of about 5 to 6 hours — meaning half of it is still in your system that many hours after your last cup. That afternoon espresso can cut into your sleep even if you fall asleep fine, because it reduces deep sleep quality. This guide explains the math and how to time caffeine around bedtime.",
    sections: [
      {
        heading: "How caffeine half-life works",
        paragraphs: [
          "After a 100 mg cup of coffee, roughly 50 mg remains after 5–6 hours, 25 mg after 10–12 hours, and traces can last into the next morning. Caffeine blocks adenosine, the chemical that builds sleep pressure during the day.",
          "Everyone metabolizes caffeine at a different rate. Genetics, age, pregnancy, and some medications can stretch or shorten the half-life.",
        ],
        bullets: [
          "Half-life ≈ 5–6 hours for most adults.",
          "Quarter-life ≈ 10–12 hours.",
          "Timing matters more than total amount.",
        ],
      },
      {
        heading: "When to stop caffeine",
        paragraphs: [
          "A common rule: stop caffeine 8 to 10 hours before bedtime. If you sleep at 23:00, your last coffee should be around 13:00–15:00. Sensitive people may need to stop by midday.",
          "It's not just coffee — tea, energy drinks, some sodas, and even chocolate contain caffeine. The total adds up.",
        ],
      },
      {
        heading: "Better sleep without quitting",
        paragraphs: [
          "Front-load caffeine to the morning and switch to decaf or water in the afternoon. If you need a pre-workout coffee, train earlier in the day so the caffeine clears before bedtime.",
          "Track your sleep for a week — if you wake up unrefreshed even after 7–8 hours, try moving your last caffeine earlier and see if it changes.",
        ],
      },
    ],
    takeaways: [
      "Half of caffeine remains after 5–6 hours.",
      "Stop caffeine 8–10 hours before bed as a starting rule.",
      "Track your sleep to find your personal cutoff.",
    ],
    relatedTools: ["caffeine-half-life-calculator", "sleep-calculator"],
  },
  {
    slug: "pregnancy-due-date-vs-ultrasound",
    title: "Pregnancy Due Date: LMP Estimate vs Ultrasound",
    description:
      "How the LMP-based due date estimate works, why an early ultrasound can shift it, and what to discuss with your midwife or doctor.",
    readingTime: "5 min read",
    updated: "December 2026",
    intro:
      "The standard pregnancy due date is estimated from the first day of your last menstrual period (LMP) — about 280 days, adjusted for cycle length. But an early ultrasound measures the embryo directly and can give a more accurate due date, especially if your cycles are irregular or you're unsure of your LMP.",
    sections: [
      {
        heading: "The LMP estimate",
        paragraphs: [
          "Naegele's rule adds 280 days (40 weeks) to the first day of your last period, then adjusts for cycle length. A 30-day cycle adds 2 days; a 26-day cycle subtracts 2. This counts pregnancy from the LMP, not from conception.",
          "It assumes regular ovulation around day 14. If your cycles are irregular, you ovulate later, or you conceived shortly after a pill or miscarriage, the LMP date can be off by a week or more.",
        ],
        bullets: [
          "Due date ≈ LMP + 280 days, adjusted for cycle length.",
          "Counts from LMP, not conception.",
          "Assumes regular, ~28-day cycles.",
        ],
      },
      {
        heading: "The ultrasound estimate",
        paragraphs: [
          "An early ultrasound (ideally between 8 and 14 weeks) measures the embryo's crown-rump length to date the pregnancy. This is usually more accurate than LMP because it measures actual development rather than assuming a cycle pattern.",
          "If the ultrasound due date differs from the LMP date by more than about a week, your care provider may update the official due date based on the scan.",
        ],
      },
      {
        heading: "What to discuss with your care provider",
        paragraphs: [
          "Bring your LMP date and your usual cycle length. Ask whether an early ultrasound is recommended, especially if your periods are irregular. Remember: only about 1 in 25 babies arrive on the exact due date — most come within a couple of weeks either side.",
        ],
        bullets: [
          "Share your LMP and cycle length.",
          "Ask about an early ultrasound if cycles are irregular.",
          "Treat the due date as a planning window, not a deadline.",
        ],
      },
    ],
    takeaways: [
      "LMP estimate ≈ LMP + 280 days, cycle-adjusted.",
      "Early ultrasound is usually more accurate.",
      "Due date is a window — most births happen within two weeks either side.",
    ],
    relatedTools: ["pregnancy-due-date-calculator", "age-calculator", "date-calculator"],
  },
];

export const guideBySlug = new Map(guides.map((guide) => [guide.slug, guide]));
