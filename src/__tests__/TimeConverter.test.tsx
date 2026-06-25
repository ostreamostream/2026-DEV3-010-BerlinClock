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
    enabled,
    currentTime,
    onTimeChange,
    disabled = false,
  }: {
    enabled: boolean;
    currentTime: Date;
    onTimeChange: (d: Date) => void;
    disabled?: boolean;
  }) => (
    <div data-testid="digital-clock-wrapper">
      <span data-testid="digital-clock-time">{currentTime.toISOString()}</span>
      <input
        data-testid="time-input"
        disabled={disabled}
        value=""
        onChange={() => {}}
      />
      <button
        data-testid="set-time"
        onClick={() => onTimeChange(new Date(2025, 0, 1, 12, 0, 0))}
      >
        Set time
      </button>
      {!enabled && <span data-testid="disabled-indicator">disabled</span>}
    </div>
  ),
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

  it("calls setCurrentTime when DigitalClock triggers onTimeChange", () => {
    render(<TimeConverter />);
    fireEvent.click(screen.getByTestId("set-time"));
    expect(setCurrentTimeMock).toHaveBeenCalledWith(
      new Date(2025, 0, 1, 12, 0, 0),
    );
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

    // Initially the digital clock shows the manual time 12:00:00
    expect(screen.getByTestId("digital-clock-time")).toHaveTextContent(
      new Date(2025, 0, 1, 12, 0, 0).toISOString(),
    );

    // Click the "Use system time" checkbox
    fireEvent.click(screen.getByTestId("use-system-time"));

    // The component SHOULD have called setCurrentDate with the system time
    // (currently it does NOT, so this assertion fails)
    expect(setCurrentDate).toHaveBeenCalledWith(new Date(2025, 0, 1, 15, 0, 0));

    // And the digital clock should now show the system time 15:00:00
    expect(screen.getByTestId("digital-clock-time")).toHaveTextContent(
      new Date(2025, 0, 1, 15, 0, 0).toISOString(),
    );

    vi.useRealTimers();
  });
});
