import { getAnalytics, isSupported, logEvent } from 'firebase/analytics'
import { app } from './firebase'

let analytics = null

if (app) {
  isSupported().then((ok) => {
    if (ok) analytics = getAnalytics(app)
  })
}

export function track(name, params) {
  if (analytics) logEvent(analytics, name, params)
}
