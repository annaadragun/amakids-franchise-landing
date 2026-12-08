# AMAkids franchise website

This folder is the handoff package and canonical source for the static AMAkids franchise website. GitHub Pages publishes it from `main`. The website is intentionally framework-free so another development team can open, inspect and migrate each module without a build step.

## Local preview

Run `make dev` from the repository root or run **AMAkids: Start local site** in VS Code (`⌘⇧B` on macOS). The server uses `ready-for-develop/` as the web root.

Open the [homepage](http://127.0.0.1:4173/), [Mental Arithmetic page](http://127.0.0.1:4173/programs/mental-arithmetic/) or [English page](http://127.0.0.1:4173/programs/english/). Refresh after edits. Use `make dev PORT=4174` for a different port.

## Architecture

```text
ready-for-develop/
├── index.html                         # homepage
├── partnership-models/index.html      # route placeholder
├── programs/index.html                # program catalogue
├── programs/mental-arithmetic/        # Mental Arithmetic program subroute
├── programs/english/                  # English program subroute
├── resources/index.html               # franchise guide library
├── platform/index.html                # route placeholder
├── partnership-proposal/index.html    # route placeholder
├── shared/                            # site-wide shell and assets
│   ├── assets/brand/
│   ├── fonts/
│   ├── scripts/site-shell.js          # shared header and route map
│   └── styles/
└── modules/
    ├── franchise-landing/             # homepage-owned implementation
    │   ├── downloads/
    │   ├── images/
    │   ├── scripts/
    │   ├── styles/
    │   └── videos/
    ├── mental-arithmetic/             # program-page images, styles and behavior
    └── english/                       # English program images, video, styles and playback script
```

Use `shared/` only for reusable website-wide code and assets. Give every substantial new page or feature its own directory under `modules/`. Routes remain at the web root and load their shared and module-specific resources with relative paths.

The header is rendered from `shared/scripts/site-shell.js`. Its route list is the single navigation source for the current static prototype. Every route identifies its active item with `data-route` and supplies a relative `data-base`, so the same source works under both the latest URL and a versioned preview.

## Current routes

- `/` — full franchise landing page.
- `/partnership-models/` — future partnership-model detail page.
- `/programs/` — program catalogue and parent route.
- `/programs/mental-arithmetic/` — Mental Arithmetic program page for partners, teachers and families.
- `/programs/english/` — first partner-facing English programme preview.
- `/resources/` — dedicated Franchise Guides & Resources library, linked from the homepage and shared navigation.
- `/platform/` — future platform and CRM page.
- `/partnership-proposal/` — future commercial proposal page.

The partnership-model, platform and partnership-proposal routes remain deliberate design placeholders. The program catalogue links to Mental Arithmetic and English. The Memory Training course page is planned separately.

## Lead form

The homepage franchise form is a prototype flow: it asks for name, email, phone/WhatsApp, country and partnership model, prepares an email draft and downloads the presentation after submission. It does not save leads to a server or CRM. The B2C trial-lesson CTA opens the original `data-open-form="offline"` handler when present; without the Yii form in this local preview, it opens a demo dialog that does not submit or store a request. Keep the existing Yii booking form connected on the live franchise branch.

The franchise landing page mirrors the current visible structure of [amakids.com/franchise](https://amakids.com/franchise/), including its network figures and program age ranges. `Franchise Guides & Resources` is a separate route; article thumbnails are hosted locally and article links open the original AMAkids posts. Recheck live copy and figures before publishing, as the source page can change.

The Programs dropdown links to Mental Arithmetic and English. The homepage hero and partnership-format cards use locally stored 1536×1024 WebP illustrative images in `modules/franchise-landing/images/partnership/`; they are generated representations, not documentary photos of actual AMAkids partners or students.

The Mental Arithmetic page links to the AMAkids platform demo and the partnership models on the homepage.

The homepage Mental Arithmetic card and the shared Programs dropdown both open `/programs/mental-arithmetic/`. The course page's Franchise navigation returns to the homepage, so visitors can move between the program details and the partner offer.

## Mental Arithmetic program page

The course page uses its original program header, with dedicated assets and styles in `modules/mental-arithmetic/`. It covers the soroban method, skills, Junior and Senior tracks, age groups, the roadmap, what the program offers and frequently asked questions. The hero uses an illustrative classroom image. Photos of partner classrooms and AMAkids events appear below the learning materials. The materials section includes locally hosted Workbooks & Augmented Reality and Inside the AMAkids Platform videos. The two materials videos play on click. The method section has a silent, looping digital abacus animation with a still image for visitors who prefer reduced motion. See [CONTENT-PLAN.md](CONTENT-PLAN.md#страница-mental-arithmetic) for the editorial plan.

## English programme page

The English page uses the shared franchise header and locally hosted course media. It presents the four core levels first, followed by entry requirements and learning outcomes for Levels 0–4 and a separate optional preparatory stage. The learning tools, teacher toolkit, onboarding and partner FAQ follow. The course promo is in the hero. The student walkthrough is embedded in the learning tools section and keeps the `#videos` anchor. See [CONTENT-PLAN.md](CONTENT-PLAN.md#страница-english-для-партнёров) for the curriculum, content sources and video details.

## Deployment and versioning

- Pushes to `main` publish the latest site at `https://annaadragun.github.io/amakids-franchise-landing/`.
- Annotated release tags publish the matching snapshot under `https://annaadragun.github.io/amakids-franchise-landing/versions/<tag>/`.
- English uses `english-v*` tags and Mental Arithmetic uses `mental-arithmetic-v*` tags. Each series advances independently. Course releases show a direct link to the course in the tagged snapshot.
- Franchise-wide releases use `v*`. The first English release keeps its published tag `v0.5.0`. The published Mental Arithmetic releases keep the tags `v0.2.0`, `v0.3.0` and `v0.3.1`.
- GitHub automatically attaches ZIP and TAR source archives to every release.
- Published tags are permanent snapshots. Make changes on `main`, then create the next semantic version in the relevant series.
- GitHub Pages stores one copy of each distinct video used in versioned previews. Each preview links to the exact video from its tag using a URL based on the file's SHA-256 hash.
- Release automation records the tag in `.github/published-version-tags.txt` on `main` and explicitly starts the Pages deployment.
- The Pages deployment adds `noindex, noimageindex` to the HTML it serves at the latest and versioned URLs. This keeps the pages accessible by direct link while opting out of search indexing.

To publish a version, push the release commit to `main`, then create and push an annotated tag on that commit. Use the next semantic version and put the release summary in the body of the tag annotation. The release workflow includes it in the GitHub Release notes. After both workflows finish, check the latest site and the versioned link from the release.

The workflows are `.github/workflows/deploy-pages.yml` and `.github/workflows/release.yml`. Local preview requires no Python, Node, package manager or generated build output.
