export function secondsToMinutes(seconds: string | number, digits = 2) {
  const second = Number(seconds || 0);
  return (second / 60).toFixed(digits);
}

export function secondsToMinuteSeconds(seconds: string | number): string {
  const second = Math.max(0, Math.floor(Number(seconds || 0)));
  const minute = Math.floor(second / 60);
  const result = second % 60;
  return `${minute}m ${result}s`;
}
