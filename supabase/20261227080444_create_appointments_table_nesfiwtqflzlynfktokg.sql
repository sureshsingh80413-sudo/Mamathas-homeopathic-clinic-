/*
# Create appointments table (idempotent, safe to re-run)

1. New Tables
- `appointments`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null)
  - `age` (text, not null)
  - `phone` (text, not null)
  - `problem` (text, not null)
  - `created_at` (timestamp, defaults to now)

2. Modified Tables
- If `appointments` already exists from an earlier setup, its `age` column (previously a
  whole number with a 0-150 range rule) is converted to text to match the latest requirement.

3. Security
- Enable RLS on `appointments`.
- Grant SELECT, INSERT, UPDATE, DELETE to `anon` + `authenticated` so the Data API can reach the table.
- Allow anon + authenticated CRUD because the data is intentionally shared/public (single-tenant booking app, no sign-in).
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema = 'public' AND table_name = 'appointments'
  ) THEN
    CREATE TABLE appointments (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      name text NOT NULL,
      age text NOT NULL,
      phone text NOT NULL,
      problem text NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    );
  ELSE
    -- Drop the numeric range check before converting age to text.
    ALTER TABLE appointments DROP CONSTRAINT IF EXISTS appointments_age_check;
    ALTER TABLE appointments ALTER COLUMN age TYPE text USING age::text;
  END IF;
END $$;

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON appointments TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view appointments" ON appointments;
CREATE POLICY "Anyone can view appointments" ON appointments
FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can create appointments" ON appointments;
CREATE POLICY "Anyone can create appointments" ON appointments
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can update appointments" ON appointments;
CREATE POLICY "Anyone can update appointments" ON appointments
FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can delete appointments" ON appointments;
CREATE POLICY "Anyone can delete appointments" ON appointments
FOR DELETE
TO anon, authenticated
USING (true);
