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
  if (variant === "alone") return "50%";
  if (variant === "first") return "16px 0 0 16px";
  if (variant === "last") return "0 16px 16px 0";
  return "0";
}

export function Lamp({ state, id, variant }: LampProps) {
  const style: React.CSSProperties = {
    display: "block",
    width: variant === "alone" ? 50 : "100%",
    height: 50,
    backgroundColor: getBackgroundColor(state),
    borderRadius: getBorderRadius(variant),
    margin: 1,
    transition: "background-color 0.2s",
  };

  return <span data-testid={id} aria-label={state} style={style} />;
}
