/*
# Add payment link to orders

1. Modified Tables
- `orders`: adds one new nullable column `payment_link` (text). It stores the
  business owner's Paystack payment link (or any other payment link) for the
  order, so it can be copied or shared with the customer over WhatsApp.
  No existing data is changed or removed; existing rows simply have no link yet.

2. Security
- No RLS changes needed. The table already has RLS enabled with public
  select/update policies for this no-sign-in app, and the existing table-level
  grants cover the new column automatically.

3. Notes
- The column is optional (nullable). The app validates that it is a valid
  http(s) URL before saving, but the database accepts any text.
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'orders'
      AND column_name = 'payment_link'
  ) THEN
    ALTER TABLE orders ADD COLUMN payment_link text;
  END IF;
END $$;
