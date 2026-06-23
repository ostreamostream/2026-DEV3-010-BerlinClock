import { LampState } from '../types';
import { Lamp } from './Lamp';

interface LampLineProps {
  states: LampState[];
}

export function LampLine({ states }: LampLineProps) {
  return (
    <div data-testid="lamp-line">
      {states.map((state, index) => (
        <Lamp key={index} state={state} />
      ))}
    </div>
  );
}
