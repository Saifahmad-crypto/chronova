import type { ToolContent } from "../../../content";

/** Spanish body copy for the Date Calculators category. */
const tools: Record<string, ToolContent> = {
  "add-days": {
    seoTitle: "Sumar días a una fecha — Calculadora de fechas",
    seoDescription:
      "Suma cualquier número de días calendario a una fecha y mira la fecha resultante, el día de la semana, el número de semana y el día del año. Maneja fin de mes y años bisiestos correctamente.",
    intro:
      "Suma una cantidad de días a cualquier fecha y obtén el resultado exacto — incluyendo el día de la semana, el número de semana ISO y el día del año. Los fin de mes y los años bisiestos se manejan correctamente, así que puedes avanzar días, semanas o meses con confianza.",
    howTo: [
      "Elige la fecha de inicio — por defecto es hoy.",
      "Introduce cuántos días sumar. Los valores negativos restan.",
      "Lee la fecha resultante, el día de la semana, el número de semana y el día del año.",
    ],
    faqs: [
      {
        question: "¿Al sumar días se cruzan meses y años correctamente?",
        answer:
          "Sí. Los días se suman de a un día calendario sobre fechas civiles basadas en UTC, así que se respetan las longitudes de mes, los años bisiestos y los límites de año.",
      },
      {
        question: "¿Puedo restar días con esta herramienta?",
        answer: "Sí — introduce un número negativo para retroceder, o usa la herramienta Subtract Days.",
      },
      {
        question: "¿Afecta la hora del día?",
        answer: "No. Es un cálculo de fecha calendario simple; la hora del día y las zonas horarias se ignoran.",
      },
    ],
  },
  "age-calculator": {
    seoTitle: "Calculadora de edad — Edad exacta en años, meses y días",
    seoDescription:
      "Calcula la edad exacta en años, meses y días a partir de una fecha de nacimiento, más días totales, semanas, el día de la semana en que naciste y una cuenta atrás al próximo cumpleaños.",
    intro:
      "Obtén la edad exacta en años, meses y días de cualquier fecha de nacimiento. También puedes medir la edad en otra fecha — un cumpleaños pasado, un hito futuro o una fecha histórica — y ver los días totales vividos, el día de la semana en que naciste y cuánto falta para el próximo cumpleaños.",
    howTo: [
      "Introduce la fecha de nacimiento. La edad se mide hasta hoy por defecto.",
      "Para medir en otra fecha, cambia “Age at date” — por ejemplo un cumpleaños futuro — o pulsa Use today para restablecerlo.",
      "Lee la edad exacta en años, meses y días, seguida de meses, semanas y días totales vividos.",
      "Revisa la tarjeta del próximo cumpleaños para la fecha y los días que faltan.",
    ],
    faqs: [
      {
        question: "¿Cómo se calcula la edad?",
        answer:
          "La edad se cuenta en años calendario completos, luego meses completos y luego días sobrantes. Por ejemplo, quien nació el 15 de enero de 2000 y se mide el 10 de marzo de 2026 tiene 26 años, 1 mes y 23 días — no solo un número de días dividido entre 365.25.",
      },
      {
        question: "¿Cuándo es el cumpleaños de quien nació el 29 de febrero?",
        answer:
          "En años no bisiestos el aniversario se trata como el 28 de febrero, último día del mes. Así, quien nació el 29 de febrero de 2000 cumple 26 años el 28 de febrero de 2026 (26 años, 0 meses, 0 días), y el próximo cumpleaños se cuenta hasta el 28 de febrero de 2027 y luego el 29 de febrero de 2028 en el siguiente año bisiesto.",
      },
      {
        question: "¿Qué significan las cifras de “total months” y “total days”?",
        answer:
          "Expresan la misma edad en una sola unidad: los meses totales suman todos los años y meses completos, mientras que los días y semanas totales cuentan cada día calendario desde la fecha de nacimiento hasta la fecha de referencia. Los años bisiestos están incluidos, así que nunca se asume un total de 365.25 días por año.",
      },
      {
        question: "¿Puedo calcular la edad en una fecha futura?",
        answer:
          "Sí, siempre que “Age at date” no sea anterior a la fecha de nacimiento. Es útil para saber cuántos años tendrá alguien en un evento futuro. Si la fecha de referencia es anterior al nacimiento, la herramienta explica el problema en lugar de mostrar una edad negativa.",
      },
    ],
  },
  "age-difference-calculator": {
    seoTitle: "Calculadora de diferencia de edad — Brecha exacta entre dos fechas",
    seoDescription:
      "Compara dos fechas de nacimiento para hallar la diferencia exacta en años, meses y días, más los días, semanas, horas y minutos totales entre ellas.",
    intro:
      "Introduce dos fechas de nacimiento para saber la brecha exacta entre ellas. El resultado muestra la diferencia en años, meses y días — anclada en la fecha más temprana para que las longitudes de mes y los años bisiestos se manejen bien — junto con el total de días, semanas, horas y minutos. Ambas fechas se tratan como fechas calendario y el cálculo corre por completo en tu navegador.",
    howTo: [
      "Introduce la primera y la segunda fecha de nacimiento — el orden no importa.",
      "Lee la diferencia exacta de edad en años, meses y días.",
      "Revisa las estadísticas de abajo para la brecha en días, semanas, horas y minutos totales.",
    ],
    faqs: [
      {
        question: "¿En qué orden debo introducir las fechas?",
        answer:
          "Cualquier orden funciona. La calculadora coloca automáticamente la fecha más temprana primero y reporta la brecha como una duración positiva, así que el resultado es el mismo quien sea que introduces primero.",
      },
      {
        question: "¿Cómo se cuentan meses y días?",
        answer:
          "Se cuentan años y meses completos desde la fecha más temprana con meses calendario, ajustando las fechas de fin de mes donde haga falta (por ejemplo, el 31 de enero + 1 mes = 28/29 de febrero). Los días sobrantes se cuentan hasta la fecha posterior.",
      },
      {
        question: "¿Importa la hora del nacimiento?",
        answer: "No — esto solo compara fechas calendario. Si dos personas nacieron en la misma fecha, la diferencia es de cero días sin importar la hora.",
      },
      {
        question: "¿Se guarda alguna de mi información?",
        answer: "No. Ambas fechas permanecen en tu navegador y solo se usan para calcular el resultado en esta página. No se guarda ni se sube nada.",
      },
    ],
  },
  "business-days-calculator": {
    seoTitle: "Calculadora de días laborables — Cuenta días entre fechas",
    seoDescription:
      "Cuenta días laborables entre dos fechas, excluyendo fines de semana y tu propia lista de festivos. Opcionalmente incluye la fecha inicial o cuenta los fines de semana como laborables.",
    intro:
      "Cuenta los días laborables entre dos fechas — de lunes a viernes por defecto — con tu propia lista opcional de festivos y un interruptor para contar la fecha inicial. Es la forma rápida de calcular plazos de entrega, avisos, fechas límite de proyectos y condiciones de pago sin contar los fines de semana a mano.",
    howTo: [
      "Elige la primera y la última fecha del período.",
      "Marca “Include start date” si el primer día debe contar cuando sea laborable. Por defecto solo se cuentan los días posteriores al inicio hasta la fecha final inclusive.",
      "Pega opcionalmente fechas de festivos (YYYY-MM-DD, separadas por comas, espacios o saltos de línea). Los fines de semana y festivos se excluyen, y los festivos que caen en fin de semana nunca se descuentan dos veces.",
      "Lee el total de días laborables con el desglose de calendario, fines de semana y festivos. Las entradas de festivos no reconocidas se listan para que puedas corregirlas.",
    ],
    faqs: [
      {
        question: "¿La fecha final se incluye en el conteo?",
        answer:
          "Sí — la fecha final siempre se cuenta si es laborable. La fecha inicial no se cuenta por defecto, porque un período de lunes a viernes normalmente significa cinco días laborables (de lunes a viernes). Marca “Include start date” si quieres que un período de lunes a viernes cuente seis días. En cualquier caso, si las dos fechas son iguales, el total es cero salvo que incluyas la fecha inicial.",
      },
      {
        question: "¿Cómo se manejan los festivos que caen en fin de semana?",
        answer:
          "Primero se quitan los fines de semana, así que un festivo que cae en sábado o domingo se ignora y no se descuenta dos veces. Solo los festivos que caen dentro del rango en un día que de otra forma sería laborable reducen el total de días laborables.",
      },
      {
        question: "¿Qué se considera fin de semana?",
        answer:
          "Sábado y domingo. Si tu semana laboral es distinta, desmarca “Exclude weekends” para contar cada día calendario — tu lista de festivos seguirá aplicándose. Las semanas laborales regionales con fines de semana viernes–sábado no son configurables por ahora.",
      },
      {
        question: "¿Qué fechas de festivos acepta la calculadora?",
        answer:
          "Fechas en formato YYYY-MM-DD, por ejemplo 2026-12-25. Separa varias fechas con comas, espacios o saltos de línea. Las entradas que no sean fechas calendario válidas se omiten y se listan en una advertencia para que las corrijas, y los duplicados solo cuentan una vez.",
      },
    ],
  },
  "date-calculator": {
    seoTitle: "Calculadora de fechas — Suma o resta días, meses y años",
    seoDescription:
      "Suma o resta años, meses, semanas y días a cualquier fecha. Explicación del ajuste de fin de mes y día bisiesto, con fecha de resultado exacta y formato ISO.",
    intro:
      "Suma o resta una duración a cualquier fecha para hallar la fecha que queda a un número fijo de años, meses, semanas o días. Las reglas de calendario se aplican bien: primero se suman los meses, luego los días, y los resultados se ajustan al final de los meses más cortos y a febrero en años no bisiestos.",
    howTo: [
      "Elige la fecha de inicio — por defecto es hoy.",
      "Elige Add o Subtract e introduce cuántos años, meses, semanas y días desplazar. Deja un campo vacío o en cero para omitirlo.",
      "La fecha resultante, su día de la semana y la fecha ISO aparecen al instante.",
      "Pulsa Reset para volver a hoy con un desplazamiento de un mes.",
    ],
    faqs: [
      {
        question: "¿En qué orden se aplican años, meses, semanas y días?",
        answer:
          "Primero se suman los años completos, luego los meses y luego las semanas y días combinados. Cada paso se normaliza contra el calendario antes de ejecutar el siguiente. Por ejemplo, el 31 de enero de 2024 + 1 mes + 1 día = 29 de febrero de 2024 + 1 día = 1 de marzo de 2024.",
      },
      {
        question: "¿Qué pasa a fin de mes, como el 31 de enero más un mes?",
        answer:
          "El día se ajusta al último día válido del mes objetivo, porque el 31 de febrero no existe. El 31 de enero de 2024 + 1 mes = 29 de febrero de 2024 (28 de febrero en año no bisiesto); el 31 de marzo − 1 mes = 29 de febrero de 2024. Los conteos de días nunca se arrastran en silencio al mes siguiente.",
      },
      {
        question: "¿Cómo se maneja sumar un año al 29 de febrero?",
        answer:
          "Cae el 28 de febrero en un año no bisiesto y vuelve al 29 de febrero en el siguiente año bisiesto. Por ejemplo, el 29 de febrero de 2024 + 1 año = 28 de febrero de 2025, y + 4 años = 29 de febrero de 2028.",
      },
      {
        question: "¿Afecta el resultado la hora del día o la zona horaria?",
        answer:
          "No. El cálculo trabaja con fechas calendario simples, así que el horario de verano y los desfases horarios nunca cambian la fecha resultante. Solo importan la fecha que eliges y los desplazamientos enteros que introduces.",
      },
    ],
  },
  "date-difference": {
    seoTitle: "Diferencia de fechas — Días, meses y años entre fechas",
    seoDescription:
      "Obtén la diferencia detallada entre dos fechas en años, meses, semanas y días, más el número total de días, horas y minutos.",
    intro:
      "Halla la distancia exacta entre dos fechas. Mira la diferencia desglosada en años, meses y días enteros, junto con el total de días, semanas, horas y minutos — todo calculado en fechas calendario sin influencia de zonas horarias.",
    howTo: [
      "Elige una fecha inicial y una final.",
      "Lee la diferencia en años, meses y días arriba.",
      "Revisa los totales de días, semanas, horas y minutos abajo.",
    ],
    faqs: [
      {
        question: "¿Y si la fecha final es anterior a la inicial?",
        answer:
          "La herramienta intercambia las fechas automáticamente y te avisa de que el orden estaba invertido, así que la diferencia siempre se muestra como un lapso positivo.",
      },
      {
        question: "¿Cómo se calculan los meses?",
        answer:
          "Los meses se cuentan como meses calendario enteros, ajustando a la longitud del mes destino (por ejemplo, el 31 de enero más un mes = 28 o 29 de febrero). Los días restantes se cuentan desde ese ancla.",
      },
      {
        question: "¿Se consideran años bisiestos y zonas horarias?",
        answer:
          "Los años bisiestos se manejan exactamente. Las zonas horarias y el horario de verano no afectan el resultado porque las fechas se tratan como fechas civiles de calendario.",
      },
    ],
  },
  "date-duration-calculator": {
    seoTitle: "Calculadora de duración — Años, meses, días y días laborables",
    seoDescription:
      "Calcula la duración exacta entre dos fechas en años, meses y días, más días, semanas, horas, minutos totales y días laborables inclusivos (lun–vie).",
    intro:
      "Mide el tiempo entre dos fechas de calendario cualesquiera. Obtienes un desglose fácil de leer en años, meses y días, más días, semanas, horas, minutos totales y el número de días laborables (de lunes a viernes, inclusive) del período. Las fechas se tratan como fechas de calendario sin cambios de zona horaria y el cálculo corre por completo en tu navegador.",
    howTo: [
      "Elige una fecha inicial y una final. Si las eliges en orden inverso, la calculadora las intercambia y anota la dirección.",
      "Lee el desglose de calendario en años, meses y días arriba.",
      "Usa las estadísticas de abajo para días totales, semanas, días laborables y horas totales — útiles para cronogramas y fechas límite.",
    ],
    faqs: [
      {
        question: "¿Cómo se cuentan meses y días?",
        answer:
          "El desglose cuenta meses calendario completos anclados en la fecha inicial, ajustando las fechas de fin de mes donde haga falta (por ejemplo, 31 de enero + 1 mes = 28 o 29 de febrero). Los días restantes se cuentan hasta la fecha final.",
      },
      {
        question: "¿Las fechas inicial y final se incluyen en los días totales?",
        answer:
          "Los días totales muestran la diferencia entre las fechas, así que del 1 al 2 de marzo es 1 día. Los días laborables incluyen la fecha inicial y la final (cuando caen de lunes a viernes), así que del 1 al 2 de marzo entre semana cuenta 2 días laborables.",
      },
      {
        question: "¿Se excluyen los festivos de los días laborables?",
        answer:
          "No — esta calculadora solo excluye los fines de semana (sábado y domingo). Los festivos varían según el país y el año; si necesitas restar una lista propia de festivos, usa la Business Days Calculator.",
      },
      {
        question: "¿Los cambios de horario de verano afectan el resultado?",
        answer:
          "No. Ambas fechas se tratan como fechas calendario simples a medianoche UTC, así que las transiciones de DST nunca añaden ni quitan una hora del conteo de días. Las horas totales usan días de 24 horas por la misma razón.",
      },
    ],
  },
  "day-of-week": {
    seoTitle: "Buscador de día de la semana — Qué día fue o será una fecha",
    seoDescription:
      "Encuentra el día de la semana de cualquier fecha — pasada, presente o futura — más el día del año, el número de semana ISO y el estado de año bisiesto.",
    intro:
      "Descubre en qué día de la semana cae cualquier fecha. Funciona con fechas históricas, actuales y futuras usando el calendario gregoriano proleptico, y también muestra el día del año, el número de semana ISO y el estado de año bisiesto.",
    howTo: [
      "Elige una fecha — por defecto es hoy.",
      "Lee el día de la semana en la parte superior del resultado.",
      "Revisa los detalles extra: día del año, semana ISO y estado de año bisiesto.",
    ],
    faqs: [
      {
        question: "¿Funciona con fechas históricas?",
        answer:
          "Sí. Las fechas se evalúan con el calendario gregoriano proleptico, la regla estándar de ISO 8601 y de la mayoría de cálculos históricos y astronómicos, para los años 1 a 9999.",
      },
      {
        question: "¿El día de la semana depende de mi zona horaria?",
        answer: "No — la fecha se trata como una fecha calendario simple, así que tu zona horaria local no cambia el resultado.",
      },
      {
        question: "¿Cómo se cuenta el día del año?",
        answer: "El 1 de enero es el día 1. En un año bisiesto, el 31 de diciembre es el día 366; en caso contrario, el 365.",
      },
    ],
  },
  "days-between-dates": {
    seoTitle: "Días entre fechas — Cuenta días, semanas y meses",
    seoDescription:
      "Cuenta el número exacto de días entre dos fechas, incluidas semanas, meses y años. Elige si incluir la fecha final. Aritmética de calendario, independiente de zonas horarias.",
    intro:
      "Cuenta exactamente cuántos días hay entre dos fechas de calendario, con conteo inclusivo opcional. También obtienes la distancia expresada en semanas y en años, meses y días. Toda la aritmética ocurre en fechas de calendario y no en horas de reloj, así que las zonas horarias y el horario de verano nunca desplazan el resultado.",
    howTo: [
      "Elige la fecha inicial y la final.",
      "Marca “Include end date” si quieres contar tanto el primer como el último día — útil para noches de hotel frente a días de viaje o duraciones de proyecto.",
      "Lee los días totales, la misma distancia en semanas y días, y el lapso de calendario en años, meses y días.",
      "Si las fechas están al revés, pulsa Swap dates; la herramienta muestra la distancia absoluta y te indica el orden.",
    ],
    faqs: [
      {
        question: "¿Debo incluir la fecha final?",
        answer:
          "Depende de qué estés contando. El tiempo del 1 al 3 de enero es de 2 días (conteo exclusivo, como el tiempo transcurrido), pero un evento de 3 días que cubre el 1–3 de enero cuenta ambos extremos. El interruptor añade un día al total; el lapso de calendario siempre describe la distancia entre las dos fechas.",
      },
      {
        question: "¿El horario de verano afecta el número de días?",
        answer:
          "No. La calculadora trabaja solo con fechas civiles y trata cada día como un día de calendario, así que un día de 23 horas por el cambio de primavera o uno de 25 horas por el de otoño sigue contando como un día. Es justo lo que quieres en preguntas de fechas.",
      },
      {
        question: "¿Cómo se manejan los años bisiestos?",
        answer:
          "Febrero siempre tiene su longitud real para el año en cuestión — 29 días en años bisiestos como 2024 y 2028, 28 días en los demás. Por ejemplo, del 28 de febrero de 2024 al 1 de marzo de 2024 hay 2 días, mientras que en 2023 las mismas fechas están a 1 día.",
      },
      {
        question: "¿Cómo se calcula el lapso de calendario en fechas de fin de mes?",
        answer:
          "Los meses y años se cuentan avanzando por el calendario y ajustando al final de los meses más cortos. Desde el 31 de enero de 2024, un mes llega al 29 de febrero de 2024 (28 de febrero en año no bisiesto). Los días restantes se cuentan con precisión desde ese ancla.",
      },
    ],
  },
  "expiry-date-calculator": {
    seoTitle: "Calculadora de fecha de caducidad — Garantía, alquiler y suscripciones",
    seoDescription:
      "Suma días, semanas, meses o años a una fecha inicial para hallar la fecha de caducidad, con días restantes y barra de progreso. Para garantías, alquileres y suscripciones.",
    intro:
      "¿La garantía está a punto de vencer? ¿Se acaba el alquiler? ¿Se renueva pronto la suscripción? Introduce la fecha inicial y el período — días, semanas, meses o años — y obtén la fecha de caducidad exacta, cuántos días quedan y por qué punto del período vas.",
    howTo: [
      "Introduce la fecha inicial (compra, inicio del alquiler o fecha de facturación).",
      "Introduce la longitud y la unidad del período — meses para la mayoría de las garantías.",
      "Lee la fecha de caducidad, los días restantes y el progreso de un vistazo.",
    ],
    faqs: [
      {
        question: "¿Cómo se manejan las longitudes de mes?",
        answer: "Los meses calendario se suman con ajuste de fin de mes: 31 de enero + 1 mes = 28/29 de febrero, nunca un desbordamiento al mes siguiente.",
      },
      {
        question: "¿El día de caducidad sigue siendo válido?",
        answer: "La herramienta trata la fecha de caducidad como el último día — los días restantes incluyen hoy cuando caduca hoy. Revisa tu contrato: algunos cuentan inclusive y otros exclusive.",
      },
      {
        question: "¿Puedo usarla para pruebas y suscripciones?",
        answer: "Sí — una prueba de 7 días desde hoy da la fecha de fin de prueba, y una suscripción mensual muestra cuándo llega el próximo cobro.",
      },
    ],
  },
  "leap-year": {
    seoTitle: "Calculadora de año bisiesto — Comprueba cualquier año (regla gregoriana)",
    seoDescription:
      "Comprueba al instante si cualquier año es bisiesto y mira por qué, con la regla de división entre 4, 100 y 400. Incluye días del año, longitud de febrero y años bisiestos cercanos.",
    intro:
      "Descubre si cualquier año es bisiesto — y exactamente por qué. La calculadora aplica la regla gregoriana paso a paso (divisible entre 4, los años solo cuando también entre 400) y luego muestra qué significa para el calendario: la longitud del año y de febrero, más los años bisiestos vecinos.",
    howTo: [
      "Escribe el año que quieres comprobar. El año actual se rellena por ti.",
      "Lee el veredicto principal y la explicación en lenguaje sencillo debajo.",
      "Usa la lista de “Why” para ver cómo aprueba el año cada parte de la regla.",
      "Revisa los años bisiestos vecinos y la lista próxima — útil para detectar excepciones como 1900 y 2100.",
    ],
    faqs: [
      {
        question: "¿Cuál es la regla del año bisiesto?",
        answer:
          "Un año es bisiesto si es divisible entre 4, salvo los años de siglo (divisibles entre 100), que solo son bisiestos cuando además son divisibles entre 400. Así, 2024 y 2028 son bisiestos, 1900 y 2100 no, y 2000 y 2400 sí.",
      },
      {
        question: "¿Por qué 1900 no es bisiesto?",
        answer:
          "Porque 1900 es divisible entre 100 pero no entre 400. La excepción de los siglos existe porque un año no dura exactamente 365.25 días — está más cerca de 365.2422 días. Omitir tres días bisiestos de siglo cada 400 años mantiene el calendario alineado con las estaciones.",
      },
      {
        question: "¿Qué calendario se usa para años anteriores a 1582?",
        answer:
          "El calendario gregoriano proleptico — la misma regla extendida hacia atrás, estándar en cálculos de fechas históricos y astronómicos. Es coherente con el sistema de fechas ISO 8601 usado en el resto de Chronova.",
      },
      {
        question: "¿Cuántos días tiene un año bisiesto?",
        answer:
          "366 en lugar de 365, porque febrero tiene 29 días en vez de 28. Ese día extra es la razón de los cumpleaños del 29 de febrero y de que las fechas posteriores a febrero cambien de día de la semana dos días respecto al año anterior en vez de uno.",
      },
    ],
  },
  "payment-due-date-calculator": {
    seoTitle: "Calculadora de vencimiento — Términos Net 15, Net 30, Net 60",
    seoDescription:
      "Calcula vencimientos de factura a partir de términos de pago neto con rodaje opcional por fines de semana y festivos. Mira días calendario, fecha de vencimiento y fecha ajustada.",
    intro:
      "Calcula cuándo vence una factura desde su fecha de emisión y los términos de pago — Net 10, 15, 30, 45, 60 o 90. Opcionalmente salta fines de semana y festivos para que la fecha de vencimiento ruede al siguiente día laborable.",
    howTo: [
      "Introduce la fecha de factura o de inicio.",
      "Elige los términos de pago (Net 30 es el estándar).",
      "Elige si la fecha debe rodar más allá de fines de semana y festivos.",
      "Lee la fecha de vencimiento y la fecha de vencimiento ajustada.",
    ],
    faqs: [
      {
        question: "¿Qué significa Net 30?",
        answer: "Net 30 significa que el pago vence 30 días calendario después de la fecha de factura. Net 15 y Net 60 funcionan igual con 15 y 60 días.",
      },
      {
        question: "¿Qué hace 'roll forward'?",
        answer: "Si la fecha de vencimiento sin ajustar cae en fin de semana o en un festivo listado, la fecha avanza al siguiente día laborable.",
      },
      {
        question: "¿Puedo añadir mis propios festivos?",
        answer: "Sí — pega fechas en formato YYYY-MM-DD, una por línea, y se tratarán como días no laborables.",
      },
    ],
  },
  "random-date-generator": {
    seoTitle: "Generador de fechas aleatorias — Fecha y hora al azar en un rango",
    seoDescription:
      "Genera una fecha y hora aleatorias dentro de cualquier rango de fechas. Perfecto para datos de prueba, sorteos, simulaciones y experimentos de programación.",
    intro:
      "Elige un rango de fechas y obtén una fecha aleatoria — opcionalmente con una hora aleatoria. Útil para fixtures de prueba, sorteos, simulaciones y experimentos de planificación. Nada sale de tu navegador.",
    howTo: [
      "Establece el inicio y el fin del rango.",
      "Elige si debe incluirse una hora aleatoria.",
      "Pulsa Generate — pulsa otra vez para otro sorteo.",
      "Copia el resultado si lo necesitas en otro lugar.",
    ],
    faqs: [
      {
        question: "¿El resultado es realmente aleatorio?",
        answer: "Usa el generador de números aleatorios integrado en tu navegador (Math.random), que está bien para sorteos y datos de prueba — no para criptografía.",
      },
      {
        question: "¿Los extremos del rango están incluidos?",
        answer: "Sí — la fecha inicial y la final son resultados posibles.",
      },
      {
        question: "¿Puedo generar varias fechas a la vez?",
        answer: "Todavía no — pulsa Generate repetidamente; cada sorteo es independiente.",
      },
    ],
  },
  "recurring-date-calculator": {
    seoTitle: "Calculadora de fechas recurrentes — 2º martes, último viernes del mes",
    seoDescription:
      "Encuentra el 1º, 2º, 3º, 4º o último día laborable de cualquier mes y lista cada ocurrencia en un rango de fechas.",
    intro:
      "Responde preguntas como «¿cuándo es el segundo martes del mes que viene?» o «el último viernes de cada mes». Elige un día de la semana y una posición, y obtén las fechas exactas — más una lista de todas las ocurrencias en un rango.",
    howTo: [
      "Elige el día de la semana (lunes, martes…).",
      "Elige la posición — 1º, 2º, 3º, 4º o último.",
      "Establece el mes (o un rango de fechas) donde buscar.",
      "Lee la fecha o la lista completa de ocurrencias.",
    ],
    faqs: [
      {
        question: "¿Y si el 4º no existe?",
        answer: "Algunos meses solo tienen cuatro de ciertos días de la semana. Cuando la posición no existe en ese mes, el resultado lo dice en lugar de adivinar.",
      },
      {
        question: "¿'Último' es igual que el 5º?",
        answer: "No — 'último' significa la ocurrencia final del mes, sea la 4ª o la 5ª.",
      },
      {
        question: "¿Puedo listar ocurrencias a lo largo de un año?",
        answer: "Sí — establece las fechas inicial y final del rango para obtener cada fecha coincidente, lista para copiar.",
      },
    ],
  },
  "subtract-days": {
    seoTitle: "Restar días de una fecha — Calculadora de fechas",
    seoDescription:
      "Resta cualquier número de días calendario de una fecha y mira la fecha resultante, el día de la semana, el número de semana ISO y el día del año. Maneja fin de mes y años bisiestos correctamente.",
    intro:
      "Resta una cantidad de días de cualquier fecha y obtén la fecha anterior exacta — incluyendo el día de la semana, el número de semana ISO y el día del año. Las longitudes de mes y los años bisiestos se manejan correctamente para cualquier año de 1 a 9999.",
    howTo: [
      "Elige la fecha de inicio — por defecto es hoy.",
      "Introduce cuántos días restar.",
      "Lee la fecha resultante, el día de la semana, el número de semana y el día del año.",
    ],
    faqs: [
      {
        question: "¿Al restar días se manejan bien los fin de mes?",
        answer:
          "Sí. Los días calendario se restan sobre fechas civiles basadas en UTC, así que cruzar meses, días bisiestos y límites de año produce siempre el resultado correcto.",
      },
      {
        question: "¿Y si resto más días de los ya transcurridos en el año?",
        answer: "Simplemente avanza al año anterior (o más atrás) y muestra la fecha y el día de la semana resultantes.",
      },
      {
        question: "¿Se considera la hora del día?",
        answer: "No — es un cálculo de fecha calendario simple que ignora la hora del día y las zonas horarias.",
      },
    ],
  },
  "time-calculator": {
    seoTitle: "Calculadora de tiempo — Suma, resta y diferencia entre horas",
    seoDescription:
      "Suma o resta una duración a una hora, o halla la diferencia entre dos horas — de 9:00 a 17:30 en horas. Maneja el cambio de día.",
    intro:
      "Aritmética de reloj sin dolores de cabeza: suma 45 minutos a las 2:30 PM, resta una hora o descubre cuánto hay entre las 9:00 y las 17:30. El cambio de día, el análisis AM/PM y los cruces de medianoche se manejan todos.",
    howTo: [
      "Elige una operación — sumar, restar o diferencia.",
      "Introduce las horas (24h como 14:30, o 12h como 2:30 PM).",
      "Lee el resultado con su cambio de día cuando cruza la medianoche.",
    ],
    faqs: [
      {
        question: "¿Cómo introduzco horas de la tarde?",
        answer: "Tanto en formato de 24 horas (14:30) como de 12 horas con sufijo (2:30 PM). Ambos funcionan en cualquier campo.",
      },
      {
        question: "¿Qué significa el cambio de día?",
        answer:
          "Cuando un resultado rueda pasado la medianoche muestra +1 día (p. ej. 11:00 PM + 2h = 1:00 AM del día siguiente). El modo de diferencia marca cruces como 23:00 → 01:00 como +2h en lugar de −22h.",
      },
      {
        question: "¿Puedo introducir horas simples?",
        answer: "Sí — en los campos de duración, 1.5 significa 1h 30m y 90 significa 90 minutos (o usa 1:30 para h:mm).",
      },
    ],
  },
  "year-progress": {
    seoTitle: "Calculadora de progreso anual — Días transcurridos y restantes",
    seoDescription:
      "Mira cuánto de cualquier año ha transcurrido y cuántos días quedan, con un porcentaje exacto y manejo de años bisiestos.",
    intro:
      "Mira en qué punto del año estás. Introduce cualquier año para obtener los días transcurridos y restantes, el porcentaje exacto completado y si el año es bisiesto — actualizado en vivo para el año actual.",
    howTo: [
      "Introduce un año — por defecto es el actual.",
      "Lee los días transcurridos y restantes más el porcentaje completado.",
      "Para años pasados el progreso es 100%; para futuros, 0%.",
    ],
    faqs: [
      {
        question: "¿Cómo se calcula el porcentaje?",
        answer: "Los días transcurridos se dividen entre los días totales del año (365, o 366 en año bisiesto) y se muestran con dos decimales.",
      },
      {
        question: "¿Qué fecha se usa para el año actual?",
        answer: "Se usa la fecha local de hoy, así que el progreso refleja tu día actual.",
      },
      {
        question: "¿Por qué los años pasados y futuros muestran 100% y 0%?",
        answer: "Un año pasado está totalmente completado, así que muestra 100%. Un año futuro aún no ha empezado, así que muestra 0%. Los días totales y restantes se muestran igualmente como referencia.",
      },
    ],
  },
  "yearly-progress": {
    seoTitle: "Progreso anual — Porcentaje del año con desglose por meses",
    seoDescription:
      "Sigue el progreso anual en días y porcentaje con un desglose mes a mes y manejo claro de años bisiestos. Actualizado en vivo para el año actual.",
    intro:
      "Sigue cuánto del año ha pasado, con un desglose mes a mes. Mira los días transcurridos y restantes, el porcentaje completado y exactamente qué meses están terminados — todo con el manejo correcto de años bisiestos y actualizaciones en vivo para el año actual.",
    howTo: [
      "Introduce un año, o mantén el actual para ver el progreso en vivo.",
      "Revisa el porcentaje y la barra de progreso arriba.",
      "Recorre el desglose mes a mes para ver qué meses están completos.",
    ],
    faqs: [
      {
        question: "¿Cómo se calcula el porcentaje?",
        answer: "Días transcurridos divididos entre los días totales del año (365 o 366), mostrados con dos decimales.",
      },
      {
        question: "¿Qué muestra el desglose mensual?",
        answer: "Cada mes se marca como completado, en curso o futuro, junto con su número de días y su porcentaje del año.",
      },
      {
        question: "¿Se maneja el 29 de febrero?",
        answer: "Sí. En años bisiestos febrero muestra 29 días y el total del año es 366.",
      },
    ],
  },
};

export default tools;
