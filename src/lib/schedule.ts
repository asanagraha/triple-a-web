/**
 * Schedule helpers. Consultation times are stored as absolute instants and
 * shown in WIB (Asia/Jakarta) everywhere in the app, regardless of where the
 * server or the visitor runs.
 */
export const WIB_TIME_ZONE = "Asia/Jakarta";

/** WIB has no daylight saving, so a fixed offset is safe for date input. */
const WIB_OFFSET = "+07:00";

const dateInputFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: WIB_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const timeInputFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: WIB_TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

/** `YYYY-MM-DD` for an `<input type="date">` in WIB. */
export function wibDateInput(date: Date): string {
  return dateInputFormat.format(date);
}

/** `HH:mm` for an `<input type="time">` in WIB. */
export function wibTimeInput(date: Date): string {
  return timeInputFormat.format(date);
}

/** Builds the stored instant from date and time entered as WIB. */
export function wibToDate(date: string, time: string): Date {
  return new Date(`${date}T${time}:00${WIB_OFFSET}`);
}

/** Start of "today" in WIB, used for renewal-style date suffixes. */
export function wibDateOnlyToUtc(date: string): Date {
  return new Date(`${date}T00:00:00${WIB_OFFSET}`);
}
