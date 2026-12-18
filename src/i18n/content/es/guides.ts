import type { GuideContent } from "../../content";

/** Spanish body copy for the 12 editorial guides. */
const guides: Record<string, GuideContent> = {
  "ist-vs-utc-indian-standard-time": {
    title: "IST vs UTC: cómo entender la hora estándar de la India",
    description:
      "Qué es la hora estándar de la India (IST), cómo se relaciona con UTC y GMT, por qué India usa un desfase de media hora y cómo convertir IST a otras zonas horarias sin errores.",
    readingTime: "5 min de lectura",
    updated: "diciembre 2026",
    intro:
      "La hora estándar de la India (IST) es la zona horaria que se usa en toda India y Sri Lanka. Se escribe como UTC+05:30 — una ventaja de cinco horas y media sobre el Tiempo Universal Coordinado. Ese desfase de media hora sorprende a quienes están acostumbrados a zonas horarias de horas completas, y es la causa de muchos errores al planificar reuniones.",
    sections: [
      {
        heading: "¿Qué es exactamente la IST?",
        paragraphs: [
          "IST son las siglas de Indian Standard Time (hora estándar de la India) y usa el identificador de zona horaria IANA Asia/Kolkata. Es UTC+05:30 todo el año: India no aplica el horario de verano, así que el desfase nunca cambia.",
          "Sri Lanka también usa UTC+05:30 (Asia/Colombo), así que la IST y la hora estándar de Sri Lanka son, en la práctica, la misma hora. Ten en cuenta que «IST» también se usa a veces para la hora estándar de Israel (UTC+02:00) y la hora estándar de Irlanda (UTC+01:00); por eso, en contextos internacionales es más seguro escribir el desfase de forma explícita o usar el nombre IANA.",
        ],
      },
      {
        heading: "¿Por qué el desfase de media hora?",
        paragraphs: [
          "Después de la independencia, India eligió una única hora nacional para unificar el país en lugar de mantener horas regionales separadas como la hora de Bombay y la hora de Calcuta. El meridiano de referencia fue la longitud 82.5°E que pasa por Mirzapur, lo que da UTC+05:30 — aproximadamente el punto medio entre el extremo oeste y el extremo este del país.",
          "Ese compromiso mantiene el mediodía solar razonablemente cerca de las 12:00 en toda India, aunque en el extremo este el sol sale y se pone notablemente más temprano que en el oeste. Nepal dio un paso más y usa UTC+05:45 (Asia/Kathmandu).",
        ],
      },
      {
        heading: "Convertir IST a UTC y a otras zonas",
        paragraphs: [
          "Para convertir de IST a UTC, resta 5 horas y 30 minutos. Para convertir de UTC a IST, suma 5 horas y 30 minutos. A partir de ahí, aplica el desfase de la otra zona con UTC, recordando que muchos lugares cambian de desfase por el horario de verano mientras India no lo hace.",
          "Por ejemplo: 9:00 AM IST son 3:30 AM UTC. En Nueva York, en horario de invierno (UTC−05:00), eso es 10:30 PM del día anterior; en horario de verano (UTC−04:00), 11:30 PM del día anterior. Como India nunca cambia, la diferencia con las ciudades de EE. UU. y Europa varía en una hora dos veces al año.",
        ],
        bullets: [
          "IST = UTC+05:30, todo el año, sin horario de verano.",
          "IST − 5:30 = UTC; UTC + 5:30 = IST.",
          "Identificador IANA: Asia/Kolkata.",
          "Solapamiento laboral habitual con Londres: 9:30 AM–6:30 PM IST cubre 9:00 AM–5:00 PM GMT.",
        ],
      },
      {
        heading: "Evitar errores al programar",
        paragraphs: [
          "Nunca asumas que una hora escrita como «9 AM IST» coincide con una hora completa en un conversor diseñado para desfases de horas completas. Usa una herramienta que maneje zonas IANA y desfases fraccionarios, y verifica las fechas cuando la conversión cruce la medianoche — una reunión por la mañana en India puede caer en la tarde del día anterior en América.",
        ],
      },
    ],
    takeaways: [
      "La IST es UTC+05:30 y no tiene horario de verano.",
      "Resta 5 horas 30 minutos para obtener UTC; suma 5 horas 30 minutos para obtener IST.",
      "Usa el nombre IANA Asia/Kolkata al compartir horas para evitar ambigüedades con Israel o Irlanda.",
    ],
  },
  "iso-week-numbers-explained": {
    title: "Números de semana ISO explicados (y por qué la semana 1 es engañosa)",
    description:
      "Cómo funcionan los números de semana de ISO 8601, por qué el año de una semana puede diferir del año calendario y cómo encontrar la semana ISO de cualquier fecha.",
    readingTime: "5 min de lectura",
    updated: "diciembre 2026",
    intro:
      "Los números de semana parecen sencillos hasta que llega el cambio de año. El estándar internacional ISO 8601 define las semanas como que empiezan el lunes, siendo la semana 1 la que contiene el primer jueves del año. Esa única regla hace que algunas fechas de diciembre pertenezcan a la semana 1 del año siguiente, y que algunas fechas de enero pertenezcan a la última semana del año anterior.",
    sections: [
      {
        heading: "Las reglas de las semanas ISO",
        paragraphs: [
          "ISO 8601 define una semana como siete días, de lunes a domingo. La semana 1 de un año cualquiera es la que contiene el primer jueves de ese año — equivalentemente, la que contiene el 4 de enero. Por lo tanto, cada año ISO tiene 52 o 53 semanas.",
          "Una consecuencia útil: un año tiene 53 semanas ISO cuando el 1 de enero cae en jueves, o cuando es un año bisiesto y el 1 de enero cae en miércoles. En los demás casos, tiene 52.",
        ],
        bullets: [
          "Las semanas van de lunes → domingo.",
          "La semana 1 contiene el primer jueves del año (y siempre contiene el 4 de enero).",
          "El año-semana ISO puede diferir del año calendario alrededor del 29 de diciembre–4 de enero.",
        ],
      },
      {
        heading: "Por qué importa el año-semana",
        paragraphs: [
          "Supongamos que el 30 de diciembre de 2024 cae en lunes. La semana que lo contiene también contiene el jueves 2 de enero de 2025, así que en realidad es la semana 1 de 2025 — se escribe 2025-W01 en lugar de 2024-W53.",
          "Esto importa para la nómina, la planificación de proyectos, la manufactura y el software que almacena números de semana. Almacenar solo «semana 1» sin el año-semana pierde información, y ordenar números de semana de años distintos puede dejar las fechas en el orden equivocado.",
        ],
      },
      {
        heading: "Encontrar la semana ISO de una fecha",
        paragraphs: [
          "El cálculo encuentra el jueves de la semana de la fecha, toma el año calendario de ese jueves como el año-semana ISO, y divide el número de días desde el 1 de enero entre 7. Las computadoras lo hacen sin esfuerzo, pero hacerlo a mano es propenso a errores cerca de Año Nuevo.",
          "Si necesitas el número de semana para hojas de horas, sprints o calendarios de contenido, un conversor que muestre tanto el número de semana como el año-semana ISO evita la clásica trampa del cambio de año.",
        ],
      },
    ],
    takeaways: [
      "Las semanas ISO empiezan el lunes y la semana 1 contiene el primer jueves del año.",
      "Siempre acompaña un número de semana con su año-semana ISO cerca de Año Nuevo.",
      "Los años tienen 52 o 53 semanas ISO según el día de la semana en que caiga el 1 de enero.",
    ],
  },
  "daylight-saving-time-explained": {
    title: "El horario de verano explicado: el reloj adelanta, el reloj atrasa",
    description:
      "Qué es el horario de verano, cuándo cambian los relojes en EE. UU., Europa y otros lugares, por qué la hora de retraso puede ser ambigua y cómo evitar errores al programar.",
    readingTime: "6 min de lectura",
    updated: "diciembre 2026",
    intro:
      "Dos veces al año, muchos países mueven sus relojes una hora para aprovechar mejor la luz del día. En primavera, los relojes avanzan y una hora desaparece del calendario local; en otoño, retroceden y una hora se repite. Entender esas transiciones es esencial para programar llamadas, escribir software y almacenar marcas de tiempo correctamente.",
    sections: [
      {
        heading: "Cuándo cambian los relojes",
        paragraphs: [
          "En Estados Unidos y Canadá, el horario de verano suele empezar el segundo domingo de marzo y terminar el primer domingo de noviembre. Los relojes avanzan a las 2:00 AM hora local en primavera y retroceden a las 2:00 AM en otoño.",
          "En la Unión Europea y el Reino Unido, el DST empieza el último domingo de marzo y termina el último domingo de octubre, con el cambio a las 01:00 UTC. Como las dos regiones cambian en fechas distintas, suele haber unas semanas cada primavera y otoño en que la diferencia horaria entre Londres y Nueva York es una hora menor de lo habitual.",
          "No todos los países aplican el DST. India, China, Japón, la mayor parte de África y zonas de Sudamérica mantienen un único desfase todo el año. Australia y Nueva Zelanda aplican el horario de verano en fechas del hemisferio sur, así que sus relojes cambian mientras los países del hemisferio norte están en horario de invierno.",
        ],
      },
      {
        heading: "Adelantar en primavera vs. atrasar en otoño",
        paragraphs: [
          "Cuando los relojes avanzan, las horas locales entre las 2:00 AM y las 2:59 AM simplemente no existen en esa fecha. Una reunión programada a las 2:30 AM en esa zona es inválida el día del cambio, a menos que especifiques cómo resolverla.",
          "Cuando los relojes retroceden, las horas locales entre las 1:00 AM y las 1:59 AM ocurren dos veces. Una marca de tiempo como «1:30 AM» en esa fecha es ambigua: puede ser la primera aparición (todavía en horario de verano) o la segunda (en horario de invierno). La mayoría de las herramientas de calendario eligen la primera, pero las dos opciones difieren en una hora en UTC.",
        ],
      },
      {
        heading: "Cómo manejan esto las bases de datos de zonas horarias",
        paragraphs: [
          "El software moderno usa la base de datos de zonas horarias IANA (como America/New_York o Europe/London) en lugar de almacenar un desfase fijo. La base de datos conoce las reglas de horario de verano de cada región y el instante exacto de cada transición. Un desfase fijo como «UTC−5» no puede representar un lugar que cambia a UTC−4 en verano.",
          "Al almacenar un instante, guárdalo en UTC (una Unix timestamp o una cadena ISO 8601 con Z). Al mostrarlo, conviértelo a la zona horaria IANA del usuario. Así, una reunión a las 9:00 AM en Nueva York se muestra a las 1:00 PM en Londres en invierno y a las 2:00 PM en verano — automáticamente.",
        ],
      },
      {
        heading: "Consejos prácticos para programar",
        paragraphs: [
          "Al agendar entre regiones en marzo, abril, octubre o noviembre, confirma qué lado ya cambió de hora. Usa un planificador que resuelva la fecha exacta que elegiste, y prefiere los horarios que caigan fuera de la ventana local de transición de las 1:00 a las 3:00 AM siempre que sea posible.",
        ],
        bullets: [
          "EE. UU./Canadá: segundo domingo de marzo → primer domingo de noviembre.",
          "UE/RU: último domingo de marzo → último domingo de octubre.",
          "Almacena en UTC; convierte usando nombres de zona horaria IANA, no desfases fijos.",
        ],
      },
    ],
    takeaways: [
      "Adelantar en primavera crea una hora local que se salta; atrasar en otoño la repite.",
      "Las regiones cambian de hora en fechas distintas, así que las diferencias entre zonas horarias se desplazan durante semanas.",
      "Usa nombres de zona horaria IANA y almacenamiento en UTC para evitar errores de transición.",
    ],
  },
  "unix-timestamps-explained": {
    title: "Marcas de tiempo Unix explicadas (segundos, milisegundos y zonas horarias)",
    description:
      "Qué es el tiempo epoch de Unix, por qué una marca de tiempo no tiene zona horaria, la diferencia entre segundos y milisegundos, y cómo evitar los errores del año 2038 y de interpretación de datos.",
    readingTime: "5 min de lectura",
    updated: "diciembre 2026",
    intro:
      "Una marca de tiempo Unix es un único número que representa un instante: la cantidad de segundos transcurridos desde las 00:00:00 UTC del 1 de enero de 1970 — la época Unix. Es compacta, inequívoca y sin zona horaria, y por eso sustenta bases de datos, registros, tokens y API en todas partes.",
    sections: [
      {
        heading: "Una marca de tiempo es un instante, no una hora de reloj",
        paragraphs: [
          "La misma marca de tiempo Unix corresponde a distintas lecturas de reloj local en todo el mundo. El número 1700000000 es el 14 de noviembre de 2023 a las 22:13:20 UTC, que es el 15 de noviembre a las 03:43:20 en India y todavía el 14 de noviembre a las 17:13:20 en Nueva York. La marca de tiempo en sí no contiene ni necesita una zona horaria.",
          "Cuando un sistema «convierte una marca de tiempo en una fecha», está eligiendo una zona horaria para la visualización. Por eso importa saber si una herramienta usa UTC o hora local al copiar valores entre sistemas.",
        ],
      },
      {
        heading: "Segundos vs. milisegundos",
        paragraphs: [
          "El tiempo Unix clásico está en segundos. Muchos lenguajes y plataformas — Date.now() de JavaScript, System.currentTimeMillis() de Java y muchas API JSON — usan milisegundos, que son 1,000 veces más grandes. Multiplicar o dividir por 1,000 por error deja las fechas en 1970 o miles de años en el futuro.",
          "Como comprobación rápida, una marca de tiempo en segundos en 2026 tiene 10 dígitos (alrededor de 1.7–1.8 mil millones), mientras que una en milisegundos tiene 13 dígitos. Algunos sistemas usan microsegundos (16 dígitos) o nanosegundos (19 dígitos).",
        ],
        bullets: [
          "Segundos: ~10 dígitos en la década de 2020 (1,700,000,000).",
          "Milisegundos: ~13 dígitos (1,700,000,000,000).",
          "Las marcas de tiempo negativas representan instantes anteriores a 1970.",
        ],
      },
      {
        heading: "Años bisiestos, segundos bisiestos y 2038",
        paragraphs: [
          "El tiempo Unix ignora los segundos bisiestos: cada día se trata como si tuviera exactamente 86,400 segundos. Esto mantiene la aritmética simple, y las librerías de zonas horarias manejan por separado las particularidades del calendario local, como el horario de verano.",
          "En sistemas que almacenan el tiempo Unix en un entero con signo de 32 bits, el valor máximo es 2,147,483,647 — que se agota a las 03:14:07 UTC del 19 de enero de 2038. Los sistemas modernos de 64 bits y casi todas las plataformas web no se ven afectados, pero los dispositivos embebidos y las bases de datos más antiguas todavía merecen una auditoría.",
        ],
      },
      {
        heading: "Trabajar con marcas de tiempo de forma segura",
        paragraphs: [
          "Almacena instantes en UTC usando marcas de tiempo o cadenas ISO 8601 con un desfase explícito (Z o +00:00). Convierte a hora local solo en los bordes — al mostrarle la información a una persona, o al interpretar una fecha y hora que alguien escribió en una zona horaria específica.",
        ],
      },
    ],
    takeaways: [
      "El tiempo Unix cuenta segundos desde 1970-01-01T00:00:00Z y no tiene zona horaria.",
      "Revisa los dígitos: 10 para segundos, 13 para milisegundos.",
      "El tiempo Unix de 32 bits desborda el 19 de enero de 2038; prefiere el almacenamiento de 64 bits.",
    ],
  },
  "how-to-calculate-working-days": {
    title: "Cómo calcular los días laborables (sin contar los festivos dos veces)",
    description:
      "Métodos para contar días hábiles entre fechas, la diferencia entre el conteo inclusivo y exclusivo, y cómo manejar los fines de semana y los festivos.",
    readingTime: "5 min de lectura",
    updated: "diciembre 2026",
    intro:
      "Tanto si estás estimando la fecha límite de un proyecto, revisando un periodo de preaviso o contando días de vacaciones, la pregunta «¿cuántos días laborables hay entre estas fechas?» esconde algunas decisiones: ¿se incluyen las fechas de inicio y fin? ¿se excluyen los fines de semana? ¿qué festivos aplican?",
    sections: [
      {
        heading: "Conteo inclusivo vs. exclusivo",
        paragraphs: [
          "La diferencia de calendario es simple: del 5 de enero al 12 de enero hay 7 días, porque restas las dos fechas. Los conteos de días laborables suelen usar en cambio el conteo inclusivo: una tarea que empieza el lunes y termina el viernes abarca 5 días laborables, no 4.",
          "Mezclar los dos es el error de más uno menos uno más común. Decide de antemano si un rango es [inicio, fin) excluyendo el fin, o [inicio, fin] incluyendo ambos, y decláralo donde se use el resultado.",
        ],
        bullets: [
          "Fin exclusivo: diferencia entre fechas — útil para «días hasta» un evento.",
          "Fin inclusivo: ambas fechas cuentan — útil para solicitudes de permiso, sprints y esfuerzo de proyecto.",
        ],
      },
      {
        heading: "Eliminar los fines de semana",
        paragraphs: [
          "Con una semana laboral de lunes a viernes, cada semana completa aporta 5 días laborables y 2 días de fin de semana. En las semanas parciales, cuentas los días del rango y restas cuántos sábados y domingos caen dentro de él.",
          "Muchas regiones usan fines de semana distintos — viernes y sábado en partes de Medio Oriente, o una semana de seis días en algunas industrias. Si tu horario no es de lunes a viernes, usa una calculadora donde puedas elegir los días laborables.",
        ],
      },
      {
        heading: "Manejar los festivos",
        paragraphs: [
          "Los festivos varían según el país e incluso según el estado o la ciudad, y algunos siguen reglas lunares o móviles. Una calculadora de días laborables no puede saber qué festivos te aplican a menos que los proporciones o elijas una lista de países admitida.",
          "Al contar para nómina o plazos legales, revisa la lista oficial de festivos de la jurisdicción y el año correspondientes. Cuidado con los festivos que caen en fin de semana: según las reglas locales, el día libre puede observarse en el día hábil más cercano, lo que cambia el conteo.",
        ],
      },
      {
        heading: "Ejemplo rápido",
        paragraphs: [
          "Supongamos que un proyecto va del lunes 2 de marzo al viernes 13 de marzo inclusive. Son 12 días de calendario: cubren un fin de semana completo (2 días) y dos fines de semana a medias. Contándolo directamente: del 2 al 6 de marzo hay 5 días laborables y del 9 al 13 de marzo otros 5 días laborables, para un total de 10 días laborables. Si el 4 de marzo es festivo, resta uno más.",
        ],
      },
    ],
    takeaways: [
      "Indica si la fecha de fin se incluye antes de contar.",
      "Las semanas completas suman 5 días laborables con un horario de lunes a viernes.",
      "Los festivos deben aplicarse de forma explícita — varían según el lugar y el año.",
    ],
  },
  "scheduling-meetings-across-timezones": {
    title: "Cómo programar reuniones entre zonas horarias sin errores",
    description:
      "Una lista práctica para encontrar horas de reunión que funcionen entre zonas horarias, manejar el horario de verano, los desfases fraccionarios y compartir el resultado con claridad.",
    readingTime: "6 min de lectura",
    updated: "diciembre 2026",
    intro:
      "Coordinar una llamada entre Nueva York, Londres, Berlín y Bengaluru casi nunca es difícil por las matemáticas — es difícil por los detalles: las fechas de horario de verano, los desfases de media hora, las ventanas de horario laboral y las fechas ambiguas como «el próximo martes».",
    sections: [
      {
        heading: "1. Ancla en una única zona horaria de referencia",
        paragraphs: [
          "Elige la zona horaria de uno de los participantes como referencia — normalmente la persona que organiza la reunión — y define la reunión en esa zona horaria. Cada otra hora local se deriva del mismo instante. Esto evita el error clásico de escribir «9 AM» en una invitación donde cada persona asume su propia zona horaria.",
        ],
      },
      {
        heading: "2. Resuelve la fecha, no solo el desfase",
        paragraphs: [
          "Los desfases cambian en fechas distintas alrededor del mundo. Londres y Berlín cambian el último domingo de marzo, mientras que Nueva York cambia dos semanas antes. Una llamada a las 14:00 UTC es a las 9:00 AM en Nueva York en horario de invierno, pero a las 10:00 AM en horario de verano.",
          "Usa la fecha real de la reunión para buscar el desfase de cada ciudad, en lugar de confiar en cuál es el desfase hoy. Una base de datos de zonas horarias o un planificador que tenga en cuenta la fecha maneja esto automáticamente.",
        ],
      },
      {
        heading: "3. Encuentra el solapamiento en el horario laboral",
        paragraphs: [
          "Mapea la fecha de la reunión hora por hora en cada ciudad y revisa qué horas caen dentro de la ventana laboral de todos — por ejemplo, de 09:00 a 17:00 hora local. Las horas en que todos están dentro son las mejores candidatas; los solapamientos parciales son opciones de reserva cuando no existe un horario perfecto.",
          "Rotar la hora incómoda — temprano para una región esta vez, tarde la próxima — suele ser lo más equitativo para las reuniones recurrentes. Comparte la reunión en la hora local de cada participante para que nadie tenga que convertirla por su cuenta.",
        ],
        bullets: [
          "Los solapamientos Asia–Europa suelen funcionar mejor en la mañana europea / tarde asiática.",
          "Los solapamientos Europa–Américas funcionan mejor en la tarde europea tardía / mañana americana.",
          "Asia–Américas rara vez tiene un horario cómodo el mismo día; es habitual la madrugada o la noche tardía.",
        ],
      },
      {
        heading: "4. Maneja los desfases fraccionarios y los cruces de medianoche",
        paragraphs: [
          "India (UTC+05:30), Nepal (UTC+05:45) y zonas de Australia (UTC+09:30, +10:30) tienen desfases de media o cuarto de hora. Una reunión a las 09:00 hora de Nueva York cae a las 19:30 en India — no a las 19:00 ni a las 20:00. Muestra siempre los minutos cuando estén involucradas estas zonas.",
          "Cuida también la fecha: una llamada al final de la tarde en Nueva York puede ser temprano a la mañana siguiente en Tokio o Sídney. Incluye el día de la semana junto con la fecha para evitar la confusión entre «martes por la noche vs. miércoles por la mañana».",
        ],
      },
      {
        heading: "5. Comparte un enlace con los detalles resueltos",
        paragraphs: [
          "Cuando confirmes el horario, incluye la fecha, la hora en cada ciudad y los nombres de zona horaria o desfases. Enviar un enlace para verificar responde «¿esto sigue siendo correcto en marzo?» — y evita una segunda ronda de mensajes.",
        ],
      },
    ],
    takeaways: [
      "Ancla la reunión a una zona horaria de referencia y convierte según la fecha de la reunión.",
      "Resuelve los desfases para la fecha específica, porque las fechas de horario de verano difieren según la región.",
      "Muestra los minutos para las zonas horarias de media y cuarto de hora, e incluye los días de la semana.",
    ],
  },
  "12-hour-vs-24-hour-time": {
    title: "Formato de 12 y 24 horas: cómo convertir y evitar confusiones",
    description:
      "Cómo se relacionan el formato de 12 horas AM/PM y el formato militar de 24 horas, cómo se etiquetan el mediodía y la medianoche, y reglas rápidas de conversión.",
    readingTime: "4 min de lectura",
    updated: "diciembre 2026",
    intro:
      "El reloj de 24 horas se usa en la mayor parte del mundo, en la aviación, en el ejército y en la informática. El reloj de 12 horas con AM y PM es común en Estados Unidos, Canadá, Australia (sobre todo al hablar) y algunos otros lugares. Convertir entre ambos es sencillo una vez que recuerdas que la medianoche es 12:00 AM y el mediodía es 12:00 PM.",
    sections: [
      {
        heading: "Las reglas",
        paragraphs: [
          "En el formato de 24 horas, el día va de las 00:00 (medianoche) a las 23:59 y luego se reinicia a las 00:00. En el formato de 12 horas, cada día va de 12:00 AM → 11:59 AM y luego de 12:00 PM → 11:59 PM.",
          "Para convertir de 24 a 12 horas: las horas 00–11 se convierten en 12 AM o en la misma hora con AM (00 → 12 AM; 09 → 9 AM); las horas 12–23 se convierten en 12 PM o en la hora menos 12 con PM (12 → 12 PM; 17 → 5 PM; 23 → 11 PM).",
        ],
        bullets: [
          "00:00 = 12:00 AM (medianoche al empezar el día).",
          "12:00 = 12:00 PM (mediodía).",
          "23:59 = 11:59 PM (un minuto antes de la medianoche).",
          "13:00 = 1:00 PM.",
        ],
      },
      {
        heading: "Dónde se cometen los errores",
        paragraphs: [
          "Dos errores causan la mayoría de las confusiones. El primero es escribir «12:00 AM» para el mediodía o «12:00 PM» para la medianoche — recuerda que 12 AM es la hora que empieza a la medianoche y 12 PM es la hora que empieza al mediodía. El segundo es olvidar el límite del día: 12:30 AM es media hora después de la medianoche al empezar el día, mientras que 12:30 PM es media hora después del mediodía.",
          "Algunos sistemas omiten los dos puntos en el formato de 24 horas (0930 horas) o añaden una letra de zona horaria (p. ej., 1400Z para UTC). Esto está bien en contextos operativos; para la programación habitual, usar «09:30» o «2:30 PM» con una zona horaria clara tiene menos margen de error.",
        ],
      },
      {
        heading: "Escribir las horas con claridad",
        paragraphs: [
          "Al comunicarte entre regiones, escribe AM/PM y la zona horaria por completo, o usa el reloj de 24 horas con un desfase. «17:00 UTC» es inequívoco; «las 5 en punto» no — podría ser 5 AM o 5 PM en la zona horaria que el lector asuma.",
        ],
      },
    ],
    takeaways: [
      "00:00 es 12 AM y 12:00 es 12 PM — el mediodía.",
      "Resta 12 a las horas 13–23 para PM; añade PM a las horas 1–11 para AM.",
      "Acompaña una hora escrita con una zona horaria o un desfase UTC al compartirla entre regiones.",
    ],
  },
  "how-to-use-pomodoro-technique": {
    title: "Cómo usar la técnica Pomodoro para el trabajo profundo",
    description:
      "Una guía práctica de la técnica Pomodoro: por qué funcionan los sprints de 25 minutos con descansos cortos, cómo adaptar las duraciones y cómo evitar errores comunes.",
    readingTime: "5 min de lectura",
    updated: "diciembre 2026",
    intro:
      "La técnica Pomodoro es una forma sencilla de hacer trabajo concentrado sin depender de la fuerza de voluntad. Trabajas durante un intervalo corto y fijo — tradicionalmente 25 minutos —, luego tomas un descanso breve, y tras varios intervalos tomas uno más largo. El temporizador convierte «solo empieza» en un compromiso concreto.",
    sections: [
      {
        heading: "El ritmo clásico",
        paragraphs: [
          "Un Pomodoro son 25 minutos de trabajo concentrado seguidos de un descanso de 5 minutos. Después de cuatro Pomodoros, toma un descanso más largo de 15 a 30 minutos. Durante un Pomodoro trabajas en una sola tarea; si aparece una distracción o una tarea nueva, anótala y ocúpate de ella en el siguiente descanso.",
          "El descanso corto forma parte del método, no es un extra opcional. Levantarte, mirar lejos de la pantalla y beber agua te ayudan a empezar el siguiente sprint con la atención renovada.",
        ],
      },
      {
        heading: "Adaptar las duraciones a tu trabajo",
        paragraphs: [
          "25 minutos es un punto de partida, no una regla. El trabajo profundo de programación o escritura suele encajar mejor en sprints de 45 o 50 minutos con descansos de 10 minutos, mientras que las tareas administrativas o el estudio pueden funcionar mejor en bloques de 25 minutos. La clave es elegir una duración que te resulte sostenible y protegerla de las interrupciones.",
          "Si terminas una tarea antes de tiempo, usa los minutos restantes para revisar, planificar o preparar el siguiente paso en lugar de cerrar el sprint. Si una tarea va a tomar varios Pomodoros, estima cuántos antes de empezar — hace que los proyectos sean más fáciles de planificar.",
        ],
        bullets: [
          "Elige la duración del temporizador antes de empezar.",
          "Una tarea por sprint; mantén a mano una lista de distracciones.",
          "Ajusta el intervalo del descanso largo si usas sprints de 50 minutos.",
        ],
      },
      {
        heading: "Errores comunes",
        paragraphs: [
          "El error más común es saltarse los descansos después de un sprint, lo que desgasta la concentración hacia media tarde. Otro es hacer multitarea dentro de un Pomodoro — «revisar los mensajes solo un segundo» rompe el compromiso y alarga la tarea mucho más allá de su estimación. Por último, no trates un sprint interrumpido como tiempo perdido: anota la interrupción, reinicia si es necesario y vuelve a empezar.",
        ],
      },
    ],
    takeaways: [
      "Trabaja en sprints de concentración fijos con descansos reales entre ellos.",
      "Toma un descanso más largo después de varios sprints.",
      "Protege el sprint de las interrupciones anotando las distracciones.",
    ],
  },
  "pomodoro-vs-50-min-focus": {
    title: "Pomodoro vs. concentración de 50 minutos: ¿qué duración de sprint funciona?",
    description:
      "Compara el Pomodoro clásico de 25 minutos con los sprints de concentración de 50 minutos, cuándo usar cada uno y cómo elegir el ritmo que encaje con tu trabajo.",
    readingTime: "6 min de lectura",
    updated: "diciembre 2026",
    intro:
      "Las técnicas de concentración funcionan al darte una duración de sprint fija y un descanso real después. El Pomodoro clásico usa 25 minutos de trabajo más un descanso de 5 minutos; una alternativa cada vez más usada usa 50 minutos de trabajo más un descanso de 10 minutos. Ninguna es objetivamente mejor — la duración adecuada depende del tipo de tarea y de cuánto rato aguanta tu atención.",
    sections: [
      {
        heading: "El Pomodoro de 25 minutos",
        paragraphs: [
          "Veinticinco minutos es lo bastante corto para empezar incluso cuando resistes una tarea, y lo bastante largo para avanzar de verdad. El descanso de 5 minutos es una pausa real — levántate, mira lejos de la pantalla, bebe agua —, no una oportunidad para revisar las redes sociales.",
          "Funciona bien con tareas administrativas, correo, estudio y aquellas en las que pospones el inicio. La desventaja es que el trabajo creativo o de programación profundo puede sentirse interrumpido justo cuando estás entrando en flujo.",
        ],
        bullets: [
          "Mejor para: empezar tareas difíciles, administración, correo, estudio.",
          "Ciclo: 25 minutos de trabajo, 5 minutos de descanso, repetir.",
          "Descanso más largo después de cada 4 sprints.",
        ],
      },
      {
        heading: "El sprint de concentración de 50 minutos",
        paragraphs: [
          "Cincuenta minutos coincide con la duración de muchas reuniones, clases y bloques naturales de trabajo. Un descanso de 10 minutos da tiempo suficiente para apartarte de verdad sin perder el hilo de una tarea difícil.",
          "Encaja con la escritura, la programación, el diseño y cualquier trabajo que necesite un arranque para llegar a la profundidad. El riesgo es que la fatiga se acumula más rápido, así que el descanso importa más.",
        ],
        bullets: [
          "Mejor para: trabajo profundo, escritura, programación, diseño.",
          "Ciclo: 50 minutos de trabajo, 10 minutos de descanso, repetir.",
          "Usa un temporizador para no mirar el reloj.",
        ],
      },
      {
        heading: "Cómo elegir",
        paragraphs: [
          "Si evitas empezar, usa 25 minutos — la barrera para arrancar es menor. Si ya estás en flujo pero necesitas estructura, usa 50 minutos. También puedes mezclar ambos: sprints de 25 minutos por la mañana, cuando la energía es menor, y sprints de 50 minutos después del almuerzo para un trabajo más profundo.",
          "Lleva la cuenta de cómo te sientes al final del día, no de cuántos sprints completaste. Una técnica que te deja agotado no es sostenible.",
        ],
      },
    ],
    takeaways: [
      "El Pomodoro de 25 minutos es ideal para empezar y para tareas superficiales.",
      "Los sprints de 50 minutos encajan con el trabajo creativo o técnico profundo.",
      "Ajusta el sprint a la tarea y tómate el descanso en serio.",
    ],
  },
  "how-to-read-a-time-card": {
    title: "Cómo leer una tarjeta de horas",
    description:
      "Una guía en lenguaje claro para leer tarjetas de horas y hojas de tiempo: horas de entrada y salida, descuentos por descansos, horas extras y cómo las horas totales se convierten en pago.",
    readingTime: "5 min de lectura",
    updated: "diciembre 2026",
    intro:
      "Una tarjeta de horas registra cuándo empiezas y terminas de trabajar cada día. Leerla correctamente importa para el pago, las horas extras y detectar errores. Esta guía repasa las partes de una tarjeta de horas, cómo se manejan los descansos y las horas extras, y qué revisar antes de firmar.",
    sections: [
      {
        heading: "Qué muestra una tarjeta de horas",
        paragraphs: [
          "Cada fila es un día laboral: la fecha, la hora de entrada, la hora de salida y cualquier descanso no remunerado. A partir de ellas obtienes las horas trabajadas del día — el tiempo transcurrido menos los descansos.",
          "Los turnos nocturnos (por ejemplo, de 22:00 a 06:00) cruzan la medianoche, así que la hora de fin es posterior a la de inicio en el reloj, pero pertenece al día de calendario siguiente. Las buenas herramientas de tiempo manejan esto automáticamente.",
        ],
        bullets: [
          "Entrada = cuándo empieza el trabajo.",
          "Salida = cuándo termina el trabajo.",
          "El tiempo de descanso se resta del total.",
        ],
      },
      {
        heading: "Descansos y horas extra",
        paragraphs: [
          "Los descansos remunerados cuentan como tiempo trabajado; los descansos para comer no remunerados no cuentan. Un almuerzo no remunerado de 30 minutos significa que un día de 09:00 a 17:00 con almuerzo son 7.5 horas trabajadas, no 8.",
          "Las horas extra suelen empezar después de un umbral como 8 horas al día o 40 horas a la semana, y a menudo se pagan al 1.5× la tarifa normal. Las reglas varían según el país, el empleador y el contrato, así que revisa el tuyo.",
        ],
      },
      {
        heading: "Antes de firmar",
        paragraphs: [
          "Suma las horas trabajadas de cada día para obtener el total de la semana. Compáralo con tu recibo de pago. Los errores comunes son las salidas no registradas, los descansos descontados dos veces y los turnos que cruzan la medianoche registrados como horas negativas.",
          "Si algo parece mal, comunícalo a nómina antes de que se pague — las correcciones son más fáciles antes de que se procese la nómina.",
        ],
      },
    ],
    takeaways: [
      "Horas trabajadas = tiempo transcurrido menos descansos no remunerados.",
      "Los turnos nocturnos cruzan la medianoche — revisa que no se registren como negativos.",
      "Verifica los descansos y las horas extra según tu contrato antes de firmar.",
    ],
  },
  "caffeine-and-sleep": {
    title: "Cafeína y sueño: cuánto tiempo permanece en tu cuerpo",
    description:
      "Cómo funciona la vida media de la cafeína, cuándo dejar de tomar café para proteger tu sueño y cómo leer una curva de decaimiento de cafeína sin renunciar a tu taza de la mañana.",
    readingTime: "5 min de lectura",
    updated: "diciembre 2026",
    intro:
      "La cafeína tiene una vida media de unas 5 a 6 horas — es decir, la mitad sigue en tu cuerpo tantas horas después de tu última taza. Ese espresso de la tarde puede recortar tu sueño aunque te duermas sin problemas, porque reduce la calidad del sueño profundo. Esta guía explica las matemáticas y cómo dosificar la cafeína respecto a la hora de dormir.",
    sections: [
      {
        heading: "Cómo funciona la vida media de la cafeína",
        paragraphs: [
          "Después de una taza de café de 100 mg, quedan unos 50 mg tras 5–6 horas, 25 mg tras 10–12 horas, y rastros pueden persistir hasta la mañana siguiente. La cafeína bloquea la adenosina, la sustancia que acumula presión de sueño durante el día.",
          "Cada persona metaboliza la cafeína a un ritmo distinto. La genética, la edad, el embarazo y algunos medicamentos pueden alargar o acortar la vida media.",
        ],
        bullets: [
          "Vida media ≈ 5–6 horas para la mayoría de los adultos.",
          "Cuarto de vida ≈ 10–12 horas.",
          "El momento importa más que la cantidad total.",
        ],
      },
      {
        heading: "Cuándo dejar la cafeína",
        paragraphs: [
          "Una regla común: deja la cafeína de 8 a 10 horas antes de dormir. Si te duermes a las 23:00, tu último café debería ser sobre las 13:00–15:00. Las personas sensibles pueden necesitar dejarla al mediodía.",
          "No es solo el café — el té, las bebidas energéticas, algunos refrescos e incluso el chocolate contienen cafeína. El total se acumula.",
        ],
      },
      {
        heading: "Mejor sueño sin dejarlo",
        paragraphs: [
          "Concentra la cafeína por la mañana y cambia a descafeinado o agua por la tarde. Si necesitas un café antes de entrenar, entrena más temprano en el día para que la cafeína se elimine antes de la hora de dormir.",
          "Lleva un registro de tu sueño durante una semana — si despiertas sin descansar incluso después de 7–8 horas, prueba a adelantar tu última cafeína y observa si cambia algo.",
        ],
      },
    ],
    takeaways: [
      "La mitad de la cafeína permanece después de 5–6 horas.",
      "Deja la cafeína 8–10 horas antes de dormir como regla inicial.",
      "Registra tu sueño para encontrar tu límite personal.",
    ],
  },
  "pregnancy-due-date-vs-ultrasound": {
    title: "Fecha de parto: estimación por LMP vs. ecografía",
    description:
      "Cómo funciona la estimación de la fecha de parto basada en la LMP, por qué una ecografía temprana puede cambiarla y qué conversar con tu matrona o médico.",
    readingTime: "5 min de lectura",
    updated: "diciembre 2026",
    intro:
      "La fecha de parto estándar se estima a partir del primer día de tu última menstruación (LMP) — unos 280 días, ajustados según la duración del ciclo. Pero una ecografía temprana mide el embrión directamente y puede dar una fecha más precisa, especialmente si tus ciclos son irregulares o no tienes clara tu LMP.",
    sections: [
      {
        heading: "La estimación por LMP",
        paragraphs: [
          "La regla de Naegele suma 280 días (40 semanas) al primer día de tu última menstruación y luego ajusta según la duración del ciclo. Un ciclo de 30 días suma 2 días; un ciclo de 26 días resta 2. Esto cuenta el embarazo desde la LMP, no desde la concepción.",
          "Asume una ovulación regular alrededor del día 14. Si tus ciclos son irregulares, ovulas más tarde o si la concepción se produjo poco después de una pastilla o un aborto espontáneo, la fecha por LMP puede desviarse una semana o más.",
        ],
        bullets: [
          "Fecha de parto ≈ LMP + 280 días, ajustada según la duración del ciclo.",
          "Se cuenta desde la LMP, no desde la concepción.",
          "Asume ciclos regulares de ~28 días.",
        ],
      },
      {
        heading: "La estimación por ecografía",
        paragraphs: [
          "Una ecografía temprana (idealmente entre las 8 y las 14 semanas) mide la longitud craneocaudal del embrión para datar el embarazo. Esto suele ser más preciso que la LMP porque mide el desarrollo real en lugar de asumir un patrón de ciclo.",
          "Si la fecha por ecografía difiere de la fecha por LMP en más de una semana aproximadamente, tu profesional de salud puede actualizar la fecha de parto oficial según la ecografía.",
        ],
      },
      {
        heading: "Qué conversar con tu profesional de salud",
        paragraphs: [
          "Lleva tu fecha de LMP y la duración habitual de tu ciclo. Pregunta si se recomienda una ecografía temprana, especialmente si tus menstruaciones son irregulares. Recuerda: solo alrededor de 1 de cada 25 bebés nace en la fecha exacta — la mayoría llega dentro de un par de semanas a cualquier lado.",
        ],
        bullets: [
          "Comparte tu LMP y la duración de tu ciclo.",
          "Pregunta por una ecografía temprana si los ciclos son irregulares.",
          "Trata la fecha de parto como una ventana de planificación, no como una fecha límite.",
        ],
      },
    ],
    takeaways: [
      "Estimación por LMP ≈ LMP + 280 días, ajustada según el ciclo.",
      "La ecografía temprana suele ser más precisa.",
      "La fecha de parto es una ventana — la mayoría de los nacimientos ocurren dentro de dos semanas a cualquier lado.",
    ],
  },
};

export default guides;
