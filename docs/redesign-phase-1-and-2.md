# Website Redesign — Phase 1 & 2

This document is the working preparation brief for improving the One Step for Change website. It does not publish new organisational claims. All facts, names, dates, figures, programme descriptions and photographs must be confirmed by the organisation before going live.

## Direction

Build a credible, community-centred NGO website with an editorial layout, authentic documentary photography, restrained navy/blue branding and clear project storytelling. Keep the current application architecture and content model; improve the content and presentation rather than rebuilding without a reason.

## Phase 1 — Organisational content and fact verification

### 1. Organisation profile

Collect and approve:

- Official registered name and preferred public name.
- Year established and a short history/timeline (the code currently says 2019; confirm).
- Registered office address and service locations.
- Registration authority/number and affiliations, if the organisation wants them public.
- Official email, phone number, website and social links.
- A short 50–80 word introduction and a fuller 150–250 word profile.
- Official motto/tagline, if one exists.

### 2. Mission, vision and values

The current content file contains published mission/vision-style copy and six values, while the project notes indicate that official wording still needs to be supplied. Treat the current wording as draft until approved.

Request:
- Exact approved mission statement.
- Exact approved vision statement.
- 3–6 approved organisational values, each with a one-sentence explanation.
- 3–6 objectives in the organisation's own words.
- Confirmed focus areas and whether each is an active programme area, a long-term objective or only a proposed direction.

Do not turn provisional focus areas into claims that programmes are currently operating.

### 3. Leadership and team

For each person approved for publication, collect:
- Full public name and official role/title.
- Short biography (50–100 words).
- A portrait photograph.
- Consent to publish their name, role, biography and photograph.

Also collect one current team/board/group photograph if available. Do not invent placeholder names or biographies.

### 4. Project fact sheets

Create one fact sheet per project before rewriting its page.

Current project records in the repository:
- Sweater and Stationery Distribution Program.
- Beauty Parlour Training Program.
- Harpic and Phenyl Making Training.

For each project, verify:
- Official project title and category.
- Status: planned, ongoing or completed.
- Start/end dates or year (only if known).
- Location and partner/school/venue names.
- Why the project was needed.
- What the organisation actually did.
- Who participated and beneficiary count, including whether a count is approximate.
- Number of sessions/duration/frequency, if documented.
- Outcomes supported by evidence or participant feedback.
- Funding/partners, if approved for public disclosure.
- 5–10 selected photographs with captions and publication permission.

Keep unknown fields empty. Never estimate dates, participant numbers, outcomes or partner relationships.

### 5. Calls to action and contact

Confirm which actions the organisation can genuinely fulfil:
- Volunteer enquiries.
- Partnership/collaboration enquiries.
- Programme or community enquiries.
- Donations/support (only if a formal process and approved details exist).

Confirm contact channels and who receives website enquiries. Do not publish a donation CTA until the organisation has an approved, transparent donation process.

### Phase 1 acceptance checklist

- [ ] Organisation profile approved.
- [ ] Establishment year/history verified.
- [ ] Mission and vision approved.
- [ ] Objectives and values approved.
- [ ] Focus areas classified as active, planned or provisional.
- [ ] Leadership names, roles and bios approved.
- [ ] All three project fact sheets verified.
- [ ] Contact details and social links confirmed.
- [ ] Public calls to action approved.
- [ ] Any claims without evidence removed or left unpublished.

---

## Phase 2 — Photography and media collection

### 1. Photograph priorities

**Organisation and identity**
- Current team/board group portrait.
- Leadership portraits (only people who consent).
- Office/meeting space or a genuine organisational setting.
- Volunteers and team members carrying out real work.

**Education / sweater and stationery distribution**
- School exterior or identifiable venue (where appropriate).
- Wide photograph showing the activity.
- Students receiving stationery/sweaters.
- Close-ups of materials being distributed.
- Group photograph with school representatives.
- A few natural, respectful photographs of the activity in progress.

**Beauty parlour training**
- Wide photograph of the training room.
- Trainer demonstrating a technique.
- Participants practising.
- Tools/materials used during training.
- Group photograph or completion/certificate moment, if it occurred.

