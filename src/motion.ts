export function tap(ms = 8) {
  try {
    navigator.vibrate?.(ms)
  } catch {
    /* unsupported */
  }
}

export function viewMotion(name: string) {
  if (name === 'success') return 'view-complete'
  if (name === 'payment') return 'view-progress'
  if (name === 'doctor' || name === 'doctors') return 'view-forward'
  if (name === 'schedule' || name === 'confirm') return 'view-focus'
  if (name === 'waiting' || name === 'preConsult' || name === 'video' || name === 'checkin' || name === 'ready')
    return 'view-calm'
  if (name === 'prep' || name === 'taken') return 'view-focus'
  if (name === 'onboard' || name === 'onboardCare' || name === 'onboardArrive' || name === 'location' || name === 'splash')
    return 'view-soft'
  if (name === 'tabs') return 'view-tab'
  return 'view-soft'
}
