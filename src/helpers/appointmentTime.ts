const BUSINESS_TIME_ZONE = "America/Lima";

export const APPOINTMENT_TIME_ERROR =
  "Appointments must fit entirely within 9:00 AM to 2:00 PM or 3:00 PM to 6:00 PM (America/Lima).";

function getLocalDateTimeParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: BUSINESS_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  const day = `${values.year}-${values.month}-${values.day}`;
  const seconds =
    Number(values.hour) * 60 * 60 +
    Number(values.minute) * 60 +
    Number(values.second) +
    date.getUTCMilliseconds() / 1000;

  return { day, seconds };
}

export function isAppointmentWithinBusinessHours(startAt: Date, endAt: Date) {
  if (
    Number.isNaN(startAt.getTime()) ||
    Number.isNaN(endAt.getTime()) ||
    endAt <= startAt
  ) {
    return false;
  }

  const start = getLocalDateTimeParts(startAt);
  const end = getLocalDateTimeParts(endAt);
  if (start.day !== end.day) return false;

  const fitsWindow = (opensAt: number, closesAt: number) =>
    start.seconds >= opensAt &&
    start.seconds < closesAt &&
    end.seconds > opensAt &&
    end.seconds <= closesAt;

  return fitsWindow(9 * 60 * 60, 14 * 60 * 60) ||
    fitsWindow(15 * 60 * 60, 18 * 60 * 60);
}
