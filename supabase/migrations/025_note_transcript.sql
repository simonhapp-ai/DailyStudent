-- =============================================================================
-- 025 — Text von Fotos, und ab wann ein Konto seine Fotos selbst hat
-- Run this in: Supabase Dashboard → SQL Editor → New query → Paste → Run
-- Query speichern als: 025_note_transcript
-- =============================================================================
--
-- Seit App-Version 2.6 bleiben Fotos und Zeichnungen auf dem Gerät. Auf dem
-- Server liegt nur noch Text, also auch der Text, der auf den Bildern steht.
--
-- MUSS LAUFEN, BEVOR 2.6 IM APP STORE FREIGEGEBEN WIRD. Fehlt die Spalte, sichert
-- die App die Notiz trotzdem, aber ohne den Fototext.
--
-- Rein additiv: Bestehende Zeilen ändern sich nicht, Version 2.5 und die Web-App
-- laufen unverändert weiter. Die Zeilensicherheit (RLS) von user_notes und
-- profiles gilt auch für die neuen Spalten.

ALTER TABLE public.user_notes
  ADD COLUMN IF NOT EXISTS transcript TEXT;

COMMENT ON COLUMN public.user_notes.transcript IS
  'Text, der auf den Fotos und Zeichnungen der Notiz steht. '
  'NULL = noch nicht gelesen, leer = gelesen, aber kein Text darauf.';

-- Ohne Datum darf kein Foto dieses Kontos aus dem Eimer note-attachments
-- gelöscht werden: Dann ist nicht sicher, dass es auf einem Gerät liegt.
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS photos_local_at TIMESTAMPTZ;

COMMENT ON COLUMN public.profiles.photos_local_at IS
  'Wann die App zuletzt alle Fotos dieses Kontos vollständig auf einem Gerät hatte.';

-- Damit die Schnittstelle die Spalten sofort kennt.
NOTIFY pgrst, 'reload schema';
