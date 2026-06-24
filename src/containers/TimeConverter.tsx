import { useState } from 'react';
import { BerlinClock } from './BerlinClock';
import { DigitalClock } from './DigitalClock';
import { useCurrentTime } from '../hooks/useCurrentTime';

export function TimeConverter() {
  const { currentTime, setCurrentTime } = useCurrentTime();
  const [useSystemTime, setUseSystemTime] = useState(false);

  const handleTimeChange = (newTime: Date) => {
    setCurrentTime(newTime);
  };

  return (
    <div>
      <label>
        <input
          type="checkbox"
          data-testid="use-system-time"
          checked={useSystemTime}
          onChange={(e) => setUseSystemTime(e.target.checked)}
        />
        Use system time
      </label>
      <BerlinClock enabled={!useSystemTime} />
      <DigitalClock
        enabled={!useSystemTime}
        currentTime={currentTime}
        onTimeChange={handleTimeChange}
      />
    </div>
  );
}
