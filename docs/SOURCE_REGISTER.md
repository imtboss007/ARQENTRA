# ARQENTRA — initial GitHub source verification register

This is a first, targeted audit of sources most relevant to ARQENTRA's interior-planning, furniture and CAD workflows. It is **not** a claim that every name in the supplied Universal Master Prompt has been investigated.

## Verification method

For each entry below, GitHub repository metadata, the repository README, and the stated licence file were retrieved through the connected GitHub source. Package manifests were inspected where listed. No source code has been copied into ARQENTRA in this release. Repository visibility and default branches are observations at the time of inspection; they can change.

## Verified counts — current scoped audit

- Unique GitHub repositories verified: **7**.
- Unique source entries investigated in this shortlist: **7**.
- Repository licence distribution: **4 MIT**, **2 Apache-2.0**, **1 AGPL-3.0**.
- README and licence inspected: **7 repositories**.
- Package / Python project manifests inspected: **5 repositories**.
- Functional categories represented: **2 spatial / room tools**, **2 furniture / panel-design tools**, **2 CAD automation tools**, and **1 agent-orchestration framework**. Categories describe primary fit and are not additional repository counts.
- Codebases copied or embedded into ARQENTRA: **0**.
- File-format interoperability implemented: **1** (OpenPlan3D documented web-project JSON room-shell export).
- External repo installation / integration tests completed inside ARQENTRA: **0**.
- Total source entries in the full supplied prompt: **not yet counted**. The remaining heterogeneous entries must be normalised and deduplicated before that number can be reported.

## First shortlist

