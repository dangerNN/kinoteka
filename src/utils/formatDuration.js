export function formatDuration(minutesValue) {
  const totalMinutes = Number(minutesValue);
  if (!Number.isFinite(totalMinutes) || totalMinutes < 0) {
    return '—';
  }

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) {
    return `${minutes} хв`;
  }

  return `${hours} год ${minutes} хв`;
}