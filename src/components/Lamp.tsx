import { LampState } from '../types';

interface LampProps {
  state: LampState;
  id?: string;
}

export function Lamp({ state, id }: LampProps) {
  return <span data-testid={id} aria-label={state} />;
}
