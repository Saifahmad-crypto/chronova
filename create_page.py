#!/usr/bin/env python
import os

# Create the timestamp-to-date.astro page
content = """---
import ToolLayout from "@/components/ToolLayout.astro";
---
<ToolLayout
  slug="timestamp-to-date"
  seoTitle="Timestamp to Date"
  seoDescription="Convert Unix timestamps into readable dates"
  intro="Enter a Unix timestamp (seconds or milliseconds) and convert it to a readable date and time in your selected timezone."
  howTo="[ 'Enter a Unix timestamp', 'Select a timezone (optional)', 'Read the converted date and time' ]"
  faqs="[{ 'question': 'What format should the timestamp be in?', 'answer': 'Timestamps in seconds are supported up to 100 billion. Milliseconds timestamps are auto-detected if 10+ digits.' }, { 'question': 'Can I convert timestamps from any date?', 'answer': 'Supported range is years 1-9999 (native Date range).' }]"
  related="[ 'date-to-timestamp', 'unix-timestamp-converter' ]"
>
<div class="panel">
<div class="grid gap-4 sm:grid-cols-2">
<div>
<label for="ts-input" class="field-label">Unix Timestamp</label>
<input id="ts-input" type="number" class="input" placeholder="e.g. 1704067200" min="0" step="1" />
<p class="text-ink-muted text-xs mt-1">Seconds (or milliseconds auto-detected)</p>
</div>
<div>
<label for="ts-timezone" class="field-label">Timezone</label>
<select id="ts-timezone" class="input">
<option value="">Browser local timezone</option>
<option value="UTC">UTC</option>
<option value="America/New_York">America/New_York</option>
<option value="Europe/London">Europe/London</option>
<option value="Asia/Kolkata">Asia/Kolkata</option>
<option value="Asia/Tokyo">Asia/Tokyo</option>
<option value="Australia/Sydney">Australia/Sydney</option>
</select>
</div>
</div>
<p id="ts-error" class="field-error" role="alert" hidden></p>
<div id="ts-result" class="mt-4 panel" hidden>
<p class="result-label">Date & Time</p>
<p id="ts-out-date" class="mt-1.5 text-2xl font-semibold text-ink"></p>
<p id="ts-out-iso" class="mt-1.5 font-mono text-[13px] text-ink"></p>
<p id="ts-out-timezone" class="mt-1 text-sm text-ink-secondary"></p>
<CopyButton target="#ts-out-iso" label="Copy ISO" />
</div>
</div>
<script>
import { byId, setText, setError, setHidden } from "../lib/tool-ui";
import { formatInZone } from "../lib/timezone";
const tsInput = byId("ts-input");
const tzSelect = byId("ts-timezone");
const errorEl = byId("ts-error");
const result = byId("ts-result");
const dateEl = byId("ts-out-date");
const isoEl = byId("ts-out-iso");
const tzEl = byId("ts-out-timezone");

function calculate() {
  const raw = tsInput.value;
  if (!raw) {
    setHidden(result, true);
    return;
  }
  setError(null);
  setHidden(result, false);
  setHidden(errorEl, true);
  let ms = Number(raw);
  let isMs = false;
  if (ms > 100000000000) {
    isMs = true;
    if (ms > 253402300799999) {
      setError("Timestamp exceeds supported range (years 1-9999).", tsInput);
      setHidden(result, true);
      return;
    }
  } else if (ms > 0 && ms < 10000000000) {
    isMs = false;
  } else {
    setError("Enter a valid positive timestamp.", tsInput);
    setHidden(result, true);
    return;
  }
  const instant = new Date(isMs ? ms : ms * 1000);
  const targetZone = tzSelect.value || getLocalTimeZone();
  if (!/^[A-Za-z/\\\\-]+$/.test(targetZone)) {
    setError("Choose a valid timezone.", tzSelect);
    setHidden(result, true);
    return;
  }
  const formatted = formatInZone(instant, targetZone, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  setText(dateEl, formatted);
  setText(isoEl, instant.toISOString());
  setText(tzEl, "(" + targetZone + ")");
  setHidden(result, false);
  setHidden(errorEl, true);
}

tsInput.addEventListener("input", calculate);
tzSelect.addEventListener("change", calculate);
calculate();
</script>
</ToolLayout>
"""

with open("src/pages/timestamp-to-date.astro", "w", encoding="utf-8") as f:
    f.write(content)
print("Created timestamp-to-date.astro")