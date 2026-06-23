import { render } from '@testing-library/react';
import { LampLine } from '../components/LampLine';
import { LampState } from '../types';

describe('LampLine', () => {
  it('renders correct number of lamps', () => {
    const states = [LampState.Y, LampState.R, LampState.O];
    render(<LampLine states={states} />);
    // TODO: assert number of child lamps
  });
});
