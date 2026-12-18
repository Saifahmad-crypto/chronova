import type { ToolContent } from "../../../content";

/** Spanish body copy for the Meeting & Scheduling category. */
const tools: Record<string, ToolContent> = {
  "bell-schedule-generator": {
    seoTitle: "Generador de horario de timbres — Horario escolar",
    seoDescription:
      "Crea un horario de timbres con periodos, descansos y almuerzo. Define la hora de inicio, la duración de cada periodo y los descansos, luego imprime el horario.",
    intro:
      "Monta el horario de timbres de tus clases en segundos — define el inicio del día, la duración del periodo, los descansos y el almuerzo, y lee el horario con las horas exactas de inicio y fin. Imprímelo directamente desde el navegador.",
    howTo: [
      "Define la hora de la primera campana y cuántos periodos tienes.",
      "Elige la duración del periodo y la de cada descanso.",
      "Añade un descanso de almuerzo después del periodo que elijas (opcional).",
      "Imprime el horario con el botón Print.",
    ],
    faqs: [
      {
        question: "¿Puedo renombrar los periodos?",
        answer: "Sí — los nombres de los periodos son editables en los campos de nombre junto a cada ajuste de duración.",
      },
      {
        question: "¿El horario trata el almuerzo distinto de los descansos?",
        answer: "Sí — el almuerzo aparece como su propia fila con su propia duración, colocada después del periodo que elijas.",
      },
      {
        question: "¿Puedo imprimirlo?",
        answer: "Sí — el botón Print view abre el diálogo de impresión de tu navegador con un diseño de horario limpio.",
      },
    ],
  },
  "decimal-hours-converter": {
    seoTitle: "Conversor de horas decimales — Horas a decimal y H:MM",
    seoDescription:
      "Convierte horas decimales a H:MM y viceversa, suma entradas de tarjeta de horas y estima el pago. Hecho para nóminas, timesheets y freelancing.",
    intro:
      "Convierte horas decimales (7.5) a horas:minutos (7:30) y viceversa, suma una columna de entradas de tarjeta de horas y estima el pago a partir de una tarifa por hora. Creado para nóminas, hojas de horas y facturación freelance.",
    howTo: [
      "Introduce horas decimales o H:MM para convertir un valor.",
      "O pega varias entradas para sumarlas.",
      "Añade una tarifa por hora para estimar el pago del total.",
    ],
    faqs: [
      {
        question: "¿Por qué las nóminas usan horas decimales?",
        answer: "Los sistemas de nómina multiplican horas × tarifa, así que 7:30 debe convertirse en 7.5. Introducir '7.5' en un campo H:MM es el error clásico que esta herramienta previene.",
      },
      {
        question: "¿Cómo introduzco valores negativos u horas extra?",
        answer: "Usa un signo menos inicial (-1:30) — los totales manejan los negativos correctamente para correcciones.",
      },
      {
        question: "¿El redondeo es exacto?",
        answer: "Los minutos se convierten a centésimas de hora y el pago se redondea a dos decimales al final.",
      },
    ],
  },
  "meeting-cost-calculator": {
    seoTitle: "Calculadora de coste de reuniones — Qué cuesta tu reunión en tiempo y dinero",
    seoDescription:
      "Calcula el coste real de una reunión desde el número de asistentes, su duración y su coste horario medio — en persona-horas, dinero y anualizado si se repite cada semana.",
    intro:
      "Cada reunión tiene un precio: los sueldos combinados de todos los que se sientan en ella. Introduce cuántas personas asisten, cuánto dura la reunión y su coste horario medio para ver el coste total, las persona-horas totales, el coste por minuto y a cuánto asciende si la reunión se repite cada semana durante un año. Úsalo para decidir si una reunión de estado de una hora podría ser un correo.",
    howTo: [
      "Introduce el número de asistentes y la duración de la reunión en horas y minutos.",
      "Introduce el coste horario medio cargado por asistente (sueldo más gastos), o deja una estimación aproximada.",
      "Lee el coste total y las persona-horas — y revisa la cifra anual si esta reunión es semanal.",
    ],
    faqs: [
      {
        question: "¿Qué tarifa horaria debo usar?",
        answer:
          "Usa un coste cargado por completo — sueldo anual dividido entre unas 2.000 horas laborables, más los costes del empleador como beneficios e impuestos. Si no conoces las cifras exactas, un promedio aproximado del grupo sirve para comparar.",
      },
      {
        question: "¿Cómo se calcula el coste?",
        answer:
          "Coste total = duración en horas × número de asistentes × coste horario medio. Persona-horas = duración × asistentes. La cifra anual multiplica el coste de la reunión por 52 para mostrar el impacto de una reunión semanal recurrente.",
      },
      {
        question: "¿Incluye el tiempo de preparación o seguimiento?",
        answer:
          "No — cuenta solo el tiempo pasado en la reunión. La preparación, el cambio de contexto y el trabajo de seguimiento añaden más, así que trata el resultado como un límite inferior.",
      },
      {
        question: "¿Se guarda mis datos?",
        answer: "No. El cálculo corre por completo en tu navegador y nada de lo que escribes se guarda ni se envía a ningún sitio.",
      },
    ],
  },
  "meeting-planner": {
    seoTitle: "Planificador de reuniones — Mejores horarios entre zonas horarias",
    seoDescription:
      "Planifica reuniones entre zonas horarias comparando cada hora del día lado a lado. Resalta las franjas dentro del horario laboral de todos, con el DST resuelto para la fecha elegida.",
    intro:
      "¿Vas a organizar una llamada entre varias ciudades? Añade la zona horaria de cada participante, elige la fecha y define el horario laboral que te importa. El planificador despliega cada hora de ese día en la hora local de cada ciudad y resalta las franjas que encajan dentro de la jornada laboral de todos — usando los desfases realmente vigentes en esa fecha.",
    howTo: [
      "Añade la ciudad o zona IANA de cada participante (hasta seis). El primero añadido fija el reloj de referencia de las filas por horas.",
      "Elige la fecha de la reunión y vuestra franja laboral compartida — por ejemplo de 09:00 a 17:00.",
      "Mira las franjas resaltadas: las filas más fuertes caen dentro del horario de todos los participantes y las filas sombreadas sirven al menos a la mitad del grupo.",
      "Revisa la tabla hora por hora para la hora y fecha local exactas de cada ciudad y copia la franja elegida.",
    ],
    faqs: [
      {
        question: "¿Cómo decide el planificador qué horas son las “mejores”?",
        answer:
          "Cada fila representa una hora de la fecha elegida en la zona horaria del primer participante. Para cada fila, el planificador convierte ese instante a la hora local de cada participante y comprueba si cae entre el inicio (inclusive) y el fin (exclusive) de la franja laboral. Las filas donde todos están dentro se marcan como mejores; las donde al menos la mitad está dentro se sombrean como parciales.",
      },
      {
        question: "¿Se tienen en cuenta los cambios de horario de verano para la fecha de la reunión?",
        answer:
          "Sí. Los desfases se resuelven para la fecha concreta que eliges, no se toman de hoy. Si una región cambia los relojes en esa fecha, las horas afectadas muestran el desfase vigente en cada instante — y una hora local omitida por un salto de primavera se etiqueta como omitida en lugar de mostrarse con una hora equivocada.",
      },
      {
        question: "¿Por qué una hora local puede mostrar minutos como 14:30?",
        answer:
          "Las filas se alinean a horas completas en la zona horaria del primer participante. Lugares como India (UTC+05:30) o Nepal (UTC+05:45) tienen un desfase de una fracción de hora, así que su hora local en esa fila cae en el cuarto o medio de hora. El planificador muestra la hora convertida exacta.",
      },
      {
        question: "¿Y si ninguna fila se resalta?",
        answer:
          "Significa que en esta fecha no hay ninguna hora en la que todos estén dentro de la franja laboral. Prueba a ampliar la franja, quitar una ciudad lejana o mover la fecha; las filas parcialmente sombreadas muestran los solapamientos disponibles más cercanos.",
      },
    ],
  },
  "meeting-time-converter": {
    seoTitle: "Conversor de hora de reunión — Una hora en muchas zonas horarias",
    seoDescription:
      "Introduce la hora de una reunión en una zona horaria y mírala convertida en varias a la vez, con cambios de día y DST resueltos automáticamente.",
    intro:
      "Planifica reuniones entre zonas horarias en segundos. Introduce la fecha y hora de la reunión en la zona horaria del organizador y mira la hora local equivalente en cada zona que añadas — incluido cualquier cambio de día y ajustes de horario de verano.",
    howTo: [
      "Introduce la fecha y hora de la reunión y elige la zona horaria de origen.",
      "Añade una o varias zonas horarias destino desde la lista.",
      "Lee la hora y fecha convertidas de cada zona destino.",
    ],
    faqs: [
      {
        question: "¿Cómo se lee un cambio de día?",
        answer: "Si la reunión cae en el día anterior o siguiente en una zona destino, junto a esa hora se muestra una nota de +1 o -1 día.",
      },
      {
        question: "¿Y si la hora de la reunión es ambigua durante un cambio de DST?",
        answer: "Si la hora de origen ocurre dos veces, la herramienta lo anota y usa la primera aparición. Las horas que no existen se marcan como no válidas.",
      },
      {
        question: "¿Puedo añadir cualquier zona horaria?",
        answer: "Sí — la lista de zonas destino incluye ciudades populares más la lista completa de zonas IANA.",
      },
    ],
  },
  "shareable-event-time": {
    seoTitle: "Hora de evento compartible — Detalles con zona horaria e iCal",
    seoDescription:
      "Crea detalles de evento compartibles con la hora en la zona horaria del evento y en UTC, y descarga un evento de calendario iCal (.ics) listo para usar.",
    intro:
      "Crea detalles de evento claros y conscientes de la zona horaria que puedes compartir con cualquiera. Introduce el nombre, la fecha, la hora y la zona horaria del evento para generar un resumen legible con la hora local y la UTC — luego cópialo o descarga un archivo iCal para añadir el evento a cualquier app de calendario.",
    howTo: [
      "Introduce el nombre, la fecha y la hora del evento.",
      "Elige la zona horaria en la que está el evento.",
      "Copia los detalles compartibles o pulsa Download .ics para añadirlo a un calendario.",
    ],
    faqs: [
      {
        question: "¿Qué es un archivo .ics?",
        answer:
          "Un archivo .ics (iCalendar) es un formato de calendario estándar admitido por Google Calendar, Apple Calendar, Outlook y la mayoría de las otras apps de calendario. Ábrelo para añadir el evento.",
      },
      {
        question: "¿Por qué incluir la hora local y la UTC?",
        answer:
          "Incluir la UTC junto a la hora local elimina la ambigüedad para los destinatarios en distintas zonas horarias — pueden convertir el instante UTC de forma fiable.",
      },
      {
        question: "¿El evento de calendario incluye una zona horaria?",
        answer: "El .ics se genera en UTC para que lo interprete correctamente cualquier app de calendario sin importar la configuración de zona horaria del destinatario.",
      },
    ],
  },
  "shift-planner": {
    seoTitle: "Planificador de turnos — Rotación semanal del equipo",
    seoDescription:
      "Planifica rotaciones semanales de turnos para tu equipo. Admite turnos de mañana, tarde, noche y libre con patrones repetidos. Funciona sin conexión en tu navegador.",
    intro:
      "Crea un roster semanal de turnos para tu equipo. Elige un patrón (4-on-3-off, 5-on-2-off, Panama, Dupanto) o diseña uno propio, asigna empleados y mira la semana completa desplegada día a día. Todo corre en local en tu navegador.",
    howTo: [
      "Elige un patrón de rotación o diseña tu propia secuencia de turnos.",
      "Añade a los miembros del equipo — cada uno recibe un color y un desfase de día inicial.",
      "Define el número de semanas a generar y la fecha de inicio.",
      "Revisa la cuadrícula del calendario para ver quién trabaja qué turno cada día.",
    ],
    faqs: [
      {
        question: "¿Puedo personalizar el patrón de turnos?",
        answer: "Sí. Elige “Custom pattern” y selecciona el tipo de turno para cada uno de los 7 días. El patrón se repite semana tras semana en el rango de fechas elegido.",
      },
      {
        question: "¿Cómo funciona el desfase?",
        answer: "El desfase de cada empleado adelanta su patrón tantos días. Úsalo para que los compañeros no empiecen todos el mismo turno el mismo día.",
      },
      {
        question: "¿Se guardan mis datos?",
        answer: "No — el planificador de turnos aún no guarda en localStorage. Exporta o haz una captura del roster si necesitas conservarlo.",
      },
    ],
  },
  "time-card-calculator": {
    seoTitle: "Calculadora de tarjeta de horas — Horas de turno, descansos y extras",
    seoDescription:
      "Calcula las horas trabajadas y el pago estimado de un turno a partir de entrada, salida, descanso no remunerado y reglas opcionales de horas extra diarias.",
    intro:
      "Introduce cuándo empezó y terminó tu turno, cuántos minutos de descanso no remunerado tomaste y — si quieres una estimación — tu tarifa por hora y tus reglas de horas extra. La calculadora maneja turnos de madrugada, separa las horas normales de las extra tras tu umbral diario y muestra tanto horas-minutos como horas decimales.",
    howTo: [
      "Introduce tus horas de entrada y salida. Si el turno cruza la medianoche, solo introduce las horas — la calculadora añade un día automáticamente.",
      "Introduce los minutos de descanso no remunerado. Define el umbral de horas extra (por defecto 8 horas al día) y el multiplicador si aplican.",
      "Introduce opcionalmente tu tarifa por hora para estimar el pago bruto del turno.",
      "Lee el resultado para ver el tiempo total trabajado, horas normales vs extra y el pago estimado.",
    ],
    faqs: [
      {
        question: "¿Cómo maneja la tarjeta los turnos de madrugada?",
        answer:
          "Cuando la hora de salida es anterior a la de entrada, la calculadora trata el turno como cruzador de medianoche y añade 24 horas a la hora final. Así, de 22:00 a 06:30 con 30 minutos de descanso dan 8 horas trabajadas.",
      },
      {
        question: "¿Cómo se calculan las horas extra?",
        answer:
          "Todo el tiempo trabajado más allá del umbral diario de horas extra (8 horas por defecto) se clasifica como extra y se paga con el multiplicador que definas. Por ejemplo, 10 horas trabajadas con umbral de 8 horas dan 8 horas normales y 2 horas extra.",
      },
      {
        question: "¿Esto incluye impuestos o deducciones?",
        answer:
          "No. El pago bruto estimado es horas normales × tarifa más horas extra × tarifa × multiplicador. Los impuestos, la seguridad social y otras deducciones dependen de dónde vives y no están incluidos.",
      },
      {
        question: "¿Se guardan mis datos?",
        answer: "Los valores que introduces se almacenan en el localStorage de tu navegador para que tu último turno siga ahí al volver. Nunca salen de tu dispositivo.",
      },
    ],
  },
  "timesheet-calculator": {
    seoTitle: "Calculadora de timesheet semanal — Horas, descansos y pago estimado",
    seoDescription:
      "Una calculadora semanal de timesheet gratis: introduce el inicio y el fin de cada día, resta los descansos no remunerados y obtén las horas totales y el pago estimado desde una tarifa por hora.",
    intro:
      "Rellena tus horas de inicio y fin de cada día de la semana y la calculadora suma tus horas totales, restando los descansos no remunerados. Los turnos de madrugada se manejan automáticamente y puedes introducir una tarifa por hora opcional para ver el pago estimado de la semana. Tus entradas permanecen en el almacenamiento local de tu navegador.",
    howTo: [
      "Para cada día trabajado, introduce la hora de inicio, la de fin y cualquier descanso no remunerado en minutos. Deja en blanco los días libres.",
      "Las horas totales se actualizan mientras escribes — en horas y minutos y en decimal para los timesheets.",
      "Introduce opcionalmente tu tarifa por hora para ver el pago bruto estimado de la semana.",
      "Usa Reset si quieres borrar la semana y empezar un timesheet nuevo.",
    ],
    faqs: [
      {
        question: "¿Cómo se manejan los turnos de madrugada?",
        answer:
          "Si la hora de fin es anterior a la de inicio el mismo día, la calculadora asume que el turno cruzó la medianoche y añade 24 horas antes de restar el descanso. Por ejemplo, de 22:00 a 06:00 cuenta como 8 horas.",
      },
      {
        question: "¿Los descansos son pagados o no?",
        answer: "Los descansos introducidos en la columna Break se tratan como no remunerados y se restan de las horas de ese día. Si tu descanso es pagado, déjalo en 0.",
      },
      {
        question: "¿Cómo se calcula el pago?",
        answer:
          "El pago bruto estimado es simplemente las horas totales multiplicadas por la tarifa por hora que introduces. No incluye impuestos, primas de horas extra ni otras deducciones — es una estimación rápida, no una nómina.",
      },
      {
        question: "¿Mis datos de timesheet son privados?",
        answer: "Sí. Cada cálculo corre en tu navegador y tus entradas se guardan solo en el localStorage de este navegador. No se sube nada a ningún servidor.",
      },
    ],
  },
  "working-hours-calculator": {
    seoTitle: "Calculadora de horas de trabajo — Horas entre fechas",
    seoDescription:
      "Calcula las horas de trabajo totales entre dos fechas con horas de inicio y fin del día configurables, descansos y días laborables seleccionados.",
    intro:
      "Calcula cuántas horas trabajarás entre dos fechas. Define el rango de fechas, las horas diarias de inicio y fin, cualquier descanso no remunerado y qué días de la semana cuentan como laborables — la calculadora suma las horas y minutos laborables totales del período.",
    howTo: [
      "Elige la fecha inicial y la final (ambas inclusive).",
      "Define las horas diarias de inicio y fin del trabajo y cualquier descanso en minutos.",
      "Marca los días de la semana que son laborables y lee las horas totales.",
    ],
    faqs: [
      {
        question: "¿Se excluyen los fines de semana?",
        answer: "Por defecto sábado y domingo están desmarcados, así que se excluyen. Puedes cambiar los días marcados para ajustarlos a tu horario.",
      },
      {
        question: "¿Se incluyen la fecha inicial y la final?",
        answer: "Sí. Cada fecha calendario desde la inicial hasta la final se incluye si cae en un día de la semana seleccionado.",
      },
      {
        question: "¿Cómo se maneja el descanso?",
        answer: "Los minutos de descanso se restan de las horas de cada día laborable. Si la duración de un día es menor que el descanso, ese día aporta cero.",
      },
    ],
  },
};

export default tools;
