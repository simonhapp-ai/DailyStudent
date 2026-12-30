import type { ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Capacitor } from '@capacitor/core'
import { QrCode } from '../components/QrCode'
import { APP_STORE_URL, FOTOS_LOESCHUNG_DATUM, KONTAKT_MAIL, MINDEST_IOS, WEB_ENDE_DATUM } from '../lib/appStore'

// Ziel jedes „App laden"-Knopfs und aller alten Adressen. Wer von einer alten
// Adresse kommt, bringt `?webapp=1` mit und liest zuerst, was passiert ist.

const MAILTO = `mailto:${KONTAKT_MAIL}?subject=${encodeURIComponent('Meine Daten bei DailyStudent')}`

const SCHRITTE = [
  { titel: 'App laden', text: 'Kostenlos im App Store, für iPhone und iPad.' },
  { titel: 'Anmelden', text: 'Mit demselben Konto wie bisher: E-Mail, Google oder Apple.' },
  { titel: 'Weiterlernen', text: 'Notizen, Karteikarten und Lernzettel sind schon da.' },
]

function StoreKnopf({ className = '' }: { className?: string }) {
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener"
      className={`press-sm inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full px-8 text-[16px] font-bold text-white ${className}`}
      style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)', boxShadow: '0 8px 28px rgba(124,58,237,0.32)' }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
      </svg>
      Im App Store laden
    </a>
  )
}

function Telefon({ bild, alt, className = '' }: { bild: string; alt: string; className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-t-[34px] border-[6px] border-b-0 border-[#0B0714] bg-black ${className}`}
      style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.14)' }}
    >
      <img src={bild} alt={alt} width={640} height={1239} className="block h-auto w-full" />
    </div>
  )
}

