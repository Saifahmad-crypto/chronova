import type { ToolContent } from "../../../content";

/** Spanish body copy for the Personal Time category. */
const tools: Record<string, ToolContent> = {
  "anniversary-countdown": {
    seoTitle: "Aniversario Countdown — años y próximo aniversario",
    seoDescription:
      "Countdown en vivo al próximo aniversario, conteggio de años juntos y aniversario guardado en el localStorage de tu navegador.",
    intro:
      "Recuerda los aniversarios que importan. Agrega una etiqueta (opcional) y la fecha inicial de aniversario, y observa el countdown en vivo al próximo aniversario para ver cuántos años faltan. Todo se guarda en el localStorage de tu navegador.",
    howTo: [
      "Etiqueta (opcional) y fecha inicial de aniversario ingresa.",
      "Haz clic en Add anniversary para hacer seguimiento.",
      "La tarjeta muestra la próxima fecha de aniversario, años together y countdown en vivo.",
    ],
    faqs: [
      {
        question: "¿Cómo se cuentan los años together?",
        answer:
          "Años together = año del próximo aniversario menos año inicial. Por ejemplo, una fecha de 2015 llegará a su aniversario de 2026 con 11 años.",
      },
      {
        question: "¿Y el 29 de febrero en aniversario?",
        answer:
          "En años no bisiestos, el aniversario se celebra el 28 de febrero, el último día del mes.",
      },
      {
        question: "¿Es privado mi datos?",
        answer:
          "Sí — los aniversarios solo se quedan en tu localStorage del navegador y nunca se envían en ningún lugar.",
      },
    ],
    ui: {
      blockName: "etiqueta",
      addAnniversary: "añadir aniversario",
      removeAnniversary: "quitar aniversario",
      anniversary: "aniversario",
      label: "etiqueta",
      result: "resultado",
      clear: "restablecer",
    },
  },
  "birthday-countdown": {
    seoTitle: "Birthday Countdown — días hasta el próximo cumpleaños",
    seoDescription:
      "Cuenta los días, horas, minutos y segundos hasta el próximo cumpleaños — 29 de febrero correcto, y el cumpleaños guardado en tu navegador.",
    intro:
      "Cuenta la cuenta regresiva hasta el próximo cumpleaños — tuyo o de cualquiera. Ingresa un nombre (opcional) y fecha de nacimiento y observa los días, horas, minutos y segundos hasta el próximo cumpleaños, junto con la edad que tendrán llegando. Los cumpleaños se guardan en tu navegador.",
    howTo: [
      "Nombre ingresa (opcional) y fecha de nacimiento elige.",
      "Haz clic en Add birthday para ver countdown en vivo.",
      "Los cumpleaños guardados localmente permanecen — Delete para quitarlos.",
    ],
    faqs: [
      {
        question: "¿Cómo se maneja el cumpleaños 29 de febrero?",
        answer:
          "En años no bisiestos, el cumpleaños se celebra el 28 de febrero, último día del mes — práctica común.",
      },
      {
        question: "¿Muestra la edad futura?",
        answer:
          "Sí — cuando se conoce el año de nacimiento, el countdown dice qué edad tendrán en su próximo cumpleaños.",
      },
      {
        question: "¿Dónde se guardan los datos?",
        answer:
          "Los cumpleaños se guardan en el localStorage del navegador. Nunca se suben a un servidor, por lo que se quedan en el dispositivo.",
      },
    ],
    ui: {
      blockName: "nombre",
      addBirthday: "añadir cumpleaños",
      removeBirthday: "quitar cumpleaños",
      birthday: "cumpleaños",
      name: "nombre",
      calculate: "calcular",
      result: "resultado",
      clear: "restablecer",
    },
  },
  "caffeine-half-life-calculator": {
    seoTitle: "Calculadora de hlaf-de caféina — cuánta caféina queda en el cuerpo?",
    seoDescription:
      "Estima cuánta cafeína queda en el cuerpo después de café o bebida energética — half-life configurable, tiempo de corte por la mañana y vista previa de 12 horas.",
    intro:
      "La cafeína no desaparece cuando su efecto se acaba — se limpia lentamente, en la mayoría de los adultos aproximadamente la mitad cada 4 a 6 horas. Cuánta cafeína tomó, cuándo y half-life ingresa — estima cuánta queda ahora, cuándo bajará de 50 mg o 25 mg, y cuánta quedará en las próximas 12 horas.",
    howTo: [
      "Cafeína miligramos ingresa (una taza normal de café filtrado aproximadamente 95 mg; espresso aproximadamente 65 mg; revisa las etiquetas de bebidas energéticas).",
      "Cuando tomó — ya está lleno por defecto, y puede ajustar half-life (5 horas promedio común).",
      "Ahora queda cafeína, estimado cuándo bajará de 50 mg o 25 mg, y tabla de 12 horas.",
    ],
    faqs: [
      {
        question: "¿Qué tan exacto es este calculador de cafeína?",
        answer:
          "Usa un modelo de decaimiento exponencial estándar con half-life elegido. En personas reales la limpieza de cafeína varía muchísimo — genética, embarazo, función hepática, tabaco y algunas medicinas pueden cambiarlo de aproximadamente 2 a 10+ horas. Los resultados son orientación gruesa, no medica.",
      },
      {
        question: "¿Half-life común de cafeína?",
        answer:
          "En adultos sanos comúnmente aproximadamente 5 horas (frecuentemente dicho 3 a 7 horas). Mantemos 5 horas por defecto. Si eres sensitivo a cafeína o tomas café tarde en el día, prueba half-life larga para estimación más cautelosa.",
      },
      {
        question: "¿Cuándo parar cafeína para dormir bien?",
        answer:
          "Muchos expertos en sueño recomiendan parar cafeína aproximadamente 8–10 horas antes de dormir. Porque incluso después de un half-life, mitad de cafeína puede seguir en el cuerpo, un café de las 4 p.m. puede dejar cantidad significativa a las 10 p.m. Los tiempos “hasta bajar de 50 mg / 25 mg” tómense como orientación.",
      },
      {
        question: "¿Tiene en cuenta cuán lento tomas?",
        answer:
          "No — asume que toda la cantidad se tomó en el momento que ingresaste. Sorber sorbo por una hora al inicio da estimación un poco más alta al principio.",
      },
    ],
    ui: {
      blockName: "miligramos de cafeína",
      caffeineMg: "cafeína (mg)",
      whenTaken: "cuando tomó",
      halfLife: "half-life",
      calculate: "calcular",
      clear: "restablecer",
      result: "resultado",
      remaining: "queda restante",
      timeline: "tabla de 12 horas",
    },
  },
  "daily-planner": {
    seoTitle: "Daily Planner — Time Blocking Schedule Builder",
    seoDescription:
      "Plan your day in time blocks. Add, edit and remove blocks with live total of planned time. Saved in browser.",
    intro:
      "Plan your day as a list of time blocks — meetings, deep work, breaks. Block overlaps are checked, total planned time updates live, and your plan is saved only in this browser.",
    howTo: [
      "Add a block: name, start and end time.",
      "If two blocks overlap, notice the overlap warning.",
      "Check total planned time in summary.",
      "Your plan is saved automatically — come back anytime.",
    ],
    faqs: [
      {
        question: "Is my plan uploaded anywhere?",
        answer:
          "No — blocks stay in this browser's localStorage and never leave the device.",
      },
      {
        question: "If blocks overlap?",
        answer:
          "Overlaps are allowed, highlighted in yellow so double-booking shows in time.",
      },
      {
        question: "Does the planner stay all day?",
        answer:
          "It saves the current plan; clear it when you start a new day whenever you want.",
      },
    ],
    ui: {
      blockName: "block name",
      addBlock: "Add block",
      clearDay: "Clear day",
      plannedBlocks: "Planned blocks",
      yourDay: "Your day",
      noBlocksYet: "No blocks yet — add your first one above.",
      removeBlockAria: "Remove block {title}",
      blockMinutes: "{m} min",
      statsOne: "{n} block · {h}h {m}m planned · {free}m free",
      statsMany: "{n} blocks · {h}h {m}m planned · {free}m free",
      overlapsOne: "{n} overlapping block pair: {pairs}",
      overlapsMany: "{n} overlapping block pairs: {pairs}",
      giveName: "Give the block a name.",
      pickTimes: "Pick a valid start and end time.",
      endAfterStart: "The end time must be after the start time.",
      blockAdded: "Block added",
      blockRemoved: "Block removed",
      clearConfirm: "Clear all blocks for today?",
      dayCleared: "Day cleared",
    },
  },
  "date-reminder": {
    seoTitle: "Date Reminder — reminders saved in browser",
    seoDescription:
      "Create and manage date-based reminders saved in browser localStorage, with countdown of remaining days and overdue highlighting.",
    intro:
      "Keep simple date reminders in one place. Add a title and date (optional with time), and see how many days are left for each. Reminders stay in your browser localStorage so they persist between visits, and overdue items show clearly.",
    howTo: [
      "Type a reminder title and pick its date (optional with time).",
      "Press Add reminder to save.",
      "Reminders are sorted by date, with remaining days and overdue status included.",
    ],
    faqs: [
      {
        question: "Where are reminders saved?",
        answer:
          "Reminders are saved in your browser localStorage. They stay on the device and are never uploaded to a server.",
      },
      {
        question: "Will I get notifications?",
        answer:
          "Optionally, yes. Press “Enable browser notifications” and allow — when a reminder comes while the page is open, the local browser notification shows. Nothing goes to a server or push service, and even if you don’t want notifications, remaining days and overdue badges still show in the list.",
      },
      {
        question: "Can I have multiple reminders?",
        answer:
          "Yes — add as many as you want. Each has a unique ID and can be removed individually.",
      },
    ],
    ui: {
      blockName: "reminder title",
      addReminder: "Add reminder",
      removeReminder: "Remove reminder",
      reminder: "Reminder",
      title: "Title",
      date: "Date",
      time: "Time",
      calculate: "Calculate",
      clear: "Reset",
      result: "Result",
      daysLeft: "Days left",
      overdue: "Overdue",
    },
  },
  "event-countdown": {
    seoTitle: "Event Countdown — live countdown saved in browser",
    seoDescription:
      "Create live countdown timers for important events. Each countdown shows remaining days, hours, minutes and seconds and is saved locally in your browser.",
    intro:
      "Create live countdown timers for events that matter. Add an event name and date-time, and watch days, hours, minutes and seconds tick in real time. Every countdown is saved in your browser localStorage, so you’ll find it the next time you visit.",
    howTo: [
      "Add event name and pick its date-time.",
      "Press Add event to start the countdown.",
      "Your events are saved locally — remove anytime with Delete.",
    ],
    faqs: [
      {
        question: "Where are my countdowns saved?",
        answer:
          "Everything stays in your browser localStorage. Nothing is uploaded or sent to a server, so your events stay on the device.",
      },
      {
        question: "What happens when countdown reaches zero?",
        answer:
          "It changes to a message that the event has passed, along with how long ago it was — too.",
      },
      {
        question: "Will countdowns survive page reload?",
        answer:
          "Yes — they are saved in localStorage and reload automatically when you return.",
      },
    ],
    ui: {
      blockName: "event name",
      addEvent: "Add event",
      removeEvent: "Remove event",
      event: "Event",
      name: "Name",
      dateTime: "Date-time",
      calculate: "Calculate",
      clear: "Reset",
      result: "Result",
      timeRemaining: "Time remaining",
      eventExpired: "Event expired",
    },
  },
  "fasting-tracker": {
    seoTitle: "Intermittent Fasting Tracker — 16:8, 18:6, 20:4, OMAD",
    seoDescription:
      "Track your intermittent fasting window live with timer. 16:8, 18:6, 20:4, OMAD and custom methods supported. Runs offline, saved in browser.",
    intro:
      "Track your intermittent fasting timer in live time. Choose a method (16:8, 18:6, 20:4, OMAD or custom), start fasting, and watch progress bar fill. Your sessions and weekly summary are saved only in this browser — nothing leaves the device.",
    howTo: [
      "Choose a method or set custom fasting length.",
      "Press Start fast when starting. Timer counts live.",
      "Press End fast when breaking. Session saves automatically.",
      "Check weekly summary below for total fasting hours and days.",
    ],
    faqs: [
      {
        question: "Does timer keep running if I close the tab?",
        answer:
          "Yes — start time is saved, so when you return the timer continues from where it stopped. Fast ends automatically when you eat.",
      },
      {
        question: "Can I edit or delete a session?",
        answer:
          "Not yet — sessions only accumulate. If needed, you can clear all data from browser settings.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. This is just a tracking tool. Consult a health professional before starting any fasting regimen, especially if you have a medical condition.",
      },
    ],
    ui: {
      blockName: "fasting method",
      fastingMethod: "Fasting method",
      customLength: "Custom length",
      startFast: "Start fast",
      endFast: "End fast",
      calculate: "Calculate",
      clear: "Reset",
      result: "Result",
      session: "Session",
      progress: "Progress",
      weeklySummary: "Weekly summary",
      hoursFasted: "Hours fasted",
    },
  },
  "habit-streak-counter": {
    seoTitle: "Habit Streak Counter — track daily habit continuity",
    seoDescription:
      "Tap each day and track current streak, best streak and total days. Monthly calendar shows continuity at a glance. Saved locally.",
    intro:
      "Make a habit with one tap each day. Mark today complete, watch current streak grow, and see total days so far. Monthly grid makes continuity clear — everything stays in your browser.",
    howTo: [
      "Press Mark today when habit is complete.",
      "Watch current, best and total counters update live.",
      "Use monthly grid to check continuity; click any day to unmark.",
    ],
    faqs: [
      {
        question: "What counts in current streak?",
        answer:
          "Days ending today. If you completed yesterday but not yet today, streak is still alive but at risk — mark today to keep it alive.",
      },
      {
        question: "Where is my data saved?",
        answer:
          "Only in this browser’s localStorage — no account, no sync, no server. Export your preferences backup before clearing browser data.",
      },
      {
        question: "Can I track more than one habit?",
        answer:
          "This page tracks only one habit (counter and grid share the same list). Open different browser profiles, or use for your most important habit.",
      },
    ],
    ui: {
      blockName: "habit",
      markToday: "Mark today",
      habit: "Habit",
      streak: "Streak",
      bestStreak: "Best streak",
      totalDays: "Total days",
      calendar: "Monthly calendar",
      mark: "Mark",
      unmark: "Unmark",
    },
  },
  "pregnancy-due-date-calculator": {
    seoTitle: "Pregnancy Due Date Calculator — estimated due date and pregnancy age",
    seoDescription:
      "Estimate due date from first day of last period and cycle length, with current pregnancy age, trimester and remaining days.",
    intro:
      "Enter your first day of last period (LMP) and typical cycle length and estimate due date using standard Naegele’s rule (LMP + 280 days, adjusted for cycle length). Also shows current pregnancy age in weeks-days, trimester, and remaining days. Everything runs locally in your browser.",
    howTo: [
      "Enter first day of last period (LMP) — bleeding first day.",
      "If your cycle is not typically short or long, keep cycle length 28 days.",
      "Estimated due date, current pregnancy age, trimester and remaining days read.",
    ],
    faqs: [
      {
        question: "How is due date estimated?",
        answer:
          "Standard method adds 280 days (40 weeks) to first day of last period, then adjusts for cycle length: due date = LMP + 280 days + (your cycle length − 28 days). If your cycle is 30 days, for example, two days are added.",
      },
      {
        question: "How accurate is estimated due date?",
        answer:
          "It’s an estimate — only about 1 in 25 babies are born on exact due date, and most births happen a few weeks before or after. Earlier ultrasound is more accurate. Always follow your doctor/midwife advice.",
      },
      {
        question: "How is pregnancy age calculated?",
        answer:
          "Pregnancy is calculated from first day of last period, not from conception — so you’re already two weeks “pregnant” after LMP’s first two weeks. This calculator shows completed weeks and extra days.",
      },
      {
        question: "Is this private?",
        answer:
          "Yes. Your entered dates are only used for calculation and never uploaded or saved to a server.",
      },
    ],
    ui: {
      blockName: "LMP",
      lastMenstrualPeriod: "First day of last period",
      cycleLength: "Cycle length",
      calculate: "Calculate",
      clear: "Reset",
      result: "Result",
      dueDate: "Due date",
      gestationalAge: "Pregnancy age",
      weeks: "Weeks",
      days: "Days",
      trimester: "Trimester",
      weeksDetails: "Completed weeks and extra days",
    },
  },
  "pto-calculator": {
    seoTitle: "PTO Calculator — time off request and balance",
    seoDescription:
      "Learn how many time off days you’ve earned, how much balance remains after taking, and plan time off blocks skipping weekends.",
    intro:
      "How many time off days do you actually have? Enter your annual entitlement, days taken so far, and days carried over — calculator shows your balance, days still accruing, and can also plan time off blocks skipping weekends.",
    howTo: [
      "Enter annual entitlement, days taken so far, and days carried over.",
      "Select your employer’s accrual method.",
      "Use leave planner to see when blocks end.",
    ],
    faqs: [
      {
        question: "‘Available days’ means what?",
        answer:
          "Earned days + carried-over days − days already taken. Year-end estimate assumes you keep accruing through December.",
      },
      {
        question: "Which accrual method should I choose?",
        answer:
          "Monthly: 1/12 of total each month, Weekly/ bi-weekly: total annual amount divided throughout the year, Annual: full entitlement available from day one.",
      },
      {
        question: "How does leave planner count days?",
        answer:
          "It counts working days (Monday–Friday) from your start date and tells which calendar date the block ends — weekend days between don’t consume leave.",
      },
    ],
    ui: {
      blockName: "PTO calculator",
      annualDays: "Annual days",
      takenDays: "Days taken",
      carriedDays: "Carried over days",
      accrualMethod: "Accrual method",
      calculate: "Calculate",
      clear: "Reset",
      result: "Result",
      availableDays: "Available days",
      balance: "Balance",
      planLeave: "Plan time off",
    },
  },
  "retirement-calculator": {
    seoTitle: "Retirement Date Calculator — when can I retire?",
    seoDescription:
      "Enter your birth date and target retirement age and get exact retirement date, with countdown in years, months, weeks and weeks.",
    intro:
      "Get exact date when you’ll reach your target retirement age. Enter your birth date and desired retirement age — you’ll get the date, with countdown in years, months, weeks and days. Everything calculates locally in your browser.",
    howTo: [
      "Enter your birth date.",
      "Set desired retirement age (e.g. 65).",
      "Read retirement date and countdown below.",
    ],
    faqs: [
      {
        question: "Is retirement age the same everywhere?",
        answer:
          "No — pension age varies by country and plan (60, 62, 65, 67…). Enter the age applicable to your plan; this tool just calculates when you’ll reach it.",
      },
      {
        question: "Does it use my actual birth date?",
        answer:
          "Yes — date = birth date + target age, including leap-day handling for 29 February birth dates.",
      },
      {
        question: "Is this financial advice?",
        answer:
          "No. This is just a date calculator — it does not model savings, inflation or pension rules.",
      },
    ],
    ui: {
      blockName: "Retirement calculator",
      birthDate: "Birth date",
      targetAge: "Target age",
      calculate: "Calculate",
      clear: "Reset",
      result: "Result",
      retirementDate: "Retirement date",
      countdown: "Countdown",
      years: "Years",
      months: "Months",
      weeks: "Weeks",
      days: "Days",
    },
  },
  "sleep-calculator": {
    seoTitle: "Sleep Calculator — best bedtime and wake time by sleep cycle",
    seoDescription:
      "Based on 90-minute sleep cycles and 15 minutes to fall asleep, find best bedtime for your planned wake time or best wake time for your planned bedtime.",
    intro:
      "No matter how long you want to sleep, waking up deep in a sleep cycle can make you feel tired. This calculator computes both directions using 90-minute sleep cycles (adding 15 minutes to fall asleep) — best bedtime for your planned wake time, and best wake time for your planned bedtime. All calculations happen in your browser.",
    howTo: [
      "For morning planning: set desired wake time and read suggested bedtime for 6, 5 or 4 sleep cycles.",
      "For night planning: set bedtime and read suggested wake time for 6, 5 or 4 sleep cycles.",
      "Most adults aim for 5 cycles (7.5 hours) as target.",
    ],
    faqs: [
      {
        question: "How does sleep calculator work?",
        answer:
          "It assumes each sleep cycle is about 90 minutes and adds 15 minutes to fall asleep. For planned wake time it subtracts full cycles (with 15-minute buffer) to suggest bedtime; for planned bedtime it adds cycles to suggest wake time.",
      },
      {
        question: "Is 90-minute sleep cycle exact?",
        answer:
          "No — cycles vary roughly between 80 and 110 minutes, and time to fall asleep also varies. Treat these as useful targets, not guarantees. How you feel in the morning is best guidance.",
      },
      {
        question: "How much sleep do I need?",
        answer:
          "Most adults feel best with 7–9 hours nightly. Teenagers and children typically need more. Table shows 6 cycles (approx. 9 hours), 5 cycles (7.5 hours) and 4 cycles (6 hours) so you can choose.",
      },
      {
        question: "If suggested bedtime is already past?",
        answer:
          "Times wrap around midnight, so suggested bedtime for early morning wake can be previous evening. If you’ve passed that time, choose fewer cycles or go to sleep as soon as possible.",
      },
    ],
    ui: {
      blockName: "Sleep calculator",
      wakeTime: "Wake time",
      sleepTime: "Bedtime",
      cycles: "Cycles",
      calculate: "Calculate",
      clear: "Reset",
      result: "Result",
      suggestedSleep: "Suggested bedtime",
      suggestedWake: "Suggested wake time",
      cycles6: "6 cycles (approx. 9 hours)",
      cycles5: "5 cycles (7.5 hours)",
      cycles4: "4 cycles (6 hours)",
    },
  },
  "time-duration-calculator": {
    seoTitle: "Time Duration Calculator — duration between two times",
    seoDescription:
      "Find duration between start and end time, including overnight, in hours-minutes, decimal hours and total minutes.",
    intro:
      "Find how long something lasts. Enter start and end time and see duration in hours-minutes, decimal hours and total minutes — and if end time is before start, calculator understands it as overnight.",
    howTo: [
      "Enter start and end time.",
      "If end time is before start, it’s understood as overnight.",
      "Read duration in hours-minutes, decimal hours and total minutes.",
    ],
    faqs: [
      {
        question: "Can duration be overnight?",
        answer:
          "Yes. If end time is before start, calculator adds 24 hours and tells you duration is overnight.",
      },
      {
        question: "Are seconds shown?",
        answer:
          "Result includes hours-minutes with total seconds, so you can see precise duration down to second.",
      },
      {
        question: "Can it calculate multiple-day spans?",
        answer:
          "This tool compares same-day or overnight times only. For multi-day spans use Working Hours Calculator or Days Between Dates tool.",
      },
    ],
    ui: {
      blockName: "Time duration calculator",
      startTime: "Start time",
      endTime: "End time",
      calculate: "Calculate",
      clear: "Reset",
      result: "Result",
      duration: "Duration",
      hours: "Hours",
      minutes: "Minutes",
      totalMinutes: "Total minutes",
      overnight: "Overnight",
    },
  },
  "time-since": {
    seoTitle: "Time Since Calculator — how long since a date-time",
    seoDescription:
      "See live duration since chosen date-time in days, hours, minutes and seconds.",
    intro:
      "Find how much time has passed since any date-time. Enter past date-time and see live elapsed days, hours, minutes and seconds — if future date entered, calculator shows time until it arrives.",
    howTo: [
      "Pick the past date-time to measure from.",
      "See live elapsed days, hours, minutes and seconds — updates every second.",
      "If future date entered, calculator shows time until it arrives.",
    ],
    faqs: [
      {
        question: "If I enter a future date?",
        answer:
          "Calculator recognizes future date and shows time until it arrives, so output is never confusing.",
      },
      {
        question: "Is result saved?",
        answer:
          "No — this is a live calculator. Use Event Countdown or Date Reminder tool for event tracking between visits.",
      },
      {
        question: "What time zone is used?",
        answer:
          "Date and time are understood in your browser’s local time zone.",
      },
    ],
    ui: {
      blockName: "Time Since",
      pastDate: "Past date-time",
      calculate: "Calculate",
      clear: "Reset",
      result: "Result",
      timeElapsed: "Elapsed time",
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
      untilNow: "Until now",
    },
  },
  "time-unit-converter": {
    seoTitle: "Time Unit Converter — milliseconds, seconds, minutes, hours, days and weeks",
    seoDescription:
      "Instantly convert between milliseconds, seconds, minutes, hours, days and weeks; result shown in every other unit too.",
    intro:
      "Convert a time value to common units — milliseconds, seconds, minutes, hours, days and weeks. Enter value, choose source and target unit, and see conversion instantly, same value in every other unit too.",
    howTo: [
      "Enter the time value to convert.",
      "Choose which unit it is and which to convert to.",
      "See converted value, same value shown in every other unit below.",
    ],
    faqs: [
      {
        question: "Which units are supported?",
        answer:
          "Milliseconds, seconds, minutes, hours, days and weeks. All conversions are based on precise fixed unit definitions (e.g., 1 day = 24 hours).",
      },
      {
        question: "Are months and years included?",
        answer:
          "No — months and years vary in length, so deliberately omitted for precise conversions. Use days or weeks instead.",
      },
    ],
    ui: {
      blockName: "Time unit converter",
      value: "Value",
      fromUnit: "From",
      toUnit: "To",
      convert: "Convert",
      clear: "Reset",
      result: "Result",
      milliseconds: "Milliseconds",
      seconds: "Seconds",
      minutes: "Minutes",
      hours: "Hours",
      days: "Days",
      weeks: "Weeks",
    },
  },
  "weekly-planner": {
    seoTitle: "Weekly Planner — weekly schedule planner",
    seoDescription:
      "Plan your week — add blocks for each day, edit and remove them.",
    intro:
      "Plan your week. Add blocks for each day, set name, start and end time, and visualize your weekly schedule.",
    howTo: [
      "Select a day.",
      "Add block name.",
      "Set start and end time.",
      "Visualize weekly schedule.",
    ],
    faqs: [
      {
        question: "Is my data private?",
        answer:
          "Yes — blocks stay in this browser’s localStorage and never leave the device.",
      },
      {
        question: "Can I track more than one habit?",
        answer:
          "This page tracks only one habit (counter and grid share the same list). Open different browser profiles, or use for your most important habit.",
      },
    ],
    ui: {
      blockName: "Day",
      day: "Day",
      addBlock: "Add block",
      removeBlock: "Remove block",
      habit: "Habit",
      calculate: "Calculate",
      clear: "Reset",
      result: "Result",
    },
  },
};

export default tools;
