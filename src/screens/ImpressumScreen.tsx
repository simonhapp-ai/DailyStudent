import { Rechtsseite } from '../components/Rechtsseite'

const SECTIONS = [
  {
    title: 'Angaben gem. § 5 DDG',
    rows: [
      { label: 'Betreiber', value: 'Simon Happ Social Media' },
      { label: 'Inhaber', value: 'Simon Happ' },
      { label: 'Anschrift', value: 'Henners Hof 13\n21217 Seevetal' },
    ],
  },
  {
    title: 'Kontakt',
    rows: [
      { label: 'E-Mail', value: 'simon.happ@gmx.de' },
    ],
  },
  {
    title: 'Steuerliche Angaben',
    rows: [
      { label: 'Steuernummer', value: 'Bitte beim zuständigen Finanzamt erfragen — wird nachgetragen.' },
    ],
  },
  {
    title: 'Verantwortlich für den Inhalt gem. § 18 Abs. 2 MStV',
    rows: [
      { label: 'Name', value: 'Simon Happ' },
      { label: 'Anschrift', value: 'Henners Hof 13, 21217 Seevetal' },
    ],
  },
  {
    title: 'Haftungsausschluss',
    rows: [
      {
        label: 'KI-Inhalte',
        value: 'Die KI-generierten Lernmaterialien (Smart Notes, Karteikarten, Probeklausuren, Lernpläne) werden automatisch erstellt und können Fehler enthalten. Sie ersetzen nicht die eigenständige Prüfung der Inhalte anhand offizieller Unterrichtsmaterialien.',
      },
      {
        label: 'Externe Links',
        value: 'Trotz sorgfältiger Kontrolle übernehmen wir keine Haftung für Inhalte externer Links. Für verlinkte Seiten sind ausschließlich deren Betreiber verantwortlich.',
      },
    ],
  },
]

export function ImpressumScreen() {
  return (
    <Rechtsseite titel="Impressum" unterzeile="Angaben gem. § 5 DDG">
      <div className="mt-5 space-y-3">
        {SECTIONS.map((section) => (
          <div key={section.title} className="bg-surface rounded-card shadow-card-adaptive border border-border/60 overflow-hidden">
            <div className="px-4 py-3 border-b border-border/40">
              <p className="text-text-primary font-semibold text-[14px]">{section.title}</p>
            </div>
            {section.rows.map((row, i) => (
              <div
                key={row.label}
                className={`px-4 py-3 flex items-start gap-3 ${i < section.rows.length - 1 ? 'border-b border-border/40' : ''}`}
              >
                <span className="text-text-muted text-[13px] shrink-0 w-[110px]">{row.label}</span>
                <span className="text-text-primary text-[13px] leading-relaxed flex-1 whitespace-pre-line">{row.value}</span>
              </div>
            ))}
          </div>
        ))}

        <p className="text-text-muted text-[11px] px-1 leading-relaxed pb-4">
          Stand: Januar 2027
        </p>
      </div>
    </Rechtsseite>
  )
}
