export enum LampState {
  Y = 'Y',   // Yellow
  R = 'R',   // Red
  O = 'O',   // Off
  N = 'N',   // None / undefined
}

export interface BerlinClock {
  secondsRow: LampState[];
  fiveHours: LampState[];
  oneHour: LampState[];
  fiveMinutes: LampState[];
  oneMinute: LampState[];
}
