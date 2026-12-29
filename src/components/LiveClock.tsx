import { useEffect, useState } from 'react';

export function LiveClock() {
  const [time, setTime] = useState(() => formatBoston());

  useEffect(() => {
    const id = setInterval(() => setTime(formatBoston()), 1000);
    return () => clearInterval(id);
  }, []);

  return <span className="font-mono text-[11px] tracking-wider text-[#5A5C60]">{time}</span>;
}

function formatBoston(): string {
  try {
    const formatted = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
    return `BOSTON ${formatted} ET`;
  } catch {
    return 'GREATER BOSTON, MA';
  }
}
