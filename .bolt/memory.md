# Project memory

## Product intent & audience

- ChatSales AI: SaaS app helping Nigerian small businesses manage customer enquiries and generate sales replies.
- Authentication now exists (added during "authentication upgrade"): users sign in, and business data is private per account.
- Core value: paste a customer enquiry → get ready-to-send reply suggestions using local rules/templates. User manually copies and pastes into WhatsApp.
- Strictly no paid APIs, API keys, fake payments, or automated WhatsApp sending. No secrets in frontend.
- Orders have a Paystack payment-link field; app does NOT create links or process payments — users paste links from their own Paystack account.

## Brand personality & voice

- Professional, modern, practical, trustworthy.
- Tailored to Nigerian small-business context (phone numbers, local commerce language).

## Visual design & UX direction

- Clean white base with WhatsApp-inspired green (#128C7E) as primary accent.
- Lucide React icons (including logos); no other icon/UI-theme packages.
- Tailwind CSS utilities; React hooks; JSX; fully responsive (hamburger nav on mobile); hover states and smooth transitions.
- Demo/starter records visually badged "Demo data".
- Path alias `@/` → `src/`; avoid deep relative imports.

## Decisions, constraints & rationale

- Backend: Supabase; tables for products, FAQs, leads, orders (orders include `paystack_link` column).
- **Data privacy (RLS) — in place and verified against live DB:**
  - All four tables have `owner_id` (linked to `auth.users`, auto-filled on insert with signed-in user's id). Note: named `owner_id`, not `user_id` as originally requested.
  - Row Level Security enabled on all four tables; per-table policies for select/insert/update/delete restricted to owner (16 policies total). Signed-out users can read/write nothing.
  - Demo rows have NULL owner and remain visible to all signed-in users as shared starter data.
  - Enforcement is database-level only; no app screens, design, or features were changed (per explicit user constraint: no rebuild, no feature removal).
- Settings stored in browser (localStorage), not Supabase.
- Reply engine: client-side rule-based, matches enquiries against catalogue (price quotes, availability, delivery, payment options, bulk discounts) and FAQ library; up to 4 suggestions; copy-to-clipboard and edit-before-copy.
- Routing via react-router-dom; explicit landing and dashboard routes.
- Lead statuses: New / Replied / Won / Closed, with filter support.
- Forms validate required fields, numeric price, valid phone number; deletes require confirmation dialogs.
- Full CRUD for products, FAQs, leads.
- Paystack links entered/saved on Orders page; validation requires `https://` prefix; per-order buttons: Copy link (with fallback), Open in new tab, Share on WhatsApp (prefilled to customer's number).

## Open questions & assumptions

- Per-account privacy means two staff of the same business with separate accounts cannot see each other's records; shared-workspace/team feature would be needed if wanted.
- Reply engine quality depends on maintained product/FAQ data; no ML improvement loop yet.
- Settings persistence is per-browser only; not synced across devices.
- End-to-end Paystack flow (save → refresh → copy → open → WhatsApp share) reported but not yet user-verified on a real device.
- App cannot verify pasted Paystack links point to the intended payment.