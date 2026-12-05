# Project memory

## Product intent & audience

- Community/NGO-style site showcasing vocational training and charity projects (e.g., beauty parlour training, cleaning-product training, sweater/stationery distribution), with header/footer logo, project sections, and a photo gallery.

## Brand personality & voice

- Warm, community-oriented tone implied by content; no explicit brand guidance given yet.

## Visual design & UX direction

- Photo-heavy presentation; hero image on index, gallery with project photos.

## Decisions, constraints & rationale

- Deployment target is Vercel (vite-react).
- All images must live in `public/images` and be referenced by URL-safe file names (no spaces) — spaces in filenames broke assets on Vercel.
- Do not use Lovable-hosted asset URLs (`/__l5e/assets-v1/...`); they 404 outside Lovable. Prefer local public assets so builds are host-agnostic.
- Keep changes minimal; avoid adding unrequested gallery entries.

## Open questions & assumptions

- Three sweater/stationery distribution photos are missing from `public/images`; a kids photo is a temporary stand-in. Awaiting originals from user to swap in.
- Brand colors, typography, and voice preferences not yet specified.