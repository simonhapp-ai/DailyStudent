import { useSyncExternalStore } from 'react'
import { Banner } from './Banner'
import {
  APP_STORE_URL, IN_ALTER_HUELLE, WEB_ENDE_DATUM,
  beiHinweisAenderung, hinweisRuht, hinweisSpaeter,
} from '../../lib/webEnde'

// Ersetzt den UmstiegHinweis vom 18.09.2026. Der richtete sich nur an die alte
// iPhone-App und las die iOS-Fassung aus der Browserkennung, um den Store-Knopf
// unter iOS 26.5 wegzulassen. Safari friert diese Angabe seit Version 26 ein,
// deshalb steht die Voraussetzung jetzt immer im Text, und der Knopf ist immer da.

const useRuht = () => useSyncExternalStore(beiHinweisAenderung, hinweisRuht)

function StoreKnopf({ children }: { children: string }) {
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noreferrer"
      className="press-sm tap-44 inline-block whitespace-nowrap rounded-btn btn-mode px-3.5 py-2 text-[13px] font-semibold hover:opacity-90"
    >
      {children}
    </a>
  )
}

/** Auf jeder Seite, auch vor der Anmeldung. Bis „Später". */
export function WebEndeHinweis() {
  if (useRuht()) return null

  return (
    <div
      role="region"
      aria-label="Wichtiger Hinweis"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4"
      style={{ paddingTop: 'max(12px, calc(env(safe-area-inset-top, 0px) + 8px))' }}
    >
      <div className="hinweis-ein pointer-events-auto mx-auto max-w-lg rounded-card border border-border/60 bg-surface p-4 shadow-xl">
        <p className="text-balance text-[16px] font-bold leading-snug text-text-primary">
          {IN_ALTER_HUELLE ? 'Diese Version' : 'Die Web-App'} schließt am {WEB_ENDE_DATUM}
        </p>
        <p className="mt-1.5 text-[14px] leading-normal text-text-secondary">
          {IN_ALTER_HUELLE
            ? 'Hol dir vorher die neue DailyStudent-App (ab iOS 26.5). Melde dich mit '
              + 'demselben Konto an, dann sind deine Notizen wieder da.'
            : 'Danach gibt es DailyStudent nur noch als App für iPhone und iPad (ab iOS 26.5). '
              + 'Melde dich dort mit demselben Konto an, dann sind deine Notizen wieder da.'}
        </p>
        <p className="mt-1.5 text-[13px] leading-normal text-text-secondary">
          {IN_ALTER_HUELLE
            ? 'Im App Store steht nur „Öffnen“? Dann aktualisiere zuerst dein Gerät: '
              + 'Einstellungen › Allgemein › Softwareupdate.'
            : 'Kein passendes Gerät? Sichere bis dahin, was du behalten möchtest.'}
        </p>
        <div className="mt-3 flex items-center gap-2">
          <StoreKnopf>Zum App Store</StoreKnopf>
          <button
            onClick={hinweisSpaeter}
            className="press-sm tap-44 rounded-btn px-3 py-2 text-[13px] font-semibold text-text-primary"
          >
            Später
          </button>
        </div>
      </div>
    </div>
  )
}

/** Dauerhafte Zeile auf der Startseite, sobald der Hinweis weggetippt ist. */
export function WebEndeZeile() {
  if (!useRuht()) return null

  return (
    <Banner tone="warning" action={<StoreKnopf>App holen</StoreKnopf>}>
      {IN_ALTER_HUELLE ? 'Diese Version' : 'Die Web-App'} schließt am {WEB_ENDE_DATUM}.
      Hol dir vorher die App für iPhone und iPad.
    </Banner>
  )
}
