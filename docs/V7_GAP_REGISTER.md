# ARQENTRA V7 — honest implementation gap register

**Branch:** `feat/arqentra-android-capacitor-apk`  
**Purpose:** turn the universal V7 master prompt into a verifiable product backlog. This register distinguishes running prototypes from production capabilities.

## Executive status

ARQENTRA is an evolving local-first interior / furniture design and fabrication-planning application. The implementation is not a complete V7 platform. The ten visual techniques now have optional previews in the Experience Studio, but that does not mean the overall design system, source research, AI-agent architecture, furniture engineering, accessibility, performance or release QA are complete.

## Workstream crosswalk

| Workstream | Implemented now | Still missing / not claimed |
|---|---|---|
| Product / spatial planning | Room dimensions, manual openings and obstructions, deterministic furniture concept discovery, budget fit, preliminary schedule | Automatic room reconstruction; constraint-aware furniture placement into a measured room; full room/service coordination; verified supplier pricing |
| Furniture engineering | Envelope blueprint, preliminary schedule, manually editable component envelopes and CSV placement export | Furniture-family parametric definitions; verified orientation; joint/mating-face schema; hole and hardware coordinates; mechanism kinematics; material/structure calculations; assembly-fit and tolerance validation |
| CAD / manufacturing handoff | OpenPlan3D room-shell JSON, Panelizer v1 panel data, DXF panel outlines, local AgentCAD build123d script | Integrated parametric CAD assembly; STEP export of the actual assembled component transforms; machining features, nesting proof, CAM/postprocessors, inspection plans, process-capability calculations |
| Multidisciplinary roles / agents | Roles and review gates identified in the V7 trace | No multi-agent runtime, no discipline-specific agents, no orchestration, tool permissions, evidence ledger or human approval queue |
| Source intelligence | Initial shortlist of seven with README/licence review; 39 supplemental GitHub metadata lookups; duplicate/identity notes | Full identity, repository, documentation, dependency, licence, security, execution and compatibility review of remaining candidate labels; no source should be called integrated merely because its metadata was found |
| Design system | Warm natural-material identity; root colour, surface, line, radius and shadow custom properties extracted into design-tokens.css; app and lab styling separated | Full semantic token coverage, type/spacing/elevation/state matrix, theming and formal contrast audit remain open |
| Motion / VFX | Blueprint drawing reveal; optional particle, gravity, jelly, road, finish, photo-tunnel, spiral and letter previews; reduced-motion CSS/JS paths | Cross-device motion review, measured frame-time/GPU/memory budgets, suspend/resume acceptance, full keyboard/screen-reader motion audit |
| Creative Experience Studio | Ten opt-in previews in `experience-lab.js`; no change to core navigation/data workflow | Production-grade scene quality, capture/export tools, authoring controls, screenshot acceptance and device performance tuning |
| AI-native UX | Deterministic rule engine and existing export handoffs are clearly identified as non-AI | Local/remote model selection, actual agent reasoning, evidence-linked recommendations, approval/review surfaces, undo/rollback, tool permissions and agent observability |
| Responsive / touch | CSS breakpoints, responsive controls, pointer and keyboard paths; Playwright desktop Chromium and Pixel 7 mobile-emulation acceptance suite | Physical device matrix, tablet-specific review, screen-reader tests, and screenshot baseline comparison remain open |
| Accessibility / security / performance | Semantic buttons, aria-pressed, some live regions, local photo preview, reduced-motion handling, escaped SVG labels | WCAG 2.2 audit, contrast/focus audit, screen-reader tests, CSP review, dependency/SBOM audit, XSS/storage threat review, bundle/frame-time/memory profiling |
| Data and analytics | INR planning estimate labels and basic area / budget measures | Sourced price catalogue, provenance and freshness, scenario models, lifecycle/material comparison, charts only where they improve decisions |
| Architecture / operations | HTML entry, design tokens, application CSS/controller, room geometry, visual review, schematic assembly and Experience Studio split into separate files; no paid API or cloud backend | Concept library remains deterministic and inside the main controller; no typed domain contract, backend, auth, cloud sync, backup/versioning, migration system or telemetry |
| Governance / traceability | V7 section-level status document and this gap register | Requirement IDs connected to tests, decision log, design reviews, release gates and sign-off evidence across every workstream |

