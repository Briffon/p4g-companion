# Optional Supabase cloud sync (experimental)

No Supabase project has been created or connected. The site remains local-only until the owner authorizes and configures a project. Supabase offers a [free tier](https://supabase.com/pricing), with usage limits and inactive-project pausing; verify current pricing before selecting a plan. Avoid paid plans and add-ons unless separately authorized.

For an authorized project:

1. Apply [schema.sql](supabase/schema.sql) in its SQL editor. This creates one private save per authenticated account, enables row-level security, and exposes an authenticated compare-and-swap function. Review the SQL and access policies before running it.
2. In Supabase Auth, configure the deployed HTTPS site URL and allow its redirect URL; enable email magic links. The [Supabase Auth documentation](https://supabase.com/docs/reference/javascript/auth-signinwithotp) describes email sign-in. Supabase's default email provider is rate-limited and intended for limited testing; production email configuration may be needed.
3. In the companion settings enter the project HTTPS URL and its **publishable/anon key**. Never enter a secret or service-role key. Sign in using the email link. Cloud sync uses the same account on every device.
4. Export a JSON backup before enabling sync on an existing save. The first device uploads its local progress if no cloud record exists. If both sides differ, the app asks you which to keep and provides backups for both. Incoming saves require confirmation rather than automatic application while in-memory state synchronization is unresolved.

Sync includes progress, planner checklist/notes, and adaptive preferences. Changes saved offline remain local and are retried when online. Version checks prevent silent competing cloud updates; conflicting edits must be resolved manually, not merged. An applied cloud save reloads the app and stores a local recovery snapshot. Data is not end-to-end encrypted. Availability, authentication, SQL policies, actual cross-device operation, and account recovery must be verified on the configured project before relying on this feature. Continue exporting backups.