**Harpic and phenyl making training**
- Wide training-session photograph.
- Instructor demonstrating the process.
- Participants preparing products.
- Finished products and packaging.
- Group photograph, if available.

**Community and future updates**
- Genuine community discussions/meetings.
- Volunteer activities.
- Partner coordination meetings.
- Other actual events that the organisation wants to document.

### 2. Photography standards

- Use original photographs from the organisation's own activities wherever possible.
- Obtain permission from the photographer/rightsholder to use the images on the website and social media.
- Obtain informed consent from identifiable adults.
- For children, obtain appropriate parent/guardian consent and follow the organisation's child safeguarding policy. Avoid publishing children's full names, school details or other identifying information unnecessarily.
- Do not publish sensitive, humiliating or exploitative images.
- Do not use stock photos or AI-generated people as evidence of the organisation's work. Clearly illustrative imagery may be used sparingly and must never be presented as a real project.
- Prefer natural light, genuine moments and uncluttered framing. Avoid heavy filters, watermarks and text baked into photographs.
- Keep the original files backed up.

### 3. Useful image formats and sizes

These are practical targets, not strict requirements:

| Use | Suggested shape | Target dimensions |
| --- | --- | --- |
| Homepage hero | Landscape 16:9 or wider | 1800 × 1000 px or larger |
| Project cover | Landscape 4:3 or 3:2 | 1400 × 1000 px |
| Project gallery | Mixed landscape/portrait | 1200 px on the long edge |
| Team portrait | Portrait 4:5 | 800 × 1000 px |
| News cover | Landscape 16:9 | 1400 × 800 px |

Keep original full-resolution files separately. For the website, export appropriately sized WebP or AVIF images with sensible compression. Do not enlarge small images to meet these dimensions.

### 4. Suggested repository media structure

Use clear, lowercase, descriptive filenames:

```text
public/images/
  organisation/
    team.webp
    office.webp
    leadership/
      chairperson.webp
  projects/
    education-distribution/
      cover.webp
      distribution-wide.webp
      students-materials.webp
      group-photo.webp
    beauty-parlour-training/
      cover.webp
      training-wide.webp
      practical-session.webp
    cleaning-product-training/
      cover.webp
      training-wide.webp
      products.webp
  news/
    YYYY-MM-short-event-name.webp
```

Use only the folders and files that are actually needed. Do not add empty folders or placeholder images.

### 5. Image inventory / metadata

For every selected image, record:
- Filename.
- Related page/project.
- What is shown (a factual caption).
- Approximate date and location, if known.
- Photographer/source and usage permission.
- Consent status, especially for identifiable people and children.
- Whether it is approved for public use.

Suggested alt text should describe the meaningful visual content (for example, "Participants practising during a beauty parlour skills workshop"). Avoid generic alt text such as "image" or keyword stuffing. Decorative images should have empty alt text.

### Phase 2 acceptance checklist

- [ ] One approved homepage hero photograph.
- [ ] One organisation/team photograph.
- [ ] At least 3 useful approved photographs for each existing project, if available.
- [ ] Leadership portraits collected or leadership section kept unpublished.
- [ ] Captions and image sources recorded.
- [ ] Publication permissions/consents checked.
- [ ] Images optimised and sensibly sized.
- [ ] External Lovable-hosted project assets reviewed for migration to repository-managed or stable storage.
- [ ] Alt text written for meaningful images.
- [ ] No stock/AI imagery misrepresented as real organisational activity.

## Suggested order of work

1. Complete the Phase 1 fact sheets and approvals.
2. Gather the existing original photographs and make an inventory.
3. Identify gaps in the collection; request only the missing photographs.
4. Select the homepage hero and project cover images.
5. Optimise and organise approved assets.
6. Then redesign the homepage and project pages around the confirmed content and available photography.

## Important implementation note

The current content model in `src/content/types.ts` already supports organisation sections, leadership, projects, galleries and news. Prefer filling and improving that model over adding a second competing content system. Keep unpublished or unverified content hidden, and preserve the existing tests for verified project facts.
