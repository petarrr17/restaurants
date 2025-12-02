import { Matches } from 'class-validator';

export const IsHourMinuteFormat = () =>
  Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    message: 'Time must be in HH:MM format (e.g., "10:00")',
  });
