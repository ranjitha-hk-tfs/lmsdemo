export function leaders(groups) {
  if (!groups.length) return [];
  const maximum = Math.max(...groups.map(group => group.count));
  return groups.filter(group => group.count === maximum).map(group => group.name);
}

export function isDashboardData(data) {
  const validGroups = groups => Array.isArray(groups) && groups.every(group => typeof group.name === 'string' && Number.isSafeInteger(group.count) && group.count > 0);
  return data && Number.isSafeInteger(data.total) && data.total >= 0 && validGroups(data.courses) && validGroups(data.locations)
    && data.courses.reduce((sum, group) => sum + group.count, 0) === data.total
    && data.locations.reduce((sum, group) => sum + group.count, 0) === data.total;
}
