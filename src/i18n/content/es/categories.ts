import type { CategoryContent } from "../../content";

/** Spanish copy for the seven tool categories (Phase 2 content overlay). */
const categories: Record<string, CategoryContent> = {
  "world-time": {
    name: "Hora mundial y zonas horarias",
    shortName: "Hora mundial",
    description:
      "Compara las horas locales entre ciudades y convierte entre zonas horarias IANA, con el horario de verano resuelto.",
    example: "Reloj mundial, conversor de zonas horarias y diferencia horaria",
  },
  "date-calculators": {
    name: "Calculadoras de fechas",
    shortName: "Calculadoras de fechas",
    description:
      "Calcula duraciones, plazos, edades y diferencias entre fechas — con fechas de calendario, independientes de la zona horaria.",
    example: "Días entre fechas, edad y días laborables",
  },
  "timers-clocks": {
    name: "Temporizadores y relojes",
    shortName: "Temporizadores",
    description:
      "Un cronómetro, un temporizador regresivo y una cuenta atrás de fechas — precisos incluso con la pestaña en segundo plano.",
    example: "Cronómetro, temporizador y cuenta atrás de eventos",
  },
  "meeting-scheduling": {
    name: "Reuniones y planificación",
    shortName: "Planificación",
    description:
      "Superpone el horario laboral entre zonas horarias y elige una hora de reunión que le sirva a todos.",
    example: "Planificador de reuniones y solapamiento de horarios",
  },
  "calendar-holidays": {
    name: "Calendario y festivos",
    shortName: "Calendario",
    description:
      "Explora meses, consulta los números de semana ISO y entiende las reglas del calendario detrás de cada fecha.",
    example: "Calendario mensual y números de semana ISO",
  },
  "developer-tools": {
    name: "Marcas de tiempo y herramientas dev",
    shortName: "Herramientas dev",
    description:
      "Convierte marcas de tiempo Unix a fechas ISO y viceversa, con manejo explícito de zona horaria en las entradas.",
    example: "Conversor de marcas de tiempo Unix",
  },
  "personal-time": {
    name: "Utilidades de tiempo personal",
    shortName: "Tiempo personal",
    description:
      "Pequeñas ayudas diarias para rutinas y planificación — ciclos de sueño, fechas límite, cafeína, recordatorios y más.",
    example: "Calculadora de sueño, recordatorios y vida media de cafeína",
  },
};

export default categories;
