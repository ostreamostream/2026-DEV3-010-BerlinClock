import { Lamp } from "../components/Lamp";
import { LampLine } from "../components/LampLine";
import type { BerlinClock as BerlinClockType } from "../types";

interface BerlinClockProps {
  enabled: boolean;
  clock: BerlinClockType;
}

export function BerlinClock({ enabled, clock }: BerlinClockProps) {
  if (!enabled) return null;

  return (
    <div
      className="berlin-clock"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
      }}
    >
      <div
        className="seconds-lamp-container"
        data-testid="seconds-row"
        style={{ width: "100%", display: "flex", justifyContent: "center" }}
      >
        <Lamp state={clock.secondsRow[0]} variant="alone" id="seconds-lamp" />
      </div>
      <div className="lamp-row" style={{ width: "100%" }}>
        <LampLine states={clock.fiveHours} rowTestId="five-hours-row" />
      </div>
      <div className="lamp-row" style={{ width: "100%" }}>
        <LampLine states={clock.oneHour} rowTestId="single-hours-row" />
      </div>
      <div className="lamp-row" style={{ width: "100%" }}>
        <LampLine states={clock.fiveMinutes} rowTestId="five-minutes-row" />
      </div>
      <div className="lamp-row" style={{ width: "100%" }}>
        <LampLine states={clock.oneMinute} rowTestId="single-minutes-row" />
      </div>
    </div>
  );
}
