import { render, screen, fireEvent } from "@testing-library/react";
import { DigitalClock } from "../containers/DigitalClock";

describe("DigitalClock", () => {
  const onValueChangeMock = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the input as disabled when disabled prop is true", () => {
    render(
      <DigitalClock
        disabled={true}
        value="14:30:15"
        onValueChange={onValueChangeMock}
        error={null}
      />,
    );
    const input = screen.getByTestId("time-input");
    expect(input).toBeDisabled();
  });

  it("renders the input with the correct initial value when enabled", () => {
    render(
      <DigitalClock
        value="14:30:15"
        onValueChange={onValueChangeMock}
        error={null}
      />,
    );
    const input = screen.getByTestId("time-input") as HTMLInputElement;
    expect(input).toBeInTheDocument();
    expect(input.value).toBe("14:30:15");
  });

  it("calls onValueChange when a new value is entered", () => {
    render(
      <DigitalClock
        value="14:30:15"
        onValueChange={onValueChangeMock}
        error={null}
      />,
    );
    const input = screen.getByTestId("time-input");
    fireEvent.change(input, { target: { value: "12:00:00" } });

    expect(onValueChangeMock).toHaveBeenCalledTimes(1);
    expect(onValueChangeMock).toHaveBeenCalledWith("12:00:00");
  });

  it("calls onValueChange with the typed value even if it's invalid", () => {
    render(
      <DigitalClock
        value="14:30:15"
        onValueChange={onValueChangeMock}
        error={null}
      />,
    );
    const input = screen.getByTestId("time-input");
    fireEvent.change(input, { target: { value: "notatime" } });
    expect(onValueChangeMock).toHaveBeenCalledTimes(1);
    expect(onValueChangeMock).toHaveBeenCalledWith("notatime");
  });
});
