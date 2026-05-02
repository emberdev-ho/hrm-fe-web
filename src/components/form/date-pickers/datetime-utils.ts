export function mergeDateAndTimeString(date: Date, timeHHmm: string): Date {
  const [h = "0", m = "0", s = "0"] = timeHHmm.split(":");
  const next = new Date(date);
  next.setHours(
    parseInt(h, 10) || 0,
    parseInt(m, 10) || 0,
    parseInt(s, 10) || 0,
    0
  );
  return next;
}

export function formatTimeForInput(date: Date | null | undefined): string {
  if (!date) return "";
  const h = String(date.getHours()).padStart(2, "0");
  const m = String(date.getMinutes()).padStart(2, "0");
  return `${h}:${m}`;
}
