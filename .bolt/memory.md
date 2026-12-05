# Project memory

## Product intent & audience

- Site for **One Step for Change**, an NGO based in Sirutar, Bhaktapur, Nepal; established 2019. Tagline: "One Step at a Time. Together, We Create Change."
- Sections/pages: Home, About Us, Our Work, Projects (with category filters), News, Contact, Get Involved; project detail pages.
- Projects represent community support programs; example: annual Education & Child Welfare programs (e.g., sweater/stationery distribution to ~50 students at Lalit Kalyan Basic School, Lalitpur).
- Audience: donors, volunteers, and community supporters of Nepali charitable projects; contact details partially pending (location Sirutar, Bhaktapur confirmed; more details to be added when confirmed).

## Brand personality & voice

- Warm, community-focused, hopeful, humble; emphasizes ongoing annual support and "needy students in different communities."

## Visual design & UX direction

- Photo gallery pattern on project detail pages: cover/hero image plus a three-image gallery with captions.
- Project detail pages show structured metadata: Status (e.g., Completed), Category, Location, School, Beneficiaries, Frequency.
- Project cards include title, short summary, and location line.
- Project categories used as filters: e.g., Education & Child Welfare.

## Decisions, constraints & rationale

- Project detail galleries wired to `public/images` filenames; missing image files are a known blocker — code references them but files must be added for deployment (e.g., Vercel).
- Build is a Vite + React app; verified building successfully after changes.
- Footer includes Organisation links (About Us, Get Involved, Contact), Explore links (Our Work, Our Projects, News & Updates, Contact), location, copyright "© 2026 One Step for Change. All rights reserved."

## Open questions & assumptions

- Three gallery photo files for the Sweater and Stationery project are not yet in `public/images`; awaiting user to re-upload.
- Full contact details for the organization are unconfirmed and pending.