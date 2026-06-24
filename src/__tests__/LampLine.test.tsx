import { render, screen } from "@testing-library/react";
import { LampLine } from "../components/LampLine";
import { LampState } from "../types";

describe("LampLine", () => {
  it("renders without crashing", () => {
    render(<LampLine states={[]} />);
  });

  it("renders the correct number of lamps", () => {
    const states = [LampState.Y, LampState.R, LampState.O];
    render(<LampLine states={states} />);
    const container = screen.getByTestId("lamp-line");
    expect(container.children).toHaveLength(states.length);
  });

  it("displays correct aria-labels for each lamp", () => {
    const states = [LampState.Y, LampState.R, LampState.O, LampState.N];
    render(<LampLine states={states} />);
    const container = screen.getByTestId("lamp-line");
    const lampSpans = container.querySelectorAll("span");
    expect(lampSpans).toHaveLength(states.length);
    lampSpans.forEach((span, index) => {
      expect(span).toHaveAttribute("aria-label", states[index]);
    });
  });

  it("renders no lamps when given an empty array", () => {
    render(<LampLine states={[]} />);
    const container = screen.getByTestId("lamp-line");
    expect(container.children).toHaveLength(0);
  });
});
