import type { ToolContent } from "../../../content";

/** Spanish body copy for the Developer Tools category. */
const tools: Record<string, ToolContent> = {
  "cron-expression-explainer": {
    seoTitle: "Expresiones cron — Traduce cron y previsualiza próximas ejecuciones",
    seoDescription:
      "Pega una expresión cron estándar de 5 campos para verla explicada en lenguaje claro y previsualizar las próximas 5 ejecuciones en tu zona horaria.",
    intro:
      "Las expresiones cron son compactas pero fáciles de malinterpretar. Pega una expresión estándar de cinco campos (minuto, hora, día del mes, mes, día de la semana) y esta herramienta describe cada campo en lenguaje claro y calcula las próximas cinco ejecuciones en la zona horaria local de tu navegador — incluidos rangos, pasos, listas y nombres de meses o días.",
    howTo: [
      "Escribe o pega una expresión cron de 5 campos, o elige uno de los ejemplos.",
      "Lee el resumen en lenguaje claro y el desglose por campo para comprobar que el horario es el que quieres.",
      "Revisa las próximas ejecuciones — se muestran en la zona horaria local de tu dispositivo.",
    ],
    faqs: [
      {
        question: "¿Qué formato de cron admite?",
        answer:
          "Admite el formato cron estándar de 5 campos Unix: minuto (0–59), hora (0–23), día del mes (1–31), mes (1–12 o JAN–DEC) y día de la semana (0–7 o SUN–SAT, donde 0 y 7 significan domingo). El cron de 6 campos con segundos o cadenas especiales como @daily no se admiten aquí.",
      },
      {
        question: "¿Qué significan los caracteres especiales?",
        answer:
          "Un asterisco (*) coincide con todos los valores. Una barra (*/15) significa cada 15 valores. Un guion define un rango como 9-17 y las comas separan listas como 1,3,5. Los rangos y las listas pueden combinarse con pasos, por ejemplo 0-30/10.",
      },
      {
        question: "¿Cómo se combinan día del mes y día de la semana?",
        answer:
          "Siguiendo el comportamiento estándar de Vixie cron: si ambos campos están restringidos (ninguno empieza por *), una fecha coincide cuando O el día del mes O el día de la semana coincide. Si solo uno está restringido, ese campo decide por sí solo. Es una fuente común de sorpresas — revisa las próximas ejecuciones para confirmar.",
      },
      {
        question: "¿En qué zona horaria están las próximas ejecuciones?",
        answer:
          "Usan la zona horaria local de tu dispositivo, incluidos los cambios de horario de verano. Los suelen ejecutarse en UTC, así que si tu tarea cron está desplegada en un servidor UTC, la hora real puede diferir por tu desfase UTC.",
      },
    ],
  },
  "date-to-timestamp": {
    seoTitle: "Date to Timestamp — Convierte una fecha a Unix epoch",
    seoDescription:
      "Convierte una fecha y hora en cualquier zona horaria a un timestamp Unix en segundos y milisegundos, con salida ISO 8601 y validación.",
    intro:
      "Convierte una fecha y hora de calendario a un timestamp Unix. Elige la fecha y la hora, selecciona la zona horaria en la que están y obtén el valor epoch tanto en segundos como en milisegundos — junto al instante ISO 8601 equivalente y la hora UTC.",
    howTo: [
      "Elige la fecha y la hora opcionales que quieres convertir.",
      "Selecciona la zona horaria en la que están esa fecha y hora.",
      "Lee el timestamp Unix en segundos y milisegundos y copia el valor que necesites.",
    ],
    faqs: [
      {
        question: "¿Por qué importa la zona horaria?",
        answer:
          "Un timestamp Unix es un instante absoluto. La misma fecha y hora de reloj representa un instante distinto según la zona horaria, así que hace falta para calcular el valor epoch correcto.",
      },
      {
        question: "¿Y si dejo la hora en blanco?",
        answer: "La hora toma como valor por defecto la medianoche (00:00) en la zona horaria seleccionada.",
      },
      {
        question: "¿Qué pasa si la hora cae en un hueco de horario de verano?",
        answer:
          "La herramienta avisa de que esa hora no existe en esa zona horaria. Si la hora es ambigua (los relojes se atrasan), usa la primera aparición y lo indica.",
      },
    ],
  },
  "discord-timestamp-generator": {
    seoTitle: "Generador de timestamps de Discord — Marcado &lt;t:...&gt; listo",
    seoDescription:
      "Genera marcas de timestamp de Discord en todos los formatos (hora corta, hora larga, fechas, completo, relativo) para cualquier fecha y hora, listas para copiar.",
    intro:
      "Crea marcas de timestamp de Discord para cualquier fecha y hora. Elige cuándo ocurre algo en tu hora local y obtén todos los formatos de timestamp de Discord — hora corta, hora larga, fecha corta y larga, fecha-hora completa y relativa — cada uno como una etiqueta <t:…> copiable con un clic.",
    howTo: [
      "Elige la fecha y la hora que quieres referenciar — usa tu zona horaria local.",
      "Ajusta el instante con los campos de fecha y hora.",
      "Copia el formato de marcas de Discord que necesites de la lista.",
    ],
    faqs: [
      {
        question: "¿Cómo funcionan las marcas de timestamp de Discord?",
        answer:
          "Discord usa <t:UNIX:F> donde UNIX es el número de segundos desde el 1 de enero de 1970 UTC y F es una letra de formato opcional. Discord la renderiza automáticamente en la zona horaria local de cada espectador.",
      },
      {
        question: "¿Qué significan las letras de formato?",
        answer:
          "t = hora corta, T = hora larga, d = fecha corta, D = fecha larga, f = fecha/hora corta, F = fecha/hora larga, R = tiempo relativo. Si omites la letra se usa la fecha/hora corta por defecto.",
      },
      {
        question: "¿La hora que introduzco es local para mí?",
        answer:
          "Sí. El selector de fecha y hora usa la zona horaria local de tu navegador y la convierte al timestamp Unix en UTC que espera Discord.",
      },
    ],
  },
  "iso-8601-converter": {
    seoTitle: "Conversor ISO 8601 — Analiza y formatea fechas ISO",
    seoDescription:
      "Convierte fechas y horas a y desde el formato ISO 8601, con representaciones UTC y local, timestamps Unix y un auxiliar con selector de fecha.",
    intro:
      "Convierte fechas a y desde el estándar ISO 8601. Pega casi cualquier cadena ISO de fecha o fecha-hora para analizarla en partes legibles, UTC, hora local y un timestamp Unix — o usa el selector para construir una cadena ISO limpia a partir de una fecha y hora.",
    howTo: [
      "Escribe o pega una cadena ISO 8601 de fecha o fecha-hora (por ejemplo 2024-01-15 o 2024-01-15T10:30:00Z).",
      "O usa el selector de fecha para generar una cadena ISO de un día concreto.",
      "Lee las representaciones normalizadas en UTC, local y timestamp.",
    ],
    faqs: [
      {
        question: "¿Qué formatos ISO 8601 se aceptan?",
        answer:
          "Valores solo de fecha como 2024-01-15, fecha-horas como 2024-01-15T10:30:00 y valores con Z o desfase ±HH:MM se analizan con el analizador de fechas estándar del navegador.",
      },
      {
        question: "¿Por qué la salida termina en Z?",
        answer: "Z denota UTC. La salida normalizada se muestra en UTC para que sea inequívoca entre sistemas y zonas horarias.",
      },
      {
        question: "¿Una cadena solo de fecha usa mi zona horaria local?",
        answer:
          "Una cadena ISO solo de fecha se analiza como medianoche UTC según la especificación ECMAScript; el selector de fecha rellena la hora como medianoche local. La herramienta muestra tanto el UTC como tu representación local para que veas la diferencia.",
      },
    ],
  },
  "milliseconds-converter": {
    seoTitle: "Conversor de milisegundos — ms a segundos, minutos, horas y días",
    seoDescription:
      "Convierte milisegundos a segundos, minutos, horas, días y semanas, con un desglose de duración legible en días, horas, minutos y segundos.",
    intro:
      "Convierte un valor en milisegundos a cada unidad de tiempo común. Introduce milisegundos para ver el equivalente en segundos, minutos, horas, días y semanas, más un desglose legible de días, horas, minutos, segundos y milisegundos.",
    howTo: [
      "Introduce un número de milisegundos (por ejemplo 3600000).",
      "Lee los valores equivalentes en segundos, minutos, horas, días y semanas.",
      "Usa el desglose para leer la duración en lenguaje claro.",
    ],
    faqs: [
      {
        question: "¿Cuántos milisegundos hay en un segundo?",
        answer: "Hay 1.000 milisegundos en un segundo, 60.000 en un minuto, 3.600.000 en una hora y 86.400.000 en un día.",
      },
      {
        question: "¿Maneja valores negativos?",
        answer: "Sí, las duraciones negativas se muestran con signo menos en los totales, mientras el desglose usa el valor absoluto.",
      },
      {
        question: "¿Puedo convertir en la otra dirección?",
        answer: "Para convertir entre unidades arbitrarias como horas a semanas, usa la herramienta Time Unit Converter.",
      },
    ],
  },
  "time-format-converter": {
    seoTitle: "Conversor de formato horario — Hora 12 ↔ 24 horas",
    seoDescription:
      "Convierte horas entre los formatos de 12 horas (AM/PM) y 24 horas, con segundos, validación instantánea y salida copiable.",
    intro:
      "Convierte una hora entre los formatos de 12 y 24 horas. Escribe una hora como 3:45 PM o 15:45 (los segundos son opcionales) para verla en ambos formatos, o usa el selector de hora. Útil para horarios, timestamps y todo lo que necesite una notación horaria coherente.",
    howTo: [
      "Escribe una hora como 3:45 PM, 15:45 o 09:30:15 — o usa el selector de hora.",
      "Lee las versiones convertidas de 24 y 12 horas.",
      "Copia el formato que necesites.",
    ],
    faqs: [
      {
        question: "¿Cómo se escriben la medianoche y el mediodía?",
        answer: "La medianoche es 00:00 en 24 horas y 12:00 AM en 12 horas. El mediodía es 12:00 en ambos, escrito como 12:00 PM.",
      },
      {
        question: "¿Tengo que incluir AM/PM?",
        answer: "Si omites AM/PM, la entrada se lee como hora de 24 horas, así que 15:45 significa 3:45 PM. Con AM/PM se lee como hora de 12 horas.",
      },
      {
        question: "¿Se admiten segundos?",
        answer: "Sí, ambos formatos aceptan segundos opcionales, por ejemplo 3:45:30 PM o 15:45:30.",
      },
    ],
  },
  "timestamp-to-date": {
    seoTitle: "Timestamp to Date — Convierte el epoch Unix a fecha legible",
    seoDescription:
      "Convierte un timestamp Unix en segundos o milisegundos a una fecha y hora legibles en cualquier zona horaria, con detección automática de unidades y salida ISO.",
    intro:
      "Convierte un timestamp Unix en una fecha y hora legibles. Los segundos y milisegundos se detectan automáticamente, puedes elegir cualquier zona horaria, y el resultado incluye una versión ISO 8601 más la hora UTC de referencia.",
    howTo: [
      "Pega un timestamp Unix — los segundos y milisegundos se detectan automáticamente.",
      "Elige la zona horaria en la que quieres ver la fecha.",
      "Lee la fecha y hora legibles, además de las versiones UTC e ISO.",
    ],
    faqs: [
      {
        question: "¿Cómo distingue segundos de milisegundos?",
        answer: "Los timestamps de 10 o más dígitos (aproximadamente 100.000 millones o más) se tratan como milisegundos; los valores menores como segundos.",
      },
      {
        question: "¿Qué rango se admite?",
        answer: "Se admite cualquier timestamp dentro del rango de Date de JavaScript (años 1 a 9999).",
      },
      {
        question: "¿El resultado depende del reloj de mi equipo?",
        answer: "No — el timestamp es un instante absoluto; solo la zona horaria mostrada cambia la presentación.",
      },
    ],
  },
  "unix-timestamp-converter": {
    seoTitle: "Conversor de timestamps Unix — Epoch a fecha y fecha a epoch",
    seoDescription:
      "Convierte timestamps Unix (segundos o milisegundos) a fechas UTC y locales legibles, y convierte cualquier fecha y hora de vuelta a epoch en segundos y milisegundos. Incluye salida ISO 8601.",
    intro:
      "Convierte entre timestamps Unix y fechas legibles en ambas direcciones. Pega un valor epoch para verlo como UTC, ISO 8601 y tu hora local — o elige una fecha, hora y zona horaria para obtener el epoch exacto en segundos y milisegundos. Las unidades se detectan automáticamente (o pueden elegirse explícitamente), y las horas locales omitidas o repetidas por el horario de verano se tratan con honestidad.",
    howTo: [
      "Timestamp → Fecha: escribe un valor epoch (por ejemplo 1767225600) y deja Unit en Auto-detect — los valores de 10 dígitos se tratan como segundos y los de 13 como milisegundos. Fuerza segundos o milisegundos desde el menú Unit cuando quieras.",
      "Lee el resultado como UTC, ISO 8601 y tu hora local con su desfase UTC. Usa Copy ISO para obtener el valor legible por máquina.",
      "Fecha → Timestamp: elige una zona horaria y luego una fecha y hora con segundos. El timestamp Unix equivalente en segundos y milisegundos aparece al instante.",
      "Usa los botones “Use current…” para cargar el momento actual en cualquiera de los conversores.",
    ],
    faqs: [
      {
        question: "¿Qué es un timestamp Unix?",
        answer:
          "Un timestamp Unix (también llamado epoch time o POSIX time) es el número de segundos transcurridos desde las 00:00:00 UTC del 1 de enero de 1970, sin contar los segundos bisiestos. Por ejemplo, 1767225600 es el 1 de enero de 2026 a las 00:00:00 UTC. Es independiente de la zona horaria: el mismo timestamp representa una hora de reloj local distinta en cada zona.",
      },
      {
        question: "¿Cómo distingue el conversor segundos de milisegundos?",
        answer:
          "En el modo Auto-detect, los valores absolutos de 100.000.000.000 o más se tratan como milisegundos y los menores como segundos. Los timestamps actuales tienen 10 dígitos en segundos y 13 en milisegundos, así que la regla es fiable para fechas contemporáneas. Para valores inusuales — como un timestamp en segundos del año 5138 o un valor en milisegundos de principios de 1970 — elige la unidad explícitamente desde el menú Unit.",
      },
      {
        question: "¿Cómo se manejan los timestamps negativos?",
        answer:
          "Los valores negativos son válidos y representan instantes anteriores al 1 de enero de 1970, como las 01:00:00 UTC del 1 de enero de 1970 que son −3600 segundos. El conversor los acepta y muestra la fecha correspondiente en UTC, ISO 8601 y tu hora local.",
      },
      {
        question: "¿Qué zona horaria se usa al convertir una fecha a timestamp?",
        answer:
          "La que selecciones en el panel Fecha → Timestamp — por defecto es la zona horaria local de tu navegador y puede cambiarse a cualquier zona IANA, incluida UTC. La hora local elegida se resuelve a un único instante UTC usando las reglas de desfase de esa zona para la fecha, y si la hora se omite o se repite por un cambio de horario de verano la herramienta lo dice en lugar de adivinar en silencio.",
      },
    ],
  },
};

export default tools;
