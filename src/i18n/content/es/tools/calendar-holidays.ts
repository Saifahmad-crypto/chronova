import type { ToolContent } from "../../../content";

/** Spanish body copy for the Calendar & Holidays category. */
const tools: Record<string, ToolContent> = {
  "calendar-generator": {
    seoTitle: "Generador de calendarios — Calendario mensual personalizado para imprimir",
    seoDescription:
      "Genera un calendario mensual personalizable para cualquier mes y año con inicio de semana configurable, números de semana y un diseño apto para imprimir.",
    intro:
      "Genera un calendario mensual limpio para cualquier mes y año. Elige si la semana empieza el lunes o el domingo, muestra opcionalmente los números de semana ISO e imprime o guarda el resultado como PDF desde tu navegador.",
    howTo: [
      "Elige el mes y el año que quieres.",
      "Selecciona el inicio de semana (lunes o domingo) y activa los números de semana.",
      "Haz clic en Print / Save as PDF para imprimir el calendario.",
    ],
    faqs: [
      {
        question: "¿Cómo guardo el calendario como PDF?",
        answer: "Haz clic en Print / Save as PDF y elige 'Save as PDF' como destino de impresión en el diálogo de impresión de tu navegador.",
      },
      {
        question: "¿Qué opciones de inicio de semana hay?",
        answer: "Puedes empezar las semanas el lunes (estilo ISO) o el domingo (común en EE. UU. y algunas otras regiones).",
      },
      {
        question: "¿El calendario incluye festivos?",
        answer: "Este generador solo muestra fechas y números de semana. Usa Holiday Finder para consultar los festivos públicos de un país.",
      },
    ],
  },
  "calendar-week-converter": {
    seoTitle: "Conversor de semana de calendario — Fecha ↔ número de semana ISO",
    seoDescription:
      "Convierte una fecha a su número de semana ISO y semana-año, o convierte un número de semana ISO y un año de vuelta al rango de fechas lunes–domingo.",
    intro:
      "Convierte entre fechas de calendario y números de semana ISO en ambos sentidos. Introduce una fecha para obtener su semana ISO y semana-año, o introduce un número de semana y un año para obtener el rango exacto de lunes a domingo de esa semana.",
    howTo: [
      "Para convertir una fecha: elige una fecha en el primer panel para ver su número de semana ISO y semana-año.",
      "Para convertir una semana: introduce un número de semana y un año en el segundo panel para obtener su rango de fechas.",
      "Las semanas siguen ISO 8601 — de lunes a domingo, con la semana 1 conteniendo el primer jueves.",
    ],
    faqs: [
      {
        question: "¿Qué es la numeración de semanas ISO?",
        answer:
          "Las semanas ISO 8601 empiezan el lunes. La semana 1 es la que contiene el primer jueves del año (equivalentemente, el 4 de enero). Las semanas se numeran del 1 al 52 o 53.",
      },
      {
        question: "¿Cómo convierto un número de semana de vuelta a fechas?",
        answer: "El conversor encuentra el lunes de la semana 1 de esa semana-año y añade las semanas necesarias, y luego muestra el lunes y el domingo que delimitan la semana.",
      },
      {
        question: "¿Qué rango de números de semana es válido?",
        answer: "Los números de semana van del 1 al 53. Si la semana 53 existe depende del año — el conversor lo comprueba y muestra un error en entradas de semana 53 no válidas.",
      },
    ],
  },
  "holiday-finder": {
    seoTitle: "Buscador de festivos — Festivos públicos por país y año",
    seoDescription:
      "Consulta los festivos públicos de un país y año con nombres locales, fechas y días de la semana. Funciona totalmente sin conexión con reglas de festivos integradas — sin API ni internet.",
    intro:
      "Encuentra los festivos públicos de un país y año. Todo se calcula en tu navegador con reglas de festivos integradas, así que funciona sin conexión y sin llamadas a APIs. Elige un país y un año para ver cada festivo con su fecha y día de la semana.",
    howTo: [
      "Selecciona un país de la lista.",
      "Elige el año que quieres consultar.",
      "Recorre los festivos públicos ordenados por fecha.",
    ],
    faqs: [
      {
        question: "¿Esta herramienta usa una API?",
        answer:
          "No. Las fechas de festivos se calculan localmente en tu navegador a partir de reglas integradas (fechas fijas, festivos por nth día de la semana y festivos basados en la Pascua). No se descarga nada de internet.",
      },
      {
        question: "¿Qué países están soportados?",
        answer:
          "El conjunto de datos integrado cubre 20 países: Estados Unidos, Reino Unido, India, Canadá, Australia, Alemania, Francia, Brasil, México, Japón, España, Italia, Países Bajos, Suecia, Suiza, Singapur, Emiratos Árabes Unidos, Sudáfrica, Corea del Sur e Indonesia. También puedes añadir tus propios festivos personalizados, que aparecen aquí y en Long Weekend Finder. Se centra en los festivos públicos nacionales.",
      },
      {
        question: "¿Por qué algunos festivos cambian cada año?",
        answer: "Festivos móviles como la Pascua, Acción de Gracias o los bank holidays se desplazan cada año. La herramienta aplica la regla correcta para el año que eliges, así que las fechas son exactas en cualquier año.",
      },
    ],
  },
  "ics-event-generator": {
    seoTitle: "Generador de eventos ICS — Crea archivos de calendario (.ics)",
    seoDescription:
      "Crea un evento de calendario único o repetitivo y descarga un archivo .ics que se importa en Google Calendar, Apple Calendar u Outlook.",
    intro:
      "Crea un evento de calendario sin ninguna cuenta: dale un título, fecha y hora, elige una regla de repetición y descarga un archivo .ics estándar. Impórtalo en Google Calendar, Apple Calendar, Outlook — cualquier cosa que hable iCalendar.",
    howTo: [
      "Introduce el título del evento, la fecha y las horas de inicio/fin (o hazlo de todo el día).",
      "Elige una regla de repetición — ninguna, diaria, semanal, mensual o días laborables.",
      "Pulsa Download .ics e importa el archivo en tu app de calendario.",
    ],
    faqs: [
      {
        question: "¿Qué es un archivo .ics?",
        answer: "Es el estándar iCalendar — un archivo de texto plano que entiende cualquier app de calendario importante. Haz doble clic o usa Import en Google/Apple/Outlook y el evento se añade.",
      },
      {
        question: "¿Los recordatorios también se transfieren?",
        answer: "Si configuras un recordatorio, el archivo incluye una entrada VALARM. La mayoría de apps la respeta y te avisa antes de que empiece el evento.",
      },
      {
        question: "¿Cómo funciona la regla de repetición?",
        answer: "La repetición semanal es cada 7 días desde la fecha de inicio, la mensual el mismo día del mes, y los días laborables de lunes a viernes hasta la fecha final que fijes (o un año si la dejas en blanco).",
      },
    ],
  },
  "long-weekend-finder": {
    seoTitle: "Buscador de puentes — Detecta oportunidades de festivos puente",
    seoDescription:
      "Encuentra oportunidades de fin de semana largo para cualquier país y año desde reglas de festivos públicos integradas, con sugerencias de días puente. Funciona sin conexión y sin API.",
    intro:
      "Convierte los festivos públicos en descansos más largos. Elige un país y un año para ver qué festivos ya crean un fin de semana de tres días y cuáles caen un martes, miércoles o jueves donde tomar uno o dos días puente desbloquea un descanso mayor. Todo calculado sin conexión con datos integrados.",
    howTo: [
      "Selecciona un país y un año.",
      "Revisa los festivos que caen un viernes o un lunes para puentes naturales.",
      "Comprueba las sugerencias de puente para festivos en martes, miércoles y jueves.",
    ],
    faqs: [
      {
        question: "¿Qué es un día puente?",
        answer:
          "Un día puente es un día laboral que se pide de libre entre un fin de semana y un festivo público — por ejemplo, tomarse el lunes libre cuando el festivo cae el martes para lograr un fin de semana de cuatro días.",
      },
      {
        question: "¿Necesita conexión a internet?",
        answer: "No. Los festivos públicos se calculan localmente con las reglas integradas de cada país, así que la herramienta funciona totalmente sin conexión y sin llamadas a APIs.",
      },
      {
        question: "¿Por qué algunos festivos están marcados como ya en fin de semana?",
        answer: "Si un festivo público cae en sábado o domingo, no crea un día libre extra salvo que el país observe un día sustituto. La herramienta lo lista igualmente como referencia.",
      },
    ],
  },
  "monthly-calendar": {
    seoTitle: "Calendario mensual — Vista de mes interactiva con números de semana",
    seoDescription:
      "Recorre cualquier mes con un calendario interactivo y limpio. Salta a un mes y año, mira los números de semana ISO, resalta hoy y haz clic en cualquier fecha para ver detalles como el día del año.",
    intro:
      "Un calendario limpio y cómodo con teclado para cualquier mes del año 1 al 9999. Avanza por los meses, salta directo a un mes y año, mira los números de semana ISO junto a cada fila y haz clic o usa las flechas en cualquier fecha para inspeccionar su día del año, semana ISO, trimestre y distancia desde hoy.",
    howTo: [
      "Usa las flechas anterior y siguiente para cambiar de mes, o elige un mes y escribe un año para saltar directo.",
      "Pulsa Today para volver la vista al mes actual y seleccionar la fecha de hoy.",
      "Haz clic en cualquier fecha — incluidas las fechas tenues de los meses vecinos — para seleccionarla y ver sus detalles debajo del calendario.",
      "Con una fecha enfocada, usa las flechas para moverte por días o semanas, Home y End para lunes y domingo, y Page Up / Page Down para cambiar de mes (mantén Shift para un año).",
    ],
    faqs: [
      {
        question: "¿Por qué las semanas empiezan el lunes?",
        answer:
          "El calendario sigue la convención ISO 8601 que usan la herramienta de números de semana y la mayor parte de Europa y Asia: el lunes es el primer día de la semana y la columna de números de semana muestra la semana ISO de esa fila. Esto facilita la verificación cruzada con los números de semana ISO.",
      },
      {
        question: "¿Cómo llego a un mes lejano, como enero de 2030?",
        answer:
          "Cambia el desplegable de mes y escribe el año en el campo de año, luego pulsa Enter o haz clic fuera. También puedes pulsar Page Up o Page Down en una fecha enfocada para avanzar mes a mes, o mantener Shift mientras los pulsas para saltar un año.",
      },
      {
        question: "¿Qué fechas se resaltan?",
        answer:
          "La fecha de hoy recibe un contorno acentuado (y el atributo aria-current para la tecnología asistiva). La fecha seleccionada se rellena en sólido. Los números tenues pertenecen al mes anterior o siguiente al que se muestra — siguen siendo clicables y cambiarán la vista a su mes.",
      },
      {
        question: "¿El calendario se basa en mi fecha local?",
        answer:
          "Sí. “Hoy” se toma del calendario local de tu dispositivo. Todo lo demás — números de semana, día del año, días del mes — es pura aritmética de calendario, así que navegar a otros años o meses no se ve afectado por zonas horarias ni por el horario de verano.",
      },
    ],
  },
  "moon-phase-calculator": {
    seoTitle: "Calculadora de fases lunares — Fase, iluminación y fechas de luna llena",
    seoDescription:
      "Encuentra la fase lunar de cualquier fecha: nombre de la fase, porcentaje de iluminación, edad lunar y días hasta la próxima luna llena o nueva. Totalmente sin conexión.",
    intro:
      "Mira la fase de la luna para cualquier fecha — de luna nueva a luna llena — con el porcentaje de iluminación, la edad lunar y cuánto falta para la próxima luna llena o nueva. Calculado en el dispositivo desde el ciclo lunar; no se envía nada a ningún sitio.",
    howTo: [
      "Elige una fecha (por defecto es hoy).",
      "Lee el nombre de la fase, la iluminación y la edad lunar.",
      "Revisa las cuentas atrás hasta la próxima luna llena y luna nueva.",
    ],
    faqs: [
      {
        question: "¿Qué tan exacta es esta fase lunar?",
        answer: "Usa el mes sinódico medio (29.53059 días) contado desde una luna nueva conocida, así que las horas de fase son exactas hasta unos medio hora — correcto para cualquier pantalla a nivel de fecha.",
      },
      {
        question: "¿Qué significa iluminación?",
        answer: "Es la fracción del disco lunar iluminada por el sol vista desde la Tierra: 0% en luna nueva, 100% en luna llena.",
      },
      {
        question: "¿Por qué la fecha de luna llena cambia cada mes?",
        answer: "El mes lunar dura unos 29,53 días mientras los meses calendario van de 28 a 31, así que la luna llena cae en una fecha distinta cada mes — aproximadamente cada 29,5 días.",
      },
    ],
  },
  "printable-calendar": {
    seoTitle: "Calendario imprimible — Calendario mensual limpio y apto para imprimir",
    seoDescription:
      "Crea un calendario mensual limpio y apto para imprimir para cualquier mes y año con inicio de semana configurable. Imprímelo o guárdalo como PDF con un clic.",
    intro:
      "Haz un calendario limpio y apto para imprimir de cualquier mes. Elige el mes, el año y si las semanas empiezan el domingo o el lunes, luego imprímelo o guárdalo como PDF. Los controles extra de página se ocultan al imprimir para que solo aparezca el calendario.",
    howTo: [
      "Selecciona el mes y el año.",
      "Elige si las semanas empiezan el domingo o el lunes.",
      "Haz clic en Print / Save as PDF — solo se imprime el calendario.",
    ],
    faqs: [
      {
        question: "¿Los botones e inputs aparecerán en la página impresa?",
        answer: "No. Los controles se ocultan automáticamente al imprimir y solo queda el calendario.",
      },
      {
        question: "¿Puedo imprimir en horizontal?",
        answer: "Sí — elige la orientación apaisada en el diálogo de impresión de tu navegador. El calendario cabe cómodamente en una página en cualquier orientación.",
      },
      {
        question: "¿Se muestran los festivos?",
        answer: "No. Este es un calendario de mes simple. Usa Holiday Finder para consultar los festivos públicos por país.",
      },
    ],
  },
  "season-calculator": {
    seoTitle: "Calculadora de estaciones — Fechas de equinoccio y solsticio de cualquier año",
    seoDescription:
      "Encuentra la estación astronómica de cualquier fecha (hemisferio norte o sur) más las cuatro fechas de equinoccio y solsticio del año.",
    intro:
      "¿En qué estación estamos — y cuándo empieza la próxima? Elige una fecha y un hemisferio para obtener la estación astronómica actual con su cuenta atrás, más los instantes exactos de equinoccio y solsticio de ese año.",
    howTo: [
      "Elige una fecha (por defecto es hoy) y tu hemisferio.",
      "Lee la estación actual, su fecha de inicio y los días restantes.",
      "Mira abajo las cuatro fechas de equinoccio/solsticio del año.",
    ],
    faqs: [
      {
        question: "¿Son estaciones astronómicas o meteorológicas?",
        answer: "Astronómicas — basadas en la posición del sol. La primavera empieza en el equinoccio de marzo, el verano en el solsticio de junio, y así sucesivamente; por eso las fechas se desplazan un día cada año.",
      },
      {
        question: "¿Por qué las estaciones se invierten en el hemisferio sur?",
        answer: "Las estaciones siguen la luz del sol, no los meses del calendario. Cuando el norte recibe sol más directo (solsticio de junio), el sur recibe el mínimo — así que su verano empieza en diciembre.",
      },
      {
        question: "¿Qué tan exactas son las horas de equinoccio?",
        answer: "La longitud solar se calcula con un modelo compacto tipo NOAA refinado por bisección — normalmente dentro de unos 15 minutos del instante oficial.",
      },
    ],
  },
  "week-number": {
    seoTitle: "Calculadora de número de semana — Semana ISO de cualquier fecha",
    seoDescription:
      "Encuentra el número de semana ISO-8601 y la semana-año de cualquier fecha, con el rango lunes–domingo de esa semana, el día del año y los días laborables restantes. Maneja correctamente las semanas en el cambio de año.",
    intro:
      "Encuentra el número de semana ISO de cualquier fecha de calendario. La calculadora usa la regla ISO-8601 — las semanas empiezan el lunes y la semana 1 es la que contiene el primer jueves del año — así que las fechas cercanas al Año Nuevo se asignan a la semana y semana-año correctas, incluidos los años de 53 semanas que confunden las fórmulas más simples.",
    howTo: [
      "Elige una fecha — por defecto es hoy. El número de semana ISO y su semana-año aparecen al instante.",
      "Revisa el rango de la semana para ver el lunes y el domingo que la delimitan.",
      "Busca la nota de semana-año cuando la semana-año ISO difiera del año calendario — ocurre hacia el 1 de enero y a finales de diciembre.",
      "Usa las estadísticas para ver el día del año, cuántos días quedan y si el año ISO tiene 52 o 53 semanas.",
    ],
    faqs: [
      {
        question: "¿Qué es un número de semana ISO?",
        answer:
          "ISO 8601 numera las semanas de cada año de 1 a 52 o 53. Las semanas van de lunes a domingo y la semana 1 es la que contiene el primer jueves del año (equivalentemente, la semana que contiene el 4 de enero). Así los números de semana son coherentes entre países y sistemas de software.",
      },
      {
        question: "¿Por qué la semana-año a veces difiere del año calendario?",
        answer:
          "Porque una semana pertenece al año que contiene su jueves. A finales de diciembre, una fecha en la semana que contiene el jueves 1 de enero puede pertenecer a la semana-año siguiente — por ejemplo, el 30 de diciembre de 2024 está en la semana ISO 1 de 2025. Del mismo modo, el 1 de enero de 2021 cae en la semana 53 de 2020.",
      },
      {
        question: "¿Qué años tienen 53 semanas ISO?",
        answer:
          "Un año tiene 53 semanas ISO cuando el 1 de enero es jueves, o cuando es un año bisiesto que empieza miércoles. Ejemplos recientes: 2015, 2020, 2026 y 2032. La calculadora muestra cuántas semanas tiene la semana-año ISO de tu fecha.",
      },
      {
        question: "¿Cómo se cuenta el día del año?",
        answer: "Simplemente contando desde el 1 de enero como día 1. En un año bisiesto el 31 de diciembre es el día 366; en caso contrario el 365. Las fechas se tratan como fechas calendario simples, así que las zonas horarias y el horario de verano no afectan al número de semana.",
      },
    ],
  },
  "yearly-calendar": {
    seoTitle: "Calendario anual — Vista del año completo con los 12 meses",
    seoDescription:
      "Mira un calendario completo de cualquier año con los 12 meses, números de semana y hoy resaltado. Funciona para cualquier año del 1 al 9999.",
    intro:
      "Mira un año completo de un vistazo. Los doce meses están desplegados con números de semana y columnas de días de la semana, y hoy se resalta cuando ves el año actual. Funciona para cualquier año del 1 al 9999.",
    howTo: [
      "Introduce el año que quieres ver — por defecto es el actual.",
      "Recorre los doce meses en la cuadrícula, con los números de semana ISO en la primera columna.",
      "Hoy se resalta automáticamente al ver el año actual.",
    ],
    faqs: [
      {
        question: "¿Los números de semana son ISO 8601?",
        answer: "Sí. Las semanas empiezan el lunes y los números siguen ISO 8601, así que la primera y la última semana pueden pertenecer a la semana-año vecina.",
      },
      {
        question: "¿Maneja los años bisiestos?",
        answer: "Sí — febrero muestra 29 días en años bisiestos y 28 en años comunes.",
      },
      {
        question: "¿Puedo imprimir el calendario anual?",
        answer: "Puedes usar la función de impresión de tu navegador para guardar o imprimir la página. Para un resultado mensual más limpio, prueba la herramienta Printable Calendar.",
      },
    ],
  },
};

export default tools;
