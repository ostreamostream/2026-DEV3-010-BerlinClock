import { render, screen } from '@testing-library/react';
import { BerlinClock } from '../containers/BerlinClock';
import { LampState } from '../types';
import { useCurrentTime } from '../hooks/useCurrentTime';
import * as utils from '../utils';

// Mock the hook and the converter
vi.mock('../hooks/useCurrentTime');
vi.mock('../utils');

const mockedUseCurrentTime = vi.mocked(useCurrentTime);
const mockedDateToBerlin = vi.mocked(utils.dateToBerlin);

describe('BerlinClock', () => {
  beforeEach(() => {
    // Set a fixed date for the hook
    mockedUseCurrentTime.mockReturnValue({
      currentTime: new Date(2025, 0, 1, 14, 30, 0),
      setCurrentTime: vi.fn(),
    });

    // Provide a controlled BerlinClock output for that time
    mockedDateToBerlin.mockReturnValue({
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
    });
  });

  it('renders nothing when disabled', () => {
    const { container } = render(<BerlinClock enabled={false} />);
    expect(container.innerHTML).toBe('');
  });

  it('renders all five rows when enabled', () => {
    render(<BerlinClock enabled={true} />);

    expect(screen.getByTestId('seconds-lamp')).toBeInTheDocument();
    expect(screen.getByTestId('five-hours-row')).toBeInTheDocument();
    expect(screen.getByTestId('single-hours-row')).toBeInTheDocument();
    expect(screen.getByTestId('five-minutes-row')).toBeInTheDocument();
    expect(screen.getByTestId('single-minutes-row')).toBeInTheDocument();
  });

  it('renders the seconds lamp with correct aria-label', () => {
    render(<BerlinClock enabled={true} />);
    const secLamp = screen.getByTestId('seconds-lamp').querySelector('[data-testid="lamp-0"]');
    expect(secLamp).toHaveAttribute('aria-label', 'Y');
  });

  it('renders the correct number of lamps in five-hours-row', () => {
    render(<BerlinClock enabled={true} />);
    const container = screen.getByTestId('five-hours-row').querySelector('[data-testid="lamp-line"]');
    expect(container?.children).toHaveLength(4);
  });

  it('renders correct aria-labels in five-hours-row', () => {
    render(<BerlinClock enabled={true} />);
    const container = screen.getByTestId('five-hours-row').querySelector('[data-testid="lamp-line"]');
    const spans = container?.querySelectorAll('span');
    expect(spans).toHaveLength(4);
    const expected = ['R', 'R', 'R', 'O'];
    spans?.forEach((span, i) => {
      expect(span).toHaveAttribute('aria-label', expected[i]);
    });
  });
});
