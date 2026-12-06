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

## Project rules
- All site content is read through query options in src/lib/content.ts; data currently lives in src/content/*.ts. Why: swapping to Lovable Cloud tables (admin dashboard later) changes only that file.
- Content types in src/content/types.ts mirror future DB tables (publishStatus draft/published/archived). Why: keeps the admin/DB migration mechanical.
- Store school, beneficiary count with its approximation flag, and program frequency as optional project fields. Why: project details display verified facts consistently without inferring exact counts or dates.
- Sections with no verified content are hidden (published flag + non-empty) or show a "coming soon" note; never invent org facts, projects or stats. Why: NGO must stay honest.
- Brand colors are tokens in src/styles.css (navy primary, off-white background, light-blue secondary). Why: restrained blue-led identity.
- New uploaded media uses managed asset pointers; external-host URLs must include the verified public Lovable asset origin, while existing public/images files remain host-relative. Why: Vercel cannot resolve Lovable's asset paths or missing local files on its own origin.