| Source | GitHub verification | Licence observed | What the inspected source says it does | ARQENTRA decision |
|---|---|---|---|---|
| [LiteReality-Agent](https://github.com/LiteReality/LiteReality-Agent) | Public repository; `main`; README and `pyproject.toml` inspected | Apache-2.0 in `LICENSE` | Alpha room-scene reconstruction toolkit; README describes a RoomPlan scan workflow to editable / simulation-ready 3D scenes. `pyproject.toml` requires Python 3.10–3.12 and lists Anthropic, OpenAI, Google GenAI and Claude Agent SDK integrations alongside geometry / vision dependencies. | **Do not integrate as-is under the no-paid-services constraint.** Scanner/input compatibility, model-provider removal/local alternatives, model weights and all third-party licences need a separate audit. |
| [agentcad](https://github.com/jdilla1277/agentcad) | Public repository; `main`; README, `pyproject.toml` and `LICENSE` inspected | Apache-2.0 | README describes a local agent-oriented CAD CLI using build123d scripts, with STEP, PNG and mesh exports, geometric metrics, validation, diffing and browser preview. Manifest inspected: version 0.8.5, Python 3.10–3.12, build123d / OpenCascade-related dependencies; classifiers mark Alpha. | **Selected for local CAD handoff.** ARQENTRA exports a self-contained build123d script using AgentCAD documented imports and show_object capture. This is not a browser-hosted integration; install AgentCAD locally and execute the script to generate STEP. Actual STEP run and geometry verification remain outstanding. |
| [WoodworkingShop](https://github.com/RajwanYair/WoodworkingShop) | Public repository; `main`; README, `package.json` and `LICENSE` inspected | MIT | README and package manifest describe a browser woodworking / cabinet design tool with cut-list optimisation and CNC exports. Manifest observed version 5.36.0 and React 19 / Vite / Tailwind toolchain; substantial application and test tooling. | **Strong panel-furniture candidate.** Evaluate data model, nesting accuracy, export fidelity, component reuse and dependency licences. No code integrated yet. |
| [OpenPlan3D](https://github.com/laanlabs/openPlan3D) | Public repository; `main`; README, `package.json` and `LICENSE` inspected | MIT | README describes a browser 2D/3D floor-plan editor with walls, doors, windows, furniture and local project handling. Manifest observed version 0.9.0, SvelteKit / Svelte 5 / Three.js, and Firebase among dependencies. | **Selected for file-format interoperability.** ARQENTRA exports a four-wall room shell using the documented web-project JSON format. The editor code itself is not embedded; measured doors/windows/columns still need to be added. SvelteKit / Three.js app remains a separate candidate for later full integration. |
| [Panelizer](https://github.com/pelletier197/Panelizer) | Public repository; `main`; README, `package.json` and `LICENSE` inspected | MIT | README describes browser-based panel furniture design, 3D assembly, overlap warnings, cut lists, sheet optimisation, grain handling and DXF export. Manifest uses React 19, Three.js, React Three Fiber and Zustand. | **Selected for file-format interoperability.** ARQENTRA exports a version-1 Panelizer design with validated panel fields (normal, length, width, thickness, centre position, material ID, grain), plus material metadata. Sheet stock is deliberately left empty so real stock is not invented. Actual import into Panelizer remains outstanding. |
| [LangGraph](https://github.com/langchain-ai/langgraph) | Public repository; `main`; README and `LICENSE` inspected | MIT | README positions it as a low-level framework for stateful agent workflows. | **Potential orchestration layer later**, once ARQENTRA has stable typed tools for spatial analysis, concept selection, costing and CAD. It is not itself a furniture agent or CAD engine. Not connected yet. |
| [FreeCADTool](https://github.com/Graphene-Lab/FreeCADTool) | Public repository; `main`; README and `LICENSE.md` inspected | AGPL-3.0 | README describes a C#/.NET agent plugin for parametric operations in FreeCAD and exports including STEP, STL, 3MF, OBJ and IGES. | **Licence review required.** AGPL has different copyleft obligations from MIT / Apache. Do not embed or adapt before a deliberate licence decision. Not connected. |

## Important constraints

- A GitHub repository being public does not mean every model, dataset, sample asset, font, CAD part or linked service inside it has the same licence.
- An MIT / Apache application licence does not automatically clear its transitive dependencies or hosted services.
- "Open source" does not mean zero compute cost. Local 3D reconstruction and CAD may need substantial memory, CPU, GPU and platform-specific dependencies.
- The current ARQENTRA web app is dependency-free and contains no code copied from these repositories.
- No candidate above has yet passed an installation, integration or manufacturing-output test inside ARQENTRA.

## Remaining supplied sources

All other named repositories, libraries, skills, commercial services, reference collections and ambiguous names in the V7 prompt remain **NOT INVESTIGATED** in this initial pass. Their count is not represented as a verified repository count. Duplicate names and repeated URLs must be deduplicated after identity checks.


## Supplemental V7 source inventory — live repository metadata checks

### Counting method

The supplied source groups A–L contain **160 source-name mentions** when each group entry is counted once, including names repeated across groups and the explicit duplicate URL list in K. Basic name/alias normalisation produces **129 distinct labels**. These are prompt-label counts, not repository counts or capability counts.

In addition to the original seven-repository shortlist above, the GitHub repository metadata endpoint was checked for the following **39 repository identities** named or directly implied by the supplied list. A successful metadata lookup verifies that a repository exists at that owner/name and records its default branch; it does **not** constitute a README, source-code, dependency or licence audit.

| Repository | Default branch observed | Identity status | Licence/code review |
|---|---|---|---|
| Artleboss2/Veyra | main | Repository metadata found | Not inspected |
| BangerSoul/EmberbirdOS | master | Repository metadata found | Not inspected |
| xoureldeen/Vectras-VM-Android | master | Repository metadata found | Not inspected |
| rhn-1k/QubeVM | main | Repository metadata found | Not inspected |
| VirtualBox/virtualbox | main | Repository metadata found | Not inspected |
| qemu/qemu | master | Repository metadata found | Not inspected |
| google/android-emulator-container-scripts | master | Repository metadata found | Not inspected |
| waydroid/waydroid | main | Repository metadata found | Not inspected |
| OpenHands/OpenHands | main | Repository metadata found | Not inspected |
| langchain-ai/langgraph | main | Repository metadata found | README/licence checked in the original shortlist |
| nrwl/nx | master | Repository metadata found | Not inspected |
| ag-ui-protocol/ag-ui | main | Repository metadata found | Not inspected |
| supabase/supabase | master | Repository metadata found | Not inspected |
| dexie/Dexie.js | master | Repository metadata found | Not inspected |
| xyflow/xyflow | main | Repository metadata found | Official README reports MIT; full dependency audit not done |
| temporalio/temporal | main | Repository metadata found | Not inspected |
| microsoft/playwright | main | Repository metadata found | Not inspected |
| vitest-dev/vitest | main | Repository metadata found | Not inspected |
| renovatebot/renovate | main | Repository metadata found | Not inspected |
| stoplightio/spectral | develop | Repository metadata found | Not inspected |
| backstage/backstage | master | Repository metadata found | Not inspected |
| vercel/turborepo | main | Repository metadata found | Not inspected |
| microsoft/rushstack | main | Repository metadata found | Not inspected |
| pbakaus/impeccable | main | Repository metadata found | Official skill source and Apache-2.0 metadata observed |
| emilkowalski/skills | main | Repository metadata found | Official GitHub repository found; complete dependency review not done |
| vercel-labs/agent-skills | main | Repository metadata found | README source found; full licence audit not done |
| garrytan/gstack | main | Repository metadata found | Not inspected |
| ruvnet/ruflo | main | Repository metadata found | Not inspected |
| unclecode/crawl4ai | main | Repository metadata found | Not inspected |
| D4Vinci/Scrapling | main | Repository metadata found | Not inspected |
| ScrapeGraphAI/Scrapegraph-ai | main | Repository metadata found | Not inspected |
| magicuidesign/magicui | main | Repository metadata found | Not inspected |
| ibelick/motion-primitives | main | Repository metadata found | Official repository reports MIT; project docs say beta |
| DavidHDev/react-bits | main | Repository metadata found | Official introduction states MIT + Commons Clause |
| shadcn-ui/ui | main | Repository metadata found | Not inspected |
| radix-ui/primitives | main | Repository metadata found | Not inspected |
| mantinedev/mantine | master | Repository metadata found | Not inspected |
| saadeghi/daisyui | master | Repository metadata found | Not inspected |
| CopilotKit/CopilotKit | main | Repository metadata found | Not inspected |

The original seven-repository shortlist and the 39 metadata checks above overlap on LangGraph. This gives **45 distinct repository identities observed across the two audits**. Only the original seven have a complete README/licence inspection recorded in the original shortlist; additional source reviews are still required before integration.

### Supplied repository paths that did not resolve

The GitHub metadata lookup returned 404 for the following exact repository paths:

- BlissRoms-x86/BlissOS
- android-x86/android-x86
- powersync-ja/powersync

These are marked **NOT FOUND AT SUPPLIED PATH**, not proof that the projects do not exist elsewhere. Confirm the official current owner/path before any integration.

### Official visual and accessibility documentation reviewed

- MDN CSS OKLCH reference: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch
- W3C WAI reduced-motion technique C39: https://www.w3.org/WAI/WCAG22/Techniques/css/C39
- W3C Understanding Animation from Interactions: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions
- Three.js WebGLRenderer: https://threejs.org/docs/pages/WebGLRenderer
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- React Bits official introduction and licence statement: https://www.reactbits.dev/get-started/introduction
- Motion Primitives documentation: https://motion-primitives.com/docs
- xyflow repository and MIT statement: https://github.com/xyflow/xyflow

### Remaining source work — explicit NOT INVESTIGATED / NEEDS IDENTITY RESOLUTION

The following supplied groups have not yet passed identity, source, licence and capability review. Search-result candidates are not counted as verified:

- AI/design skills: Unslop, Taste Skill, UI UX Pro Max, UI Skills, VoltAgent/awesome-design-md, Hallmark, Anthropic Skills.
- UI and interface libraries: Unlumen UI, SmoothUI, Generative UI, Skiper UI, Animmaster Lib, ThreeUI, Cult UI, Origin UI, Aceternity UI, Animate UI.
- AI-native interface names: A2UI, Vercel AI SDK, SwarmVault, AnythingLLM, Khoj, AFFiNE, AppFlowy; CopilotKit, AG-UI, OpenHands, Ruflo and LangGraph need capability/licence review despite repository metadata hits.
- Frontend packages: React Three Fiber, Drei, GSAP, React Hook Form, Zod, React Grid Layout, TanStack Table, TanStack Virtual, Apache ECharts; these require exact package/repository verification.
- Crawling/search: Browser Use, Crawlee, Scrapy, Apify, SearXNG, OpenSERP, AnyCrawl and Agent Reach.
- GTM/lead generation: CompanyScope MCP, OpenGTM, OpenProspector, OpenEnrich, OpenOutreach, Open Hunter, Company Contact Scraper, Radial Lead Scraper, BlitzProspector, Scout, GeoLeadScraper, DataForge, KeeLead, Leadgen, OpenBower, Bricks, Apollo, Reacher, OpenComps, Awesome GTM, Awesome AI Lead Generation and Treg.
- Geospatial: Pelias, Photon, Overpass API, OSMnx, Locus and the broader OpenStreetMap tools collection.
- Finance/property/business intelligence: OpenBB, OpenSanctions, Indian Banking Dashboard, BankPulse, Awesome Real Estate APIs, Global Property Price Data, House Prices Global, OpenAVMKit, World Company Database and OpenComps.
- Knowledge/research/observability: SwarmVault, Open Prompt Gallery, Langfuse, Promptfoo, prompts.chat, YouMind, PromptHero and Medi Gen AI; AFFiNE, AppFlowy, AnythingLLM and Khoj need source/capability review.
- Additional creative names: VoiceStudio and HyperFrames; Hallmark needs exact identity resolution.

No package from this supplemental research was added to the ARQENTRA runtime. The present implementation uses native JavaScript, CSS and SVG and adds no visual-framework dependency.
