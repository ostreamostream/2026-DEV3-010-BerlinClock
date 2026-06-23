import { render, screen } from '@testing-library/react';
import { Lamp } from '../components/Lamp';
import { LampState } from '../types';

describe('Lamp', () => {
  it('renders without crashing', () => {
    render(<Lamp state={LampState.Y} />);
  });
});
