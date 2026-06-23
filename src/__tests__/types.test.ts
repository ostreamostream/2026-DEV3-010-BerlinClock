import { LampState, BerlinClock } from '../types';

describe('Types', () => {
  it('LampState has correct values', () => {
    expect(LampState.Y).toBe('Y');
    expect(LampState.R).toBe('R');
    expect(LampState.O).toBe('O');
    expect(LampState.N).toBe('N');
  });
});
