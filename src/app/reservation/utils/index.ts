import { toZonedTime, format } from 'date-fns-tz';

export function convertToTimezone(
  timeZone: string,
  isoString: string,
): {
  fullDate: Date;
  hoursMinutes: string;
} {
  const fullDate = toZonedTime(isoString, timeZone);

  const hoursMinutes = format(fullDate, 'HH:mm');

  return { fullDate, hoursMinutes };
}
