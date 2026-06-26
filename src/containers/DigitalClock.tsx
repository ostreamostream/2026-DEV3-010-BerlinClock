interface DigitalClockProps {
  value: string;
  onValueChange: (value: string) => void;
  error: string | null;
  disabled?: boolean;
}

export function DigitalClock({
  value,
  onValueChange,
  error,
  disabled = false,
}: DigitalClockProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onValueChange(e.target.value);
  };

  return (
    <div>
      <input
        data-testid="time-input"
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="HH:MM:SS"
        disabled={disabled}
      />
      <div
        data-testid="time-error"
        style={{
          color: "red",
          fontSize: "0.85em",
          minHeight: "1.2em",
        }}
      >
        {error ?? ""}
      </div>
    </div>
  );
}
