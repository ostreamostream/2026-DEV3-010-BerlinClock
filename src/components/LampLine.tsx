import { LampState } from '../types';
import { Lamp } from './Lamp';

interface LampLineProps {
  states: LampState[];
  rowTestId?: string;
}

export function LampLine({ states, rowTestId }: LampLineProps) {
  return (
    <div data-testid={rowTestId ?? "lamp-line"}>
      {states.map((state, index) => (
        <Lamp key={index} state={state} id={`lamp-${index}`} />
      ))}
    </div>
  );
}
