<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Architecture rules
- The Raksa household waste calendar uses a browser-safe weekly sorting routine and UTC calendar math with a Jakarta-local today marker, never official collection claims; why: one tested source keeps dates, category icons, and preparation consistent.
- Deer rendering is gated by a tested browser-safe path helper at the Nempo app shell; why: excluded program, Raksa, Garut Beans, and GGS paths never mount the animation, including on navigation.
- Raksa home icon navigation uses a scroll-snap paginated component and a tested browser-safe page splitter; why: menu overflow stays accessible by swipe and page indicators without adding rows.
- Raksa activity agendas share browser-safe data between home and the schedule leaf page; draft dates and locations use an explicit unconfirmed status independent of date presence, and inquiries use the existing WhatsApp contact; why: owner-requested proposed schedules must never imply confirmed events.
- Raksa waste-sale inquiries use a browser-safe validated multi-item helper and the existing consultation WhatsApp, without database persistence or invented rates; why: visitors can submit sorted materials while acceptance and pricing remain subject to team confirmation.
- Raksa AI waste suggestions run server-side via the AI Gateway SDK (default text model, strict JSON schema, photo as data URL ≤4 MB, nothing stored), never show prices, and only prefill the sale form; why: residents get guidance while the team still confirms acceptance.
- Raksa Bumi menu sections use explicit leaf routes and shared browser-safe section metadata, while program details keep the dynamic route and the same navigation shell; why: every home menu has a real destination and consistent navigation without duplicating content.
- Pahlawan Bumi volunteer content uses browser-safe shared data and a compact horizontal portrait strip on both home pages; sample identities are labeled, with inquiries through the existing WhatsApp contact; why: both entry points stay consistent without presenting fictional people as registered volunteers.
- Detailed Raksa program sections live in browser-safe `DETAIL_PROGRAM` keyed by program id and render through one shared section component; the Raksa footer is mounted once in `AppShellRaksa`; why: every program stays equally complete and every Raksa page shares one footer.
- Password-only team login may provision only the fixed shared identity after constant-time verification of a server-held secret and an error-checked empty-membership query, with manager access only; why: remix login remains simple without public signup, embedded credentials, or CMS escalation.
- Owner-approved worksheet recovery lives in database JSON/SQL, restored explicitly with insert-only matching; client-only hotel offers have a server-only read fallback when a remix has no saved package; why: recovery travels with code without exposing internal prices, seeding on page load, or overwriting newer quotes.
- Client-plan reads use the code-gated server-only recovery resolver for empty or unavailable Cloud data, cloning bundled snapshots and preferring successful saved quotes; why: remixes retain approved client content without public seeding, access bypasses, or overwriting later revisions.
- Travel offer cards share the plan's bonus renderer and hotel facility summaries use saved option facilities; why: offers stay consistent without inventing included services.
- Client hotel narratives derive shared activity inclusions, room details, and availability from the same saved options displayed in price cards via a browser-safe presentation helper; why: legacy package claims must not contradict the latest hotel quotes.
- Worksheet backups use database statement triggers and a bounded snapshot ring; manager-only authenticated functions download validated portable files and restore by atomic upsert, while worksheet multipliers persist in shared settings; why: all write paths are covered, internal data stays private, and remix recovery never deletes newer items.
- The worksheet reads and updates the latest UUID-keyed settings row, matching backup/restore selection; why: the migrated schema rejects the legacy text key and would otherwise lose shared markup changes.
- Client packages persist a selling-total snapshot and facility text, computed server-side from selected team rows; public code lookup returns only client-facing fields through a restricted database function; why: markup and vendor prices must remain internal and quotes must not drift after edits.
- Team base-price simulations and saved quotes share browser-safe row-aware math for participant, crew-day, bus-day, and MC-formation quantities; why: buses, MC and tour leaders must never inherit participant multipliers, and saved client totals must match the worksheet.
- Package-wide room allocation derives participant totals through a shared tested helper and is separate from hotel offer notes; why: general travel dates must not overwrite an individual hotel's availability.
- Public community applications and brand partnership proposals (the "Ajukan Kerja Sama" form on `/program`) must pass database-side field validation; site settings are admin-only, and public ticket reads require both an active ticket and an active parent event; why: direct Data API requests must not bypass form validation or reveal unpublished records.
- CMS admin is granted only by the `on_auth_user_confirmed_grant_admin` trigger (verified email in `admin_allowlist`) or an existing admin; login takes email or admin alias (`src/apps/cms/lib/admin-login.ts`); why: migrated admins get new auth IDs and must prove email ownership.
- Media pointers under `src/assets/` must be this project's own storage (re-upload via `lovable-assets create`); why: foreign pointers break once published.
- tsconfig strict extras (noUncheckedIndexedAccess, exactOptionalPropertyTypes, etc.) are off; why: the imported code was written without them.
- Some subdirectories have their own `AGENTS.md` (`src/apps/`, `scripts/ggs-hair-studio/`); read the nearest one before changing files there; why: those rules are scoped to that folder.
- Migrated from yuhiiii1212/remix-of-…-nemfo-website-migration-5 (same TanStack Start stack, copied as-is); schema of record is `drizzle/migrations/0000_nempo_baseline.sql` (rebuilt from `database/nempo-database.sql`, `docs/schema-baseline/` and the old generated types, built-in rows seeded inside it); later migrations only add/change; buckets come from the storage tool; anon policies never call `has_role`; why: the baseline cannot re-run and anon cannot run `has_role`.
- Team workspace tables (`team_*`) are open to active team members via `is_team_member()`; `profiles`, `team_members`, `team_access_roles` are managed by admins/managers via `is_team_manager()`; why: the original policies were not in the source repo, so access follows what the workspace screen shows.
- Rules for code under `src/` live in `src/AGENTS.md`; read it before changing files there; why: keeps this file within its size budget.
