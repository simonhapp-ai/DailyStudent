# Ankündigung: Ältere Fotos werden vom Server gelöscht

Geplante Löschung: **15. Februar 2027**. Mail 1 muss spätestens am 16. Januar raus sein, und Version 2.6 muss bis dahin im App Store stehen. Verschiebt sich das, auch `FOTOS_LOESCHUNG_DATUM` in `src/lib/appStore.ts` ändern.

| Wann | Was |
|---|---|
| Sobald 2.6 im App Store steht | Mail 1 an alle Besitzer von Fotos auf dem Server |
| 1. Februar | Mail 2 an alle, deren Fotos noch nicht auf einem Gerät liegen |
| 15. Februar | Löschen, erst nach eigenem OK |

## Empfänger

Im Supabase SQL Editor ausführen, speichern als `fotos_ankuendigung_empfaenger`, dann als CSV exportieren. Für Mail 2 erneut ausführen: Wer fertig ist, fällt von selbst heraus.

```sql
select distinct u.email
from storage.objects o
join auth.users u on u.id::text = (storage.foldername(o.name))[1]
left join public.profiles p on p.id = u.id
where o.bucket_id = 'note-attachments'
  and p.photos_local_at is null
  and u.email is not null;
```

Adressen mit `@privaterelay.appleid.com` kommen nur an, wenn die Absenderadresse vorher im Apple-Entwicklerkonto eingetragen ist: Certificates, Identifiers & Profiles → Services → Sign in with Apple for Email Communication.

## Mail 1

**Betreff:** Bitte einmal die App öffnen: Deine Fotos ziehen auf dein Gerät um

Hallo,

die Fotos und Zeichnungen in deinen Notizen liegen ab jetzt auf deinem Gerät und nicht mehr auf unserem Server. Ältere Fotos löschen wir dort am **15. Februar 2027**.

Damit du sie behältst:

1. Aktualisiere DailyStudent im App Store auf Version 2.6 oder neuer.
2. Öffne die App im WLAN und melde dich mit deinem bisherigen Konto an. Deine Fotos werden automatisch geladen.
3. Schau im Profil unter „Fotos und Zeichnungen“ nach. Steht dort nicht mehr „Ältere Fotos, die noch geladen werden“, ist alles da.

Der Text deiner Notizen bleibt in deinem Konto gesichert. Löschst du die App, sind auch die Fotos darin weg. Mit „Alle Fotos exportieren“ im Profil kannst du dir vorher eine Kopie sichern.

Du hast Android oder ein iPhone, auf dem iOS 26.5 nicht läuft? Antworte bis zum 10. Februar auf diese Mail, dann schicke ich dir deine Fotos.

Viele Grüße
Simon von DailyStudent

## Mail 2

**Betreff:** Am 15. Februar löschen wir deine älteren Fotos vom Server

Hallo,

deine älteren Fotos aus DailyStudent liegen noch nicht vollständig auf deinem Gerät. Am **15. Februar 2027** löschen wir sie von unserem Server. Danach können wir sie nicht wiederherstellen.

So behältst du sie: Aktualisiere DailyStudent im App Store, öffne die App im WLAN und lass sie offen, bis im Profil unter „Fotos und Zeichnungen“ nicht mehr „Ältere Fotos, die noch geladen werden“ steht.

Geht das auf deinem Gerät nicht? Antworte bis zum 10. Februar auf diese Mail, dann schicke ich dir deine Fotos.

Brauchst du die Fotos nicht mehr, musst du nichts tun. Der Text deiner Notizen bleibt gesichert.

Viele Grüße
Simon von DailyStudent
