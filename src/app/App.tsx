import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Capacitor } from '@capacitor/core'
import { Analytics } from '@vercel/analytics/react'
import { CookieBanner } from '../components/CookieBanner'
import { analyticsAllowed, hasConsent, saveConsent } from '../lib/consent'
import { LandingScreen } from '../screens/LandingScreen'
import { AppHolenScreen } from '../screens/AppHolenScreen'
import { ImpressumScreen } from '../screens/ImpressumScreen'
import { DatenschutzScreen } from '../screens/DatenschutzScreen'
import { AGBScreen } from '../screens/AGBScreen'

// DailyStudent gibt es seit dem 3. Januar 2027 nur noch als native App. Diese
// Website stellt sie vor, führt in den App Store und trägt die Rechtstexte.
// `api/*` gehört weiter dazu: Darüber spricht die App mit der KI.

function Erscheinungsbild() {
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const setzen = () => document.documentElement.classList.toggle('dark', mq.matches)
    setzen()
    mq.addEventListener('change', setzen)
    return () => mq.removeEventListener('change', setzen)
  }, [])
  return null
}

function NachOben() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

/** In der alten iPhone-App hilft keine Vorstellung, nur der Weg zur neuen. */
function Startseite() {
  if (Capacitor.isNativePlatform()) return <Navigate to="/app?webapp=1" replace />
  return <LandingScreen />
}

export function App() {
  const [consentGiven, setConsentGiven] = useState(hasConsent)
  const [analyticsOn, setAnalyticsOn] = useState(analyticsAllowed)

  const handleConsent = (analytics: boolean) => {
    saveConsent(analytics)
    setConsentGiven(true)
    setAnalyticsOn(analytics)
  }

  return (
    <BrowserRouter>
      <Erscheinungsbild />
      <NachOben />
      <Routes>
        <Route path="/" element={<Startseite />} />
        <Route path="/app" element={<AppHolenScreen />} />
        <Route path="/impressum" element={<ImpressumScreen />} />
        <Route path="/datenschutz" element={<DatenschutzScreen />} />
        <Route path="/agb" element={<AGBScreen />} />
        {/* Alte Adressen leitet schon vercel.json um. Das hier fängt den Rest. */}
        <Route path="/landing" element={<Navigate to="/" replace />} />
        <Route path="/profil/impressum" element={<Navigate to="/impressum" replace />} />
        <Route path="/profil/datenschutz" element={<Navigate to="/datenschutz" replace />} />
        <Route path="/profil/agb" element={<Navigate to="/agb" replace />} />
        <Route path="*" element={<Navigate to="/app?webapp=1" replace />} />
      </Routes>
      {!consentGiven && <CookieBanner onConsent={handleConsent} />}
      {analyticsOn && <Analytics />}
    </BrowserRouter>
  )
}
