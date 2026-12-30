export function retryClock(deadline, now = Date.now()) {
  const seconds = Math.ceil((deadline - now) / 1000)
  if (seconds <= 0) return null
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((part) => String(part).padStart(2, '0'))
    .join(':')
}