function Frage({ titel, children }: { titel: string; children: ReactNode }) {
  return (
    <details className="frage group border-b border-[#160E28]/10 last:border-b-0">
      <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-[16px] font-semibold text-[#160E28]">
        {titel}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#483C5F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      <div className="max-w-[62ch] space-y-2 pb-5 text-[15px] leading-relaxed text-[#483C5F]">{children}</div>
    </details>
  )
}

export function AppHolenScreen() {
  const [params] = useSearchParams()
  const alteApp = Capacitor.isNativePlatform() || params.get('webapp') === 'huelle'
  const vonWebApp = alteApp || params.has('webapp')

  return (
    <div className="min-h-dvh bg-[#FAFAFD] text-[#160E28]">
      <header
        className="mx-auto flex max-w-6xl items-center px-5 lg:px-10"
        style={{ paddingTop: 'max(18px, calc(env(safe-area-inset-top, 0px) + 10px))' }}
      >
        <Link to="/" className="press-sm flex min-h-[44px] items-center gap-2.5" aria-label="DailyStudent, zur Startseite">
          <span className="h-8 w-8 overflow-hidden rounded-[10px]">
            <img src="/logo.png" alt="" className="h-full w-full object-cover" style={{ transform: 'scale(1.38)' }} />
          </span>
          <span className="text-[16px] font-bold tracking-tight">DailyStudent</span>
        </Link>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-16 lg:px-10">
        <section className="grid items-center gap-9 pt-8 md:grid-cols-2 md:gap-12 md:pt-12 lg:gap-20">
          <div>
            <h1
              className="text-balance font-black leading-[1.07]"
              style={{ fontSize: 'clamp(34px, 5vw, 58px)', letterSpacing: '-0.032em' }}
            >
              {alteApp ? 'Hol dir die neue DailyStudent-App.' : vonWebApp ? 'DailyStudent ist jetzt eine App.' : 'DailyStudent für iPhone und iPad.'}
            </h1>
            <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-[#483C5F]">
              {alteApp
                ? <>Diese alte Version ist seit dem {WEB_ENDE_DATUM} geschlossen. Dein Konto und deine Notizen findest du in der neuen App wieder.</>
                : vonWebApp
                  ? <>Die Web-App ist seit dem {WEB_ENDE_DATUM} geschlossen. Dein Konto und deine Notizen findest du in der App wieder.</>
                  : 'Aus deinen Notizen werden Karteikarten, Lernzettel und Probeklausuren. Alles an einem Ort, auch unterwegs.'}
            </p>

            <div className="mt-7">
              <StoreKnopf className="w-full sm:w-auto" />
              <p className="mt-3 text-center text-[14px] text-[#483C5F] sm:text-left">Kostenlos. Ab iOS&nbsp;{MINDEST_IOS}.</p>
            </div>

            <div className="mt-8 hidden items-center gap-5 rounded-[22px] border border-[#160E28]/10 bg-white p-4 pr-6 md:inline-flex">
              <QrCode className="h-[112px] w-[112px] shrink-0" />
              <p className="max-w-[22ch] text-[15px] leading-snug text-[#483C5F]">
                <span className="block font-bold text-[#160E28]">Am Computer?</span>
                Scanne den Code mit der Kamera deines iPhones oder iPads.
              </p>
            </div>
          </div>

          <div
            className="relative mx-auto aspect-[100/104] w-full max-w-[520px] overflow-hidden rounded-[32px]"
            style={{ background: 'radial-gradient(ellipse 80% 55% at 70% 0%, rgba(167,139,250,0.34), transparent 65%), linear-gradient(160deg, #2A1B5C, #160E28)' }}
          >
            <Telefon
              bild="/app-klausur.webp"
              alt="Der Klausurenmodus mit Karteikarten, Blurting, Lernzettel und Probeklausur"
              className="absolute right-[6%] top-[17%] w-[50%]"
            />
            <Telefon
              bild="/app-unterricht.webp"
              alt="Der Unterrichtsmodus mit allen Fächern und Notizen"
              className="absolute left-[6%] top-[9%] w-[52%]"
            />
          </div>
        </section>

        {vonWebApp && (
          <section className="mt-16 md:mt-24" aria-labelledby="weiter">
            <h2 id="weiter" className="text-[26px] font-black tracking-tight md:text-[32px]">So machst du weiter</h2>
            <ol className="mt-6 grid gap-6 md:grid-cols-3 md:gap-8">
              {SCHRITTE.map((s, i) => (
                <li key={s.titel} className="flex gap-4 md:block">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#160E28] text-[15px] font-bold text-white">{i + 1}</span>
                  <div className="md:mt-4">
                    <p className="text-[17px] font-bold">{s.titel}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#483C5F]">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="mt-16 md:mt-24" aria-labelledby="fragen">
          <h2 id="fragen" className="text-[26px] font-black tracking-tight md:text-[32px]">Gut zu wissen</h2>
          <div className="mt-4 rounded-[24px] border border-[#160E28]/10 bg-white px-5 md:px-7">
            <Frage titel="Läuft die App auf meinem Gerät?">
              <p>
                Du brauchst ein iPhone oder iPad mit iOS beziehungsweise iPadOS {MINDEST_IOS} oder neuer. Welche Version du hast, steht unter
                Einstellungen, Allgemein, Info. Ein Update findest du unter Einstellungen, Allgemein, Softwareupdate.
              </p>
            </Frage>
            <Frage titel="Im App Store steht nur „Öffnen“. Was nun?">
              <p>
                Dann hast du noch die alte Version, und dein Gerät braucht zuerst ein iOS-Update. Installiere iOS&nbsp;{MINDEST_IOS} oder neuer und
                aktualisiere danach DailyStudent im App Store.
              </p>
            </Frage>
            <Frage titel="Was ist mit meinen Notizen und Fotos?">
              <p>
                Deine Notizen hängen an deinem Konto. Melde dich in der App mit demselben Konto an, dann sind sie da. Fotos, die schon gesichert
                wurden, lädt die App nach.
              </p>
              <p>Neue Fotos bleiben auf dem Gerät, mit dem du sie aufnimmst.</p>
              <p>
                Ältere Fotos löschen wir am {FOTOS_LOESCHUNG_DATUM} von unserem Server. Öffne die App vorher einmal im WLAN, damit sie auf
                deinem Gerät liegen. Der Text deiner Notizen bleibt gesichert.
              </p>
            </Frage>
            <Frage titel="Ich habe Android oder ein älteres iPhone.">
              <p>
                Dafür gibt es DailyStudent leider nicht. Wenn du deine Notizen als Text haben oder dein Konto löschen möchtest, schreib uns an{' '}
                <a href={MAILTO} className="font-semibold text-[#160E28] underline underline-offset-2">{KONTAKT_MAIL}</a>. Nutze dafür die
                E-Mail-Adresse deines Kontos.
              </p>
            </Frage>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#160E28]/10 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-5 text-[14px] text-[#483C5F] lg:px-10">
          <span>© 2027 Simon Happ</span>
          <nav className="flex gap-5" aria-label="Rechtliches">
            {[['/impressum', 'Impressum'], ['/datenschutz', 'Datenschutz'], ['/agb', 'AGB']].map(([ziel, name]) => (
              <Link key={ziel} to={ziel} className="flex min-h-[44px] items-center hover:text-[#160E28]">{name}</Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  )
}
