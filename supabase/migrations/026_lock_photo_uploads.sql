-- =============================================================================
-- 026 — Keine neuen Fotos mehr auf dem Server
-- Run this in: Supabase Dashboard → SQL Editor → New query → Paste → Run
-- Query speichern als: 026_lock_photo_uploads
-- =============================================================================
--
-- ERST AUSFÜHREN, WENN DIE WEB-APP GESCHLOSSEN IST (3. Januar 2027). Vorher
-- verlören Nutzer der Web-App ihre neuen Fotos, ohne es zu merken.
--
-- Lesen und Löschen bleiben erlaubt: Die App holt ältere Fotos weiter herunter.
-- Version 2.6 lädt nichts mehr hoch. In 2.5 schlägt das Hochladen fehl, das
-- Foto bleibt dann auf dem Gerät.
--
-- Gelöscht wird hier nichts.
--
-- Rückgängig: die Regeln "Users can upload own note attachments" und
-- "Users can update own note attachments" aus 007 erneut anlegen.

BEGIN;

DROP POLICY IF EXISTS "Users can upload own note attachments" ON storage.objects;
DROP POLICY IF EXISTS "Users can update own note attachments" ON storage.objects;

-- Bricht ab und ändert nichts, falls eine andere Regel das Hochladen noch
-- erlaubt oder das Lesen nicht mehr erlaubt ist.
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'storage' AND tablename = 'objects'
      AND permissive = 'PERMISSIVE' AND cmd IN ('INSERT', 'UPDATE', 'ALL')
  ) THEN
    RAISE EXCEPTION 'Es gibt noch eine Regel, die Hochladen oder Ändern erlaubt.';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'storage' AND tablename = 'objects'
      AND policyname = 'Users can read own note attachments' AND cmd = 'SELECT'
  ) THEN
    RAISE EXCEPTION 'Die Leseregel fehlt. Ältere Fotos ließen sich nicht mehr laden.';
  END IF;
END $$;

COMMIT;
