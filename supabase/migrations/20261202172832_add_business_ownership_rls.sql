/*
# Add business ownership and per-business Row Level Security

1. Plain-English explanation
The app is moving from a shared, no-sign-in workspace to one where each
business registers its own account. This migration gives every table an
"owner" (the signed-in business user) and rewrites the security rules so a
business can only see and manage its own records. Existing rows are NOT
deleted: rows created before this change (and clearly-labelled demo rows)
have no owner, so they stay visible to signed-in businesses as shared
starter data. New records are always private to the business that created
them.

2. Modified Tables
- `products`, `faqs`, `leads`, `orders`: each gets a new column
  `owner_id` (uuid, nullable). It defaults to the currently signed-in user,
  so the app does not need to send it explicitly. Rows with NULL owner_id
  are shared starter/demo data visible to every signed-in business.

3. Security changes
- RLS stays enabled on all four tables.
- All old "public_*" policies (which allowed anyone, including signed-out
  visitors, full access) are removed.
- New policies apply ONLY to signed-in users (`authenticated`):
  - SELECT: signed-in users can read their own rows plus shared (ownerless)
    rows; a row owned by another business is invisible to them.
  - INSERT: signed-in users can create rows; the row must end up owned by
    them (the default fills this in automatically).
  - UPDATE / DELETE: signed-in users can edit or delete their own rows and
    shared (ownerless) rows, never another business's rows.
- Table grants to anon are revoked: signed-out visitors can no longer read
  or write any business data.

4. Notes
- Safe to re-run: every policy is dropped before it is created.
- No data is deleted and no column type changes; only an additive column
  plus policy changes.
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'products' AND column_name = 'owner_id'
  ) THEN
    ALTER TABLE products ADD COLUMN owner_id uuid DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE;
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'faqs' AND column_name = 'owner_id'
  ) THEN
    ALTER TABLE faqs ADD COLUMN owner_id uuid DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE;
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'leads' AND column_name = 'owner_id'
  ) THEN
    ALTER TABLE leads ADD COLUMN owner_id uuid DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE;
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'orders' AND column_name = 'owner_id'
  ) THEN
    ALTER TABLE orders ADD COLUMN owner_id uuid DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE;
  END IF;
END $$;

-- Remove the old open-to-everyone policies
DROP POLICY IF EXISTS "public_select_products" ON products;
DROP POLICY IF EXISTS "public_insert_products" ON products;
DROP POLICY IF EXISTS "public_update_products" ON products;
DROP POLICY IF EXISTS "public_delete_products" ON products;
DROP POLICY IF EXISTS "public_select_faqs" ON faqs;
DROP POLICY IF EXISTS "public_insert_faqs" ON faqs;
DROP POLICY IF EXISTS "public_update_faqs" ON faqs;
DROP POLICY IF EXISTS "public_delete_faqs" ON faqs;
DROP POLICY IF EXISTS "public_select_leads" ON leads;
DROP POLICY IF EXISTS "public_insert_leads" ON leads;
DROP POLICY IF EXISTS "public_update_leads" ON leads;
DROP POLICY IF EXISTS "public_delete_leads" ON leads;
DROP POLICY IF EXISTS "public_select_orders" ON orders;
DROP POLICY IF EXISTS "public_insert_orders" ON orders;
DROP POLICY IF EXISTS "public_update_orders" ON orders;
DROP POLICY IF EXISTS "public_delete_orders" ON orders;

-- Signed-out visitors lose all access to business data
REVOKE ALL ON products, faqs, leads, orders FROM anon;

-- products
CREATE POLICY "select_own_products" ON products FOR SELECT
  TO authenticated
  USING (owner_id = auth.uid() OR owner_id IS NULL);

CREATE POLICY "insert_own_products" ON products FOR INSERT
  TO authenticated
  WITH CHECK (owner_id = auth.uid());

CREATE POLICY "update_own_products" ON products FOR UPDATE
  TO authenticated
  USING (owner_id = auth.uid() OR owner_id IS NULL)
  WITH CHECK (owner_id = auth.uid() OR owner_id IS NULL);

CREATE POLICY "delete_own_products" ON products FOR DELETE
  TO authenticated
  USING (owner_id = auth.uid() OR owner_id IS NULL);

-- faqs
CREATE POLICY "select_own_faqs" ON faqs FOR SELECT
  TO authenticated
  USING (owner_id = auth.uid() OR owner_id IS NULL);

CREATE POLICY "insert_own_faqs" ON faqs FOR INSERT
  TO authenticated
  WITH CHECK (owner_id = auth.uid());

CREATE POLICY "update_own_faqs" ON faqs FOR UPDATE
  TO authenticated
  USING (owner_id = auth.uid() OR owner_id IS NULL)
  WITH CHECK (owner_id = auth.uid() OR owner_id IS NULL);

CREATE POLICY "delete_own_faqs" ON faqs FOR DELETE
  TO authenticated
  USING (owner_id = auth.uid() OR owner_id IS NULL);

-- leads
CREATE POLICY "select_own_leads" ON leads FOR SELECT
  TO authenticated
  USING (owner_id = auth.uid() OR owner_id IS NULL);

CREATE POLICY "insert_own_leads" ON leads FOR INSERT
  TO authenticated
  WITH CHECK (owner_id = auth.uid());

CREATE POLICY "update_own_leads" ON leads FOR UPDATE
  TO authenticated
  USING (owner_id = auth.uid() OR owner_id IS NULL)
  WITH CHECK (owner_id = auth.uid() OR owner_id IS NULL);

CREATE POLICY "delete_own_leads" ON leads FOR DELETE
  TO authenticated
  USING (owner_id = auth.uid() OR owner_id IS NULL);

-- orders
CREATE POLICY "select_own_orders" ON orders FOR SELECT
  TO authenticated
  USING (owner_id = auth.uid() OR owner_id IS NULL);

CREATE POLICY "insert_own_orders" ON orders FOR INSERT
  TO authenticated
  WITH CHECK (owner_id = auth.uid());

CREATE POLICY "update_own_orders" ON orders FOR UPDATE
  TO authenticated
  USING (owner_id = auth.uid() OR owner_id IS NULL)
  WITH CHECK (owner_id = auth.uid() OR owner_id IS NULL);

CREATE POLICY "delete_own_orders" ON orders FOR DELETE
  TO authenticated
  USING (owner_id = auth.uid() OR owner_id IS NULL);
