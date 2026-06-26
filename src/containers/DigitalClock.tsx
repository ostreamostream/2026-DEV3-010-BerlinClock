import { useState } from "react";
import { dateToDigital, digitalToDate } from "../utils";

interface DigitalClockProps {
  currentTime: Date;
  onTimeChange: (time: Date) => void;
  disabled?: boolean;
}

export function DigitalClock({
  currentTime,
  onTimeChange,
  disabled = false,
}: DigitalClockProps) {
  const [inputValue, setInputValue] = useState(dateToDigital(currentTime));
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    const date = digitalToDate(value);
    if (!isNaN(date.getTime())) {
      setError(null);
      onTimeChange(date);
    } else {
      setError("Invalid time format");
    }
  };

  return (
    <div>
      <input
        data-testid="time-input"
        type="text"
        value={inputValue}
        onChange={handleChange}
        placeholder="HH:MM:SS"
        disabled={disabled}
      />
      {error && <p data-testid="time-error">{error}</p>}
    </div>
  );
}
