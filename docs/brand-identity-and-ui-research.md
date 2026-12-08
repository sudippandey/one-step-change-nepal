# Brand Identity & UI Research — One Step for Change

Status: research and design recommendation for the next iteration. This is not approval to replace the logo or deploy a redesign. The original logo artwork must be sampled and reviewed before the final palette is locked.

## Executive recommendation

The current site is a restrained, editorial, minimal website. It is not a conventional NGO template, which is a strength: the navy/off-white palette and generous spacing feel calm and considered. However, the source-code review (not a live screenshot audit) suggests it risks feeling more like a minimalist portfolio than a community NGO. It relies heavily on large typography and text blocks, while the first impression uses an illustrative rather than organisation-owned image.

Recommended direction: **Contemporary Community NGO** — clean and modern, warm and human, confident but not corporate, editorial but easy to scan. Retain navy as the anchor; introduce one restrained natural accent only if compatible with the actual logo. Build trust through authentic project stories, real people, clear navigation and accountable content.

## 1. Current UI audit

### What is working
- The stylesheet already has a coherent palette: deep navy (commented as #263B55), warm off-white (#F5F4EF), white surfaces and pale blue accents.
- DM Sans body typography and Manrope display typography provide a modern foundation.
- The base corner radius is moderate rather than overly playful.
- The homepage has a two-column hero, location cue, two calls to action, mission/vision and reusable project cards.
- Centralised design tokens make a systematic visual refresh possible without rewriting the app.

### What needs improvement
- The current homepage is dominated by typography and paragraphs. It needs more documentary photography and a stronger featured-project story.
- The hero uses an illustrative image with a disclaimer. That is honest, but it is not evidence of the NGO's own work. Until real approved photos exist, a designed brand-led panel is better than stock imagery.
- In the homepage source, the supporting paragraph and CTA appear before the main H1. Put the H1 first, then concise supporting copy and actions.
- Large mission/vision blocks and oversized focus-area typography create an editorial feel but can become sparse and text-heavy. Break content into shorter sections with clear scan paths.
- Surface one real featured project early on the homepage.
- Keep the homepage values and focus-area summaries concise; move fuller explanations to About and Our Work.
- The 'Join Our Mission' CTA may overpromise if there are no confirmed opportunities. Prefer 'Contact Us' or 'Explore Our Work' until opportunities are ready.
- Hide News from primary navigation until at least one real update is ready.
- The site needs stronger human evidence and trust cues, not more decorative cards or animation.

This is a source-level assessment; final judgement requires desktop and mobile screenshots of the deployed preview.

## 2. Brand positioning

### Brand essence
**Small steps. Shared progress. Stronger communities.**

### Brand promise
One Step for Change brings people together around practical, community-oriented initiatives and opportunities to participate in positive social change.

### Brand personality
- Human and approachable — speaks with people, not at them.
- Trustworthy and accountable — precise, transparent and careful with claims.
- Hopeful and action-oriented — positive without exaggeration.
- Community-rooted — local, inclusive and respectful.
- Practical and collaborative — shows what happened and who worked together.

### Voice and writing
- Use plain, direct English and short paragraphs.
- Prefer specific descriptions (for example, 'women took part in practical skills training') over vague claims such as 'transforming lives forever'.
- Use 'we aim to' for intentions and reserve 'we achieved' for documented results.
- Avoid pity-based language, saviour narratives and portraying communities as helpless.
- Distinguish completed projects, current programmes, future focus areas and aspirations.

## 3. Logo and colour system

### Known website colours
The existing stylesheet documents these approximate hex values in comments:
- Primary navy: #263B55
- Warm off-white: #F5F4EF
- White: #FFFFFF
- Pale blue: the secondary/accent tokens are defined in OKLCH and should be sampled from the rendered browser output before publishing a HEX value.

The logo asset exists at public/images/logo-one-step.png. The original artwork could not be reliably pixel-sampled in this workflow. Therefore, **we cannot yet claim that the website palette exactly matches the logo**. The next design task must sample the logo at full resolution, including transparent/background pixels, and record the exact colours.

### Provisional palette direction (not final approval)
- Deep navy #263B55 — headings, primary buttons and occasional dark sections.
- Ink #243041 — body text.
- Warm paper #F5F4EF — page background.
- White #FFFFFF — cards and image frames.
- Mist blue #EAF0F6 — soft secondary panels; verify against rendered CSS.
- Muted sage #7B8B72 — optional tiny accent for growth/community cues, only if logo and print materials support it.
- Soft border #DDE2E7 — dividers and card borders.

Keep navy as the anchor. Do not introduce bright turquoise, rainbow colours or multiple competing accents. A 60/30/10 split is a useful starting heuristic, not a strict rule: roughly 60% neutral surfaces, 30% navy/blue structure, 10% accent/highlight. Body text must remain high contrast.

### Logo rules to document
- Preserve aspect ratio and clear space; never stretch, recolour or add effects without approved variants.
- Confirm whether the current PNG has transparency and is the authoritative master.
- Obtain an SVG/vector master if one exists; prepare light/dark and monochrome variants only with approval.
- Define minimum digital size and favicon/social avatar crops.
- Avoid placing the logo over busy photography or inside an unnecessary coloured badge.
- Use the symbol alone only if it remains recognisable at small sizes.

## 4. UI direction: sleek, but human

'Sleek' should mean clear hierarchy, fluid navigation, consistent spacing, responsive layouts and polished interactions — not excessive animation, glassmorphism or tiny low-contrast text.

### Layout and components
- Use a consistent content width and spacing scale across routes.
- Alternate white and warm-paper surfaces; reserve navy backgrounds for a few high-value sections.
- Use a 12-column desktop grid and a simple single-column mobile flow.
- Keep cards quiet: consistent image ratio, subtle border/shadow, clear title, short summary and one link.
- Use 8–12px corner radii consistently.
- Use eyebrow labels sparingly to orient visitors.
- Use one strong primary action per section.
- Use restrained 150–250ms transitions and respect reduced-motion settings.
- Avoid autoplay carousels, parallax, scroll-jacking, decorative counters and popups.

### Typography
- Retain Manrope for display headings and DM Sans for body unless rendered-page testing suggests otherwise.
- Establish clear H1/H2/H3 levels and comfortable body text (typically 16–18px desktop).
- Keep paragraph line length around 60–75 characters and line height near 1.5.
- Put one clear H1 at the top of each page.
- Reserve uppercase text for small labels, not paragraphs.

### Photography
- Make authentic NGO photographs the primary visual language: actual projects, participants, volunteers, community spaces and group moments.
- Use consistent crop ratios and natural editing.
- Add factual captions, known dates/locations, photographer/source records and consent status.
- Obtain guardian permission and follow safeguarding for children; avoid sensitive personal details.
- Until real photos are ready, use typography, brand shapes and neutral illustration. Never present stock/AI visuals as proof of actual work.

## 5. Recommended page-level UI

### Homepage
1. Compact navigation: logo, About, Our Work, Projects, News only when active, Contact and one primary CTA.
2. Hero: strong H1, 1–2 sentence intro, two actions, approved real photo or brand-led visual.
3. Short Who We Are introduction with location and establishment year if confirmed.
4. One featured project story with image, location, activity and link.
5. A simple 'How we work' sequence (listen, collaborate, take practical action) only if approved as accurate.
6. Concise focus-area links, marked provisional where necessary.
7. Latest update only if a real, dated update exists.
8. Contact/participation CTA and complete footer.

### About
- Verified background, mission and vision.
- Concise values section.
- Leadership/team only when names, roles and photo permissions are confirmed.
- Registration and governance information only when approved.

### Our Work
- Explain the approach and distinguish confirmed active areas from provisional interests.
- Connect the organisation's words to actual project examples.

### Projects listing and details
- Consistent cards: category, title, short summary, real cover image and known location/date.
- Project detail: summary, facts, need/context, activities, participants, partners, outputs/outcomes, gallery and related work.
- Distinguish measured outputs from long-term outcomes and give source/period for quantitative claims.
- Add filters only when the project list is large enough to need them.

### Contact
- Verified email, phone, address and social channels.
- Accessible enquiry form, privacy note, validation and clear confirmation.
- State response expectations only if the organisation has agreed to them.

## 6. Accessibility and interaction quality

Use WCAG 2.2 AA as the target: normal text contrast at least 4.5:1, large text at least 3:1, visible keyboard focus, logical tab order, semantic headings/landmarks, labelled forms, understandable errors, keyboard-operable menus, 200% text zoom without loss of content/functionality, and no reliance on colour alone. Test reduced motion and narrow mobile viewports. Reference: https://www.w3.org/TR/WCAG22/

## 7. Research basis

- Nielsen Norman Group, 'Attracting Donors and Volunteers on Non-Profit and Charity Websites', 2nd edition. Based on usability testing across 60 nonprofit websites; covers homepage clarity, organisational information, leadership, news, social engagement, donations and volunteering. https://www.nngroup.com/reports/attracting-donors-and-volunteers-non-profit/
- W3C, Web Content Accessibility Guidelines (WCAG) 2.2. https://www.w3.org/TR/WCAG22/
- W3C WAI, Understanding Contrast Minimum. https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- Getting Attention, nonprofit style guide guidance on codifying logo use, colours and typography. https://gettingattention.org/nonprofit-style-guide/
- United Way Worldwide, Brand Guidelines, an example of documenting approved colour combinations and accessible use. https://uw.org/wp-content/uploads/2025/07/UWW_Brand_Guidelines_2025.pdf

## 8. Next design tasks

1. Sample public/images/logo-one-step.png and any original logo source file; confirm exact logo colours, variants, transparency and clear space.
2. Capture desktop and mobile screenshots of the current deployed preview and compare against this source-level audit.
3. Create a one-page brand sheet: logo use, palette with HEX/RGB/CMYK, typography, imagery, icon style, buttons, cards and tone of voice.
4. Prototype the homepage hero and featured-project section in the existing branch before changing all routes.
5. Test with 3–5 people unfamiliar with the NGO: ask what it does, where it works, what projects it has done and how to contact it.
6. Apply approved design tokens consistently across all pages.

The recommendation is refinement, not rebranding: keep the recognisable navy foundation, add warmth and stronger visual storytelling, and make the experience feel like a real community organisation rather than a generic template.