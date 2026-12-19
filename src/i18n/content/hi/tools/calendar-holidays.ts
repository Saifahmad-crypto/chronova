import type { ToolContent } from "../../../content";

/** Hindi body copy for the Calendar Holidays category. */
const tools: Record<string, ToolContent> = {
  "monthly-calendar": {
    seoTitle: "मासिक कैलेंडर — महीने का कैलेंडर",
    seoDescription:
      "देखें पूरे महीने का कैलेंडर, तारीखें और त्योहार। कैलेंडर नेविगेट करें और विशिष्ट तारीख़ देखें।",
    intro:
      "देखें पूरे महीने का कैलेंडर। नेविगेट करें między विभिन्न महीनों और देखें त्योहार और महत्वपूर्ण तारीख़।",
    howTo: [
      "महीना चुनें।",
      "वर्ष चुनें।",
      "त्योहार और महत्वपूर्ण तारीखें देखें।",
    ],
    faqs: [],
    ui: {
      blockName: "मासिक कैलेंडर",
      month: "महीना",
      year: "वर्ष",
      prev: "पिछला",
      next: "आगे",
      calculate: "देखें",
      clear: "रीसेट करें",
      result: "परिणाम",
    },
  },
  "week-number": {
    seoTitle: "सप्ताह संख्या — सप्ताह नंबर ज्ञात करें",
    seoDescription:
      "ज्ञात करें कि किसी भी तारीख़ किस सप्ताह संख्या में आती है।",
    intro:
      "ज्ञात करें कि किसी भी तारीख़ किस सप्ताह संख्या में आती है और वर्ष के भीतर उसकी स्थिति।",
    howTo: [
      "तारीख़ डालें।",
      "सप्ताह नंबर देखें।",
      "वर्ष के भीतर स्थिति देखें।",
    ],
    faqs: [],
    ui: {
      blockName: "सप्ताह संख्या",
      date: "तारीख़",
      week: "सप्ताह",
      year: "वर्ष",
      calculate: "ज्ञात करें",
      clear: "रीसेट करें",
      result: "परिणाम",
    },
  },
  "yearly-calendar": {
    seoTitle: "वार्षिक कैलेंडर — साल का कैलेंडर",
    seoDescription:
      "देखें पूरे साल का कैलेंडर, महीने और त्योहार। साल नेविगेट करें और विशिष्ट महीने देखें।",
    intro:
      "देखें पूरे साल का कैलेंडर। नेविगेट करें between विभिन्न महीनों और देखें त्योहार और महत्वपूर्ण तारीख़।",
    howTo: [
      "वर्ष चुनें।",
      "महीने देखें।",
      "त्योहार और महत्वपूर्ण तारीखें देखें।",
    ],
    faqs: [],
    ui: {
      blockName: "वार्षिक कैलेंडर",
      year: "वर्ष",
      prev: "पिछला",
      next: "आगे",
      calculate: "देखें",
      clear: "रीसेट करें",
      result: "परिणाम",
    },
  },
  "calendar-generator": {
    seoTitle: "कैलेंडर जनरेटर — कस्टम कैलेंडर बनाएँ",
    seoDescription:
      "कस्टम कैलेंडर बनाएँ विशिष्ट महीने और वर्ष के लिए।",
    intro:
      "कस्टम कैलेंडर बनाएँ विशिष्ट महीने और वर्ष के लिए। आरंभ तिथि और समाप्ति तिथि डालें।",
    howTo: [
      "महीना चुनें।",
      "वर्ष डालें।",
      "कस्टम कैलेंडर जनरेट करें।",
    ],
    faqs: [],
    ui: {
      blockName: "कैलेंडर जनरेटर",
      month: "महीना",
      year: "वर्ष",
      generate: "जनरेट करें",
      clear: "रीसेट करें",
      result: "परिणाम",
    },
  },
  "holiday-finder": {
    seoTitle: "त्योहार finder — त्योहार ढूँढें",
    seoDescription:
      "त्योहार और महत्वपूर्ण तारीखें खोजें द्वारा महीना और वर्ष।",
    intro:
      "त्योहार और महत्वपूर्ण तारीखें खोजें द्वारा महीना और वर्ष। महीना और वर्ष डालें।",
    howTo: [
      "महीना डालें।",
      "वर्ष डालें।",
      "त्योहार देखें।",
    ],
    faqs: [],
    ui: {
      blockName: "त्योहार finder",
      month: "महीना",
      year: "वर्ष",
      find: "ढूँढें",
      clear: "रीसेट करें",
      result: "परिणाम",
    },
  },
  "long-weekend-finder": {
    seoTitle: "दीर्घ सप्ताह खोजक — लंबा सप्ताह ढूँढें",
    seoDescription:
      "Find long weekends (3-4 day weekends) by month and year.",
    intro:
      "Find long weekends (3-4 day weekends) by month and year। Planning vacations around long weekends।",
    howTo: [
      "महीना डालें।",
      "वर्ष डालें।",
      "दीर्घ सप्ताह देखें।",
    ],
    faqs: [],
    ui: {
      blockName: "दीर्घ सप्ताह खोजक",
      month: "महीना",
      year: "वर्ष",
      find: "ढूँढें",
      clear: "रीसेट करें",
      result: "परिणाम",
    },
  },
  "printable-calendar": {
    seoTitle: "प्रिंटेबल कैलेंडर — प्रिंट करने योग्य कैलेंडर",
    seoDescription:
      "बनाएँ और प्रिंट करें कस्टम प्रिंटेबल कैलेंडर।",
    intro:
      "बनाएँ और प्रिंट करें कस्टम प्रिंटेबल कैलेंडर। महीना, वर्ष और विकल्प चुनें।",
    howTo: [
      "महीना चुनें।",
      "वर्ष डालें।",
      "प्रिंट विकल्प चुनें।",
      "प्रिंट करें या डाउनलोड करें।",
    ],
    faqs: [],
    ui: {
      blockName: "प्रिंटेबल कैलेंडर",
      month: "महीना",
      year: "वर्ष",
      includeHolidays: "त्योहार शामिल करें",
      format: "प्रारूप",
      generate: "जनरेट करें",
      clear: "रीसेट करें",
      result: "परिणाम",
    },
  },
  "calendar-week-converter": {
    seoTitle: "कैलेंडर सप्ताह कन्वर्टर — सप्ताह कन्वर्ट करें",
    seoDescription:
      "Convert between calendar dates and week numbers।",
    intro:
      "Convert between calendar dates and week numbers। जानें सप्ताह संख्या और तारीख़ के बीच संबंध।",
    howTo: [
      "तारीख़ डालें या सप्ताह संख्या डालें।",
      "Convert करें between तारीख़ और सप्ताह।",
      "परिणाम देखें।",
    ],
    faqs: [],
    ui: {
      blockName: "कैलेंडर सप्ताह कन्वर्टर",
      date: "तारीख़",
      week: "सप्ताह",
      year: "वर्ष",
      convert: "कन्वर्ट करें",
      clear: "रीसेट करें",
      result: "परिणाम",
    },
  },
  "ics-event-generator": {
    seoTitle: "ICS event generator — ICS घटना जनरेटर",
    seoDescription:
      "Generate ICS files for calendar events।",
    intro:
      "Generate ICS files for calendar events। घटना विवरण डालें और ICS file download करें।",
    howTo: [
      "घटनाओं का नाम दें।",
      "तारीख़ और समय डालें।",
      "ICS file download करें।",
    ],
    faqs: [],
    ui: {
      blockName: "ICS event generator",
      eventName: "घटनाओं का नाम",
      startDate: "शुरुआत तारीख़",
      startTime: "शुरुआत समय",
      endDate: "समाप्ति तारीख़",
      endTime: "समाप्ति समय",
      generate: "जनरेट करें",
      clear: "रीसेट करें",
      result: "परिणाम",
      ics: "ICS",
    },
  },
  "moon-phase-calculator": {
    seoTitle: "चंद्रमा fase calculator — चंद्रमा fase ज्ञात करें",
    seoDescription:
      "ज्ञात करें चंद्रमा की fase किसी भी तारीख़ के लिए।",
    intro:
      "ज्ञात करें चंद्रमा की phase किसी भी तारीख़ के लिए। तारीख़ डालें और चंद्रमा की fase देखें।",
    howTo: [
      "तारीख़ डालें।",
      "चंद्रमा fase देखें।",
      "चंद्रमा चक्र की जानकारी देखें।",
    ],
    faqs: [],
    ui: {
      blockName: "चंद्रमा fase calculator",
      date: "तारीख़",
      calculate: "ज्ञानें",
      clear: "रीसेट करें",
      result: "परिणाम",
      phase: "fase",
      newMoon: "नई चंद्रमा",
      fullMoon: "पूर्ण चंद्रमा",
    },
  },
  "season-calculator": {
    seoTitle: "काल calculator — ऋतु ज्ञात करें",
    seoDescription:
      "ज्ञात करें किसी तारीख़ के लिए ऋतु।",
    intro:
      "ज्ञात करें किसी तारीख़ के लिए ऋतु। तारीख़ डालें और ऋतु देखें।",
    howTo: [
      "तारीख़ डालें।",
      "ऋतु देखें।",
      "ऋतु की जानकारी देखें।",
    ],
    faqs: [],
    ui: {
      blockName: "काल calculator",
      date: "तारीख़",
      calculate: "ज्ञात करें",
      clear: "रीसेट करें",
      result: "परिणाम",
      season: "ऋतु",
      spring: "वसंत",
      summer: "ग्रीष्म",
      monsoon: "मानसून",
      autumn: "शरद",
      winter: "शीत",
    },
  },
};

export default tools;
