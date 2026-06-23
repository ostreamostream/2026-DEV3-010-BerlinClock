import { render } from '@testing-library/react';
import { DigitalClock } from '../containers/DigitalClock';

describe('DigitalClock', () => {
  it('renders when enabled', () => {
    render(<DigitalClock enabled={true} />);
  });
});
