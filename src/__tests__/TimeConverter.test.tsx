import { render, screen, fireEvent } from "@testing-library/react";
import { TimeConverter } from "../containers/TimeConverter";
import { useCurrentTime } from "../hooks/useCurrentTime";

vi.mock("../hooks/useCurrentTime");
vi.mock("../containers/BerlinClock", () => ({
  BerlinClock: ({ enabled }: { enabled: boolean }) => (
    <div data-testid="berlin-clock">{enabled ? "enabled" : "disabled"}</div>
  ),
}));
vi.mock("../containers/DigitalClock", () => ({
  DigitalClock: ({
    currentTime,
    onTimeChange,
    disabled = false,
  }: {
    currentTime: Date;
    onTimeChange: (d: Date) => void;
    disabled?: boolean;
  }) => {
    const digitalTime = `${String(currentTime.getHours()).padStart(2, "0")}:${String(currentTime.getMinutes()).padStart(2, "0")}:${String(currentTime.getSeconds()).padStart(2, "0")}`;
    return (
      <div data-testid="digital-clock-wrapper">
        <input
          data-testid="time-input"
          disabled={disabled}
          value={digitalTime}
          onChange={() => {}}
        />
      </div>
    );
  },
}));

const mockedUseCurrentTime = vi.mocked(useCurrentTime);

describe("TimeConverter", () => {
  const setCurrentTimeMock = vi.fn();
  const baseDate = new Date(2025, 0, 1, 14, 30, 15);

  beforeEach(() => {
    vi.clearAllMocks();
    mockedUseCurrentTime.mockReturnValue({
      currentTime: baseDate,
      setCurrentTime: setCurrentTimeMock,
    });
  });

  it("renders the checkbox, BerlinClock, and DigitalClock", () => {
    render(<TimeConverter />);
    expect(screen.getByTestId("use-system-time")).toBeInTheDocument();
    expect(screen.getByTestId("berlin-clock")).toHaveTextContent("enabled");
    expect(screen.getByTestId("digital-clock-wrapper")).toBeInTheDocument();
  });

  it("disables the digital clock input when checkbox is checked", () => {
    render(<TimeConverter />);
    // Initially the input is enabled
    expect(screen.getByTestId("time-input")).not.toBeDisabled();
    // Click the checkbox
    fireEvent.click(screen.getByTestId("use-system-time"));
    // Now the input should be disabled
    expect(screen.getByTestId("time-input")).toBeDisabled();
    // But the BerlinClock still appears enabled (no "disabled" text)
    expect(screen.getByTestId("berlin-clock")).toHaveTextContent("enabled");
  });

  it("renders the digital clock input with the correct initial value", () => {
    render(<TimeConverter />);
    const input = screen.getByTestId("time-input") as HTMLInputElement;
    expect(input.value).toBe("14:30:15");
  });

  // ──────────────────────────────────────────────────────────
  // NEW TDD TEST – should FAIL with current component code
  // ──────────────────────────────────────────────────────────
  it("switches to system time when 'Use system time' checkbox is checked (TDD)", () => {
    // Fix system time to 15:00:00
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2025, 0, 1, 15, 0, 0));

    // A mutable currentTime that the mock will return
    let currentDate = new Date(2025, 0, 1, 12, 0, 0);
    const setCurrentDate = vi.fn((d: Date) => {
      currentDate = d;
    });

    mockedUseCurrentTime.mockImplementation(() => ({
      currentTime: currentDate,
      setCurrentTime: setCurrentDate,
    }));

    render(<TimeConverter />);

    // Initially the digital clock input shows the manual time 12:00:00
    const input = screen.getByTestId("time-input") as HTMLInputElement;
    expect(input.value).toBe("12:00:00");

    // Click the "Use system time" checkbox
    fireEvent.click(screen.getByTestId("use-system-time"));

    // The component should have called setCurrentDate with the system time
    expect(setCurrentDate).toHaveBeenCalledWith(new Date(2025, 0, 1, 15, 0, 0));

    // And the input should now show the system time 15:00:00
    expect(input.value).toBe("15:00:00");

    vi.useRealTimers();
  });
});