## Ten supplied visual experiences

The Experience Studio now contains the ten concepts as optional interactive studies. Their state is **prototype**, not production-ready site-wide animation.

| ID | Technique | Current implementation boundary |
|---|---|---|
| VFX-01 | Particle scatter | Canvas furniture silhouette; 90,000 points on desktop-size viewports and adaptive 18,000-point mode on smaller viewports |
| VFX-02 | Blueprint reveal | User-controlled wipe between schematic envelope drawing and illustrative material scene |
| VFX-03 | Gravity page | Isolated mock page drops / restores; does not move workspace or form controls |
| VFX-04 | Exploded view | Reuses current component envelope SVG where available; not verified assembly geometry |
| VFX-05 | Jelly scroll | Local elastic card interaction only |
| VFX-06 | Page road | Canvas perspective fly-through, not a navigation route |
| VFX-07 | Flavor spin | Furniture material-finish configurator adaptation, not a beverage/product ad |
| VFX-08 | Photo tunnel | Uses the already-loaded local room image; no upload or external image fetch |
| VFX-09 | Spiral gallery | Local gallery prototype with drag / spin |
| VFX-10 | Letter portal | Typography-based project-brief reveal |

Heavy canvas scenes are activated only when chosen, paused when the document is hidden and use a reduced-motion static path. The desktop point count is not used on narrow screens. Physical performance measurements have not yet been made.

## Source audit status

The current source register contains 160 source-name mentions and 129 normalised labels, not 129 repositories. It records 39 supplemental GitHub metadata identities plus the original seven deeply reviewed repositories (with LangGraph overlap), for 45 distinct repository identities observed across the two passes. Only the original seven have full README / licence inspection documented in the initial shortlist. Metadata lookup is not a source audit. Remaining labels include product names, commercial services, skill collections, ambiguous names and repositories still needing identity resolution.

## Priority next batches

1. **Core furniture schema:** replace heuristic-only `makeParts` data with furniture-family definitions, typed components, nominal/verified dimensions, explicit unknowns, coordinate frames and hardware/joint interface records.
2. **Spatial fit engine:** introduce furniture-in-room placement, clearances and deterministic collision / opening / obstruction checks; display warning/fail states without guessing unknown data.
3. **Source audit and adoption decisions:** inspect licences, package/dependency trees, installability, security posture and actual workflow fit for priority UI, 3D, motion, CAD and agent candidates. Add only those that solve a real need.
4. **Visual system and acceptance:** formalise remaining semantic tokens and component states; expand screenshot baselines and accessibility checks for desktop/tablet/mobile.
5. **Agent architecture:** only after typed tools and validation rules exist, define separate domain roles, tool permissions, evidence requirements, approvals and rollback.
6. **CAD fidelity:** pass a validated furniture-family assembly schema to a real geometry kernel and verify STEP imports and dimensions in downstream CAD.

## Release truth

- GitHub Actions source-level checks and Android packaging may pass while visual, device and manufacturing QA remain incomplete.
- The APK is a debug package, not a signed store release.
- A prototype viewer is not a production CAD model.
- A deterministic estimate is not a quotation.
- A passed bounding-volume check is not a structural approval.
- No user data is sent to an AI service by the current local-first workflow.

## Application architecture update

The main page is no longer a single 85 KB HTML file. The entry point is approximately 20 KB and loads separate design-tokens.css, app.css, app.js, room geometry, visual review, assembly and Experience Studio modules. Android staging copies and verifies the split application assets. This is a first modularisation step; the furniture catalogue and main controller still need domain-level extraction.
