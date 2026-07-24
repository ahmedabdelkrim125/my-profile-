/*
# Portfolio Visitor Tracking

## Purpose
Track visitors to Ahmed Abdelkrim's portfolio website.

## Tables
- `visitors`
  - `id` (uuid, primary key)
  - `visited_at` (timestamptz, when the visit occurred)
  - `user_agent` (text, browser user agent)
  - `referrer` (text, how they found the site)
  - `language` (text, visitor browser language)

## Security
- RLS enabled, public insert and read (anon) since this is a public portfolio.
*/

CREATE TABLE IF NOT EXISTS visitors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visited_at timestamptz DEFAULT now(),
  user_agent text,
  referrer text,
  language text
);

ALTER TABLE visitors ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_visitors" ON visitors;
CREATE POLICY "anon_insert_visitors" ON visitors FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_select_visitors" ON visitors;
CREATE POLICY "anon_select_visitors" ON visitors FOR SELECT
TO anon, authenticated USING (true);
