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
    disabled = false,
  }: {
    currentTime: Date;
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

  it("toggles the digital clock input disabled state when checkbox is clicked", () => {
    render(<TimeConverter />);
    // Initially the checkbox is checked → input is disabled
    expect(screen.getByTestId("time-input")).toBeDisabled();
    // Click checkbox to uncheck → input becomes enabled
    fireEvent.click(screen.getByTestId("use-system-time"));
    expect(screen.getByTestId("time-input")).not.toBeDisabled();
    // Click checkbox again to re‑check → input becomes disabled again
    fireEvent.click(screen.getByTestId("use-system-time"));
    expect(screen.getByTestId("time-input")).toBeDisabled();
    // BerlinClock remains enabled regardless
    expect(screen.getByTestId("berlin-clock")).toHaveTextContent("enabled");
  });

  it("renders the digital clock input with the correct initial value", () => {
    render(<TimeConverter />);
    const input = screen.getByTestId("time-input") as HTMLInputElement;
    expect(input.value).toBe("14:30:15");
  });
});
