/** Overtime pay math: split hours worked into regular and overtime at a threshold. */

export type OvertimeInput = {
  hourlyRate: number;
  hoursWorked: number;
  standardHours: number;
  overtimeMultiplier: number;
};

export type OvertimeResult = {
  regularHours: number;
  overtimeHours: number;
  regularPay: number;
  overtimePay: number;
  totalPay: number;
  effectiveRate: number;
  overtimePremium: number;
};

export function calculateOvertime(input: OvertimeInput): OvertimeResult | null {
  const { hourlyRate, hoursWorked, standardHours, overtimeMultiplier } = input;
  if (!Number.isFinite(hourlyRate) || hourlyRate < 0) return null;
  if (!Number.isFinite(hoursWorked) || hoursWorked <= 0 || hoursWorked > 500) return null;
  if (!Number.isFinite(standardHours) || standardHours <= 0 || standardHours > 168) return null;
  if (!Number.isFinite(overtimeMultiplier) || overtimeMultiplier < 1 || overtimeMultiplier > 4) {
    return null;
  }
  const regularHours = Math.min(hoursWorked, standardHours);
  const overtimeHours = Math.max(0, hoursWorked - standardHours);
  const regularPay = regularHours * hourlyRate;
  const overtimePay = overtimeHours * hourlyRate * overtimeMultiplier;
  const totalPay = regularPay + overtimePay;
  return {
    regularHours,
    overtimeHours,
    regularPay,
    overtimePay,
    totalPay,
    effectiveRate: totalPay / hoursWorked,
    overtimePremium: overtimePay - overtimeHours * hourlyRate,
  };
}
