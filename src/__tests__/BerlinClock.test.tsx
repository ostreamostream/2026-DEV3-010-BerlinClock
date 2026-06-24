import { render, screen } from '@testing-library/react';
import { BerlinClock } from '../containers/BerlinClock';
import { LampState } from '../types';

describe('BerlinClock', () => {
  const testClock = {
    secondsRow: [LampState.Y],
    fiveHours: [LampState.R, LampState.R, LampState.R, LampState.O],
    oneHour: [LampState.R, LampState.R, LampState.R, LampState.R],
    fiveMinutes: [
      LampState.Y, LampState.Y, LampState.R,
      LampState.Y, LampState.Y, LampState.R,
      LampState.O, LampState.O, LampState.O,
      LampState.O, LampState.O,
    ],
    oneMinute: [LampState.O, LampState.O, LampState.O, LampState.O],
  };

  it('renders nothing when disabled', () => {
    const { container } = render(<BerlinClock enabled={false} clock={testClock} />);
    expect(container.innerHTML).toBe('');
  });

  it('renders all five rows when enabled', () => {
    render(<BerlinClock enabled={true} clock={testClock} />);

    expect(screen.getByTestId('seconds-row')).toBeInTheDocument();
    expect(screen.getByTestId('five-hours-row')).toBeInTheDocument();
    expect(screen.getByTestId('single-hours-row')).toBeInTheDocument();
    expect(screen.getByTestId('five-minutes-row')).toBeInTheDocument();
    expect(screen.getByTestId('single-minutes-row')).toBeInTheDocument();
  });

  it('renders the correct number of lamps in seconds-row', () => {
    render(<BerlinClock enabled={true} clock={testClock} />);
    const secRow = screen.getByTestId('seconds-row');
    const lampLine = secRow.querySelector('[data-testid="lamp-line"]');
    expect(lampLine?.children).toHaveLength(1);
  });

  it('renders the correct number of lamps in five-hours-row', () => {
    render(<BerlinClock enabled={true} clock={testClock} />);
    const row = screen.getByTestId('five-hours-row');
    const lampLine = row.querySelector('[data-testid="lamp-line"]');
    expect(lampLine?.children).toHaveLength(4);
  });

  it('renders correct aria-labels in the seconds lamp', () => {
    render(<BerlinClock enabled={true} clock={testClock} />);
    const secRow = screen.getByTestId('seconds-row');
    const span = secRow.querySelector('span');
    expect(span).toHaveAttribute('aria-label', 'Y');
  });
});
