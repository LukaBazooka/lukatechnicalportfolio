# Luka — portfolio first pass

Local-only technical portfolio. Nothing has been deployed or pushed to GitHub.

## Run

Use Node.js 22 or newer, then run these commands from this directory:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production preview:

```sh
npm run build
npm start
```

The computer used for this pass has Node 20.11 installed. A temporary Node 22 runtime was used for verification without replacing that installation. This dependency combination requires the newer runtime. Scripts use webpack because Turbopack encountered a Windows path-permission error in this environment.

## Included

- Next.js App Router, TypeScript, Tailwind CSS 4, locally bundled Geist Sans/Mono, Lucide, Motion, next-themes.
- Four-column desktop grid (1024px+), two-column tablet grid (768–1023px), single-column mobile grid.
- Reusable BentoGrid, BentoCard, ProjectCard, MetricCard and named section components.
- Persistent light/dark toggle, Toronto time using America/Toronto, interactive pipeline stages.
- Semantic sections, skip link, visible focus rings, pressed states, live workflow descriptions, and reduced-motion support.
- Contact copy/email functionality activates when a real address is supplied; missing links are inert, labeled text.
- Locked dependencies, Git ignore rules, Node version file and GitHub Actions build/typecheck workflow.

## Files

| File | Purpose |
| --- | --- |
| `src/app/page.tsx` | Homepage composition and navigation |
| `src/app/layout.tsx` | Fonts, metadata and theme provider |
| `src/app/globals.css` | Palettes, card compositions and responsive rules |
| `src/components/bento.tsx` | Shared grid, card and missing-link treatment |
| `src/components/cards.tsx` | Portfolio sections and project visuals |
| `src/components/interactive.tsx` | Theme, local time, workflow, motion and email |
| `src/lib/content.ts` | Profile links, project content and workflow stages |

## Content still needed

- Real email, GitHub, LinkedIn, résumé and project/case-study URLs.
- CIMS screenshots and Feed Him footage. Current artwork is explicitly labeled as a placeholder.
- Viggle Games Platform copy now reflects the supplied account: contributed to 67% DAU growth over 1.5 months and 100K+ social views. Supporting visuals remain placeholders.
- Confirm AkulDev views: the earlier conversation contains both 335K and 345K+. The page shows 345K+ with an explicit draft/conflict note; no historical series or chart has been fabricated.
- Exact experience titles, dates and confirmed skills. The toolkit and experience are labeled drafts.
- Confirm pipeline stages against the real architecture. The diagram is illustrative.
- Replace sample lab concepts and case-study narratives with verified material.

## Verification performed

- Production build: **passed** using Node 22 and webpack, including all five case studies and the work, lab, résumé and contact pages. Local Windows folder-permission errors required retries; verification uses one worker.
- TypeScript: **passed** (`npm run typecheck`).
- Production HTTP: **passed**, homepage returned 200 with rendered content.
- Responsive source review: desktop/tablet/mobile rules and card spans implemented; no fixed page widths.
- Browser verification: **passed spot checks** against the running localhost preview. Checked desktop homepage/case study, mobile case-study/contact pages, tablet work grid, both themes, project and résumé navigation, lab filtering/concept selection, and demo form confirmation. No work-page horizontal overflow at 390px and 768px.

Suggested browser checks: inspect at 1440, 1024, 768, 390 and 320px; verify no horizontal scrolling, all content remains visible, toggle and reload both themes, keyboard through navigation and all four workflow buttons, enable reduced motion, and check contact anchors. Confirm light/dark contrast visually.

## GitHub / Vercel handoff

Use this folder as the repository root. The included workflow runs build and typecheck on pushes and pull requests. No remote repository has been created or configured.

When deployment is requested, import that repository into Vercel using the Next.js preset, Node 22+, install command `npm ci`, and build command `npm run build`. No environment variables are required. Add the owned domain afterward. Metadata currently requests **no indexing** for this draft; remove that restriction when content is final. No deployment has been attempted.

Framework setup reference: https://nextjs.org/docs/app/getting-started/installation

## Clickable preview edition

- `/work` collects five projects with clickable cards.
- `/work/agentic-pipeline`, `/work/viggle`, `/work/cims`, `/work/feed-him`, and `/work/akuldev` provide editorial case studies with section navigation and next-project links.
- Homepage project, metric, experience and lab cards lead to detail pages. Workflow controls remain independently interactive.
- `/lab` has category filters, expandable notes and a curated concept selector.
- `/resume` previews a résumé without invented dates or education.
- `/contact` has a local demo form with validation and confirmation. It does not send or store messages.
- Case-study content: `src/lib/case-studies.ts`. Shared detail frame and visuals: `src/components/site-frame.tsx` and `project-art.tsx`.
- Visuals and proposed narrative claims remain explicitly labeled as placeholders.
- Set `PORTFOLIO_BUILD_DIR=.next-check` for verification builds that preserve active development output.

## Device preview treatment

All five project previews now share a neutral grid and device frame: CIMS uses a phone, and other projects use monitors. Animated CSS scenes are explicitly labeled placeholders for future project GIF/video footage. Hover or keyboard focus lifts and slightly straightens the device. Each preview has a pause/play control; reduced-motion preferences stop the animation and movement. Work cards use separate links and buttons so playback controls do not navigate away.

Checks: TypeScript passed. Desktop and mobile visuals and pause controls were checked in the running browser. Production verification may encounter the previously observed intermittent Windows mkdir permission errors.

Apple Music custom controls: set NEXT_PUBLIC_APPLE_MUSIC_TOKEN in .env.local to an Apple Music developer token, then restart the dev server. Never put an Apple signing private key in a NEXT_PUBLIC variable. The card uses MusicKit JS for song 1440745890; without a token, controls remain disabled and the Apple Music link remains available. Playback availability depends on Apple Music and the listener's access. No hidden iframe or simulated playback is used.
