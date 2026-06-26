import { useState, useEffect } from "react";
import { BerlinClock } from "./BerlinClock";
import { DigitalClock } from "./DigitalClock";
import { useCurrentTime } from "../hooks/useCurrentTime";
import { dateToDigital, dateToBerlin, digitalToDate } from "../utils";

export function TimeConverter() {
  const { currentTime, setCurrentTime } = useCurrentTime();
  const [useSystemTime, setUseSystemTime] = useState(true);
  const [displayValue, setDisplayValue] = useState(() =>
    dateToDigital(currentTime),
  );
  const [error, setError] = useState<string | null>(null);
  const berlinClock = dateToBerlin(currentTime);

  // Sync display value with system time when system time is enabled
  useEffect(() => {
    if (useSystemTime) {
      setDisplayValue(dateToDigital(currentTime));
      setError(null);
    }
  }, [useSystemTime, currentTime]);

  useEffect(() => {
    if (!useSystemTime) return;
    const id = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(id);
  }, [useSystemTime, setCurrentTime]);

  const handleValueChange = (value: string) => {
    setDisplayValue(value);
    const date = digitalToDate(value);
    if (!isNaN(date.getTime())) {
      setError(null);
      setCurrentTime(date);
    } else {
      setError("Invalid time format. Please enter a time in format HH:MM:SS");
    }
  };

  return (
    <div className="time-converter">
      <BerlinClock enabled={true} clock={berlinClock} />
      <DigitalClock
        value={displayValue}
        onValueChange={handleValueChange}
        error={error}
        disabled={useSystemTime}
      />
      <label style={{ cursor: "pointer" }}>
        <input
          type="checkbox"
          data-testid="use-system-time"
          checked={useSystemTime}
          onChange={(e) => {
            setUseSystemTime(e.target.checked);
            if (e.target.checked) {
              setCurrentTime(new Date());
            }
          }}
          style={{ cursor: "pointer" }}
        />
        Use system time
      </label>
    </div>
  );
}
