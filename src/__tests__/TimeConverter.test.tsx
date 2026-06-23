import { render, screen, fireEvent } from '@testing-library/react';
import { TimeConverter } from '../containers/TimeConverter';

describe('TimeConverter', () => {
  it('renders the toggle checkbox', () => {
    render(<TimeConverter />);
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });
  it('disables clocks when checkbox is checked', () => {
    render(<TimeConverter />);
    // TODO
  });
});
