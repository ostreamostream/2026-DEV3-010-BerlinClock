import type { BerlinClock } from '../types';

export function dateToDigital(date: Date): string {
  // returns "HH:mm:ss"
  return '';
}

export function digitalToDate(digital: string): Date {
  // parses "HH:mm:ss"
  return new Date();
}

export function dateToBerlin(date: Date): BerlinClock {
  return {
    secondsRow: [],
    fiveHours: [],
    oneHour: [],
    fiveMinutes: [],
    oneMinute: [],
  };
}

export function berlinToDate(berlin: BerlinClock): Date {
  return new Date();
}
