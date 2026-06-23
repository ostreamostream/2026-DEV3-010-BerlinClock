import { LampState } from '../types';

interface LampProps {
  state: LampState;
}

export function Lamp({ state }: LampProps) {
  return <span aria-label={state} />;
}
