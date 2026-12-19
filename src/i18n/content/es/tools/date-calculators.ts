import type { ToolContent } from "../../../content";

/** Spanish body copy for the Date Calculators category. */
const tools: Record<string, ToolContent> = {
  "add-days": {
    seoTitle: "Añadir días a la fecha — calculadora de fecha",
    seoDescription:
      "Agrega cualquier número de días calendarios a cualquier fecha y observa la fecha resultante, el número de semana y el día del año. Los finales de mes y los años bisiestos se manejan correctamente.",
    intro:
      "Añade días a cualquier fecha y obtén resultados precisos — número de semana, ISO week number y día del año. Los finales de mes y los años bisiestos se manejan correctamente, por lo que puedes avanzar en días, semanas o meses con tranquilidad.",
    howTo: [
      "Selecciona la fecha inicial — por defecto es hoy.",
      "Ingresa la número de días a sumar. Los valores negativos restan.",
      "Observa la fecha resultante, el número de semana y el día del año.",
    ],
    faqs: [
      {
        question: "¿Añadir días mueve correctamente los meses y los años?",
        answer:
          "Sí. Los días se suman como días civiles basados en UTC, por lo que la longitud de los meses, los años bisiestos y los límites del año se respetan todos.",
      },
      {
        question: "¿Puedo restar días con esta herramienta?",
        answer: "Sí — ingresa un número negativo para restar, o usa la herramienta Subtract Days separada.",
      },
      {
        question: "¿Importa la hora del día?",
        answer: "No. Es un cálculo de fecha de calendario simple; la hora y el timezonse ignoran.",
      },
    ],
    ui: {
      blockName: "Añadir días",
      days: "días",
      result: "resultado",
      from: "desde",
      to: "hasta",
      calculate: "calcular",
      clear: "restablecer",
    },
  },
  "age-calculator": {
    seoTitle: "calculadora de edad — años, meses y días exactos",
    seoDescription:
      "Calcula la edad exacta en años, meses y días desde la fecha de nacimiento. También muestra días totales, nacimiento del día de la semana y falta hasta el próximo cumpleaños.",
    intro:
      "Calcula la edad exacta en años, meses y días desde la fecha de nacimiento. También muestra días totales, nacimiento del día de la semana y falta hasta el próximo cumpleaños.",
    howTo: [
      "Ingresa la fecha de nacimiento.",
      "Cambia a “Age at date” para calcular la edad en cualquier otra fecha — como un próximo cumpleaños — o presiona Use today para restablecer.",
      "Observa la edad exacta en años, meses y días, luego los meses totales, semanas y días.",
    ],
    faqs: [
      {
        question: "¿Cómo se calcula la edad?",
        answer:
          "Primero años completos, luego meses completos, luego días restantes. Por ejemplo, una persona nacida el 15 de enero de 2000 tiene 26 años, 1 mes y 23 días el 10 de marzo de 2026 — no simplemente 365.25 divididos por una cifra.",
      },
      {
        question: "¿Cuándo cumpleaños de una persona nacida el 29 de febrero?",
        answer:
          "En años no bisiestos, el aniversario se considera el 28 de febrero, y el último día del mes. Por lo tanto, una persona nacida el 29 de febrero de 2000 tendrá 26 años (26 años, 0 meses, 0 días) el 28 de febrero de 2026, próximo cumpleaños 28 de febrero de 2027, luego próximo año bisesto 29 de febrero de 2028.",
      },
      {
        question: "¿Qué significan “meses totales” y “días totales”?",
        answer:
          "Estos dan la misma edad en una sola unidad: los meses totales cuentan todos los años y meses completos, mientras que los días totales y las semanas cuentan cada día calendario desde la fecha de nacimiento hasta la fecha de referencia. Los años bisiestos se incluyen, por lo que el promedio de año de 365.25 días nunca se asume.",
      },
      {
        question: "¿Puedo calcular la edad en una fecha futura?",
        answer:
          "Sí, siempre que “Age at date” no sea anterior a la fecha de nacimiento. Sirve para saber qué edad tendrás en un evento futuro. Si la fecha de referencia es anterior al nacimiento, la herramienta explica el problema en lugar de mostrar una edad negativa.",
      },
    ],
    ui: {
      blockName: "calculadora de edad",
      age: "edad",
      birthDate: "fecha de nacimiento",
      atDate: "en la fecha",
      calculate: "calcular",
      clear: "restablecer",
      result: "resultado",
      totalDays: "días totales",
      weeks: "semanas",
      years: "años",
      months: "meses",
      nextBirthday: "próximo cumpleaños",
    },
  },
  "age-difference-calculator": {
    seoTitle: "calculadora de diferencia de edad — diferencia exacta entre dos fechas",
    seoDescription:
      "Compara dos fechas de nacimiento para conocer la diferencia exacta en años, meses y días, junto con días totales, semanas, horas y minutos.",
    intro:
      "Compara dos fechas de nacimiento para conocer la diferencia exacta en años, meses y días, junto con días totales, semanas, horas y minutos. Ambas fechas se tratan como fechas de calendario y toda la cálculo se realiza en tu navegador.",
    howTo: [
      "Ingresa la primera fecha de nacimiento.",
      "Ingresa la segunda fecha de nacimiento — el orden no importa.",
      "Observa la diferencia exacta en años, meses y días, junto con días totales, semanas, horas y minutos.",
    ],
    faqs: [
      {
        question: "¿En qué orden deben ponerse las fechas?",
        answer:
          "Cualquier orden sirve. La calculadora ajusta automáticamente la primera fecha hacia adelante y muestra la diferencia como una duración positiva, por lo que el resultado es el mismo cualquiera que rellenes primero.",
      },
      {
        question: "¿Cómo se cuentan los meses y los días?",
        answer:
          "Se cuentan los meses completos desde la primera fecha, y si es necesario, se limitan los días del mes final (por ejemplo, 31 enero + 1 mes = 28/29 febrero). Luego se cuentan los días restantes desde la primera fecha hasta la segunda.",
      },
      {
        question: "¿Importa la hora del nacimiento?",
        answer:
          "No. Ambas fechas se tratan como fechas de calendario puro; la hora no afecta el resultado.",
      },
    ],
    ui: {
      blockName: "diferencia de edad",
      firstDate: "primera fecha",
      secondDate: "segunda fecha",
      calculate: "calcular",
      clear: "restablecer",
      result: "resultado",
      years: "años",
      months: "meses",
      days: "días",
      hours: "horas",
      minutes: "minutos",
    },
  },
  "business-days-calculator": {
    seoTitle: "calculadora de días laborables — cálculo de días laborables",
    seoDescription:
      "Cuenta el número de días laborables entre dos fechas, excluyendo fines de semana y fiestas. Calcula la diferencia en días calendario en lugar de fechas.",
    intro:
      "Cuenta el número de días laborables entre dos fechas, excluyendo fines de semana y fiestas. La resultado se muestra en días laborables.",
    howTo: [
      "Ingresa la primera fecha.",
      "Ingresa la segunda fecha.",
      "Selecciona una lista de fiestas si lo deseas.",
      "Observa el resultado en días laborables.",
    ],
    faqs: [],
    ui: {
      blockName: "días laborables",
      startDate: "fecha de inicio",
      endDate: "fecha final",
      includeWeekends: "incluir fines de semana",
      calculate: "calcular",
      clear: "restablecer",
      result: "resultado",
      businessDays: "días laborables",
      holidays: "fiestas",
    },
  },
  "leap-year": {
    seoTitle: "año bisiesto calculator — ¿es un año bisiesto?",
    seoDescription:
      "Comprueba si un año es bisesto y obtén información relacionada.",
    intro:
      "Comprueba si un año es bisesto. En un año bisesto, febrero tiene 29 días en lugar de los habituales 28.",
    howTo: [
      "Ingresa el año que quieres comprobar.",
      "Observa si el año es bisesto.",
      "Observa los resultados relacionados con el año bisesto.",
    ],
    faqs: [],
    ui: {
      blockName: "año bisiesto",
      year: "año",
      calculate: "comprobar",
      clear: "restablecer",
      result: "resultado",
      isLeap: "es año bisiesto",
      notLeap: "no es año bisiesto",
      february: "febrero",
    },
  },
  "subtract-days": {
    seoTitle: "Restar días de la fecha — calculadora de fecha",
    seoDescription:
      "Resta cualquier número de días calendarios de cualquier fecha y observa la fecha resultante, el número de semana y el día del año. Los finales de mes y los años bisiestos se manejan correctamente.",
    intro:
      "Resta días de cualquier fecha y obtén resultados precisos — número de semana, ISO week number y día del año. Los finales de mes y los años bisiestos se manejan correctamente, por lo que puedes avanzar en días, semanas o meses con tranquilidad.",
    howTo: [
      "Selecciona la fecha inicial — por defecto es hoy.",
      "Ingresa la número de días a restar. Los valores negativos suman.",
      "Observa la fecha resultante, el número de semana y el día del año.",
    ],
    faqs: [],
    ui: {
      blockName: "Restar días",
      days: "días",
      result: "resultado",
      from: "desde",
      to: "hasta",
      calculate: "calcular",
      clear: "restablecer",
    },
  },
  "date-difference": {
    seoTitle: "calculadora de diferencia de fechas — diferencia entre dos fechas",
    seoDescription:
      "Determina la diferencia entre dos fechas en días, semanas, meses y años con resultados.",
    intro:
      "Determina la diferencia entre dos fechas en días, semanas, meses y años. El resultado se dará en estas unidades de tiempo.",
    howTo: [
      "Ingresa la primera fecha.",
      "Ingresa la segunda fecha.",
      "Observa la diferencia entre las dos fechas.",
    ],
    faqs: [],
    ui: {
      blockName: "diferencia de fechas",
      startDate: "fecha de inicio",
      endDate: "fecha final",
      calculate: "calcular",
      clear: "restablecer",
      result: "resultado",
      difference: "diferencia",
      days: "días",
      weeks: "semanas",
      months: "meses",
      years: "años",
    },
  },
  "day-of-week": {
    seoTitle: "calculadora de día — qué día es",
    seoDescription:
      "Determina el día de la semana para cualquier fecha dada.",
    intro:
      "Dale cualquier fecha de calendario y descubre qué día de la semana es. Desde domingo hasta sábado, te tengo cubierto.",
    howTo: [
      "Ingresa una fecha.",
      "Observa el nombre del día.",
    ],
    faqs: [],
    ui: {
      blockName: "día",
      date: "fecha",
      calculate: "determina",
      clear: "restablecer",
      result: "resultado",
      dayName: "nombre del día",
    },
  },
  "year-progress": {
    seoTitle: "progreso del año — cuánto del año ha pasado",
    seoDescription:
      "Descubre cuánto del año ha pasado y cuánto queda, en días, semanas y meses.",
    intro:
      "Descubre cuánto del año ha pasado y cuánto queda. Observa los resultados en días, semanas y meses del año calendario.",
    howTo: [
      "Ingresa un año.",
      "Observa el porcentaje de progreso.",
      "Observa los días, semanas y meses transcurridos y restantes.",
    ],
    faqs: [],
    ui: {
      blockName: "progreso del año",
      year: "año",
      calculate: "calcular",
      clear: "restablecer",
      result: "resultado",
      progress: "progreso",
      percent: "porcentaje",
      remaining: "restante",
      days: "días",
      weeks: "semanas",
      months: "meses",
    },
  },
  "yearly-progress": {
    seoTitle: "progreso anual — cuánto del año ha pasado",
    seoDescription:
      "Descubre cuánto del año ha pasado y cuánto queda, en días, semanas y meses.",
    intro:
      "Descubre cuánto del año ha pasado y cuánto queda. Observa los resultados en días, semanas y meses del año calendario.",
    howTo: [
      "Ingresa un año.",
      "Observa el porcentaje de progreso.",
      "Observa los días, semanas y meses transcurridos y restantes.",
    ],
    faqs: [],
    ui: {
      blockName: "progreso anual",
      year: "año",
      calculate: "calcular",
      clear: "restablecer",
      result: "resultado",
      progress: "progreso",
      percent: "porcentaje",
      remaining: "restante",
      days: "días",
      weeks: "semanas",
      months: "meses",
    },
  },
  "date-duration-calculator": {
    seoTitle: "calculadora de duración — cálculo de duración de tiempo",
    seoDescription:
      "Calcula una duración de tiempo en días, semanas, meses o años.",
    intro:
      "Calcula una duración de tiempo en días, semanas, meses o años. Introduce la fecha de inicio y la fecha de fin y observa el resultado.",
    howTo: [
      "Ingresa la fecha de inicio.",
      "Ingresa la fecha de fin.",
      "Observa la duración de tiempo resultante.",
    ],
    faqs: [],
    ui: {
      blockName: "duración",
      startDate: "fecha de inicio",
      endDate: "fecha final",
      calculate: "calcular",
      clear: "restablecer",
      result: "resultado",
      duration: "duración",
      days: "días",
      weeks: "semanas",
      months: "meses",
      years: "años",
    },
  },
  "payment-due-date-calculator": {
    seoTitle: "calculadora de fecha de pago — calcular fecha de pago",
    seoDescription:
      "Calcula la fecha de vencimiento de un préstamo o pago, con tasa de interés y fecha de inicio.",
    intro:
      "Calcula la fecha de vencimiento de un préstamo o pago. Introduce la cantidad del préstamo, la tasa de interés y la fecha de inicio y observa el resultado.",
    howTo: [
      "Ingresa la cantidad del préstamo.",
      "Ingresa la tasa de interés anual.",
      "Ingresa la fecha de inicio.",
      "Observa la fecha de vencimiento resultante.",
    ],
    faqs: [],
    ui: {
      blockName: "fecha de pago",
      loanAmount: "cantidad del préstamo",
      interestRate: "tasa de interés",
      startDate: "fecha de inicio",
      calculate: "calcular",
      clear: "restablecer",
      result: "resultado",
      dueDate: "fecha de vencimiento",
      totalInterest: "interés total",
    },
  },
  "random-date-generator": {
    seoTitle: "generador de fecha aleatoria — genera una fecha aleatoria",
    seoDescription:
      "Genera una fecha aleatoria dentro de un rango especificado.",
    intro:
      "Genera una fecha aleatoria dentro de un rango especificado. Introduce la fecha de inicio y la fecha final y observa el resultado.",
    howTo: [
      "Ingresa la fecha de inicio.",
      "Ingresa la fecha final.",
      "Genera una fecha aleatoria.",
    ],
    faqs: [],
    ui: {
      blockName: "fecha aleatoria",
      startDate: "fecha de inicio",
      endDate: "fecha final",
      generate: "generar",
      clear: "restablecer",
      result: "resultado",
      date: "fecha",
    },
  },
  "recurring-date-calculator": {
    seoTitle: "calculadora de fecha recurrente — crea fechas recurrentes",
    seoDescription:
      "Crea fechas recurrentes con un intervalo regular, como anuales vacaciones o reuniones mensuales.",
    intro:
      "Crea fechas recurrentes con un intervalo regular, como anuales vacaciones o reuniones mensuales. Introduce la fecha de inicio, el intervalo recurrente y la fecha final.",
    howTo: [
      "Ingresa la fecha de inicio.",
      "Selecciona el intervalo recurrente (día, semana, mes, año).",
      "Ingresa la fecha final (opcional).",
      "Genera las fechas recurrentes.",
    ],
    faqs: [],
    ui: {
      blockName: "fecha recurrente",
      startDate: "fecha de inicio",
      interval: "intervalo",
      unit: "unidad",
      endDate: "fecha final",
      generate: "generar",
      clear: "restablecer",
      result: "resultado",
    },
  },
  "season-calculator": {
    seoTitle: "season-calculator calculator — season calculator",
    intro: "Pick a date and a hemisphere to get the current astronomical season with a countdown, plus the exact equinox and solstice instants for that year.",
    ui: {
      blockName: "Season",
      from: "From",
      to: "To",
      startDate: "Start date",
      endDate: "End date",
      weekday: "Weekday",
      nth: "Nth",
      month: "Month",
      find: "Find",
      list: "List",
      resultLabel: "Result",
      occurrences: "Occurrences",
      noOccurrences: "No occurrences",
      error: "Error",
      generate: "Generate",
      clear: "Clear",
    },
  },
  "shift-planner": {
    seoTitle: "shift-planner calculator — shift planner",
    intro: "Build a weekly shift roster for your team. Pick a pattern and assign employees to see the full week laid out day by day.",
    ui: {
      blockName: "Shift planner",
      from: "From",
      to: "To",
      startDate: "Start date",
      weekday: "Weekday",
      nth: "Nth",
      month: "Month",
      find: "Find",
      list: "List",
      resultLabel: "Result",
      occurrences: "Occurrences",
      noOccurrences: "No occurrences",
      error: "Error",
      generate: "Generate",
      clear: "Clear",
      hours: "Hours",
    },
  },
  "sleep-calculator": {
    seoTitle: "sleep-calculator calculator — sleep calculator",
    intro: "Waking up in the middle of a deep sleep cycle can leave you groggy. This calculator works backwards and forwards from 90-minute sleep cycles to suggest bedtimes and wake-up times.",
    ui: {
      blockName: "Sleep calculator",
      from: "From",
      to: "To",
      startDate: "Start date",
      weekday: "Weekday",
      nth: "Nth",
      month: "Month",
      find: "Find",
      list: "List",
      resultLabel: "Result",
      occurrences: "Occurrences",
      noOccurrences: "No occurrences",
      error: "Error",
      generate: "Generate",
      clear: "Clear",
      hours: "Hours",
      minutes: "Minutes",
    },
  },
  "time-calculator": {
    seoTitle: "time-calculator calculator — time calculator",
    intro: "Add or subtract a duration from a time, or find the difference between two times. Handles midnight rollover, AM/PM parsing and day shifts.",
    ui: {
      blockName: "Time calculator",
      from: "From",
      to: "To",
      startDate: "Start time",
      weekday: "Weekday",
      nth: "Nth",
      month: "Month",
      find: "Find",
      list: "List",
      resultLabel: "Result",
      occurrences: "Occurrences",
      noOccurrences: "No occurrences",
      error: "Error",
      generate: "Calculate",
      clear: "Clear",
    },
  },
  "time-card-calculator": {
    seoTitle: "time-card-calculator calculator — time card calculator",
    intro: "Calculate hours worked and estimated pay for a single shift from clock-in, clock-out, unpaid break, and optional daily overtime rules.",
    ui: {
      blockName: "Time card calculator",
      from: "From",
      to: "To",
      startDate: "Start time",
      weekday: "Weekday",
      nth: "Nth",
      month: "Month",
      find: "Find",
      list: "List",
      resultLabel: "Result",
      occurrences: "Occurrences",
      noOccurrences: "No occurrences",
      error: "Error",
      generate: "Calculate",
      clear: "Clear",
      hours: "Hours",
      minutes: "Minutes",
      rate: "Rate",
      pay: "Pay",
    },
  },
  "expiry-date-calculator": {
    seoTitle: "calculadora de fecha de caducidad — fecha de caducidad de producto",
    seoDescription:
      "Determina la fecha de caducidad de un producto basándote en la fecha de empaquetado y la vida útil.",
    intro:
      "Determina la fecha de caducidad de un producto basándote en la fecha de empaquetado y la vida útil. Introduce la fecha de empaquetado y la vida útil en meses.",
    howTo: [
      "Ingresa la fecha de empaquetado.",
      "Ingresa la vida útil (en meses).",
      "Observa la fecha de caducidad resultante.",
    ],
    faqs: [],
    ui: {
      blockName: "fecha de caducidad",
      packDate: "fecha de empaquetado",
      shelfLife: "vida útil",
      months: "meses",
      calculate: "calcular",
      clear: "restablecer",
      result: "resultado",
      expiryDate: "fecha de caducidad",
    },
  },
  "time-calculator": {
    seoTitle: "calculadora de tiempo — cálculo de tiempo",
    seoDescription:
      "Añade o resta tiempo, con horas, minutos, segundos.",
    intro:
      "Añade o resta tiempo, con horas, minutos, segundos. Introduce la hora inicial y la cantidad.",
    howTo: [
      "Introduce la hora inicial.",
      "Introduce los horas, minutos, segundos a añadir o restar.",
      "Observa el tiempo resultante.",
    ],
    faqs: [],
    ui: {
      blockName: "tiempo",
      startTime: "hora inicial",
      hours: "horas",
      minutes: "minutos",
      seconds: "segundos",
      add: "añadir",
      subtract: "restar",
      calculate: "calcular",
      clear: "restablecer",
      result: "resultado",
      time: "tiempo",
    },
  },
};

export default tools;
