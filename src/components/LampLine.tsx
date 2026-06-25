import { LampState } from "../types";
import { Lamp } from "./Lamp";

interface LampLineProps {
  states: LampState[];
  rowTestId?: string;
}

export function LampLine({ states, rowTestId }: LampLineProps) {
  const len = states.length;
  return (
    <div
      data-testid={rowTestId ?? "lamp-line"}
      style={{ display: "flex", marginBottom: 10, width: "100%", justifyContent: "space-evenly" }}
    >
      {states.map((state, index) => {
        let variant: "alone" | "first" | "last" | "middle" | undefined;
        if (len === 1) {
          variant = "alone";
        } else if (index === 0) {
          variant = "first";
        } else if (index === len - 1) {
          variant = "last";
        } else {
          variant = "middle";
        }
        return (
          <div
            key={index}
            style={{ flex: 1, display: "flex" }}
          >
            <Lamp
              state={state}
              id={`lamp-${index}`}
              variant={variant}
            />
          </div>
        );
      })}
    </div>
  );
}
