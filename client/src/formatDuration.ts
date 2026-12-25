const UNITS = [
  { unit: "day", minutes: 1440 },
  { unit: "hour", minutes: 60 },
] as const;

export function formatDuration(minutes: number): string {
  const match = UNITS.find((u) => minutes >= u.minutes && minutes % u.minutes === 0);
  const unit = match?.unit ?? "minute";
  const value = minutes / (match?.minutes ?? 1);

  return new Intl.NumberFormat("en-US", { style: "unit", unit, unitDisplay: "long" }).format(value);
}
