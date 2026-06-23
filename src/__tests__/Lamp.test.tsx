import { render } from '@testing-library/react';
import { Lamp } from '../components/Lamp';
import { LampState } from '../types';

describe('Lamp', () => {
  it('renders without crashing', () => {
    render(<Lamp state={LampState.Y} />);
    // If it doesn't throw, we're good.
  });

  it.each([
    ['Y' as LampState, 'Y'],
    ['R' as LampState, 'R'],
    ['O' as LampState, 'O'],
    ['N' as LampState, 'N'],
  ])('displays aria-label "%s" for state %s', (state, expectedLabel) => {
    const { container } = render(<Lamp state={state} />);
    // The root element should have the correct aria-label
    const lampElement = container.firstChild as HTMLElement;
    expect(lampElement).toHaveAttribute('aria-label', expectedLabel);
  });
});
