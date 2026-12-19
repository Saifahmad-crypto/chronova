import type { ToolContent } from "../../../content";

/** Spanish body copy for the Calendar Holidays category. */
const tools: Record<string, ToolContent> = {
  "monthly-calendar": {
    seoTitle: "Calendario mensual — calendario del mes",
    seoDescription:
      "Ve el calendario completo del mes, fechas y fiestas. Navega por el calendario y observa fechas específicas.",
    intro:
      "Ve el calendario completo del mes. Navega entre varios meses y observa fiestas y fechas importantes.",
    howTo: [
      "Selecciona el mes.",
      "Selecciona el año.",
      "Observa fiestas y fechas importantes.",
    ],
    faqs: [],
    ui: {
      blockName: "calendario mensual",
      month: "mes",
      year: "año",
      prev: "anterior",
      next: "siguiente",
      calculate: "ver",
      clear: "restablecer",
      result: "resultado",
    },
  },
  "week-number": {
    seoTitle: "número de semana — determina el número de semana",
    seoDescription:
      "Determina qué número de semana cualquier fecha tiene.",
    intro:
      "Determina qué número de semana cualquier fecha tiene y su posición dentro del año.",
    howTo: [
      "Introduce una fecha.",
      "Observa el número de semana.",
      "Observa la posición dentro del año.",
    ],
    faqs: [],
    ui: {
      blockName: "número de semana",
      date: "fecha",
      week: "semana",
      year: "año",
      calculate: "determina",
      clear: "restablecer",
      result: "resultado",
    },
  },
  "yearly-calendar": {
    seoTitle: "calendario anual — calendario del año",
    seoDescription:
      "Ve el calendario completo del año, meses y fiestas. Navega por el año y observa meses específicos.",
    intro:
      "Ve el calendario completo del año. Navega entre varios meses y observa fiestas y fechas importantes.",
    howTo: [
      "Selecciona el año.",
      "Observa los meses.",
      "Observa fiestas y fechas importantes.",
    ],
    faqs: [],
    ui: {
      blockName: "calendario anual",
      year: "año",
      prev: "anterior",
      next: "siguiente",
      calculate: "ver",
      clear: "restablecer",
      result: "resultado",
    },
  },
  "calendar-generator": {
    seoTitle: "generador de calendario — crea un calendario personalizado",
    seoDescription:
      "Crea un calendario personalizado para un mes y año específicos.",
    intro:
      "Crea un calendario personalizado para un mes y año específicos. Introduce la fecha de inicio y la fecha final.",
    howTo: [
      "Selecciona el mes.",
      "Introduce el año.",
      "Genera un calendario personalizado.",
    ],
    faqs: [],
    ui: {
      blockName: "generador de calendario",
      month: "mes",
      year: "año",
      generate: "generar",
      clear: "restablecer",
      result: "resultado",
    },
  },
  "holiday-finder": {
    seoTitle: "buscador de fiestas — encuentra fiestas",
    seoDescription:
      "Busca fiestas y fechas importantes por mes y año.",
    intro:
      "Busca fiestas y fechas importantes por mes y año. Introduce el mes y el año.",
    howTo: [
      "Introduce el mes.",
      "Introduce el año.",
      "Observa las fiestas.",
    ],
    faqs: [],
    ui: {
      blockName: "buscador de fiestas",
      month: "mes",
      year: "año",
      find: "encontrar",
      clear: "restablecer",
      result: "resultado",
    },
  },
  "long-weekend-finder": {
    seoTitle: "encontrar fines de semana largos — encuentra fines de semana largos",
    seoDescription:
      "Encuentra fines de semana largos (fin de semana de 3-4 días) por mes y año.",
    intro:
      "Encuentra fines de semana largos (fin de semana de 3-4 días) por mes y año. Planifica vacaciones alrededor de fines de semana largos.",
    howTo: [
      "Introduce el mes.",
      "Introduce el año.",
      "Observa fines de semana largos.",
    ],
    faqs: [],
    ui: {
      blockName: "encontrar fines de semana largos",
      month: "mes",
      year: "año",
      find: "encontrar",
      clear: "restablecer",
      result: "resultado",
    },
  },
  "printable-calendar": {
    seoTitle: "calendario imprimible — calendario para imprimir",
    seoDescription:
      "Crea y imprime calendarios personalizables.",
    intro:
      "Crea y imprime calendarios personalizables. Selecciona mes, año y opciones.",
    howTo: [
      "Selecciona el mes.",
      "Introduce el año.",
      "Selecciona las opciones de impresión.",
      "Imprime o descarga.",
    ],
    faqs: [],
    ui: {
      blockName: "calendario imprimible",
      month: "mes",
      year: "año",
      includeHolidays: "incluir fiestas",
      format: "formato",
      generate: "generar",
      clear: "restablecer",
      result: "resultado",
    },
  },
  "calendar-week-converter": {
    seoTitle: "convertidor de semana calendario — convierte entre fechas y números de semana",
    seoDescription:
      "Convierte entre fechas calendario y números de semana.",
    intro:
      "Convierte entre fechas calendario y números de semana. Conoce la relación entre número de semana y fecha.",
    howTo: [
      "Introduce una fecha o número de semana.",
      "Convierte entre fecha y semana.",
      "Observa el resultado.",
    ],
    faqs: [],
    ui: {
      blockName: "convertidor de semana calendario",
      date: "fecha",
      week: "semana",
      year: "año",
      convert: "convierte",
      clear: "restablecer",
      result: "resultado",
    },
  },
  "ics-event-generator": {
    seoTitle: "generador de eventos ICS — genera archivos ICS",
    seoDescription:
      "Genera archivos ICS para eventos de calendario.",
    intro:
      "Genera archivos ICS para eventos de calendario. Introduce los detalles del evento y descarga el archivo ICS.",
    howTo: [
      "Nombre del evento.",
      "Fecha y hora del evento.",
      "Descarga el archivo ICS.",
    ],
    faqs: [],
    ui: {
      blockName: "generador de eventos ICS",
      eventName: "nombre del evento",
      startDate: "fecha de inicio",
      startTime: "hora de inicio",
      endDate: "fecha final",
      endTime: "hora final",
      generate: "generar",
      clear: "restablecer",
      result: "resultado",
      ics: "ICS",
    },
  },
  "moon-phase-calculator": {
    seoTitle: "calculadora de fase lunar — determina la fase de la luna",
    seoDescription:
      "Determina la fase de la luna para cualquier fecha.",
    intro:
      "Determina la fase de la luna para cualquier fecha. Introduce una fecha y observa la fase lunar.",
    howTo: [
      "Introduce una fecha.",
      "Observa la fase lunar.",
      "Observa información del ciclo lunar.",
    ],
    faqs: [],
    ui: {
      blockName: "calculadora de fase lunar",
      date: "fecha",
      calculate: "determina",
      clear: "restablecer",
      result: "resultado",
      phase: "fase",
      newMoon: "luna nueva",
      fullMoon: "luna llena",
    },
  },
  "season-calculator": {
    seoTitle: "calculadora de estación — determina la estación",
    seoDescription:
      "Determina la estación para cualquier fecha.",
    intro:
      "Determina la estación para cualquier fecha. Introduce una fecha y observa la estación.",
    howTo: [
      "Introduce una fecha.",
      "Observa la estación.",
      "Observa información de la estación.",
    ],
    faqs: [],
    ui: {
      blockName: "calculadora de estación",
      date: "fecha",
      calculate: "determina",
      clear: "restablecer",
      result: "resultado",
      season: "estación",
      spring: "primavera",
      summer: "verano",
      monsoon: "monzón",
      autumn: "otoño",
      winter: "invierno",
    },
  },
};

export default tools;
