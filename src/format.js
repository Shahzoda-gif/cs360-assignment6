const MS_PER_HOUR = 3600000;

export function elapsedHours(createdAt, nowText) {
  const createdDate = new Date(createdAt);
  const nowDate = new Date(nowText);

  if (Number.isNaN(createdDate.getTime()) || Number.isNaN(nowDate.getTime())) {
    return Number.NaN;
  }

  return (nowDate.getTime() - createdDate.getTime()) / MS_PER_HOUR;
}

export function hoursSince(createdAt, nowText) {
  const hours = elapsedHours(createdAt, nowText);
  if (Number.isNaN(hours)) {
    return Number.NaN;
  }

  return Math.max(0, Math.floor(hours));
}

export function formatAge(hours) {
  return `${hours}h`;
}