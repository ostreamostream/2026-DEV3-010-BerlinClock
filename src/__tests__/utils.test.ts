import { dateToDigital, digitalToDate, dateToBerlin } from "../utils";
import { LampState } from "../types";

describe("Utils", () => {
  describe("dateToDigital", () => {
    it('returns "HH:mm:ss" for a given date', () => {
      const date = new Date(2025, 0, 1, 14, 5, 9);
      expect(dateToDigital(date)).toBe("14:05:09");
    });

    it("pads single-digit hours, minutes, seconds", () => {
      const date = new Date(2025, 0, 1, 2, 3, 4);
      expect(dateToDigital(date)).toBe("02:03:04");
    });
  });

  describe("digitalToDate", () => {
    it("parses a valid digital string", () => {
      const result = digitalToDate("12:34:56");
      expect(result).toBeInstanceOf(Date);
      expect(result.getHours()).toBe(12);
      expect(result.getMinutes()).toBe(34);
      expect(result.getSeconds()).toBe(56);
    });

    it("returns an invalid date for invalid input", () => {
      const result = digitalToDate("abc");
      expect(isNaN(result.getTime())).toBe(true);
    });

    it("returns an invalid date when hours exceed 24", () => {
      const result = digitalToDate("26:00:00");
      expect(isNaN(result.getTime())).toBe(true);
    });

    it("returns an invalid date when minutes exceed 60", () => {
      const result = digitalToDate("12:64:13");
      expect(isNaN(result.getTime())).toBe(true);
    });

    it("returns an invalid date when seconds exceed 60", () => {
      const result = digitalToDate("12:13:64");
      expect(isNaN(result.getTime())).toBe(true);
    });
  });

  describe("dateToBerlin", () => {
    const makeTime = (h: number, m: number, s: number) => {
      const d = new Date(2025, 0, 1, h, m, s);
      return d;
    };

    it("returns correct clock for 00:00:00", () => {
      const clock = dateToBerlin(makeTime(0, 0, 0));
      expect(clock.secondsRow).toEqual([LampState.Y]);
      expect(clock.fiveHours).toEqual([
        LampState.O,
        LampState.O,
        LampState.O,
        LampState.O,
      ]);
      expect(clock.oneHour).toEqual([
        LampState.O,
        LampState.O,
        LampState.O,
        LampState.O,
      ]);
      expect(clock.fiveMinutes).toEqual([
        LampState.O,
        LampState.O,
        LampState.O,
        LampState.O,
        LampState.O,
        LampState.O,
        LampState.O,
        LampState.O,
        LampState.O,
        LampState.O,
        LampState.O,
      ]);
      expect(clock.oneMinute).toEqual([
        LampState.O,
        LampState.O,
        LampState.O,
        LampState.O,
      ]);
    });

    it("returns correct clock for 23:59:59", () => {
      const clock = dateToBerlin(makeTime(23, 59, 59));
      expect(clock.secondsRow).toEqual([LampState.O]);
      expect(clock.fiveHours).toEqual([
        LampState.R,
        LampState.R,
        LampState.R,
        LampState.R,
      ]);
      expect(clock.oneHour).toEqual([
        LampState.R,
        LampState.R,
        LampState.R,
        LampState.O,
      ]);
      expect(clock.fiveMinutes).toEqual([
        LampState.Y,
        LampState.Y,
        LampState.R,
        LampState.Y,
        LampState.Y,
        LampState.R,
        LampState.Y,
        LampState.Y,
        LampState.R,
        LampState.Y,
        LampState.Y,
      ]);
      expect(clock.oneMinute).toEqual([
        LampState.Y,
        LampState.Y,
        LampState.Y,
        LampState.Y,
      ]);
    });

    it("returns correct clock for 12:34:00", () => {
      const clock = dateToBerlin(makeTime(12, 34, 0));
      expect(clock.secondsRow).toEqual([LampState.Y]);
      expect(clock.fiveHours).toEqual([
        LampState.R,
        LampState.R,
        LampState.O,
        LampState.O,
      ]);
      expect(clock.oneHour).toEqual([
        LampState.R,
        LampState.R,
        LampState.O,
        LampState.O,
      ]);
      const expectedFiveMinutes = [
        LampState.Y,
        LampState.Y,
        LampState.R,
        LampState.Y,
        LampState.Y,
        LampState.R,
        LampState.O,
        LampState.O,
        LampState.O,
        LampState.O,
        LampState.O,
      ];
      expect(clock.fiveMinutes).toEqual(expectedFiveMinutes);
      expect(clock.oneMinute).toEqual([
        LampState.Y,
        LampState.Y,
        LampState.Y,
        LampState.Y,
      ]);
    });
  });
});
