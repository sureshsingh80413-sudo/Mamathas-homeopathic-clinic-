/*
# Create appointments table

1. New Tables
- `appointments`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - patient/client name
  - `age` (integer, not null)
  - `phone` (text, not null) - contact phone number
  - `problem` (text, not null) - description of the issue/reason for the appointment
  - `created_at` (timestamp, defaults to now)

2. Security
- Enable RLS on `appointments`.
- Grant SELECT, INSERT, UPDATE, DELETE to `anon` + `authenticated` so the app (which has no sign-in) can reach the table through the Data API.
- Allow anon + authenticated CRUD because the data is intentionally shared/public (single-tenant booking app).
*/

CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  age integer NOT NULL CHECK (age >= 0 AND age <= 150),
  phone text NOT NULL,
  problem text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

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
