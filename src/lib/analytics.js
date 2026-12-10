import { getAnalytics, isSupported, logEvent } from 'firebase/analytics'
import { app } from './firebase'

let analytics = null

function isDebugMode() {
  return (
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('debug_mode') === '1'
  )
}

if (app) {
  isSupported().then((ok) => {
    if (ok) analytics = getAnalytics(app)
  })
}

export function track(name, params = {}) {
  if (!analytics) return
  const payload = isDebugMode() ? { ...params, debug_mode: true } : params
  logEvent(analytics, name, payload)
}
