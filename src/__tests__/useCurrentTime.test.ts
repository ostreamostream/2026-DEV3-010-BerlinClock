import { renderHook, act } from '@testing-library/react';
import { useCurrentTime } from '../hooks/useCurrentTime';

describe('useCurrentTime', () => {
  it('returns a date and setter', () => {
    const { result } = renderHook(() => useCurrentTime());
    expect(result.current.currentTime).toBeInstanceOf(Date);
    expect(typeof result.current.setCurrentTime).toBe('function');
  });
});
