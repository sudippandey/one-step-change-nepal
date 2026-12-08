# Website Iteration Roadmap — Next Version

This roadmap turns the current repository review and nonprofit website research into a practical next-version plan for One Step for Change. It is tailored to a small Nepal-based organisation and the current TanStack Start content model.

## Product direction

The website should work for five audiences:

1. **Community members** — understand what the organisation does and how to contact it.
2. **Volunteers and supporters** — find genuine, currently available ways to participate.
3. **Partners and local institutions** — understand the organisation's work, locations and capacity.
4. **Donors and grantmakers** — verify identity, governance, project activity and responsible reporting.
5. **People discovering the NGO online** — quickly understand the mission and find accurate information.

The experience should answer three questions quickly: **Who are you? What work have you actually done? How can I contact or work with you?**

## Research-backed principles

- Lead with a plain-language mission and a clear description of who/where the organisation serves. Show real work and a relevant next step rather than relying on abstract slogans.
- Build trust with verifiable project details, leadership/governance information, contact details and public documents where the organisation is able to share them.
- Use real photographs and human stories with informed permission; show people with dignity and agency. Do not use imagery or testimonials as decoration or fabricate impact.
- Make the site mobile-first, readable, keyboard-operable and accessible. Use WCAG 2.2 as the implementation reference; do not claim conformance until tested.
- Publish useful, original, up-to-date content with descriptive page titles, headings, URLs, links and image alt text.
- Prefer a simple, maintainable site over features the organisation cannot keep current.

## Current repository baseline

The current build already has:
- Home, About, Our Work, Projects listing and reusable project detail pages.
- Get Involved, News and Contact routes.
- A typed content model with published/draft/archived states and query helpers.
- Reusable project cards and project galleries.
- Organisation content sections for profile, mission, vision, values, focus areas, objectives, leadership, impact stats, contact and social links.
- Empty/unknown sections can be withheld instead of inventing information.

Important gaps observed in the current branch:
- News content is empty, so a news page may appear unfinished unless it has a considered empty state or is hidden until the first update is ready.
- Contact information is incomplete: the site currently has a location, but official email, phone and social profiles still need confirmation.
- Leadership, objectives and impact statistics are not ready to publish.
- The homepage hero uses an explicitly labelled illustrative image. This is honest, but an approved real team/project image would be stronger; until then, consider a designed brand-led visual rather than presenting stock imagery as documentary evidence.
- Project detail pages show useful facts and galleries, but the current content should be checked with the organisation, captions/alt text completed, and external-hosted assets reviewed for long-term reliability.
- There is no content-admin interface yet. The current TypeScript content files are suitable for this stage, but a small admin workflow will matter if non-developers need to maintain the site.

## Recommended site map for the next version

### Keep and improve now

| Page | Purpose | Recommended content/features |
| --- | --- | --- |
| Home | First impression and route to key tasks | Clear one-sentence mission; concise intro; real featured project; proof point only if verified; primary Contact / Get involved actions; latest update when available |
| About | Establish identity and trust | Who we are; verified history; mission and vision; values; confirmed objectives; leadership/team; registration details if approved |
| Our Work | Explain the organisation's focus | Distinguish active programmes from future/proposed focus areas; explain approach and link to relevant projects |
| Projects | Demonstrate actual activity | Clear project cards with status, location, year (if verified), category and real cover photo; simple filters only when the list grows |
| Project detail | Show what happened | Need/context, objectives, actual activities, participants, location/date, partners/funding (if approved), verified outputs/outcomes, captions, gallery and related updates |
| Get Involved | Convert interest into a real conversation | Specific volunteer/partner/community enquiry routes only when the organisation can respond; explain what happens after someone contacts the NGO |
| Contact | Make contact easy | Verified email and phone, location, map link/embed if appropriate, social links, simple accessible enquiry form and response expectations |

### Add when content and ownership are ready

| Page/feature | Why it matters | Minimum useful version |
| --- | --- | --- |
| Impact & Reports | Helps partners and funders assess accountability | Annual highlights, project summaries, approved annual/audit reports and a clear reporting period |
| Governance & Transparency | Makes organisational identity verifiable | Registration details, board/leadership, policies and approved public documents; only publish accurate, current records |
| News & Stories | Shows the organisation is active | Short dated updates with author/source, project link, approved images and clear publication dates |
| Events | Useful if the NGO runs regular public events | Upcoming events with date, venue, eligibility and contact/registration details |
| FAQ | Reduces repeated questions | Short answers about the organisation, projects, volunteering and contact |
| Nepali language | Makes key information more accessible to local communities | Start with Home, About, Projects and Contact; add only if someone can maintain translations |
| Admin/CMS | Lets authorised staff update content without code | Protected role-based dashboard for projects, news, photos and publishing status; audit trail/backups |

### Only add after operational decisions

- **Online donations:** Do not add a Donate button or payment gateway until the NGO has an approved receiving account/process, authorised owner, receipt process, clear use-of-funds explanation, privacy handling and reconciliation procedure.
- **Volunteer application portal:** Start with a simple enquiry form. Add accounts, scheduling or application tracking only if volume justifies it.
- **Newsletter:** Add only when there is a person responsible for sending updates and handling consent/unsubscribe requests.
- **Search:** Not needed while the site is small. Reassess when reports, stories and project records become numerous.
- **Impact dashboards/counters:** Avoid decorative counters. Publish only metrics with a source, period, definition and accountable owner.

## Professional project-page standard

Every published project should use the same structure:

