import type { ToolContent } from "../../../content";

/** Spanish body copy for the Personal Time category. */
const tools: Record<string, ToolContent> = {
  "anniversary-countdown": {
    seoTitle: "Cuenta atrás de aniversarios — Años juntos y próximo aniversario",
    seoDescription:
      "Haz seguimiento de los próximos aniversarios con una cuenta atrás en vivo, los años juntos y almacenamiento local para que se guarden.",
    intro:
      "Lleva la cuenta de los aniversarios que importan. Añade la fecha en que empezaste y una etiqueta, y mira una cuenta atrás en vivo hasta el próximo aniversario junto con los años que vas a celebrar. Todo se guarda en el almacenamiento local de tu navegador.",
    howTo: [
      "Introduce una etiqueta (opcional) y la fecha original del aniversario.",
      "Haz clic en Add anniversary para hacerle seguimiento.",
      "La tarjeta muestra la fecha del próximo aniversario, los años juntos y una cuenta atrás en vivo.",
    ],
    faqs: [
      {
        question: "¿Cómo se cuentan los años juntos?",
        answer: "Los años juntos son el año del próximo aniversario menos el año de inicio. Por ejemplo, una fecha de 2015 cumple 11 años en su aniversario de 2026.",
      },
      {
        question: "¿Y un aniversario del 29 de febrero?",
        answer: "En años no bisiestos el aniversario se celebra el 28 de febrero, el último día del mes.",
      },
      {
        question: "¿Mis datos son privados?",
        answer: "Sí — los aniversarios se guardan solo en el localStorage de tu navegador y nunca se envían a ningún sitio.",
      },
    ],
  },
  "birthday-countdown": {
    seoTitle: "Cuenta atrás de cumpleaños — Días hasta el próximo cumpleaños",
    seoDescription:
      "Cuenta los días, horas, minutos y segundos hasta el próximo cumpleaños, con el 29 de febrero bien manejado y los cumpleaños guardados en tu navegador.",
    intro:
      "Cuenta hacia atrás hasta el próximo cumpleaños — el tuyo o el de otra persona. Introduce un nombre y una fecha de nacimiento y mira el tiempo restante hasta el próximo cumpleaños en días, horas, minutos y segundos, además de la edad que cumplirán. Los cumpleaños se guardan en tu navegador.",
    howTo: [
      "Introduce un nombre (opcional) y elige la fecha de nacimiento.",
      "Haz clic en Add birthday para ver la cuenta atrás en vivo hasta el próximo cumpleaños.",
      "Los cumpleaños guardados persisten en local — elimínalos con Delete.",
    ],
    faqs: [
      {
        question: "¿Cómo se maneja un cumpleaños del 29 de febrero?",
        answer: "En años no bisiestos el cumpleaños se celebra el 28 de febrero, el último día del mes, según la convención habitual.",
      },
      {
        question: "¿Muestra la edad que cumplirán?",
        answer: "Sí — cuando se conoce el año de nacimiento, la cuenta atrás muestra cuántos años tendrán en el próximo cumpleaños.",
      },
      {
        question: "¿Dónde se guarda el dato?",
        answer: "Los cumpleaños se guardan en el localStorage de tu navegador y nunca salen de tu dispositivo.",
      },
    ],
  },
  "caffeine-half-life-calculator": {
    seoTitle: "Calculadora de vida media de cafeína — ¿Cuánta cafeína te queda?",
    seoDescription:
      "Estima cuánta cafeína queda en tu cuerpo tras un café o bebida energética, con vida media configurable, tiempo hasta un corte matutino y un pronóstico de 12 horas.",
    intro:
      "La cafeína no desaparece cuando se va el empujón — se elimina gradualmente, reduciéndose a la mitad aproximadamente cada 4 a 6 horas en la mayoría de los adultos. Introduce cuánta cafeína tomaste, cuándo y una vida media para estimar cuánta queda ahora, cuándo bajará de 50 mg o 25 mg y qué queda durante las próximas 12 horas.",
    howTo: [
      "Introduce la cantidad de cafeína en miligramos (una taza típica de café de filtro tiene unos 95 mg; un espresso unos 65 mg; revisa la etiqueta de las bebidas energéticas).",
      "Indica cuándo la tomaste — la hora actual se rellena por ti — y ajusta la vida media si quieres (5 horas es un promedio común).",
      "Lee la cafeína restante ahora, los momentos estimados en que baja de 50 mg y 25 mg, y la tabla de 12 horas.",
    ],
    faqs: [
      {
        question: "¿Qué tan exacta es esta calculadora de cafeína?",
        answer:
          "Usa el modelo estándar de decaimiento exponencial con la vida media que elijas. La eliminación real de cafeína varía mucho entre personas: la genética, el embarazo, la función hepática, fumar y algunos medicamentos pueden cambiarla desde unas 2 horas hasta más de 10. Trata el resultado como una guía aproximada, no como una medida médica.",
      },
      {
        question: "¿Qué es una vida media normal de cafeína?",
        answer:
          "En adultos sanos suele rondar las 5 horas (a menudo se cita entre 3 y 7 horas). Usamos 5 horas por defecto. Si eres sensible a la cafeína o tomas café tarde en el día, puedes probar una vida media mayor para ver una estimación más prudente.",
      },
      {
        question: "¿Cuándo dejar la cafeína para dormir bien?",
        answer:
          "Muchos expertos en sueño sugieren dejar la cafeína unas 8–10 horas antes de acostarte. Como tras una vida media todavía puede quedar media cafeína en tu cuerpo, una taza a las 4 pm puede dejar una cantidad notable a las 10 pm. Usa las cifras de “tiempo hasta bajar de 50 mg / 25 mg” como guía.",
      },
      {
        question: "¿Tiene en cuenta qué tan rápido la bebiste?",
        answer: "No — asume que la cantidad completa se consumió a la hora que introduces. Si la sorbe despacio durante una hora, la estimación es ligeramente superior a la realidad justo al empezar.",
      },
    ],
  },
  "daily-planner": {
    seoTitle: "Planificador diario — Constructor de horario con bloques de tiempo",
    seoDescription:
      "Planifica tu día en bloques de tiempo. Añade, edita y quita bloques con detección de solapamientos y un total en vivo del tiempo planeado. Guardado en tu navegador.",
    intro:
      "Planifica tu día como una lista de bloques de tiempo — reuniones, trabajo profundo, descansos. Los bloques se validan contra solapamientos, el total planeado se actualiza en vivo y tu plan se guarda solo en este navegador.",
    howTo: [
      "Añade un bloque: dale un nombre, hora de inicio y de fin.",
      "Atento a la advertencia de solapamiento si dos bloques colisionan.",
      "Revisa el tiempo total planeado en el resumen.",
      "Tu plan se guarda automáticamente — vuelve cuando quieras.",
    ],
    faqs: [
      {
        question: "¿Mi plan se sube a algún sitio?",
        answer: "No — los bloques se almacenan en el localStorage de este navegador y nunca salen de tu dispositivo.",
      },
      {
        question: "¿Qué pasa si los bloques se solapan?",
        answer: "Los solapamientos se permiten pero se marcan en ámbar para que detectes dobles reservas antes de que ocurran.",
      },
      {
        question: "¿El planificador persiste entre días?",
        answer: "Guarda el plan actual; bórralo cuando quieras empezar un día nuevo.",
      },
    ],
    ui: {
      blockName: "Nombre del bloque",
      addBlock: "Añadir bloque",
      clearDay: "Borrar el día",
      plannedBlocks: "Bloques planificados",
      yourDay: "Tu día",
      noBlocksYet: "Aún no hay bloques — añade el primero arriba.",
      removeBlockAria: "Quitar bloque {title}",
      blockMinutes: "{m} min",
      statsOne: "{n} bloque · {h}h {m}min planificados · {free}min libres",
      statsMany: "{n} bloques · {h}h {m}min planificados · {free}min libres",
      overlapsOne: "{n} par de bloques superpuestos: {pairs}",
      overlapsMany: "{n} pares de bloques superpuestos: {pairs}",
      giveName: "Ponle nombre al bloque.",
      pickTimes: "Elige una hora de inicio y fin válidas.",
      endAfterStart: "La hora de fin debe ser posterior a la de inicio.",
      blockAdded: "Bloque añadido",
      blockRemoved: "Bloque eliminado",
      clearConfirm: "¿Borrar todos los bloques de hoy?",
      dayCleared: "Día borrado",
    },
  },
  "date-reminder": {
    seoTitle: "Recordatorios por fecha — Guarda avisos locales en tu navegador",
    seoDescription:
      "Crea y gestiona recordatorios basados en fechas guardados en el almacenamiento local de tu navegador, con cuenta de días restantes y resaltado de vencidos.",
    intro:
      "Mantén recordatorios de fechas sencillos en un solo sitio. Añade un título y una fecha (con una hora opcional) y mira cuántos días faltan para cada uno. Los recordatorios se guardan en el almacenamiento local de tu navegador, así que persisten entre visitas, y los elementos vencidos se marcan claramente.",
    howTo: [
      "Escribe un título de recordatorio y elige su fecha (opcionalmente añade una hora).",
      "Haz clic en Add reminder para guardarlo.",
      "Los recordatorios se ordenan por fecha, con los días restantes y el estado vencido visibles.",
    ],
    faqs: [
      {
        question: "¿Dónde se guardan los recordatorios?",
        answer: "Los recordatorios se guardan en el localStorage de tu navegador. Permanecen en tu dispositivo y nunca se suben a un servidor.",
      },
      {
        question: "¿Recibiré una notificación?",
        answer:
          "Opcionalmente, sí. Pulsa “Enable browser notifications” y permite el permiso, y la página mostrará una notificación local del navegador cuando un recordatorio venza con la página abierta. No se envía nada por servidor ni servicio push, y si prefieres no tener notificaciones la lista sigue mostrando los días restantes y las insignias de vencido.",
      },
      {
        question: "¿Puedo tener varios recordatorios?",
        answer: "Sí — añade tantos como quieras. Cada uno recibe un ID único y puede eliminarse individualmente.",
      },
    ],
  },
  "event-countdown": {
    seoTitle: "Cuenta atrás de eventos — Cuentas atrás en vivo guardadas en tu navegador",
    seoDescription:
      "Crea temporizadores de cuenta atrás en vivo para eventos importantes. Cada cuenta atrás muestra los días, horas, minutos y segundos restantes y se guarda localmente en tu navegador.",
    intro:
      "Crea cuentas atrás en vivo para los eventos que importan. Añade un nombre y una fecha, y mira cómo bajan en tiempo real los días, horas, minutos y segundos. Cada cuenta atrás se guarda en el almacenamiento local de tu navegador, así que sigue ahí cuando vuelvas.",
    howTo: [
      "Introduce un nombre de evento y elige su fecha y hora.",
      "Haz clic en Add event para iniciar la cuenta atrás.",
      "Tus eventos se guardan en local — elimínalos cuando quieras con Delete.",
    ],
    faqs: [
      {
        question: "¿Dónde se guardan mis cuentas atrás?",
        answer: "Todo se guarda en el localStorage de tu navegador. No se sube ni se envía nada a un servidor, así que tus eventos permanecen en tu dispositivo.",
      },
      {
        question: "¿Qué pasa cuando una cuenta atrás llega a cero?",
        answer: "Cambia a un mensaje de que el evento ya pasó, junto con cuánto tiempo hace.",
      },
      {
        question: "¿Mis cuentas atrás sobreviven a recargar la página?",
        answer: "Sí — se guardan en localStorage y se recargan automáticamente cuando vuelves a visitar la página.",
      },
    ],
  },
  "fasting-tracker": {
    seoTitle: "Registro de ayuno intermitente — 16:8, 18:6, 20:4, OMAD",
    seoDescription:
      "Haz seguimiento de tus ventanas de ayuno intermitente con un temporizador en vivo. Admite 16:8, 18:6, 20:4, OMAD y métodos personalizados. Funciona sin conexión y se guarda en tu navegador.",
    intro:
      "Sigue tu temporizador de ayuno intermitente en tiempo real. Elige un método (16:8, 18:6, 20:4, OMAD o personalizado), empieza el ayuno y mira cómo se llena la barra de progreso. Tus sesiones y el resumen semanal se guardan solo en este navegador — nada sale de tu dispositivo.",
    howTo: [
      "Elige un método de ayuno o define una duración personalizada.",
      "Pulsa Start fast cuando empieces. El temporizador sube en vivo.",
      "Pulsa End fast cuando rompas el ayuno. La sesión se guarda automáticamente.",
      "Revisa el resumen semanal de abajo para las horas y días totales de ayuno.",
    ],
    faqs: [
      {
        question: "¿El temporizador sigue corriendo si cierro la pestaña?",
        answer: "Sí — la hora de inicio se guarda, así que al volver el temporizador continúa donde lo dejaste. Termina el ayuno manualmente cuando comas.",
      },
      {
        question: "¿Puedo editar o borrar una sesión?",
        answer: "Aún no — las sesiones solo se añaden. Puedes borrar todos los datos desde la configuración de tu navegador si hace falta.",
      },
      {
        question: "¿Esto es consejo médico?",
        answer: "No. Es solo una herramienta de seguimiento. Consulta a un profesional de la salud antes de empezar cualquier régimen de ayuno, especialmente si tienes condiciones médicas.",
      },
    ],
  },
  "habit-streak-counter": {
    seoTitle: "Contador de rachas de hábitos — Sigue tu constancia diaria",
    seoDescription:
      "Marca cada día y sigue tu racha actual, tu mejor racha y el total de días. Un calendario mensual muestra tu constancia de un vistazo. Guardado en local.",
    intro:
      "Construye un hábito una marca a la vez. Marca hoy como hecho, mira crecer tu racha actual y ve tu mejor serie junto al total de días completados. Una cuadrícula mensual deja las lagunas al descubierto — todo permanece en tu navegador.",
    howTo: [
      "Pulsa Mark today cuando completes el hábito.",
      "Mira cómo los contadores actual, mejor y total se actualizan en vivo.",
      "Usa la cuadrícula mensual para revisar la constancia; desmarca un día haciendo clic en él.",
    ],
    faqs: [
      {
        question: "¿Qué cuenta como racha actual?",
        answer: "Días consecutivos que terminan hoy. Si completaste ayer pero aún no hoy, la racha sigue viva pero se muestra en riesgo — marca hoy para mantenerla.",
      },
      {
        question: "¿Dónde se guarda mi dato?",
        answer: "Solo en el almacenamiento local de este navegador — sin cuenta, sin sincronización, sin servidor. Usa la copia de preferencias para exportarlo si borras los datos del navegador.",
      },
      {
        question: "¿Puedo seguir más de un hábito?",
        answer: "Esta página sigue un solo hábito (los contadores y la cuadrícula comparten una lista). Ábrela en perfiles de navegador separados, o úsala para tu hábito más importante.",
      },
    ],
  },
  "pregnancy-due-date-calculator": {
    seoTitle: "Calculadora de fecha probable de parto — Fecha y edad gestacional",
    seoDescription:
      "Estima tu fecha probable de parto a partir del primer día de la última regla y la duración del ciclo, con edad gestacional actual, trimestre y días restantes.",
    intro:
      "Introduce el primer día de tu última menstruación (LMP) y la duración habitual de tu ciclo para estimar la fecha probable con el método estándar de Naegele (280 días desde la LMP, ajustado por la duración del ciclo). También verás la edad gestacional actual en semanas y días, el trimestre y cuántos días faltan. Todo se ejecuta localmente en tu navegador.",
    howTo: [
      "Elige el primer día de tu última menstruación (el primer día del sangrado).",
      "Deja la duración del ciclo en 28 días salvo que tus ciclos suelan ser más cortos o largos.",
      "Lee la fecha probable estimada, la edad gestacional actual, el trimestre y los días restantes.",
    ],
    faqs: [
      {
        question: "¿Cómo se estima la fecha probable?",
        answer:
          "El método estándar suma 280 días (40 semanas) al primer día de tu última menstruación y luego ajusta por la duración del ciclo: fecha probable = LMP + 280 días + (duración de tu ciclo − 28 días). Si tu ciclo es de 30 días, por ejemplo, se añaden dos días.",
      },
      {
        question: "¿Qué tan exacta es una fecha probable estimada?",
        answer:
          "Es una estimación — solo 1 de cada 25 bebés llega en la fecha exacta, y la mayoría de los nacimientos ocurren dentro de un par de semanas a cada lado. Una ecografía temprana es más exacta. Sigue siempre los consejos de tu matrona o médico.",
      },
      {
        question: "¿Cómo se cuenta la edad gestacional?",
        answer:
          "El embarazo se cuenta desde el primer día de tu última regla, no desde la concepción, así que a las dos semanas de tu LMP ya se considera que llevas dos semanas embarazada. Esta calculadora muestra semanas completas más días extra.",
      },
      {
        question: "¿Es privado?",
        answer: "Sí. Las fechas que introduces se usan solo en tu navegador para calcular el resultado y nunca se suben ni se almacenan en un servidor.",
      },
    ],
  },
  "pto-calculator": {
    seoTitle: "Calculadora de PTO — Acumulación de vacaciones y saldo de permiso",
    seoDescription:
      "Calcula cuántos días de vacaciones has ganado, tu saldo disponible tras lo ya tomado y planifica un bloque de permiso que salta los fines de semana.",
    intro:
      "¿Cuántos días de permiso tienes de verdad? Introduce tu cupo anual, lo que has ganado hasta ahora y lo que ya has tomado — la calculadora muestra tu saldo, lo que sigue acumulándose y puede planificar un bloque de vacaciones que salta los fines de semana.",
    howTo: [
      "Introduce los días anuales, los días tomados y los días arrastrados.",
      "Elige el método de acumulación que usa tu empleador.",
      "Usa el planificador de permisos para encontrar cuándo termina un bloque de días libres.",
    ],
    faqs: [
      {
        question: "¿Qué significa 'días disponibles'?",
        answer: "Permiso acumulado más días arrastrados menos lo que ya has tomado. La proyección a fin de año asume que sigues acumulando hasta diciembre.",
      },
      {
        question: "¿Qué método de acumulación debo elegir?",
        answer: "El mensual gana un doceavo por mes, el semanal/quincenal reparte el total anual a lo largo del año y el anual pone el cupo completo disponible desde el primer día.",
      },
      {
        question: "¿Cómo cuenta días el planificador de permisos?",
        answer: "Cuenta los días laborables (lun–vie) desde tu fecha de inicio y indica la fecha calendario en que termina tu bloque — los fines de semana intermedios no consumen permiso.",
      },
    ],
  },
  "retirement-calculator": {
    seoTitle: "Calculadora de fecha de jubilación — ¿Cuándo puedo jubilarme?",
    seoDescription:
      "Introduce tu fecha de nacimiento y la edad objetivo de jubilación para obtener la fecha exacta con una cuenta atrás en años, meses, días y semanas.",
    intro:
      "Encuentra la fecha exacta en que alcanzas tu edad objetivo de jubilación. Introduce tu fecha de nacimiento y la edad a la que quieres jubilarte — obtendrás la fecha, más una cuenta atrás en años, meses, días y semanas. Todo se ejecuta en local.",
    howTo: [
      "Introduce tu fecha de nacimiento.",
      "Define tu edad objetivo de jubilación (por ejemplo 65).",
      "Lee la fecha de jubilación y la cuenta atrás de abajo.",
    ],
    faqs: [
      {
        question: "¿La edad de jubilación es igual en todas partes?",
        answer: "No — las edades de pensión varían por país y esquema (60, 62, 65, 67…). Usa la edad que aplique a tu plan; esta herramienta simplemente calcula cuándo la alcanzas.",
      },
      {
        question: "¿Tiene en cuenta mi cumpleaños exacto?",
        answer: "Sí — la fecha es tu cumpleaños más la edad objetivo, incluyendo el manejo del día bisiesto para los cumpleaños del 29 de febrero.",
      },
      {
        question: "¿Esto es consejo financiero?",
        answer: "No. Es solo una calculadora de fechas — no modela ahorros, inflación ni reglas de pensión.",
      },
    ],
  },
  "sleep-calculator": {
    seoTitle: "Calculadora de sueño — Mejores horas para dormir y despertar por ciclo",
    seoDescription:
      "Calcula la mejor hora de dormir para tu hora de despertar, o la mejor hora de despertar para tu hora de dormir, con ciclos de sueño de 90 minutos y 15 minutos para dormirse.",
    intro:
      "Despertar a mitad de un ciclo de sueño profundo puede dejarte aturdido, sin importar cuánto hayas dormido. Esta calculadora trabaja hacia atrás y hacia adelante desde ciclos de sueño de 90 minutos (con 15 minutos para dormirse) para sugerir horas de dormir según tu hora de despertar elegida, y horas de despertar según tu hora de dormir. Todo se calcula en tu navegador.",
    howTo: [
      "Para planificar tu mañana, mantén la hora de despertar que quieres y lee las horas de dormir sugeridas para 6, 5 y 4 ciclos de sueño.",
      "Para planificar tu noche, define a qué hora piensas acostarte y lee las horas de despertar sugeridas para 6, 5 y 4 ciclos.",
      "Elige la opción que te dé suficiente sueño para tu edad y horario — 5 ciclos (7,5 horas) es un objetivo común en adultos.",
    ],
    faqs: [
      {
        question: "¿Cómo funciona la calculadora de sueño?",
        answer:
          "Asume que cada ciclo de sueño dura unos 90 minutos y añade 15 minutos para dormirse. Para una hora de despertar resta ciclos completos más el margen de 15 minutos para sugerir horas de dormir; para una hora de dormir los suma para sugerir horas de despertar.",
      },
      {
        question: "¿Un ciclo de sueño de 90 minutos es exacto?",
        answer: "No — los ciclos individuales varían aproximadamente entre 80 y 110 minutos, y el tiempo para dormirse también varía. Trata estas horas como objetivos útiles, no como una garantía. La mejor guía es lo descansado que te sientas por la mañana.",
      },
      {
        question: "¿Cuánto sueño necesito?",
        answer: "La mayoría de los adultos rinden mejor con 7–9 horas por noche. Los adolescentes y niños suelen necesitar más. La tabla muestra 6 ciclos (unas 9 horas de sueño), 5 ciclos (7,5 horas) y 4 ciclos (6 horas) para que elijas lo que te encaje.",
      },
      {
        question: "¿Y si la hora de dormir sugerida es anterior a ahora?",
        answer: "Las horas dan la vuelta a la medianoche, así que un despertar temprano puede sugerir una hora de dormir de la víspera. Si ya pasó esa hora, elige menos ciclos o acuéstate lo antes que puedas.",
      },
    ],
  },
  "time-duration-calculator": {
    seoTitle: "Calculadora de duración — Tiempo transcurrido entre dos horas",
    seoDescription:
      "Calcula la duración entre una hora de inicio y una de fin, incluida la que cruza la medianoche, en horas y minutos, horas decimales y minutos totales.",
    intro:
      "Calcula cuánto dura algo. Introduce una hora de inicio y una de fin para obtener la duración transcurrida en horas y minutos, horas decimales y minutos totales — y si la hora final es anterior a la inicial, la calculadora entiende que cruza la medianoche.",
    howTo: [
      "Introduce la hora de inicio y la de fin.",
      "Si la hora final es anterior a la inicial, se trata como el día siguiente.",
      "Lee la duración en horas y minutos, horas decimales y minutos totales.",
    ],
    faqs: [
      {
        question: "¿Puede la duración cruzar la medianoche?",
        answer: "Sí. Si la hora final es anterior a la inicial, la calculadora añade 24 horas e indica que la duración cruza la medianoche.",
      },
      {
        question: "¿Muestra segundos?",
        answer: "El resultado incluye los segundos totales además de horas y minutos, para ver duraciones exactas hasta el segundo.",
      },
      {
        question: "¿Puedo calcular varios días?",
        answer: "Esta herramienta compara horas dentro de un solo día o de madrugada. Para intervalos de varios días usa Working Hours Calculator o la herramienta Days Between Dates.",
      },
    ],
  },
  "time-since": {
    seoTitle: "Calculadora de tiempo transcurrido — Desde una fecha hasta hoy",
    seoDescription:
      "Calcula cuánto tiempo ha pasado desde una fecha y hora elegidas, mostrado como una duración en vivo en días, horas, minutos y segundos.",
    intro:
      "Mira cuánto tiempo ha pasado desde cualquier fecha o momento. Introduce una fecha y hora pasadas para obtener una duración en vivo en días, horas, minutos y segundos — si la fecha es futura, la herramienta te dice cuánto falta para que llegue.",
    howTo: [
      "Elige la fecha y hora pasadas desde las que quieres medir.",
      "Lee el tiempo transcurrido en vivo en días, horas, minutos y segundos.",
      "El tiempo transcurrido se actualiza automáticamente cada segundo.",
    ],
    faqs: [
      {
        question: "¿Y si introduzco una fecha futura?",
        answer: "La herramienta detecta que la fecha está en el futuro y cambia a mostrar el tiempo restante, así que la salida nunca es engañosa.",
      },
      {
        question: "¿Se guarda el resultado?",
        answer: "No — es una calculadora en vivo. Para hacer seguimiento de eventos entre visitas, usa las herramientas Event Countdown o Date Reminder.",
      },
      {
        question: "¿Qué zona horaria se usa?",
        answer: "La fecha y la hora se interpretan en la zona horaria local de tu navegador.",
      },
    ],
  },
  "time-unit-converter": {
    seoTitle: "Conversor de unidades de tiempo — Segundos, minutos, horas, días y semanas",
    seoDescription:
      "Convierte al instante entre milisegundos, segundos, minutos, horas, días y semanas, con el resultado mostrado también en cada otra unidad.",
    intro:
      "Convierte un valor de tiempo entre unidades comunes — milisegundos, segundos, minutos, horas, días y semanas. Introduce un valor, elige las unidades de origen y destino, y mira la conversión al instante junto con la misma cantidad expresada en cada otra unidad.",
    howTo: [
      "Introduce el valor de tiempo que quieres convertir.",
      "Elige la unidad en la que está y la unidad a la que convertir.",
      "Lee el valor convertido, más el equivalente en cada otra unidad de abajo.",
    ],
    faqs: [
      {
        question: "¿Qué unidades se admiten?",
        answer: "Milisegundos, segundos, minutos, horas, días y semanas. Todas las conversiones son exactas según definiciones fijas de unidades (por ejemplo, 1 día = 24 horas).",
      },
      {
        question: "¿Se incluyen meses y años?",
        answer: "No — los meses y años varían en duración, así que se excluyen a propósito para mantener las conversiones exactas. Usa días o semanas en su lugar.",
      },
      {
        question: "¿Admite valores decimales?",
        answer: "Sí, puedes introducir decimales como 1,5 horas o 0,25 días.",
      },
    ],
  },
  "time-until": {
    seoTitle: "Calculadora de tiempo hasta — Cuenta atrás en vivo a cualquier fecha",
    seoDescription:
      "Calcula cuánto falta hasta una fecha y hora elegidas, mostrado como una cuenta atrás en vivo en días, horas, minutos y segundos.",
    intro:
      "Descubre exactamente cuánto falta hasta un evento, una fecha límite o una fecha. Introduce una fecha y hora futuras para ver una cuenta atrás en vivo con los días, horas, minutos y segundos restantes — si la fecha ya pasó, la herramienta te dice cuánto tiempo hace.",
    howTo: [
      "Elige la fecha y hora hacia las que cuentas hacia atrás.",
      "Lee la cuenta atrás en vivo en días, horas, minutos y segundos.",
      "La cuenta atrás se actualiza automáticamente cada segundo.",
    ],
    faqs: [
      {
        question: "¿Qué pasa si introduzco una fecha pasada?",
        answer: "La herramienta te dice que el tiempo ya pasó y muestra cuánto tiempo hace, en lugar de una cuenta atrás.",
      },
      {
        question: "¿Se guarda la cuenta atrás?",
        answer: "No — esta herramienta calcula en vivo desde la fecha que introduces. Para guardar cuentas atrás entre visitas, usa la herramienta Event Countdown.",
      },
      {
        question: "¿Qué zona horaria se usa?",
        answer: "La fecha y la hora usan la zona horaria local de tu navegador.",
      },
    ],
  },
  "weekly-planner": {
    seoTitle: "Planificador semanal — Bloques de tiempo en los 7 días",
    seoDescription:
      "Planifica tu semana en bloques de tiempo: añade bloques a cualquier día, mira los totales por día, detecta solapamientos al instante y exporta el plan en CSV. Guardado en local.",
    intro:
      "Distribuye toda tu semana en bloques de tiempo — trabajo profundo, reuniones, ejercicio, tareas. Cada día tiene su propia lista con un total planeado, los solapamientos se marcan en cuanto se crean y todo persiste en tu navegador.",
    howTo: [
      "Añade un bloque: elige el día, el título y las horas de inicio y fin.",
      "Mira cómo se actualizan en vivo los totales de cada día y las advertencias de solapamiento.",
      "Exporta a CSV cuando quieras el plan fuera del navegador.",
    ],
    faqs: [
      {
        question: "¿Cómo se manejan los solapamientos?",
        answer: "Los bloques del mismo día que comparten cualquier minuto se resaltan en rojo — el planificador nunca deja pasar una doble reserva en silencio.",
      },
      {
        question: "¿Dónde se guarda mi semana?",
        answer: "En el almacenamiento local de este navegador. Borrar los datos del sitio la elimina, así que exporta un CSV o haz una copia de preferencias si el plan importa.",
      },
      {
        question: "¿Puedo planificar solo la semana laboral?",
        answer: "Sí — simplemente añade bloques de lunes a viernes e ignora las columnas del fin de semana; los totales solo cuentan los días que has usado.",
      },
    ],
  },
  "work-hours-converter": {
    seoTitle: "Conversor de horas de trabajo — Horas semanales a mensuales y anuales",
    seoDescription:
      "Convierte las horas de trabajo semanales en equivalentes diarios, mensuales y anuales, con porcentaje FTE y estimación opcional de pago anual.",
    intro:
      "Convierte tu patrón de trabajo semanal en los números que realmente necesitas — horas al día, al mes y al año, tu porcentaje de equivalente a jornada completa y una estimación opcional de pago anual a partir de una tarifa por hora.",
    howTo: [
      "Introduce las horas que trabajas por semana.",
      "Ajusta las semanas al año si no trabajas 52.",
      "Añade opcionalmente una tarifa por hora para estimar el pago anual.",
      "Lee los equivalentes diarios, mensuales y anuales de abajo.",
    ],
    faqs: [
      {
        question: "¿Cómo se calcula el FTE?",
        answer: "Tus horas semanales divididas entre una semana estándar de 40 horas, en porcentaje. 20 horas por semana = 50% FTE. El estándar es ajustable en el cálculo.",
      },
      {
        question: "¿Por qué 52 semanas al año?",
        answer: "Es un año completo sin semanas sin pagar. Si tienes permiso sin sueldo, reduce el número para igualar tus semanas reales de trabajo.",
      },
      {
        question: "¿Cómo se estiman las horas mensuales?",
        answer: "Horas anuales divididas entre 12 — un promedio sencillo, no un conteo calendario por mes.",
      },
    ],
  },
};

export default tools;
