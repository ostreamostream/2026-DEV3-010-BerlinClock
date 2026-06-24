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
      style={{ display: "flex", gap: 2, marginBottom: 5 }}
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
          <Lamp
            key={index}
            state={state}
            id={`lamp-${index}`}
            variant={variant}
          />
        );
      })}
    </div>
  );
}