1. **Project summary:** official title, one-sentence description, status and cover image.
2. **At a glance:** location, dates/year, participants/beneficiaries, duration and partners, only when verified.
3. **Why it mattered:** the local need or context, written respectfully and without unsupported claims.
4. **What the organisation did:** specific activities, not generic promotional language.
5. **What changed:** separate outputs (for example, people attending a training) from outcomes (for example, skills later used). Publish outcomes only when evidence exists.
6. **Photo story:** a small, curated gallery with factual captions and meaningful alt text.
7. **Accountability:** funding/partner acknowledgement and relevant report/download, where approved.
8. **Next step:** contact the organisation or view related projects.

Avoid claiming that training caused employment, income growth or long-term empowerment unless the NGO has follow-up evidence.

## Design direction

- Keep the existing navy, off-white and light-blue palette; refine rather than rebrand.
- Use a consistent type scale, generous whitespace, aligned content widths, consistent image ratios and a clear page rhythm.
- Make headings editorial and specific; reduce repeated generic phrases such as "change together" when a concrete project description is stronger.
- Use one strong primary action per page and a secondary action only where useful.
- Prefer real documentary photography, carefully cropped and consistently treated. Until real photos are supplied, use the brand identity and typography as the visual anchor.
- Avoid auto-rotating sliders, excessive animation, decorative statistics, fake testimonials, generic stock photos presented as real work, and unnecessary popups.
- Make project cards consistent: image, category, title, concise summary, location/status if known, and one clear link.
- Ensure the footer provides verified contact details, location, social links and policy links.

## Accessibility, performance and SEO baseline

- Target WCAG 2.2 AA as a practical quality goal: sufficient text contrast, visible focus, keyboard navigation, semantic headings/landmarks, descriptive link labels, labelled forms, clear errors and usable tap targets.
- Give informative images descriptive alt text; use empty alt only for decorative images.
- Test at narrow mobile widths and with keyboard-only navigation; check form labels/errors and focus visibility.
- Keep pages lightweight: correctly sized WebP/AVIF images, lazy-load below-the-fold media, reserve image dimensions to prevent layout shift and avoid unnecessary client-side code.
- Give every page a unique title and meta description; use descriptive project URLs, internal links, canonical URLs, sitemap and social preview metadata.
- Add structured data only where it accurately represents the organisation and content. Do not add fake ratings, reviews or location details.
- Use HTTPS, protect forms from spam, collect only necessary personal data and publish a plain-language privacy notice before collecting enquiries.

## Suggested implementation phases

### Version 2A — Credibility and content (next)
- Review/approve the organisation profile and history wording.
- Verify all three project fact sheets and remove unsupported claims.
- Improve project list/detail layouts and captions.
- Improve homepage section order and hero treatment.
- Complete contact/social information or keep missing channels visibly unpublished.
- Add a simple governance/transparency section only after documents/details are supplied.

### Version 2B — Real media and storytelling
- Replace illustrative hero with an approved real photograph or a brand-led visual.
- Migrate project assets to stable repository-managed or approved storage.
- Add team image and project galleries with consent, factual captions and alt text.
- Publish the first real news/update item; otherwise keep News out of the primary navigation.

### Version 2C — Engagement
- Add a simple contact/volunteer/partnership enquiry form with validation, privacy notice, spam protection and confirmation.
- Define response ownership and expected response time.
- Add donation flow only after the organisation formally approves the process.
- Add Nepali translations for priority pages if translation maintenance is available.

### Version 2D — Operations and maintainability
- Decide who will update the website and how often.
- Add a protected CMS/admin workflow only when content volume and staff capacity justify it.
- Add reporting/analytics for useful actions (contact clicks, enquiry submissions, project views) with privacy-conscious settings.
- Create a monthly/quarterly content review checklist and backup process.

## What we need from the organisation before implementation

**Highest priority**
- Approved official name, establishment year and short history.
- Confirmed mission/vision/values and whether each focus area is active or provisional.
- Official email, phone, social links and public address.
- Verified facts for the three existing projects: dates, participants, activities, partners/funding and evidence for outcomes.
- Confirmation of who receives and responds to enquiries.

**Trust and governance**
- Registration authority and registration number, if approved for publication.
- Board/leadership names and roles, plus consent for biographies/photos.
- Latest annual report and audited financial statement, if available and approved.
- Relevant policies (privacy, child safeguarding, complaints, volunteer conduct) if they exist.

**Media**
- One real team/organisation photo.
- Three to five approved photos per project, with factual captions.
- Photographer rights and adult/guardian consent status.
- Any short participant/volunteer quote with explicit publication permission.

## Definition of done for the next version

- A first-time visitor can explain who the NGO is, where it is based and what work it has done.
- Every published project has verified facts, a consistent layout and accessible images.
- Contact information and enquiry routes are real, tested and owned by a person.
- No invented impact statistics, testimonials, partners, dates or active programmes.
- Main pages work on mobile and by keyboard; forms have clear labels and errors.
- Page metadata, sitemap, social previews and internal links are checked.
- The organisation knows who will maintain content after launch.

## Research references

- Good Circles, *Nonprofit Website Essentials* (2026): https://goodcircles.org/resources/marketing/nonprofit-website-essentials/
- Nielsen Norman Group, *Attracting Donors and Volunteers on Non-Profit and Charity Websites*: https://media.nngroup.com/media/reports/free/Attracting_Donors_and_Volunteers_on_Non-Profit_and_Charity_Website.pdf
- W3C, *Web Content Accessibility Guidelines (WCAG) 2.2*: https://www.w3.org/TR/wcag/
- W3C WAI, *WCAG 2 Overview*: https://www.w3.org/WAI/standards-guidelines/wcag/
- Google Search Central, *SEO Starter Guide*: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google Search Central, *Build and Submit a Sitemap*: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

Research is a planning aid, not a claim that every feature is mandatory. Prioritise what the organisation can keep accurate and maintain.
