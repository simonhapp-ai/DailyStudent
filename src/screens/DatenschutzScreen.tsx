import { useState } from 'react'
import { Rechtsseite } from '../components/Rechtsseite'
import { clearConsent, getConsent } from '../lib/consent'
import { KONTAKT_MAIL } from '../lib/appStore'
import { DATENSCHUTZ_SECTIONS } from '../data/datenschutzContent'

export function DatenschutzScreen() {
  const [consentReset, setConsentReset] = useState(false)
  const currentConsent = getConsent()

  return (
    <Rechtsseite titel="Datenschutz" unterzeile="Datenschutzerklärung gem. DSGVO · Stand: Januar 2027">
      <div className="mt-5 space-y-3">
        {DATENSCHUTZ_SECTIONS.map((s) => (
          <div key={s.title} className="bg-surface rounded-card shadow-card-adaptive border border-border/60 p-4">
            <p className="text-text-primary font-semibold text-[15px] mb-2">{s.title}</p>
            <p className="text-text-secondary text-[13px] leading-relaxed whitespace-pre-line">{s.text}</p>
          </div>
        ))}

        {/* ── Cookie-Einstellungen ─────────────────────────────── */}
        <div>
          <h2 className="section-label mb-2.5">Cookie-Einstellungen</h2>
          <div className="bg-surface rounded-card shadow-card-adaptive border border-border/60 p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-text-primary font-semibold text-[14px]">Notwendige Cookies</p>
                <p className="text-text-muted text-[12px] mt-0.5">Merkt sich deine Auswahl hier</p>
              </div>
              <span className="mt-0.5 shrink-0 rounded-full bg-green-500/15 px-2 py-0.5 text-[11px] font-semibold text-green-500">
                Aktiv
              </span>
            </div>
            <div className="h-px bg-border/30" />
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-text-primary font-semibold text-[14px]">Analytics (Vercel)</p>
                <p className="text-text-muted text-[12px] mt-0.5">Anonyme Seitenstatistiken</p>
              </div>
              {currentConsent === null ? (
                <span className="mt-0.5 shrink-0 rounded-full bg-border/40 px-2 py-0.5 text-[11px] font-semibold text-text-muted">
                  Ausstehend
                </span>
              ) : currentConsent.analytics ? (
                <span className="mt-0.5 shrink-0 rounded-full bg-green-500/15 px-2 py-0.5 text-[11px] font-semibold text-green-500">
                  Akzeptiert
                </span>
              ) : (
                <span className="mt-0.5 shrink-0 rounded-full bg-border/40 px-2 py-0.5 text-[11px] font-semibold text-text-muted">
                  Abgelehnt
                </span>
              )}
            </div>
            {consentReset ? (
              <p className="text-[12px] text-green-500 font-medium pt-1">
                Einstellungen zurückgesetzt — beim nächsten Laden erscheint der Banner erneut.
              </p>
            ) : (
              <button
                onClick={() => {
                  clearConsent()
                  setConsentReset(true)
                }}
                className="w-full mt-1 py-2.5 rounded-btn border border-border/60 text-text-secondary text-[13px] font-medium press-sm hover:bg-surface-hover transition-colors"
              >
                Cookie-Einstellungen zurücksetzen
              </button>
            )}
          </div>
        </div>

        <div className="pt-3">
          <h2 className="section-label mb-2.5">Konto und Daten löschen</h2>
          <div className="bg-surface rounded-card shadow-card-adaptive border border-border/60 p-4 text-[13px] leading-relaxed text-text-secondary space-y-2">
            <p>In der App unter Profil, Konto, „Konto löschen“. Damit werden dein Konto und alle Daten endgültig gelöscht.</p>
            <p>
              Du kannst die App nicht benutzen? Schreib von der E-Mail-Adresse deines Kontos an{' '}
              <a href={`mailto:${KONTAKT_MAIL}?subject=${encodeURIComponent('Konto löschen')}`} className="font-semibold text-text-primary underline underline-offset-2">{KONTAKT_MAIL}</a>.
            </p>
          </div>
        </div>
      </div>
    </Rechtsseite>
  )
}
