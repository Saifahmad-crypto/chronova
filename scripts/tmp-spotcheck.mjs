import { readFileSync } from "node:fs";

const checks = [
  ["dist/hi/index.html", ["कीबोर्ड शॉर्टकट", "data-onboard-strings", "आपका स्थानीय समय", "आयात करें"], "hi home"],
  ["dist/es/index.html", ["Atajos de teclado", "data-onboard-strings", "Tu hora local", "Importar copia"], "es home"],
  ["dist/index.html", ["Keyboard shortcuts", "data-onboard-strings", "Your local time", "Import backup"], "en home"],
  ["dist/hi/daily-planner/index.html", ['placeholder="गहरा काम"'], "hi daily-planner ph"],
  ["dist/es/countdown/index.html", ['placeholder="Año nuevo"'], "es countdown ph"],
  ["dist/hi/ics-event-generator/index.html", ['placeholder="मीटिंग रूम / लिंक"', 'placeholder="टीम स्टैंडअप"'], "hi ics ph"],
  ["dist/offline/index.html", ["data-offline-i18n", "data-offline-title", '"hi"', '"es"'], "offline payload"],
];

let fail = 0;
for (const [file, needles, label] of checks) {
  const html = readFileSync(file, "utf8");
  const missing = needles.filter((n) => !html.includes(n));
  if (missing.length) {
    fail += 1;
    console.log(`FAIL ${label}: missing ${JSON.stringify(missing)}`);
  } else {
    console.log(`ok   ${label}`);
  }
}

// Sanity: body locale attribute present
for (const [file, attr, label] of [
  ["dist/hi/index.html", 'data-locale="hi"', "hi body locale"],
  ["dist/es/tools/index.html", 'data-locale="es"', "es body locale"],
]) {
  const html = readFileSync(file, "utf8");
  if (!html.includes(attr)) {
    fail += 1;
    console.log(`FAIL ${label}`);
  } else {
    console.log(`ok   ${label}`);
  }
}

console.log(fail === 0 ? "ALL OK" : `${fail} FAILED`);
process.exit(fail === 0 ? 0 : 1);
