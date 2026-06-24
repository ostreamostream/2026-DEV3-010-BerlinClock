import React from "react";
import { LampState } from "../types";

interface LampProps {
  state: LampState;
  id?: string;
  variant?: "alone" | "first" | "last" | "middle";
}

function getBackgroundColor(state: LampState): string {
  if (state === LampState.R) return "#ff3333";
  if (state === LampState.Y) return "#ffcc00";
  return "#333";
}

function getBorderRadius(variant?: LampProps["variant"]): string {
  switch (variant) {
    case "alone":
      return "50%";
    case "first":
      return "50% 0 0 50%";
    case "last":
      return "0 50% 50% 0";
    default:
      return "0";
  }
}

export function Lamp({ state, id, variant }: LampProps) {
  const style: React.CSSProperties = {
    display: "inline-block",
    width: 20,
    height: 20,
    backgroundColor: getBackgroundColor(state),
    borderRadius: getBorderRadius(variant),
    margin: 1,
    transition: "background-color 0.2s",
  };

  return <span data-testid={id} aria-label={state} style={style} />;
}
