export const isSnowSeason = (date: Date): boolean => {
  const month = date.getMonth()
  return month === 11 || month <= 1
}
