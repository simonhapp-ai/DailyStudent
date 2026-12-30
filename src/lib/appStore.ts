// Alles, was die Website über die App behauptet, steht hier genau einmal.

export const APP_STORE_URL = 'https://apps.apple.com/de/app/dailystudent/id6795091937'

/** Mindestversion der App im Store. Nach jedem Release prüfen. */
export const MINDEST_IOS = '26.5'

export const WEB_ENDE_DATUM = '3.\u00A0Januar\u00A02027'

/** Kontakt für Auskunft und Löschung — dieselbe Adresse wie im Impressum.
 *  (datenschutz@dailystudent.de kann keine Mails empfangen: kein MX-Eintrag.) */
export const KONTAKT_MAIL = 'simon.happ@gmx.de'

/**
 * Ab wann ältere Fotos vom Server gelöscht werden. Muss mindestens 30 Tage nach
 * der Ankündigungsmail und nach dem Erscheinen von Version 2.6 liegen.
 */
export const FOTOS_LOESCHUNG_DATUM = '15.\u00A0Februar\u00A02027'
