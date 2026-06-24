import { useState } from "react";

export function useCurrentTime(): {
  currentTime: Date;
  setCurrentTime: React.Dispatch<React.SetStateAction<Date>>;
} {
  const [currentTime, setCurrentTime] = useState(new Date());
  return { currentTime, setCurrentTime };
}
