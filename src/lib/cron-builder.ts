/** Cron expression builder from five field pickers. */
import { parseCron, type CronParseResult } from "./cron.ts";

export type CronFieldValues = {
  minute: string;
  hour: string;
  dom: string;
  month: string;
  dow: string;
};

export function buildCronExpression(fields: CronFieldValues): string {
  const clean = (value: string) => value.trim() || "*";
  return [fields.minute, fields.hour, fields.dom, fields.month, fields.dow]
    .map(clean)
    .join(" ");
}

export function validateBuiltCron(fields: CronFieldValues): CronParseResult {
  return parseCron(buildCronExpression(fields));
}
