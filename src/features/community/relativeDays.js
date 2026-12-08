export function pastLabel(days, t) {
  if (days <= 0) return t('community.today');
  if (days === 1) return t('community.yesterday');
  return t('community.daysAgo', { n: days });
}

export function futureLabel(days, t) {
  if (days <= 0) return t('community.today');
  if (days === 1) return t('community.tomorrow');
  return t('community.inDays', { n: days });
}