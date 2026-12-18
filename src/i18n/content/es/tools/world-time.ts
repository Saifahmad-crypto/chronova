import type { ToolContent } from "../../../content";

/** Spanish body copy for the World Time & Timezones category. */
const tools: Record<string, ToolContent> = {
  "day-night-clock": {
    seoTitle: "Reloj día y noche — Hora local en vivo en todo el mundo",
    seoDescription:
      "Mira la hora local y el estado de día o noche de las principales ciudades del mundo, actualizado cada segundo con datos precisos de zonas horarias IANA.",
    intro:
      "De un vistazo sabrás qué ciudades están de día y cuáles en plena noche. Cada ciudad elegida muestra su hora local, fecha e indicador de día o noche, actualizados cada segundo con datos precisos de zonas horarias IANA.",
    howTo: [
      "Marca las ciudades que quieres ver de la lista.",
      "Cada tarjeta muestra la hora local en vivo y la insignia de Día o Noche.",
      "El reloj se actualiza automáticamente cada segundo.",
    ],
    faqs: [
      {
        question: "¿Cómo se decide el día y la noche?",
        answer:
          "Para simplificar, la herramienta trata las 06:00–17:59 hora local como día y las 18:00–05:59 como noche. No calcula las horas exactas de amanecer y atardecer de cada lugar.",
      },
      {
        question: "¿Tiene en cuenta el horario de verano?",
        answer:
          "Sí. Las horas se resuelven desde la base de zonas horarias IANA en cada momento, así que los cambios de DST se reflejan automáticamente.",
      },
      {
        question: "¿Por qué cambian algunas horas mientras miro?",
        answer:
          "El reloj se refresca cada segundo y la fecha cambia en la medianoche local de cada ciudad.",
      },
    ],
  },
  "dst-checker": {
    seoTitle: "Verificador DST — Transiciones y estado del horario de verano",
    seoDescription:
      "Comprueba si una zona horaria aplica horario de verano, ve sus fechas de transición de cualquier año y descubre si el DST está activo ahora.",
    intro:
      "Comprueba el horario de verano de cualquier zona horaria IANA y año. La herramienta recorre el año para encontrar las fechas exactas en que cambian los relojes, muestra el desfase antes y después de cada transición y te dice si el DST está activo ahora mismo.",
    howTo: [
      "Selecciona una zona horaria y un año.",
      "Mira si la zona aplica horario de verano en absoluto.",
      "Revisa las fechas de transición y si el DST está activo actualmente.",
    ],
    faqs: [
      {
        question: "¿Cómo se encuentran las fechas de transición?",
        answer:
          "La herramienta muestrea el desfase UTC de la zona al mediodía UTC de cada día del año. Cualquier día cuyo desfase difiera del anterior se reporta como fecha de transición.",
      },
      {
        question: "¿Por qué algunas zonas no muestran transiciones?",
        answer:
          "Muchas regiones cerca del ecuador o que han abolido el horario de verano no cambian sus relojes, así que su desfase se mantiene constante todo el año.",
      },
      {
        question: "¿Se muestran las horas exactas de transición?",
        answer:
          "La herramienta informa la fecha de transición y el cambio de desfase (por ejemplo de UTC+1 a UTC+2). La hora precisa varía según la zona y suele ser entre las 01:00 y las 03:00 hora local.",
      },
    ],
  },
  "flight-time-calculator": {
    seoTitle: "Calculadora de vuelo — Hora de llegada en cualquier zona horaria",
    seoDescription:
      "Introduce hora de salida, duración del vuelo y zona horaria de destino para obtener la hora exacta de llegada, el cambio de día y los desfases locales. Horario de verano resuelto.",
    intro:
      "¿Vuelas pronto? Introduce fecha y hora de salida, duración del vuelo y ambas zonas horarias: la calculadora da la hora de llegada en la hora local del destino, si aterrizas el mismo día o al día siguiente, y los dos desfases UTC.",
    howTo: [
      "Configura fecha y hora local de salida y la zona horaria de origen.",
      "Introduce la duración del vuelo en horas y minutos.",
      "Elige la zona horaria de destino y lee la hora de llegada.",
    ],
    faqs: [
      {
        question: "¿Esto tiene en cuenta el horario de verano?",
        answer:
          "Sí: ambas zonas usan las reglas completas de IANA, así que un vuelo que cruza un cambio de DST aterriza a la hora local correcta.",
      },
      {
        question: "¿Qué es el cambio de día?",
        answer:
          "+1 significa que aterrizas el día de calendario siguiente (una salida al final de la tarde hacia el este); −1 significa que aterrizas el día anterior (cruzando la línea de fecha hacia el oeste).",
      },
      {
        question: "¿La duración incluye las escalas?",
        answer:
          "Sí: introduce el tiempo total transcurrido de puerta a puerta, con cualquier escala, y el instante de llegada será correcto.",
      },
    ],
  },
  "sunrise-sunset-calculator": {
    seoTitle: "Calculadora de amanecer y atardecer — Horas del sol para cualquier ciudad",
    seoDescription:
      "Encuentra amanecer, atardecer, duración del día y crepúsculo civil para cualquier ciudad y fecha. Cálculo NOAA totalmente offline, preciso hasta unos minutos.",
    intro:
      "Obtén amanecer, atardecer y duración del día de cualquier ciudad en cualquier fecha, además de las horas en que el sol cruza el horizonte, calculado en línea con la ecuación de amanecer de NOAA. Ideal para fotos, carreras y planificar tiempo al aire libre.",
    howTo: [
      "Elige una ciudad de la lista.",
      "Selecciona una fecha — por defecto es hoy.",
      "Lee amanecer, atardecer y duración del día en la hora local de la ciudad.",
    ],
    faqs: [
      {
        question: "¿Qué tan precisas son estas horas?",
        answer:
          "La aproximación de NOAA es precisa hasta cerca de un minuto en la mayoría de latitudes pobladas. Las condiciones atmosféricas pueden desplazar ligeramente el amanecer visible.",
      },
      {
        question: "¿Por qué no sale el sol en invierno?",
        answer:
          "Cerca de los polos el sol puede permanecer bajo el horizonte todo el día (noche polar) o sobre él todo el día (sol de medianoche). El resultado etiqueta estos casos explícitamente.",
      },
      {
        question: "¿Necesita conexión a internet?",
        answer: "No: el cálculo corre por completo en tu navegador usando las coordenadas de la ciudad.",
      },
    ],
  },
  "time-difference": {
    seoTitle: "Calculadora de diferencia horaria — Horas entre dos zonas",
    seoDescription:
      "Encuentra la diferencia horaria exacta entre dos ciudades o zonas en cualquier fecha. Muestra horas y minutos adelante o atrás, con el horario de verano tenido en cuenta.",
    intro:
      "Descubre a qué distancia están dos zonas horarias —en horas y minutos— en cualquier fecha. Como varias regiones cambian al horario de verano en fechas distintas, la distancia entre dos lugares puede variar durante el año: elige una fecha y la diferencia se calcula con los desfases UTC reales vigentes ese día.",
    howTo: [
      "Elige la primera zona en “Zona A” y la segunda en “Zona B”.",
      "Selecciona la fecha que quieres comparar. Los desfases se evalúan a las 12:00 UTC de esa fecha, después de cualquier cambio de esa mañana.",
      "Lee la diferencia: el resultado indica qué zona horaria va adelante y por cuántas horas y minutos.",
      "Usa Swap para invertir la comparación o Today para volver a la fecha actual.",
    ],
    faqs: [
      {
        question: "¿Por qué puede cambiar la diferencia entre dos ciudades durante el año?",
        answer:
          "No todas las regiones cambian los relojes en la misma fecha —o en absoluto. Por ejemplo, Nueva York y Londres suelen estar separadas 5 horas, pero durante unas semanas de marzo de 2026 (después de que empiece el DST en EE. UU. el 8 de marzo y antes de que empiece la hora de verano británica el 29 de marzo) están a 4 horas. Seleccionar una fecha muestra la diferencia vigente entonces.",
      },
      {
        question: "¿Qué fecha se usa para los desfases?",
        answer:
          "La herramienta evalúa ambas zonas a las 12:00 UTC de la fecha elegida. Las transiciones de horario de verano ocurren a primeras horas de la madrugada local, así que el mediodía UTC de esa fecha refleja los desfases vigentes.",
      },
      {
        question: "¿Cómo funcionan las zonas de media hora y 45 minutos?",
        answer:
          "Se manejan con exactitud. India es UTC+05:30 y Nepal UTC+05:45, así que la calculadora puede devolver diferencias como 5 horas 30 minutos o 15 minutos, y el resultado se muestra en horas y minutos sin redondear.",
      },
      {
        question: "¿El resultado indica la hora de cada lugar?",
        answer:
          "Sí. Debajo de la diferencia también ves la hora local en ambas zonas a las 12:00 UTC de la fecha elegida, lo que facilita verificar el desfase.",
      },
    ],
  },
  "timezone-converter": {
    seoTitle: "Conversor de zonas horarias — Convierte horas entre zonas IANA",
    seoDescription:
      "Convierte fecha y hora de una zona horaria a otra usando las reglas IANA. Maneja con claridad el horario de verano, las horas omitidas y las repetidas.",
    intro:
      "Convierte cualquier fecha y hora de una ciudad o zona IANA a otra. Las conversiones resuelven el instante UTC real con la base de zonas horarias de tu navegador, así que se respeta el horario de verano, y las horas omitidas o repetidas por un cambio de reloj se marcan en lugar de adivinarse en silencio.",
    howTo: [
      "Elige la zona de origen en “From” y la de destino en “To”.",
      "Introduce la fecha y hora tal como marcan los relojes de la zona de origen (formato 24 horas).",
      "Lee la hora local convertida, la fecha y el desfase UTC del destino. Los resultados se actualizan mientras escribes.",
      "Usa Now para convertir la hora actual o Swap timezones para convertir el mismo instante en sentido contrario.",
    ],
    faqs: [
      {
        question: "¿El conversor maneja el horario de verano?",
        answer:
          "Sí. El conversor guarda cada lugar como identificador IANA (Europe/London, America/New_York) y le pide al motor Intl del navegador el desfase vigente en ese instante exacto. Así, una fecha de verano en Londres se convierte con UTC+1 y una de invierno con UTC+0.",
      },
      {
        question: "¿Qué pasa si elijo una hora que no existe porque los relojes adelantan?",
        answer:
          "Recibes una explicación en lugar de una respuesta silenciosa. Por ejemplo, las 02:30 del 8 de marzo de 2026 no existen en Nueva York porque los relojes saltan de las 02:00 a las 03:00. La herramienta señala la hora omitida y sugiere elegir una hora fuera de ella.",
      },
      {
        question: "¿Y si una hora se da dos veces cuando los relojes retroceden?",
        answer:
          "El conversor lista ambas apariciones —la primera todavía en horario de verano y la segunda en hora estándar— cada una con su resultado convertido, para que elijas la que querías.",
      },
      {
        question: "¿Qué zonas horarias se admiten?",
        answer:
          "Toda zona IANA conocida por tu navegador (normalmente más de 400), listada bajo “All IANA timezones”, más una selección de ciudades populares. Nunca se codifican desfases UTC fijos.",
      },
    ],
  },
  "timezone-search": {
    seoTitle: "Buscador de zonas horarias — Explora todas las zonas IANA",
    seoDescription:
      "Busca y recorre la lista completa de zonas horarias IANA con su desfase UTC actual y hora local. Filtra por ciudad o región.",
    intro:
      "Busca en la lista completa de zonas horarias IANA. Escribe una ciudad, país o región para filtrar al instante y mira el desfase UTC actual y la hora local de cada zona, con horario de verano incluido.",
    howTo: [
      "Escribe una ciudad o región (por ejemplo New York, Europe o IST) en el cuadro de búsqueda.",
      "Recorre las zonas coincidentes con su desfase actual y hora local.",
      "Borra la búsqueda para ver la lista completa de nuevo.",
    ],
    faqs: [
      {
        question: "¿De dónde sale la lista de zonas horarias?",
        answer:
          "Viene de la base IANA integrada en tu navegador mediante Intl.supportedValuesOf('timeZone'), así que coincide con las zonas que conoce tu sistema.",
      },
      {
        question: "¿Por qué los desfases difieren de lo que esperaba?",
        answer:
          "Los desfases se resuelven para el momento actual e incluyen el horario de verano. El desfase de una zona puede variar una hora según la época del año.",
      },
      {
        question: "¿Puedo convertir horas entre dos de estas zonas?",
        answer:
          "Sí: usa las herramientas Timezone Converter o Meeting Time Converter para convertir una fecha y hora concretas entre zonas.",
      },
    ],
  },
  "utc-converter": {
    seoTitle: "Conversor UTC — Convierte hora local a UTC y viceversa",
    seoDescription:
      "Convierte una fecha y hora local en cualquier zona IANA a Tiempo Universal Coordinado (UTC), con horario de verano resuelto automáticamente y un resultado ISO 8601 copiable.",
    intro:
      "Convierte cualquier hora local de reloj a Tiempo Universal Coordinado. Elige la zona de origen (por defecto es la de tu navegador), selecciona fecha y hora y mira la fecha y hora UTC equivalentes, con las transiciones de horario de verano correctamente resueltas.",
    howTo: [
      "Elige la zona de origen — la de tu navegador se selecciona automáticamente.",
      "Introduce la fecha y hora local que quieres convertir.",
      "Lee el equivalente UTC y copia el timestamp ISO 8601 si lo necesitas.",
    ],
    faqs: [
      {
        question: "¿Esto tiene en cuenta el horario de verano?",
        answer:
          "Sí. Los desfases se resuelven para la fecha exacta con la base IANA integrada en tu navegador, así que la hora de verano y la estándar se manejan automáticamente.",
      },
      {
        question: "¿Y si mi hora cae en un hueco o solape de horario de verano?",
        answer:
          "Si la hora se omite (adelanto de reloj), la herramienta te dice que no existe. Si se da dos veces (retraso de reloj), se muestran las dos horas UTC posibles para que elijas la correcta.",
      },
      {
        question: "¿En qué formato está el resultado UTC?",
        answer:
          "Se muestra como fecha y hora UTC legibles y como cadena ISO 8601 terminada en Z, la forma estándar de representar instantes UTC.",
      },
    ],
  },
  "utc-offset-finder": {
    seoTitle: "Buscador de desfase UTC — Desfase de zona en cualquier fecha",
    seoDescription:
      "Encuentra el desfase UTC de cualquier zona horaria IANA en una fecha elegida, comprueba si el horario de verano está activo y compara los desfases de invierno y verano.",
    intro:
      "Encuentra el desfase UTC de cualquier zona horaria en una fecha concreta. La herramienta resuelve el desfase desde la base IANA para que se refleje el horario de verano, y también muestra los desfases estándar y de verano del año para que veas si la zona aplica DST.",
    howTo: [
      "Selecciona una zona horaria.",
      "Elige la fecha para la quieres el desfase — por defecto es hoy.",
      "Lee el desfase (UTC±HH:MM) y si el horario de verano aplica esa fecha.",
    ],
    faqs: [
      {
        question: "¿Por qué el desfase cambia según la fecha?",
        answer:
          "Muchas zonas horarias aplican horario de verano y desplazan su desfase una hora durante parte del año. El desfase mostrado es el vigente en la fecha elegida.",
      },
      {
        question: "¿Cómo leo un desfase negativo?",
        answer:
          "Un desfase negativo como UTC-05:00 significa que la hora local va cinco horas detrás de UTC. Uno positivo como UTC+05:30 significa que va adelante.",
      },
      {
        question: "¿Qué pasa en un día de transición DST?",
        answer:
          "La herramienta muestrea la fecha elegida al mediodía UTC. Si necesas el instante exacto de transición, usa la herramienta DST Checker.",
      },
    ],
  },
  "world-clock": {
    seoTitle: "Reloj mundial — Hora local en vivo en ciudades de todo el mundo",
    seoDescription:
      "Mira la hora actual en Nueva York, Londres, Tokio y docenas de ciudades. Un reloj mundial gratuito y preciso con zonas IANA y manejo de DST en vivo.",
    intro:
      "Mira qué hora es ahora mismo en ciudades de todo el mundo. Cada reloj lee el instante actual y lo formatea para la zona horaria IANA de esa ciudad, así que los cambios de horario de verano se reflejan automáticamente.",
    howTo: [
      "Elige una ciudad o zona IANA de la lista y pulsa Add city. Puedes mostrar hasta doce relojes a la vez.",
      "Lee en cada tarjeta la hora local, la fecha, el desfase UTC y el estado de día o noche. Todos los relojes marcan juntos cada segundo.",
      "Cambia entre formato de 24 y 12 horas cuando quieras. Tu selección se guarda solo en este navegador.",
      "Quita una ciudad con el botón × o pulsa Reset para volver al conjunto por defecto de seis ciudades.",
    ],
    faqs: [
      {
        question: "¿El reloj mundial tiene en cuenta el horario de verano?",
        answer:
          "Sí. Cada reloj se calcula desde un identificador IANA como America/New_York en lugar de un desfase fijo, y el motor Intl del navegador aporta el desfase vigente en ese instante. Cuando una región entra o sale del horario de verano, el reloj y su desfase UTC se actualizan solos.",
      },
      {
        question: "¿Qué tan precisa es la hora?",
        answer:
          "La hora proviene del reloj de tu dispositivo y se formatea por zona horaria. Es tan precisa como tu reloj de sistema —normalmente dentro de uno o dos segundos del tiempo atómico cuando el dispositivo se sincroniza automáticamente.",
      },
      {
        question: "¿Por qué la fecha a veces difiere entre ciudades?",
        answer:
          "Las zonas horarias pueden estar separadas muchas horas, así que el mismo instante cae en días de calendario distintos. Cada tarjeta muestra la fecha local de esa ciudad, que puede ir un día por delante o por detrás de la tuya.",
      },
      {
        question: "¿Se envían mis ciudades seleccionadas a algún sitio?",
        answer:
          "No. La lista de ciudades y tu preferencia de 12/24 horas se guardan en el localStorage de tu navegador y nunca salen de tu dispositivo.",
      },
    ],
  },
  "world-time-comparison": {
    seoTitle: "Comparación de hora mundial — Compara horas entre ciudades",
    seoDescription:
      "Compara la hora local actual de varias ciudades lado a lado, con la diferencia respecto a tu primera ciudad seleccionada resaltada.",
    intro:
      "Compara la hora actual de varias ciudades a la vez. Elige las ciudades que te interesen y mira cada hora local lado a lado, con la diferencia de desfase respecto a la primera ciudad claramente indicada, actualizada en vivo cada segundo.",
    howTo: [
      "Marca las ciudades que quieres comparar de la lista.",
      "La primera ciudad elegida se convierte en el punto de referencia.",
      "Lee la hora local en vivo de cada ciudad y su diferencia respecto a la ciudad de referencia.",
    ],
    faqs: [
      {
        question: "¿Cómo se calcula la diferencia horaria?",
        answer:
          "La herramienta compara el desfase UTC actual de cada ciudad con el de la de referencia y muestra la diferencia en horas y minutos.",
      },
      {
        question: "¿Tiene en cuenta el horario de verano?",
        answer:
          "Sí. Los desfases se resuelven en vivo desde la base IANA, así que el DST se refleja en cada ciudad.",
      },
      {
        question: "¿Puedo comparar más de dos ciudades?",
        answer:
          "Sí, puedes seleccionar todas las ciudades que quieras. La primera de la lista se toma como referencia de las diferencias.",
      },
    ],
  },
};

export default tools;
