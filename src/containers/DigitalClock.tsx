import { useState } from 'react';
import { useCurrentTime } from '../hooks/useCurrentTime';
import { dateToDigital } from '../utils';

interface DigitalClockProps {
  enabled: boolean;
}

export function DigitalClock({ enabled }: DigitalClockProps) {
  const { currentTime } = useCurrentTime();
  const digital = dateToDigital(currentTime);
  return null;
}
