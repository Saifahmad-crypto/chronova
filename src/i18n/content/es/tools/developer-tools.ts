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
  
            ui: {
        presetEvery15: "Cada 15 minutos, entre semana de 9 a 5",
        presetWeekdays0900: "Laborables a las 09:00",
        presetEvery6h: "Cada 6 horas",
        presetFirstOfMonth: "1 del mes, medianoche",
        presetSundays0230: "Domingos a las 02:30",
        presetDaily0800: "Todos los días a las 08:00",
        presetWeekdayMidnight: "Todos los días laborables a medianoche",
        presetHourlyWeekdays: "Cada hora entre semana",
        presetFirstMonday: "primer lunes del mes",
        presetEvery10min: "Cada 10 minutos",
        presetWeekendsMidnight: "Fines de semana a medianoche",
        presetQuarterly: "Trimestralmente el día 1",
        inputLabel: "Expresión cron (5 campos)",
        fieldsHint: "Campos: minuto · hora · día del mes · mes · día de la semana. Admite * , - / y nombres (ENE–DIC, DOM–SAT).",
        presetsAria: "Ajustes preestablecidos de cron",
        examplesLabel: "Ejemplos:",
        tzGroupAria: "Zona horaria para las próximas carreras",
        localTimeBtn: "Hora local",
        englishDesc: "descripción en inglés",
        resultAria: "Resultado de la expresión cron",
        cronSchedule: "programación cron",
        emptyMsg: "Ingrese una expresión cron válida de 5 campos para verla explicada.",
        plainEnglish: "En inglés sencillo",
        fieldBreakdown: "Desglose del campo",
        nextRuns: "Próximas 5 carreras (tu hora local)",
        emptyEnter: "Ingrese una expresión cron para verla explicada.",
        errEnter: "Introduzca una expresión cron.",
        emptyFix: "Corrige la expresión para ver el horario.",
        noRuns: "No se encontró ningún tiempo de ejecución coincidente durante el próximo año.",
        nextNote: "Los tiempos se muestran en {tz}. Se omiten los días bisiestos o las fechas imposibles (como el 31 de febrero).",
    },},
  "date-to-timestamp": {
    seoTitle: "Fecha a timestamp — convierte una fecha a Unix epoch",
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
  
            ui: {
        dateLabel: "Fecha",
        timeLabel: "Tiempo",
        timezone: "Zona horaria",
        unixTimestamp: "marca de tiempo Unix",
        emptyMsg: "Elija una fecha para convertirla a una marca de tiempo de Unix.",
        isoInstant: "ISO 8601 instantáneo",
        unixSeconds: "Segundos Unix",
        unixMilliseconds: "Milisegundos Unix",
        errBadDate: "Esa fecha no es válida.",
        errOutOfRange: "Esa fecha y hora están fuera del rango admitido.",
        errNonexistent: "Esa hora local no existe en esta zona horaria: los relojes se adelantan para el horario de verano.",
        ambiguousNote: "tiempo ambiguo, usando la ocurrencia anterior",
    },},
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
  
            ui: {
        dateTimeLabel: "Fecha y hora (su zona horaria local)",
        inOneHour: "en 1 hora",
        discordTimestamps: "Marcas de tiempo de discordia",
        emptyMsg: "Elija una fecha y hora para generar el marcado de marca de tiempo de Discord.",
        unixTimestamp: "marca de tiempo Unix",
        formats: "Formatos",
        fmtDefault: "Predeterminado (fecha y hora cortas)",
        fmtShortTime: "poco tiempo",
        fmtLongTime: "mucho tiempo",
        fmtShortDate: "cita corta",
        fmtLongDate: "cita larga",
        fmtShortDateTime: "Fecha y hora cortas",
        fmtLongDateTime: "Fecha y hora largas",
        fmtRelative: "Relativo",
        errInvalid: "Introduzca una fecha y hora válidas.",
        leadNote: "{date}: son {n} segundos desde la época de Unix.",
    },},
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
  
            ui: {
        inputLabel: "Fecha ISO 8601 o fecha-hora",
        inputPlaceholder: "p.ej. 2024-01-15T10:30:00Z",
        nowBtn: "Ahora",
        pickDateLabel: "O elija una fecha (establece la hora en 00:00 UTC)",
        utcTimeLabel: "hora UTC",
        isoResult: "Resultado ISO 8601",
        emptyMsg: "Ingrese un valor ISO 8601 o elija una fecha para convertirlo.",
        normalizedUtc: "Normalizado (UTC)",
        copyIso: "Copiar ISO",
        localTime: "Hora local",
        datePartsUtc: "Partes de fecha (UTC)",
        unixSeconds: "Segundos Unix",
        dayOfWeekUtc: "Día de la semana (UTC)",
        errParse: "No se pudo analizar eso como una fecha o fecha y hora ISO 8601.",
        errShape: "Ingrese un valor ISO 8601 que comience con AAAA-MM-DD.",
        errInvalid: "Ese valor ISO 8601 no es válido.",
    },},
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
        answer: "Para convertir entre unidades arbitrarias como horas a semanas, usa la herramienta Conversor de unidades de tiempo.",
      },
    ],
  
            ui: {
        placeholder: "p.ej. 3600000",
        useUnixMsNow: "Utilice Unix ms ahora",
        conversionAria: "Conversión de milisegundos",
        conversion: "Conversión",
        emptyMsg: "Ingrese una cantidad de milisegundos para convertirlo.",
        humanDuration: "Duración legible por humanos",
        errInvalid: "Introduzca un número válido de milisegundos.",
        msNote: "{v} milisegundos",
    },},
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
  
            ui: {
        timeLabel: "Tiempo",
        placeholder: "p.ej. 15:45 o 15:45",
        useCurrentTime: "Usar la hora actual",
        convertedTime: "tiempo convertido",
        emptyMsg: "Ingrese una hora para convertir entre formatos de 12 y 24 horas.",
        format24: "formato de 24 horas",
        errInvalid: "Ingrese una hora válida, como 3:45 p.m. o 15:45 (segundos opcionales).",
        copySummary: "Copiar resumen",
    },},
  "timestamp-to-date": {
    seoTitle: "Timestamp a fecha — convierte Unix epoch en una fecha legible",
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
  
            ui: {
        unixTimestamp: "marca de tiempo Unix",
        placeholder: "p.ej. 1704067200",
        timezone: "Zona horaria",
        convertedDateAria: "fecha convertida",
        readableDate: "fecha legible",
        emptyMsg: "Ingrese una marca de tiempo Unix para convertirla en una fecha.",
        dateTime: "Fecha y hora",
        copyIso: "Copiar ISO",
        detectedUnit: "Unidad detectada",
        unixSeconds: "Segundos Unix",
        errWholeNumber: "Introduzca una marca de tiempo Unix de número entero (segundos o milisegundos).",
        errOutOfRange: "Esa marca de tiempo está fuera del rango de fechas admitido (años 1 a 9999).",
    },},
  "unix-timestamp-converter": {
    seoTitle: "Conversor de timestamps Unix — Epoch a fecha y fecha a epoch",
    seoDescription:
      "Convierte timestamps Unix (segundos o milisegundos) a fechas UTC y locales legibles, y convierte cualquier fecha y hora de vuelta a epoch en segundos y milisegundos. Incluye salida ISO 8601.",
    intro:
      "Convierte entre timestamps Unix y fechas legibles en ambas direcciones. Pega un valor epoch para verlo como UTC, ISO 8601 y tu hora local — o elige una fecha, hora y zona horaria para obtener el epoch exacto en segundos y milisegundos. Las unidades se detectan automáticamente (o pueden elegirse explícitamente), y las horas locales omitidas o repetidas por el horario de verano se tratan con honestidad.",
    howTo: [
      "Timestamp → Fecha: escribe un valor epoch (por ejemplo 1767225600) y deja la Unidad en Detección automática — los valores de 10 dígitos se tratan como segundos y los de 13 como milisegundos. Fuerza segundos o milisegundos desde el menú Unidad cuando quieras.",
      "Lee el resultado como UTC, ISO 8601 y tu hora local con su desfase UTC. Usa “Copiar ISO” para obtener el valor legible por máquina.",
      "Fecha → Timestamp: elige una zona horaria y luego una fecha y hora con segundos. El timestamp Unix equivalente en segundos y milisegundos aparece al instante.",
      "Usa los botones “Usar la hora actual” para cargar el momento actual en cualquiera de los conversores.",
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
  
            ui: {
        tsToDate: "Marca de tiempo → Fecha",
        dateToTs: "Fecha → Marca de tiempo",
        unixTimestamp: "marca de tiempo Unix",
        unitLabel: "Unidad",
        autoDetect: "Detección automática",
        useCurrentTimestamp: "Usar marca de tiempo actual",
        tsHint: "Sólo números enteros. 10 dígitos se leen como segundos, 13 dígitos como milisegundos. Los valores negativos son fechas anteriores al 1 de enero de 1970.",
        tsResultAria: "Resultado de la conversión de marca de tiempo",
        emptyTsMsg: "Ingrese una marca de tiempo Unix, o presione \"Usar marca de tiempo actual\", para convertirla.",
        utcTime: "hora UTC",
        copyIso: "Copiar ISO",
        iso8601Utc: "ISO 8601 (UTC)",
        yourLocalTime: "Tu hora local",
        interpretation: "Interpretación",
        tzForDateTime: "Zona horaria para la fecha y la hora.",
        dateLabel: "Fecha",
        timeLabel: "Hora (HH:MM:SS)",
        useCurrentTimeTz: "Usar la hora actual en esta zona horaria",
        dateResultAria: "Fecha del resultado de la marca de tiempo",
        emptyDateMsg: "Elija una zona horaria, fecha y hora para ver la marca de tiempo de Unix.",
        unixSeconds: "Marca de tiempo de Unix (segundos)",
        unixMilliseconds: "Marca de tiempo de Unix (milisegundos)",
        interpretedAs: "Interpretado como",
        fixTsMsg: "Corrija la marca de tiempo anterior para ver la fecha convertida.",
        errWholeNumber: "Ingrese un número entero usando solo dígitos (se permite un signo menos al principio para fechas anteriores a 1970).",
        errTooLarge: "Ese número es demasiado grande para ser una marca de tiempo de Unix. Pruebe con un valor de 10 o 13 dígitos.",
        errOutOfRange: "Esa marca de tiempo está fuera del rango admitido (años 1 a 9999, o aproximadamente ±{n} segundos).",
        metaSeconds: "artículos de segunda clase",
        metaMilliseconds: "milisegundos",
        metaSecondsEq: "= {v} segundos",
        metaAutoOne: "· detectado automáticamente a partir del dígito {n} (elija una unidad para anular)",
        metaAutoMany: "· detectado automáticamente a partir de {n} dígitos (elija una unidad para anular)",
        metaManual: "· unidad elegida manualmente",
        errBadZone: "Elija una zona horaria válida para la fecha y hora.",
        fixFieldMsg: "Corrija el campo resaltado para ver la marca de tiempo.",
        emptyDatePrompt: "Ingrese una fecha y hora, o presione \"Usar la hora actual en esta zona horaria\", para ver la marca de tiempo de Unix.",
        errBadDate: "Esa fecha no es válida. Verifique el día y el mes y vuelva a intentarlo.",
        fixDateMsg: "Corrija la fecha resaltada para ver la marca de tiempo.",
        errBadTime: "Ingrese una hora válida en formato de 24 horas (HH:MM o HH:MM:SS).",
        fixTimeMsg: "Corrija la hora resaltada para ver la marca de tiempo.",
        errNonexistent: "{clock} en {date} no existe en {zone}: los relojes avanzan y se saltan esa hora cuando comienza el horario de verano. Elija una hora fuera de la hora omitida.",
        emptySkippedMsg: "Esa hora local se omite por un cambio de horario de verano. Elige otro momento.",
        metaInterpretation: "{clock} en {date} en {zone} ({id}, {offset}).",
        noteAmbiguous: "Esta hora local ocurre dos veces en {zone} cuando los relojes retroceden (las compensaciones {off1} y {off2} producen {clock}). La marca de tiempo que se muestra utiliza la primera aparición.",
    },},
  "cron-expression-generator": {
    seoTitle: "Generador de expresiones cron — crea y previsualiza horarios cron",
    seoDescription: "Crea una expresión cron de cinco campos de forma visual, consulta el horario y previsualiza las cinco próximas ejecuciones en tu zona horaria local. Sin conexión.",
    intro: "Crea y comprueba horarios cron sin memorizar el orden de los campos. Edita minuto, hora, día del mes, mes y día de la semana (o empieza con una plantilla) para obtener una expresión cron de cinco campos lista para copiar, con las cinco próximas ejecuciones en tu propia zona horaria.",
    howTo: [
      "Escribe o ajusta los cinco campos cron, o elige una plantilla.",
      "Comprueba la expresión cron resultante.",
      "Previsualiza las cinco próximas ejecuciones en hora local.",
    ],
    faqs: [
      {
        question: "¿En qué orden van los campos cron?",
        answer: "El cron estándar de cinco campos usa minuto, hora, día del mes, mes y día de la semana; por ejemplo, '0 9 * * 1-5' significa de lunes a viernes a las 09:00. Un asterisco coincide con cualquier valor y se admiten comas, rangos (1-5) y pasos (*/15).",
      },
      {
        question: "¿En qué zona horaria se muestran las ejecuciones?",
        answer: "Esta vista previa evalúa el horario en la zona horaria local de tu navegador, como un trabajo cron que se ejecuta en tu propia máquina. Los servidores suelen usar UTC, así que ten en cuenta la diferencia al desplegar.",
      },
      {
        question: "¿El generador admite cron de seis campos con segundos?",
        answer: "No; crea expresiones cron estándar de cinco campos. Los formatos de seis o siete campos con segundos y años, estilo Quartz, no están cubiertos.",
      },
    ],
    ui: {
      minute: "Minuto (0–59)",
      hour: "Hora (0–23)",
      dayOfMonth: "Día del mes (1–31)",
      month: "Mes (1–12)",
      dayOfWeek: "Día de la semana (0–6, dom = 0)",
      expressionLabel: "Expresión cron",
      nextRuns: "Próximas 5 ejecuciones en tu hora local",
      invalidCron: "Esa combinación no es una expresión cron válida: revisa el rango de cada campo.",
      noRuns: "No hay próximas ejecuciones en los siguientes años para esta expresión.",
      presetEveryHour: "Cada hora",
      presetDaily: "Diario a las 09:00",
      presetWeekdays: "Entre semana a las 09:00",
      presetMonthly: "Día 1 de cada mes",
    },
  },
  "batch-timestamp-converter": {
    seoTitle: "Convertidor de timestamps por lotes — convierte muchos timestamps Unix a la vez",
    seoDescription: "Pega una lista de timestamps Unix o fechas ISO y conviértelos todos a fechas UTC legibles, segundos y milisegundos de una sola vez. Sin conexión.",
    intro: "Convierte una columna entera de timestamps de una sola vez. Pon un timestamp Unix o una cadena de fecha por línea: el convertidor distingue automáticamente segundos de milisegundos y también convierte fechas en timestamps, y luego muestra una tabla con segundos Unix, milisegundos Unix y fecha ISO 8601 UTC para cada fila.",
    howTo: [
      "Pega un timestamp o una fecha por línea en el cuadro.",
      "Pulsa Convertir o sigue escribiendo para ver resultados en vivo.",
      "Lee los segundos Unix, los milisegundos y la fecha ISO UTC de cada fila.",
    ],
    faqs: [
      {
        question: "¿Cómo distingue segundos de milisegundos?",
        answer: "Los valores numéricos grandes (magnitud de 100 mil millones o más, aproximadamente el año 5138 en segundos) se tratan como milisegundos; los números más pequeños se tratan como segundos. Los segundos, milisegundos y la fecha ISO convertidos se muestran juntos para que puedas comprobarlo.",
      },
      {
        question: "¿Qué cadenas de fecha se aceptan?",
        answer: "Cualquier cadena que tu navegador pueda analizar con el analizador Date de JavaScript, incluidas fechas ISO 8601 como 2024-03-09T16:00:00Z. Las fechas sin zona horaria se interpretan en la zona horaria local de tu navegador.",
      },
      {
        question: "¿Hay un límite de líneas que puedo convertir?",
        answer: "Toda la lista se procesa en tu navegador sin subir nada. Los pegados muy grandes pueden tardar un momento en mostrarse; no hay un límite del servidor.",
      },
    ],
    ui: {
      inputLabel: "Timestamps o fechas (una por línea)",
      inputPlaceholder: "1710000000\n1710003600000\n2024-03-09T16:00:00Z",
      convertBtn: "Convertir",
      resultsLabel: "Resultados convertidos",
      colInput: "Entrada",
      colSeconds: "Segundos Unix",
      colMs: "Milisegundos Unix",
      colIso: "ISO 8601 (UTC)",
      invalidOne: "1 línea no se pudo analizar y se omitió.",
      invalidMany: "{n} líneas no se pudieron analizar y se omitieron.",
      empty: "Pega timestamps o fechas arriba para verlos convertidos.",
    },
  },
};

export default tools;
