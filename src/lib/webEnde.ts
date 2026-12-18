import { Capacitor } from '@capacitor/core'

// ── Die Web-App schließt ────────────────────────────────────────────────────
//
// Entschieden am 18.12.2026, Plan in PHOTOS_ON_DEVICE_PLAN.md: DailyStudent gibt
// es danach nur noch als native App. Datum und Store-Adresse stehen hier genau
// einmal, damit Hinweis und Startseite nie Verschiedenes behaupten.

export const APP_STORE_URL = 'https://apps.apple.com/de/app/dailystudent/id6795091937'

/** Geschützte Leerzeichen: Das Datum darf nicht über zwei Zeilen brechen. */
export const WEB_ENDE_DATUM = '3.\u00A0Januar\u00A02027'

/**
 * Läuft dieser Code in der alten iPhone-App? Die native App lädt diese Website
 * nicht — wer hier in einer nativen Hülle sitzt, hat zwangsläufig die alte
 * Fassung. Zum Ansehen im Browser: …/?hinweis=huelle
 */
export const IN_ALTER_HUELLE =
  Capacitor.isNativePlatform() ||
  new URLSearchParams(window.location.search).get('hinweis') === 'huelle'

// „Später" hält einen Tag. Länger wäre bei gut zwei Wochen Vorlauf zu viel Ruhe;
// wer den Hinweis wegtippt, soll ihn vor dem Schluss noch mehrmals sehen.
const RUHE_SCHLUESSEL = 'ds_web_ende_spaeter_v1'
const RUHE_DAUER = 24 * 60 * 60 * 1000

function liesRuhe(): boolean {
  try {
    const bis = localStorage.getItem(RUHE_SCHLUESSEL)
    return bis !== null && Date.now() < Number(bis)
  } catch {
    return false
  }
}

// Hinweis und Startseiten-Zeile teilen sich diesen Zustand: Die Zeile erscheint
// erst, wenn der Hinweis weggetippt ist — sonst stünde dasselbe zweimal da.
let ruht = liesRuhe()
const hoerer = new Set<() => void>()

export const hinweisRuht = () => ruht

export function beiHinweisAenderung(fn: () => void) {
  hoerer.add(fn)
  return () => { hoerer.delete(fn) }
}

export function hinweisSpaeter() {
  try {
    localStorage.setItem(RUHE_SCHLUESSEL, String(Date.now() + RUHE_DAUER))
  } catch {
    /* Kein Speicher — dann eben nur für diese Sitzung. */
  }
  ruht = true
  hoerer.forEach((fn) => fn())
}
