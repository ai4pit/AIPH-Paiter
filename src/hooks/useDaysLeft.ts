export function daysUntil(target: Date): number {
  const now = new Date()
  const ms = target.setHours(23, 59, 59, 999) - now.getTime()
  return Math.max(0, Math.ceil(ms / (1000 * 60 * 60 * 24)))
}

export function useDaysLeft() {
  const certWithHonors = daysUntil(new Date(2026, 5, 7)) // 07.06.2026
  const certStandard = daysUntil(new Date(2026, 6, 12))  // 12.07.2026
  return { certWithHonors, certStandard }
}
