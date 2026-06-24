import type { BerlinClock } from '../types';
import { LampState } from '../types';

export function dateToDigital(date: Date): string {
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

export function digitalToDate(digital: string): Date {
  const parts = digital.split(':');
  if (parts.length !== 3) return new Date(NaN);
  const [h, m, s] = parts.map(Number);
  if (isNaN(h) || isNaN(m) || isNaN(s)) return new Date(NaN);
  const d = new Date();
  d.setHours(h, m, s, 0);
  return d;
}

export function dateToBerlin(date: Date): BerlinClock {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();

  const secondsLamp = seconds % 2 === 0 ? [LampState.Y] : [LampState.O];

  const fiveHoursCount = Math.floor(hours / 5);
  const fiveHours: LampState[] = Array.from({ length: 4 }, (_, i) =>
    i < fiveHoursCount ? LampState.R : LampState.O,
  );

  const oneHourCount = hours % 5;
  const oneHour: LampState[] = Array.from({ length: 4 }, (_, i) =>
    i < oneHourCount ? LampState.R : LampState.O,
  );

  const fiveMinutesCount = Math.floor(minutes / 5);
  const fiveMinutes: LampState[] = Array.from({ length: 11 }, (_, i) => {
    if (i < fiveMinutesCount) {
      // third, sixth, ninth positions (indices 2,5,8) are red (R)
      return (i + 1) % 3 === 0 ? LampState.R : LampState.Y;
    }
    return LampState.O;
  });

  const oneMinuteCount = minutes % 5;
  const oneMinute: LampState[] = Array.from({ length: 4 }, (_, i) =>
    i < oneMinuteCount ? LampState.Y : LampState.O,
  );

  return {
    secondsRow: secondsLamp,
    fiveHours,
    oneHour,
    fiveMinutes,
    oneMinute,
  };
}

export function berlinToDate(berlin: BerlinClock): Date {
  const countR = (arr: LampState[]) =>
    arr.filter((s) => s === LampState.R).length;
  const countY = (arr: LampState[]) =>
    arr.filter((s) => s === LampState.Y).length;
  const countYorR = (arr: LampState[]) =>
    arr.filter((s) => s === LampState.R || s === LampState.Y).length;

  const hours = countR(berlin.fiveHours) * 5 + countR(berlin.oneHour);
  const minutes =
    countYorR(berlin.fiveMinutes) * 5 + countY(berlin.oneMinute);

  const d = new Date();
  d.setHours(hours, minutes, 0, 0);
  return d;
}
