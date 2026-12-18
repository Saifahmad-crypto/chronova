import type { ToolContent } from "../../../content";

/** Spanish body copy for the Timers & Clocks category. */
const tools: Record<string, ToolContent> = {
  "alarm-clock": {
    seoTitle: "Despertador online — Pon un alarma con sonido y notificación",
    seoDescription:
      "Pon un alarma del navegador para cualquier hora. Recibe sonido y una notificación al dispararse, con posposición y desactivación. Funciona mientras esta pestaña esté abierta.",
    intro:
      "Pon una alarma para una hora y deja que esta página haga el resto: una cuenta atrás en vivo, un sonido al dispararse y una notificación del navegador para que la notes incluso en otra pestaña. Mantén la pestaña abierta — todo se ejecuta en local.",
    howTo: [
      "Elige a qué hora debe sonar el alarma.",
      "Pulsa Set alarm — la cuenta atrás arranca al instante.",
      "Al sonar, pospón unos minutos o desactívala.",
    ],
    faqs: [
      {
        question: "¿Este alarma funciona si cierro la pestaña?",
        answer:
          "No — el alarma vive en esta pestaña, así que mantenla abierta (pínchala o déjala en una pestaña en segundo plano). Para un despertar garantizado usa el alarma integrada de tu dispositivo; esta es ideal para sesiones de concentración y recordatorios.",
      },
      {
        question: "¿Puedo recibir una notificación en otra pestaña?",
        answer:
          "Sí — pulsa Allow notifications cuando se solicite y el alarma también lanzará una notificación del sistema, aunque estés en otra pestaña del navegador.",
      },
      {
        question: "¿Qué pasa cuando suena el alarma?",
        answer:
          "Suena una campana de tres pulsos (si la pestaña ha tenido interacción, según las reglas de auto-reproducción del navegador), el estado pasa a ringing y aparece una notificación si hay permiso. Puedes posponer o desactivar.",
      },
    ],
  },
  countdown: {
    seoTitle: "Temporizador de cuenta atrás — Días, horas y minutos a cualquier fecha",
    seoDescription:
      "Cuenta hacia atrás los días, horas, minutos y segundos hasta cualquier fecha y hora futuras. Nombra tu evento, mira la cuenta atrás en vivo y recibe una alerta al llegar a cero.",
    intro:
      "Cuenta hacia atrás hasta un cumpleaños, un lanzamiento, unas vacaciones, una fecha límite o cualquier otro momento. Introduce la fecha y hora objetivo en tu zona horaria local, nombra opcionalmente el evento y mira cómo bajan días, horas, minutos y segundos. La cuenta atrás se calcula desde el timestamp objetivo en cada actualización, así que se mantiene exacta entre cambios de pestaña y de reloj.",
    howTo: [
      "Escribe un nombre de evento opcional, como “Viaje a Tokio”, para etiquetar la cuenta atrás.",
      "Elige la fecha y hora objetivo en tu zona horaria local — la zona detectada se muestra bajo los campos. El botón Next New Year rellena un ejemplo rápido.",
      "Lee la cuenta atrás en vivo en días, horas, minutos y segundos. Se actualiza cuatro veces por segundo y sigue exacta cuando vuelves a la pestaña.",
      "Cuando llega el momento objetivo, la cuenta atrás cambia a un mensaje de finalizado y lo anuncia.",
    ],
    faqs: [
      {
        question: "¿En qué zona horaria está la hora objetivo?",
        answer:
          "La fecha y hora objetivo se interpretan en la zona horaria local de tu navegador, que se detecta y se muestra bajo los campos (por ejemplo Asia/Kolkata). Como usa tu zona IANA real, el horario de verano se resuelve para esa fecha — incluyendo avisarte si la hora local elegida se omite o se repite por un cambio de reloj.",
      },
      {
        question: "¿Cómo se mantiene exacta la cuenta atrás?",
        answer:
          "Cada actualización resta el timestamp actual al timestamp fijo del objetivo en lugar de decrementar un número almacenado. Los navegadores ralentizan los temporizadores en pestañas ocultas, pero el cálculo usa el reloj real, así que los números son correctos en cuanto la pestaña vuelve a ser visible y el estado de finalizado se activa en cuanto pasa la hora objetivo.",
      },
      {
        question: "¿Qué pasa cuando la cuenta atrás llega a cero?",
        answer:
          "Los cuatro contadores se sustituyen por un mensaje que dice que el evento ha llegado, el momento se anuncia a los lectores de pantalla y el estado cambia. Después puedes introducir una nueva fecha objetivo para empezar otra cuenta atrás.",
      },
      {
        question: "¿Se guarda la cuenta atrás si cierro la pestaña?",
        answer:
          "No. El nombre del evento y el objetivo no se almacenan, así que el formulario se restablece al próximo Año Nuevo la próxima vez que abras la página. No se envía nada a ningún sitio — la cuenta atrás corre por completo en tu navegador.",
      },
    ],
  },
  "interval-timer": {
    seoTitle: "Temporizador de intervalos para HIIT, Tabata y EMOM — Trabajo y descanso",
    seoDescription:
      "Un temporizador de intervalos preciso con rondas de trabajo/descanso, seguimiento de rondas, preajustes para HIIT, Tabata y EMOM, y señales de audio. Funciona sin conexión en tu navegador.",
    intro:
      "Monta cualquier sesión de trabajo/descanso — HIIT, Tabata, EMOM o tu propia división — y síguela con una gran cuenta atrás, contador de rondas y señales de audio. El temporizador sigue corriendo en segundo plano y todo permanece en este navegador.",
    howTo: [
      "Elige un preajuste o define tu propio trabajo, descanso y número de rondas.",
      "Pulsa Start — la cuenta atrás de preparación abre la ronda 1.",
      "Sigue la pantalla con código de color: trabajo, descanso y luego calentamiento.",
      "Pausa o reinicia cuando quieras; el contador de rondas siempre muestra dónde estás.",
    ],
    faqs: [
      {
        question: "¿El temporizador sigue corriendo si cambio de pestaña?",
        answer: "Sí — el calendario se calcula a partir de timestamps, así que la pantalla se pone al día correctamente incluso tras estar la pestaña en segundo plano.",
      },
      {
        question: "¿Qué es el protocolo Tabata?",
        answer: "Tabata son 20 segundos de trabajo máximo seguidos de 10 segundos de descanso, repetidos 8 veces — una sesión de 4 minutos.",
      },
      {
        question: "¿Puedo usarlo sin sonido?",
        answer: "Sí. Las señales de audio siguen el interruptor de sonido general de la cabecera; la cuenta atrás visual funciona sola por completo.",
      },
    ],
  },
  "pomodoro-timer": {
    seoTitle: "Temporizador Pomodoro — Sprintes de concentración con pausas cortas y largas",
    seoDescription:
      "Un temporizador Pomodoro gratuito con duraciones de concentración y pausa personalizables, seguimiento de ciclos, tiempos exactos en segundo plano y una alarma suave al terminar cada sprint.",
    intro:
      "Trabaja en sprintes de concentración con la técnica Pomodoro: 25 minutos de foco profundo, una pausa corta de 5 minutos y una pausa larga de 15 minutos después de cada cuatro sesiones. Todo es ajustable, la cuenta atrás se calcula desde timestamps reales para mantenerse exacta en pestañas en segundo plano, y suena una alarma suave al terminar cada sprint o pausa.",
    howTo: [
      "Elige un modo (Focus, Short break o Long break) y ajusta las duraciones en minutos si quieres algo distinto de 25 / 5 / 15.",
      "Pulsa Start para empezar el sprint. Pausa y reanuda cuando quieras sin perder tu lugar.",
      "Cuando termina un sprint de concentración, el temporizador cambia automáticamente a la siguiente pausa; las sesiones de foco completadas se cuentan para que la pausa larga llegue tras cada cuarta.",
      "Usa Skip para saltar a la siguiente fase, o Reset para borrar el temporizador y el contador de sesiones.",
    ],
    faqs: [
      {
        question: "¿Qué es la técnica Pomodoro?",
        answer:
          "Es un método de gestión del tiempo inventado por Francesco Cirillo: trabaja en intervalos cortos y concentrados (tradicionalmente 25 minutos) separados por pausas breves, y toma una pausa más larga tras varios intervalos. Ese ritmo ayuda a mantener el foco y a evitar el agotamiento.",
      },
      {
        question: "¿El temporizador sigue corriendo en una pestaña en segundo plano?",
        answer:
          "Sí. El tiempo restante siempre se recalcula desde el timestamp final objetivo, así que cambiar de pestaña o minimizar la ventana no lo descuadra. Los navegadores pueden retrasar un poco la alarma en una pestaña oculta, pero la cuenta atrás y el estado de sesión son correctos al volver.",
      },
      {
        question: "¿Por qué no oí la alarma?",
        answer:
          "La alarma usa la Web Audio API y necesita que hayas interactuado con la página (pulsar Start cuenta), además de que el volumen del dispositivo esté alto. El mensaje de estado en pantalla y el anuncio para lectores de pantalla se actualizan siempre aunque el sonido esté bloqueado.",
      },
      {
        question: "¿Se guardan mis ajustes de Pomodoro?",
        answer: "Tus duraciones de concentración y pausa personalizadas y el contador de sesiones completadas se guardan solo en el localStorage de tu navegador. No se sube ni se comparte nada.",
      },
    ],
  },
  stopwatch: {
    seoTitle: "Cronómetro online — Inicio, pausa, vuelta y reinicio precisos",
    seoDescription:
      "Un cronómetro online gratuito con inicio, pausa, reanudación, vuelta y reinicio. El tiempo transcurrido se calcula desde timestamps reales, así que se mantiene exacto en pestañas en segundo plano.",
    intro:
      "Un cronómetro limpio y preciso que corre por completo en tu navegador. Inícialo, pausa y reanuda sin perder tiempo, registra vueltas para ver cada parcial y reinicia cuando termines. El tiempo transcurrido se deriva de timestamps y no de ticks contados, así que cambiar de pestaña o minimizar la ventana nunca lo descuadra.",
    howTo: [
      "Pulsa Start para empezar a cronometrar. La pantalla muestra horas, minutos, segundos y centésimas.",
      "Pulsa Pause en cualquier momento para congelar el tiempo; pulsa Resume para continuar exactamente donde lo dejaste.",
      "Mientras corre, pulsa Lap para registrar un parcial. Cada vuelta lista su propia duración y el tiempo total transcurrido, la más nueva primero.",
      "Pulsa Reset para borrar el tiempo transcurrido y todas las vueltas.",
    ],
    faqs: [
      {
        question: "¿El cronómetro sigue exacto si cambio de pestaña?",
        answer:
          "Sí. El cronómetro no cuenta fotogramas ni añade una cantidad fija por tick. Registra el timestamp cuando pulsas Start (o Resume) y siempre muestra el tiempo actual menos ese timestamp, así que los temporizadores reducidos de una pestaña en segundo plano no pueden causar desvíos. La pantalla se resincroniza en cuanto vuelves.",
      },
      {
        question: "¿Qué tan preciso es?",
        answer:
          "El tiempo se mide con el reloj monótono de alta resolución del navegador (performance.now()), normalmente preciso mucho por debajo de un milisegundo. La pantalla se actualiza en cada fotograma de animación mostrando centésimas, aunque el tiempo transcurrido real se calcula siempre a plena precisión al pausar o registrar una vuelta.",
      },
      {
        question: "¿Cuál es la diferencia entre el tiempo de vuelta y el total?",
        answer:
          "El tiempo total es todo desde que arrancó el cronómetro. El tiempo de vuelta es la duración de solo ese segmento — el hueco entre la vuelta anterior y esta. Así, el tiempo de vuelta de la vuelta 1 es igual a su total, y el de cada vuelta posterior es su total menos el total de la anterior.",
      },
      {
        question: "¿Se guarda o se envía algún dato de mi cronometraje?",
        answer:
          "Nunca sale de tu dispositivo. El estado actual del cronómetro y las vueltas se guardan en el localStorage de tu navegador, así que al recargar o volver más tarde continúas donde lo dejaste (incluso mientras corría). Pulsa Reset para borrarlo por completo.",
      },
    ],
  },
  timer: {
    seoTitle: "Temporizador online — Cuenta atrás con alarma y preajustes",
    seoDescription:
      "Un temporizador de cuenta atrás online gratuito con horas, minutos y segundos, preajustes rápidos, pausa y reanudación. Basado en timestamps para mantenerse exacto en pestañas en segundo plano, con sonido al terminar.",
    intro:
      "Pon un temporizador de cuenta atrás en horas, minutos y segundos — o toca un preajuste como 5 o 25 minutos — y luego inícialo, pausa, reanuda y reinicia según necesites. El tiempo restante siempre se recalcula desde el timestamp final objetivo, así que la cuenta atrás sigue exacta aunque la pestaña esté en segundo plano, y una alarma integrada suena cuando se agota el tiempo.",
    howTo: [
      "Introduce horas, minutos y segundos — o toca un preajuste como 5 min o 25 min — y pulsa Start.",
      "Pulsa Pause para congelar la cuenta atrás y Resume para seguir con el mismo tiempo restante. La barra de progreso muestra cuánto del temporizador ha transcurrido.",
      "Puedes ajustar los campos de duración cuando el temporizador está en reposo, pausado tras un reinicio o terminado. Reset devuelve el temporizador a la duración que haya en los campos.",
      "Cuando la cuenta atrás llega a cero, la pantalla muestra “Time's up”, suena un pitido y la página anuncia que el temporizador ha terminado.",
    ],
    faqs: [
      {
        question: "¿El temporizador sigue corriendo con exactitud en una pestaña en segundo plano?",
        answer:
          "Sí, en lo que respecta al tiempo restante. En lugar de restar una cantidad fija en cada tick, el temporizador guarda el timestamp final exacto al pulsar Start o Resume y recalcula la duración restante desde el reloj en cada actualización. Los navegadores ralentizan los temporizadores en pestañas ocultas, así que el propio sonido de la alarma puede sonar un momento tarde si la pestaña ha estado oculta mucho tiempo, pero el tiempo restante al volver — y el estado de finalización — son siempre correctos.",
      },
      {
        question: "¿Por qué no oí un sonido al terminar el temporizador?",
        answer:
          "La alarma usa la Web Audio API y necesita que la página haya tenido interacción (pulsar Start cuenta) y que el volumen del dispositivo esté alto. Los navegadores también pueden silenciar el audio de pestañas nunca clicadas o si el sistema operativo bloquea el sonido. El mensaje “Time's up” en pantalla aparece siempre sin importar el sonido.",
      },
      {
        question: "¿Qué pasa si cambio los campos de tiempo con el temporizador en marcha?",
        answer:
          "Los campos de duración y los preajustes están desactivados mientras el temporizador corre o está en pausa, así que la cuenta atrás activa no puede cambiar bajo ti. Pulsa Reset para detenerlo y desbloquear los campos — luego el temporizador carga la duración que haya en ellos.",
      },
      {
        question: "¿Cuánto puede correr el temporizador?",
        answer:
          "Hasta 99 horas, 59 minutos y 59 segundos. Puedes escribir un número grande en el campo de minutos — por ejemplo 90 minutos — y se acepta y cuenta correctamente siempre que el total se mantenga dentro de ese límite.",
      },
    ],
  },
};

export default tools;
