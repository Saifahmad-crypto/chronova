/**
 * Translated names and summaries for the 92 tools (pilot locales: hi, es).
 * English falls back to the canonical entries in ../data/tools.ts.
 * Keyed by tool slug; a missing slug simply keeps the English copy.
 */
import type { Locale } from "./config";

export type ToolI18n = { name: string; summary: string };
export type ToolLocaleMap = Partial<Record<Locale, ToolI18n>>;

export const toolStrings: Record<string, ToolLocaleMap> = {
  "world-clock": {
    hi: { name: "वर्ल्ड क्लॉक", summary: "दुनिया भर के शहरों का वर्तमान स्थानीय समय साथ-साथ, लाइव अपडेट के साथ देखें।" },
    es: { name: "Reloj mundial", summary: "Mira la hora local actual de ciudades de todo el mundo, en paralelo y en vivo." },
  },
  "timezone-converter": {
    hi: { name: "टाइमज़ोन कन्वर्टर", summary: "किसी एक IANA टाइमज़ोन से दूसरी में तारीख़ और समय बदलें — डेलाइट सेविंग अपने आप।" },
    es: { name: "Convertidor de zonas horarias", summary: "Convierte fecha y hora de una zona horaria IANA a otra, con horario de verano automático." },
  },
  "time-difference": {
    hi: { name: "समय अंतर कैलकुलेटर", summary: "किसी भी तारीख़ पर दो शहरों या टाइमज़ोन के बीच कितने घंटे-मिनट हैं, जानें।" },
    es: { name: "Calculadora de diferencia horaria", summary: "Calcula cuántas horas y minutos separan dos ciudades o zonas horarias en cualquier fecha." },
  },
  "meeting-planner": {
    hi: { name: "मीटिंग प्लानर", summary: "कई शहरों के कार्य-समय की तुलना करें और सबके लिए उपयुक्त समय चुनें।" },
    es: { name: "Planificador de reuniones", summary: "Compara el horario laboral de varias ciudades y encuentra las horas que le sirven a todos." },
  },
  "days-between-dates": {
    hi: { name: "दिनों का अंतर", summary: "दो तारीख़ों के बीच के ठीक दिन, हफ़्ते और कैलेंडर महीने गिनें।" },
    es: { name: "Días entre fechas", summary: "Cuenta los días, semanas y meses exactos entre dos fechas." },
  },
  "age-calculator": {
    hi: { name: "आयु कैलकुलेटर", summary: "साल-महीने-दिन में सटीक उम्र, साथ ही अगले जन्मदिन तक की उलटी गिनती।" },
    es: { name: "Calculadora de edad", summary: "Edad exacta en años, meses y días, más la cuenta atrás para el próximo cumpleaños." },
  },
  "date-calculator": {
    hi: { name: "डेट कैलकुलेटर", summary: "किसी तारीख़ से दिन, हफ़्ते, महीने और साल जोड़ें या घटाएँ — महीने के अंत का ध्यान।" },
    es: { name: "Calculadora de fechas", summary: "Suma o resta días, semanas, meses y años a cualquier fecha, con fin de mes controlado." },
  },
  "business-days-calculator": {
    hi: { name: "बिज़नेस डेज़ कैलकुलेटर", summary: "दो तारीख़ों के बीच कार्यदिवस गिनें — वीकेंड और छुट्टियाँ छोड़कर।" },
    es: { name: "Calculadora de días hábiles", summary: "Cuenta los días laborables entre dos fechas, excluyendo fines de semana y festivos opcionales." },
  },
  "stopwatch": {
    hi: { name: "ऑनलाइन स्टॉपवॉच", summary: "स्टार्ट, पॉज़, रीसेट और लैप रिकॉर्डिंग वाली सटीक ब्राउज़र स्टॉपवॉच।" },
    es: { name: "Cronómetro en línea", summary: "Cronómetro preciso con inicio, pausa, reinicio y registro de vueltas." },
  },
  "timer": {
    hi: { name: "ऑनलाइन टाइमर", summary: "काउंटडाउन सेट करें, चलाएँ, रोकें और समय पूरा होने पर अलर्ट पाएँ।" },
    es: { name: "Temporizador en línea", summary: "Define una cuenta atrás, inicia, pausa, reanuda y reinicia con aviso al terminar." },
  },
  "countdown": {
    hi: { name: "काउंटडाउन टाइमर", summary: "किसी भी भविष्य की तारीख़ और समय तक दिन, घंटे, मिनट और सेकंड गिनें।" },
    es: { name: "Cuenta atrás", summary: "Cuenta días, horas, minutos y segundos hasta cualquier fecha futura." },
  },
  "monthly-calendar": {
    hi: { name: "मासिक कैलेंडर", summary: "सप्ताह नेविगेशन, आज हाइलाइट और तारीख़ विवरण वाला इंटरैक्टिव महीना कैलेंडर।" },
    es: { name: "Calendario mensual", summary: "Calendario interactivo con navegación semanal, resaltado de hoy y detalles de fecha." },
  },
  "week-number": {
    hi: { name: "वीक नंबर कैलकुलेटर", summary: "किसी तारीख़ का ISO-8601 वीक नंबर और वीक ईयर, सोमवार–रविवार रेंज के साथ।" },
    es: { name: "Calculadora de número de semana", summary: "Semana ISO-8601 y año de semana de cualquier fecha, con su rango lunes–domingo." },
  },
  "leap-year": {
    hi: { name: "लीप ईयर कैलकुलेटर", summary: "कोई भी साल लीप ईयर है या नहीं, ग्रेगोरियन नियम के साथ जाँचें।" },
    es: { name: "Calculadora de año bisiesto", summary: "Comprueba si un año es bisiesto con la regla gregoriana explicada paso a paso." },
  },
  "unix-timestamp-converter": {
    hi: { name: "यूनिक्स टाइमस्टैम्प कन्वर्टर", summary: "यूनिक्स टाइमस्टैम्प को पठनीय तारीख़ में और वापस सेकंड/मिलीसेकंड में बदलें।" },
    es: { name: "Convertidor de marcas Unix", summary: "Convierte marcas de tiempo Unix a fechas legibles y de vuelta a segundos o milisegundos." },
  },
  "utc-converter": {
    hi: { name: "UTC कन्वर्टर", summary: "स्थानीय समय और UTC के बीच बदलें, टाइमज़ोन अपने आप पता होता है।" },
    es: { name: "Convertidor UTC", summary: "Convierte entre hora local y UTC con detección automática de zona horaria." },
  },
  "utc-offset-finder": {
    hi: { name: "UTC ऑफ़सेट फ़ाइंडर", summary: "किसी IANA टाइमज़ोन का किसी तारीख़ पर UTC ऑफ़सेट जानें, DST संक्रमण सहित।" },
    es: { name: "Buscador de desfase UTC", summary: "Desfase UTC de cualquier zona horaria IANA en una fecha, incluidos los cambios de horario." },
  },
  "timezone-search": {
    hi: { name: "टाइमज़ोन सर्च", summary: "शहरों और ऑफ़सेट लेबल के साथ पूरी IANA टाइमज़ोन सूची ब्राउज़ करें।" },
    es: { name: "Búsqueda de zonas horarias", summary: "Explora y busca la lista completa de zonas IANA con ciudades y desfases." },
  },
  "day-night-clock": {
    hi: { name: "डे एंड नाइट क्लॉक", summary: "दुनिया के चुने शहरों का स्थानीय समय और दिन/रात स्थिति।" },
    es: { name: "Reloj día y noche", summary: "Horas locales y estado de día/noche de ciudades seleccionadas." },
  },
  "dst-checker": {
    hi: { name: "DST चेकर", summary: "चुने टाइमज़ोन और तारीख़ के लिए डेलाइट सेविंग नियम व संक्रमण देखें।" },
    es: { name: "Comprobador de horario de verano", summary: "Reglas y cambios de horario de verano de una zona y fecha seleccionadas." },
  },
  "add-days": {
    hi: { name: "दिन जोड़ें", summary: "किसी तारीख़ में चुने हुए दिन जोड़ें — महीने के अंत और लीप ईयर का ध्यान।" },
    es: { name: "Sumar días a una fecha", summary: "Añade una cantidad de días a una fecha con control de fin de mes y años bisiestos." },
  },
  "subtract-days": {
    hi: { name: "दिन घटाएँ", summary: "किसी तारीख़ से चुने हुए दिन घटाएँ — महीने के अंत का ध्यान।" },
    es: { name: "Restar días de una fecha", summary: "Resta una cantidad de días de una fecha con control de fin de mes." },
  },
  "date-difference": {
    hi: { name: "तारीख़ अंतर", summary: "दो तारीख़ों के बीच साल, महीने, हफ़्ते और दिनों में विस्तृत अंतर।" },
    es: { name: "Diferencia de fechas", summary: "Diferencia detallada entre dos fechas en años, meses, semanas y días." },
  },
  "day-of-week": {
    hi: { name: "वार खोजें", summary: "किसी भी तारीख़ का सप्ताह का दिन जानें — अतीत और भविष्य दोनों।" },
    es: { name: "Día de la semana", summary: "Día de la semana de cualquier fecha, en el pasado y en el futuro." },
  },
  "year-progress": {
    hi: { name: "साल प्रोग्रेस", summary: "चुने साल के बीते और बाकी दिन, लीप ईयर सहित।" },
    es: { name: "Progreso del año", summary: "Días transcurridos y restantes de un año, con control de años bisiestos." },
  },
  "yearly-calendar": {
    hi: { name: "वार्षिक कैलेंडर", summary: "साल के 12 महीने, वीक नंबर और छुट्टियों के निशान के साथ पूरा साल।" },
    es: { name: "Calendario anual", summary: "Un año completo con los 12 meses, números de semana y festivos marcados." },
  },
  "calendar-generator": {
    hi: { name: "कैलेंडर जनरेटर", summary: "प्रिंट करने योग्य कैलेंडर बनाएँ — सप्ताह की शुरुआत, महीना और साल बदलें।" },
    es: { name: "Generador de calendarios", summary: "Genera calendarios imprimibles con inicio de semana, mes y año configurables." },
  },
  "holiday-finder": {
    hi: { name: "हॉलिडे फ़ाइंडर", summary: "देश और साल के हिसाब से सार्वजनिक छुट्टियाँ खोजें (Nager.Date API)।" },
    es: { name: "Buscador de festivos", summary: "Busca festivos públicos por país y año con la API Nager.Date." },
  },
  "long-weekend-finder": {
    hi: { name: "लॉन्ग वीकेंड फ़ाइंडर", summary: "छुट्टियों और कार्य-सप्ताह के आधार पर संभावित लंबे वीकेंड पहचानें।" },
    es: { name: "Buscador de puentes", summary: "Identifica posibles puentes festivos según festivos y semana laboral configurable." },
  },
  "printable-calendar": {
    hi: { name: "प्रिंटेबल कैलेंडर", summary: "साफ़, प्रिंट-फ़्रेंडली कैलेंडर — सप्ताह शुरुआत, महीना और साल चुनें।" },
    es: { name: "Calendario imprimible", summary: "Crea un calendario limpio listo para imprimir con inicio de semana y mes/año." },
  },
  "timestamp-to-date": {
    hi: { name: "टाइमस्टैम्प से तारीख़", summary: "यूनिक्स टाइमस्टैम्प को टाइमज़ोन सहित पठनीय तारीख़ में बदलें।" },
    es: { name: "De marca de tiempo a fecha", summary: "Convierte marcas Unix en fechas legibles con soporte de zona horaria." },
  },
  "date-to-timestamp": {
    hi: { name: "तारीख़ से टाइमस्टैम्प", summary: "तारीख़ को टाइमज़ोन चुनकर यूनिक्स टाइमस्टैम्प में बदलें।" },
    es: { name: "De fecha a marca de tiempo", summary: "Convierte fechas en marcas Unix con selección de zona horaria." },
  },
  "iso-8601-converter": {
    hi: { name: "ISO 8601 कन्वर्टर", summary: "तारीख़ों को ISO 8601 मानक फ़ॉर्मेट में बदलें और फ़ॉर्मेट करें।" },
    es: { name: "Convertidor ISO 8601", summary: "Convierte y formatea fechas al estándar ISO 8601." },
  },
  "milliseconds-converter": {
    hi: { name: "मिलीसेकंड कन्वर्टर", summary: "मिलीसेकंड को सेकंड, मिनट, घंटे व अन्य इकाइयों में बदलें।" },
    es: { name: "Convertidor de milisegundos", summary: "Convierte milisegundos a segundos, minutos, horas y otras unidades." },
  },
  "discord-timestamp-generator": {
    hi: { name: "डिस्कॉर्ड टाइमस्टैम्प जनरेटर", summary: "चुनी तारीख़-समय के लिए डिस्कॉर्ड टाइमस्टैम्प मार्कअप बनाएँ।" },
    es: { name: "Generador de marcas Discord", summary: "Genera marcas de tiempo compatibles con Discord para fechas y horas." },
  },
  "event-countdown": {
    hi: { name: "इवेंट काउंटडाउन", summary: "ज़रूरी इवेंट के लिए काउंटडाउन बनाएँ, localStorage में सेव।" },
    es: { name: "Cuenta atrás de eventos", summary: "Crea cuentas atrás para eventos importantes, guardadas en localStorage." },
  },
  "birthday-countdown": {
    hi: { name: "बर्थडे काउंटडाउन", summary: "जन्मदिन तक बचा समय जानें, localStorage में सेव।" },
    es: { name: "Cuenta atrás de cumpleaños", summary: "Tiempo restante hasta un cumpleaños, guardado en localStorage." },
  },
  "anniversary-countdown": {
    hi: { name: "एनिवर्सरी काउंटडाउन", summary: "आने वाली सालगिरहें ट्रैक करें, localStorage में सेव।" },
    es: { name: "Cuenta atrás de aniversarios", summary: "Haz seguimiento de próximos aniversarios con persistencia en localStorage." },
  },
  "time-duration-calculator": {
    hi: { name: "समय अवधि कैलकुलेटर", summary: "दो समयों या दिनांक-समयों के बीच का बीता हुआ समय निकालें।" },
    es: { name: "Calculadora de duración", summary: "Tiempo transcurrido entre dos horas o dos fechas y horas." },
  },
  "time-unit-converter": {
    hi: { name: "समय इकाई कन्वर्टर", summary: "सेकंड, मिनट, घंटे, दिन और हफ़्ते के बीच बदलें।" },
    es: { name: "Convertidor de unidades de tiempo", summary: "Convierte segundos, minutos, horas, días y semanas." },
  },
  "date-reminder": {
    hi: { name: "डेट रिमाइंडर", summary: "स्थानीय तारीख़-आधारित रिमाइंडर बनाएँ और प्रबंधित करें, localStorage में।" },
    es: { name: "Recordatorios de fechas", summary: "Crea y gestiona recordatorios locales por fecha, guardados en localStorage." },
  },
  "world-time-comparison": {
    hi: { name: "वर्ल्ड टाइम तुलना", summary: "चुने शहरों के वर्तमान समय की तुलना करें।" },
    es: { name: "Comparación de hora mundial", summary: "Compara la hora actual de ciudades seleccionadas." },
  },
  "working-hours-calculator": {
    hi: { name: "वर्किंग आवर्स कैलकुलेटर", summary: "कॉन्फ़िगर करने योग्य शेड्यूल से कार्य-घंटों की अवधि निकालें।" },
    es: { name: "Calculadora de horas de trabajo", summary: "Calcula duraciones de jornada con horarios configurables." },
  },
  "meeting-time-converter": {
    hi: { name: "मीटिंग टाइम कन्वर्टर", summary: "मीटिंग का समय कई टाइमज़ोन में बदलकर देखें।" },
    es: { name: "Convertidor de hora de reunión", summary: "Convierte la hora de una reunión a varias zonas horarias." },
  },
  "shareable-event-time": {
    hi: { name: "शेयरेबल इवेंट टाइम", summary: "टाइमज़ोन-सचेत तारीख़-समय के साथ शेयर करने योग्य इवेंट विवरण।" },
    es: { name: "Hora de evento para compartir", summary: "Detalles de evento compartibles con fecha y hora según la zona horaria." },
  },
  "time-until": {
    hi: { name: "टाइम अंटिल", summary: "चुनी तारीख़ और समय तक बचे समय की गणना करें।" },
    es: { name: "Tiempo hasta", summary: "Calcula el tiempo restante hasta una fecha y hora elegidas." },
  },
  "time-since": {
    hi: { name: "टाइम सिंस", summary: "चुनी तारीख़ और समय से अब तक का समय निकालें।" },
    es: { name: "Tiempo desde", summary: "Calcula el tiempo transcurrido desde una fecha y hora elegidas." },
  },
  "yearly-progress": {
    hi: { name: "ईयरली प्रोग्रेस", summary: "दिन और प्रतिशत में साल की प्रोग्रेस, लीप ईयर सहित।" },
    es: { name: "Progreso anual", summary: "Progreso del año en días y porcentaje, con años bisiestos controlados." },
  },
  "calendar-week-converter": {
    hi: { name: "कैलेंडर वीक कन्वर्टर", summary: "तारीख़ों और ISO वीक/ईयर नोटेशन के बीच बदलें।" },
    es: { name: "Convertidor de semana de calendario", summary: "Convierte entre fechas y notación ISO de semana/año." },
  },
  "time-format-converter": {
    hi: { name: "टाइम फ़ॉर्मेट कन्वर्टर", summary: "12-घंटे और 24-घंटे फ़ॉर्मेट के बीच बदलें।" },
    es: { name: "Convertidor de formato horario", summary: "Convierte entre formatos de 12 y 24 horas." },
  },
  "pomodoro-timer": {
    hi: { name: "पोमोडोरो टाइमर", summary: "25 मिनट के फ़ोकस स्प्रिंट, छोटी-लंबी ब्रेक, साइकल ट्रैकिंग और अलर्ट के साथ।" },
    es: { name: "Temporizador Pomodoro", summary: "Enfócate en sprints de 25 minutos con pausas, ciclos y alarma al terminar." },
  },
  "sleep-calculator": {
    hi: { name: "स्लीप कैलकुलेटर", summary: "90-मिनट की नींद चक्र के आधार पर सोने या जागने का समय जानें।" },
    es: { name: "Calculadora de sueño", summary: "Encuentra horas de dormir o despertar según ciclos de sueño de 90 minutos." },
  },
  "timesheet-calculator": {
    hi: { name: "वीकली टाइमशीट", summary: "हफ़्ते के घंटे जोड़ें, ब्रेक घटाएँ और घंटे की दर से वेतन का अनुमान।" },
    es: { name: "Hoja de horas semanal", summary: "Suma tus horas de la semana, resta pausas y estima el pago por tarifa horaria." },
  },
  "time-card-calculator": {
    hi: { name: "टाइम कार्ड कैलकुलेटर", summary: "एक शिफ़्ट के घंटे और वेतन — बिना-वेतन ब्रेक और ओवरटाइम सहित।" },
    es: { name: "Calculadora de tarjeta de horas", summary: "Horas y pago de un turno, con pausas sin pagar y horas extra opcionales." },
  },
  "pregnancy-due-date-calculator": {
    hi: { name: "ड्यू डेट कैलकुलेटर", summary: "अंतिम मासिक धर्म और चक्र से अनुमानित ड्यू डेट, गर्भावस्था सप्ताह सहित।" },
    es: { name: "Calculadora de fecha de parto", summary: "Fecha estimada de parto desde la última regla y duración del ciclo, con semanas de gestación." },
  },
  "cron-expression-explainer": {
    hi: { name: "क्रॉन एक्सप्रेशन एक्सप्लेनर", summary: "5-फ़ील्ड क्रॉन को सरल भाषा में समझें और अगले 5 रन देखें।" },
    es: { name: "Expresiones cron explicadas", summary: "Traduce un cron de 5 campos a lenguaje claro y muestra las próximas 5 ejecuciones." },
  },
  "date-duration-calculator": {
    hi: { name: "डेट ड्यूरेशन कैलकुलेटर", summary: "दो तारीख़ों के बीच सटीक अवधि — साल-महीने-दिन, घंटे, हफ़्ते और कार्यदिवस।" },
    es: { name: "Calculadora de duración de fechas", summary: "Duración exacta entre dos fechas en años, meses y días, más horas, semanas y días hábiles." },
  },
  "meeting-cost-calculator": {
    hi: { name: "मीटिंग कॉस्ट कैलकुलेटर", summary: "लोगों की संख्या, अवधि और दर से मीटिंग की लागत जानें।" },
    es: { name: "Calculadora de coste de reuniones", summary: "Coste de una reunión en horas-persona y dinero según asistentes, duración y tarifa." },
  },
  "caffeine-half-life-calculator": {
    hi: { name: "कैफ़ीन हाफ़-लाइफ़ कैलकुलेटर", summary: "आधे-जीवन के आधार पर शरीर में बची कैफ़ीन का अनुमान लगाएँ।" },
    es: { name: "Calculadora de vida media de cafeína", summary: "Estima la cafeína restante en tu cuerpo según una vida media configurable." },
  },
  "age-difference-calculator": {
    hi: { name: "आयु अंतर कैलकुलेटर", summary: "दो जन्म तारीख़ों का अंतर — साल-महीने-दिन, कुल दिन और घंटे।" },
    es: { name: "Calculadora de diferencia de edad", summary: "Compara dos fechas de nacimiento: diferencia exacta, días y horas totales." },
  },
  "shift-planner": {
    hi: { name: "शिफ़्ट प्लानर", summary: "साप्ताहिक शिफ़्ट रोटेशन — सुबह, शाम, रात और ऑफ़, दोहराव पैटर्न के साथ।" },
    es: { name: "Planificador de turnos", summary: "Planifica rotaciones semanales de turnos — mañana, tarde, noche y libre, con patrones." },
  },
  "fasting-tracker": {
    hi: { name: "फ़ास्टिंग ट्रैकर", summary: "16:8, 18:6, 20:4, OMAD या कस्टम फ़ास्टिंग विंडो — लाइव टाइमर और साप्ताहिक सारांश।" },
    es: { name: "Control de ayuno", summary: "Sigue ventanas de ayuno 16:8, 18:6, 20:4, OMAD o personalizadas con temporizador y resumen." },
  },
  "interval-timer": {
    hi: { name: "इंटरवल टाइमर (HIIT)", summary: "HIIT, Tabata, EMOM सेशन — राउंड ट्रैकिंग, बीप और प्रीसेट के साथ।" },
    es: { name: "Temporizador de intervalos (HIIT)", summary: "Sesiones de trabajo/descanso: HIIT, Tabata, EMOM con rondas, pitidos y presets." },
  },
  "sunrise-sunset-calculator": {
    hi: { name: "सनराइज़-सनसेट कैलकुलेटर", summary: "किसी शहर और तारीख़ पर सूर्योदय, सूर्यास्त, दिन की लंबाई और ट्वाइलाइट।" },
    es: { name: "Calculadora de amanecer y atardecer", summary: "Amanecer, atardecer y duración del día para cualquier ciudad y fecha, con crepúsculo." },
  },
  "retirement-calculator": {
    hi: { name: "रिटायरमेंट डेट कैलकुलेटर", summary: "लक्षित रिटायरमेंट आयु की ठीक तारीख़, उलटी गिनती के साथ।" },
    es: { name: "Calculadora de fecha de jubilación", summary: "Fecha exacta en que alcanzas tu edad de jubilación, con cuenta atrás." },
  },
  "payment-due-date-calculator": {
    hi: { name: "पेमेंट ड्यू डेट कैलकुलेटर", summary: "Net 15/30/60 शर्तों से इनवॉइस ड्यू डेट, वीकेंड और छुट्टी रोलिंग सहित।" },
    es: { name: "Calculadora de vencimiento de pagos", summary: "Vencimientos de factura por condiciones Net 15/30/60 con ajuste de fines de semana y festivos." },
  },
  "random-date-generator": {
    hi: { name: "रैंडम डेट जनरेटर", summary: "किसी भी रेंज से यादृच्छिक तारीख़-समय — टेस्ट, ड्रॉ और सिमुलेशन के लिए।" },
    es: { name: "Generador de fechas aleatorias", summary: "Elige fecha y hora al azar en cualquier rango — ideal para pruebas y sorteos." },
  },
  "work-hours-converter": {
    hi: { name: "वर्क आवर्स कन्वर्टर", summary: "साप्ताहिक कार्य-घंटों को दैनिक, मासिक और वार्षिक में बदलें, FTE और वेतन सहित।" },
    es: { name: "Convertidor de horas de trabajo", summary: "Convierte horas semanales a equivalentes diarios, mensuales y anuales, con FTE y sueldo." },
  },
  "bell-schedule-generator": {
    hi: { name: "बेल शेड्यूल जनरेटर", summary: "स्कूल/कॉलेज बेल शेड्यूल — पीरियड, ब्रेक और लंच, प्रिंट टाइमटेबल सहित।" },
    es: { name: "Generador de horario de campanas", summary: "Horario escolar con periodos, descansos y almuerzo, más un horario imprimible." },
  },
  "recurring-date-calculator": {
    hi: { name: "रिकरिंग डेट कैलकुलेटर", summary: "किसी महीने का 1वाँ/2रा/3रा/4रा या अंतिम वार खोजें, रेंज में सभी अवसर।" },
    es: { name: "Calculadora de fechas recurrentes", summary: "Encuentra el primer, segundo, tercer, cuarto o último día laborable de un mes y sus repeticiones." },
  },
  "daily-planner": {
    hi: { name: "डेली प्लानर", summary: "दिन को टाइम ब्लॉक में बाँटें — जोड़ें, बदलें, ओवरलैप जाँचें।" },
    es: { name: "Planificador diario", summary: "Organiza tu día en bloques horarios: añade, edita y detecta solapamientos." },
  },
  "decimal-hours-converter": {
    hi: { name: "डेसिमल आवर्स कन्वर्टर", summary: "डेसिमल घंटों को H:MM में बदलें, एंट्री जोड़ें और वेतन का अनुमान।" },
    es: { name: "Convertidor de horas decimales", summary: "Convierte horas decimales a H:MM y viceversa, suma fichajes y estima el pago." },
  },
  "alarm-clock": {
    hi: { name: "अलार्म क्लॉक", summary: "घड़ी का समय सेट करें — बजने पर ध्वनि और ब्राउज़र नोटिफ़िकेशन मिलेगा।" },
    es: { name: "Despertador", summary: "Programa una hora y recibe sonido y notificación del navegador al sonar." },
  },
  "ics-event-generator": {
    hi: { name: "ICS इवेंट जनरेटर", summary: "कैलेंडर इवेंट बनाएँ (एक बार या दोहराव) और .ics फ़ाइल डाउनलोड करें।" },
    es: { name: "Generador de eventos ICS", summary: "Crea un evento de calendario (único o recurrente) y descarga el archivo .ics." },
  },
  "moon-phase-calculator": {
    hi: { name: "मून फ़ेज़ कैलकुलेटर", summary: "किसी तारीख़ का चंद्र चरण, प्रकाशमानता और अगली पूर्णिमा/अमावस्या के दिन।" },
    es: { name: "Calculadora de fases lunares", summary: "Fase lunar, iluminación y días hasta la próxima luna llena o nueva." },
  },
  "expiry-date-calculator": {
    hi: { name: "एक्सपायरी डेट कैलकुलेटर", summary: "वारंटी, लीज़ या सदस्यता की समाप्ति तारीख़ — बचे दिन और प्रोग्रेस सहित।" },
    es: { name: "Calculadora de fecha de caducidad", summary: "Fin de garantía, alquiler o suscripción desde una fecha inicial, con días restantes." },
  },
  "flight-time-calculator": {
    hi: { name: "फ़्लाइट टाइम कैलकुलेटर", summary: "प्रस्थान समय + उड़ान अवधि = गंतव्य टाइमज़ोन में पहुँचने का समय।" },
    es: { name: "Calculadora de duración de vuelo", summary: "Hora de salida más duración del vuelo da la llegada en la zona horaria de destino." },
  },
  "time-calculator": {
    hi: { name: "टाइम कैलकुलेटर", summary: "समय जोड़ें, घटाएँ और अंतर निकालें — 2:30 PM + 45 मिनट या 9:00–17:30 घंटे में।" },
    es: { name: "Calculadora de horas", summary: "Suma, resta y diferencia horas del día: 14:30 + 45 min, o de 9:00 a 17:30 en horas." },
  },
  "habit-streak-counter": {
    hi: { name: "हैबिट स्ट्रीक काउंटर", summary: "रोज़ाना हैबिट टिक करें और अपनी मौजूदा व सर्वश्रेष्ठ स्ट्रीक देखें।" },
    es: { name: "Contador de rachas", summary: "Registra tus hábitos diarios y observa crecer tu racha actual y máxima." },
  },
  "season-calculator": {
    hi: { name: "सीज़न व सॉल्स्टिस कैलकुलेटर", summary: "किसी तारीख़ का मौसम (दोनों गोलार्ध), वर्ष के विषुवत् व सॉल्स्टिस तिथियाँ।" },
    es: { name: "Calculadora de estaciones y solsticios", summary: "Estación de cualquier fecha en ambos hemisferios, con equinoccios y solsticios del año." },
  },
  "pto-calculator": {
    hi: { name: "PTO कैलकुलेटर", summary: "अर्जित अवकाश, उपलब्ध बैलेंस और वीकेंड-छोड़कर छुट्टी योजना।" },
    es: { name: "Calculadora de PTO", summary: "Vacaciones acumuladas, saldo disponible y un plan de días libres saltando fines de semana." },
  },
  "weekly-planner": {
    hi: { name: "वीकली प्लानर", summary: "पूरे हफ़्ते के सातों दिन टाइम ब्लॉक — दैनिक योग और ओवरलैप जाँच के साथ।" },
    es: { name: "Planificador semanal", summary: "Bloques horarios en los siete días de la semana, con totales diarios y control de solapes." },
  },
  "hijri-date-converter": {
    hi: { name: "हिजरी तारीख़ कन्वर्टर", summary: "ग्रेगोरियन और हिजरी (इस्लामी) तारीख़ों को दोनों दिशाओं में बदलें, चाँद दिखने के अंतर की स्पष्ट जानकारी के साथ।" },
    es: { name: "Convertidor de fechas hijri", summary: "Convierte fechas gregorianas a fechas hijri (islámicas) y viceversa, con una nota clara sobre las diferencias de avistamiento lunar." },
  },
  "golden-hour-calculator": {
    hi: { name: "गोल्डन आवर कैलकुलेटर", summary: "किसी भी शहर और तारीख़ के लिए सूर्योदय, सूर्यास्त, गोल्डन आवर और ब्लू आवर का समय — फ़ोटोग्राफ़ी के लिए उपयुक्त।" },
    es: { name: "Calculadora de hora dorada", summary: "Encuentra el amanecer, el atardecer y las franjas de hora dorada y hora azul para cualquier ciudad y fecha, ideal para fotografía." },
  },
  "period-calculator": {
    hi: { name: "पीरियड कैलकुलेटर", summary: "अपनी पिछली पीरियड तारीख़ और साइकल लंबाई से अगली पीरियड, ओव्यूलेशन और फ़र्टाइल विंडो का अनुमान लगाएँ।" },
    es: { name: "Calculadora de período", summary: "Predice tu próximo período, la ovulación y la ventana fértil a partir de tu última regla y la duración de tu ciclo." },
  },
  "overtime-pay-calculator": {
    hi: { name: "ओवरटाइम वेतन कैलकुलेटर", summary: "प्रति घंटा दर, काम किए घंटे और ओवरटाइम गुणक से नियमित वेतन, ओवरटाइम वेतन और कुल कमाई निकालें।" },
    es: { name: "Calculadora de pago de horas extra", summary: "Calcula el pago regular, el pago de horas extra y las ganancias totales según la tarifa por hora, las horas trabajadas y el multiplicador." },
  },
  "pay-period-calculator": {
    hi: { name: "पे पीरियड कैलकुलेटर", summary: "साप्ताहिक, द्वि-साप्ताहिक, अर्ध-मासिक और मासिक वेतन कार्यक्रम के लिए आगामी वेतन-दिवसों की सूची बनाएँ।" },
    es: { name: "Calculadora de períodos de pago", summary: "Genera los próximos días de pago para calendarios semanales, quincenales, bisemanales y mensuales." },
  },
  "cron-expression-generator": {
    hi: { name: "क्रॉन एक्सप्रेशन जनरेटर", summary: "पाँच-फ़ील्ड क्रॉन एक्सप्रेशन आसानी से बनाएँ और अपने स्थानीय समय क्षेत्र में अगली रन का समय देखें।" },
    es: { name: "Generador de expresiones cron", summary: "Crea una expresión cron de cinco campos de forma visual y previsualiza las próximas ejecuciones en tu zona horaria local." },
  },
  "multi-timer": {
    hi: { name: "मल्टीपल टाइमर", summary: "कई नामित काउंटडाउन टाइमर एक साथ चलाएँ — हर एक को अलग से रोकें, फिर शुरू करें या रीसेट करें।" },
    es: { name: "Temporizadores múltiples", summary: "Ejecuta varios temporizadores con nombre a la vez: pausa, reanuda o reinicia cada uno por separado, incluso entre pestañas." },
  },
  "breathing-timer": {
    hi: { name: "ब्रीदिंग टाइमर", summary: "बॉक्स, 4-7-8 और शांत ब्रीदिंग पैटर्न को विज़ुअल पेसर और साइकल काउंटर के साथ करें।" },
    es: { name: "Temporizador de respiración", summary: "Sigue patrones guiados de respiración en caja, 4-7-8 y relajante con un guía visual y un contador de ciclos." },
  },
  "batch-timestamp-converter": {
    hi: { name: "बैच टाइमस्टैम्प कन्वर्टर", summary: "यूनिक्स टाइमस्टैम्प की पूरी सूची को एक बार में पढ़ने योग्य UTC तारीख़ों (और वापस) में बदलें।" },
    es: { name: "Convertidor de timestamps por lotes", summary: "Convierte una lista entera de timestamps Unix a fechas UTC legibles (y viceversa) de una sola vez." },
  },
  "julian-date-converter": {
    hi: { name: "जूलियन तारीख़ कन्वर्टर", summary: "कैलेंडर तारीख़ों को जूलियन डे नंबर और खगोलीय जूलियन तारीख़ में बदलें — और वापस UTC में।" },
    es: { name: "Convertidor de fechas julianas", summary: "Convierte fechas del calendario a número de día juliano y fecha juliana astronómica, y de vuelta a UTC." },
  },
};

/** Translated tool copy for a locale, or undefined to keep English. */
export function localizedTool(locale: Locale, slug: string): ToolI18n | undefined {
  return toolStrings[slug]?.[locale];
}
