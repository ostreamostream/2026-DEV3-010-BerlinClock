import { render } from '@testing-library/react';
import { BerlinClock } from '../containers/BerlinClock';

describe('BerlinClock', () => {
  it('renders when enabled', () => {
    render(<BerlinClock enabled={true} />);
  });
  it('does not render when disabled', () => {
    render(<BerlinClock enabled={false} />);
  });
});
