# ARQENTRA — Space to Make

ARQENTRA is an interior-design and furniture-invention workspace. Show the space, set the budget, discover transformable furniture concepts, then hand measured panel envelopes to open-source downstream design and CAD tools.

## Run the web app

The browser MVP is dependency-free:

- Open `index.html` in a modern browser, or
- Enable GitHub Pages for the repository.

No paid API, account, hosted AI service, Node runtime or backend is required for the browser application.

## Current workflow

1. Enter room type, internal dimensions, budget, design direction and workshop capabilities.
2. Preview a room photo locally; it is not uploaded.
3. Select the primary objective (storage, work, dining, guests or open floor).
4. Add site notes for doors, windows, columns, outlets, plumbing and existing furniture.
5. Generate room-specific transformable-furniture concepts.
6. Edit the selected furniture envelope and default thickness for unspecified board parts.
7. Review the preliminary part / hardware / workshop schedule.
8. Export the planning brief and continue in downstream tools.

## Open-source handoffs

- **Panelizer project JSON:** exports panel parts into Panelizer's documented `format: panelizer`, version 1 design structure. Panelizer can continue the 3D panel design and cut-list nesting. The export does not invent available sheet stock; configure your actual material, sheet size, quantity, kerf and margin in Panelizer.
- **AgentCAD Python model:** exports a self-contained build123d script. Run it locally with AgentCAD to create a versioned STEP model and preview. See [AgentCAD local workflow](docs/AGENTCAD_LOCAL_WORKFLOW.md).
- **DXF panel layout:** exports 2D rectangular panel outlines with labels and nominal thicknesses.
- **OpenPlan3D room shell:** exports the documented room-shell JSON structure with four boundary walls. Add surveyed doors, windows and columns in the planner.
- **Project JSON, CSV and print/PDF:** preserve the brief and preliminary part schedule.

## Engineering boundaries

This is a concept-planning and panel-envelope MVP, not an autonomous engineering release system.

- Concept discovery and budget ranking are deterministic local rules, not an AI model.
- The AgentCAD export creates separate rectangular panel solids arranged flat. It is not an assembled furniture model.
- The Panelizer export represents panel envelopes. It does not add joints, holes, hardware, mechanisms or structural constraints.
- The DXF has no holes, kerf compensation, edge-banding, grain optimisation, toolpaths or machine postprocessor.
- Frame members / mechanisms without defensible panel thickness are excluded from panel geometry and called out for separate engineering.
- Nominal board thickness is an explicit assumption. Confirm material grades, thickness, sheet stock, grain, joints, tolerances and hardware.
- Prices are indicative local planning estimates, not supplier quotations.
- Validate clearances, stability, tipping, anchoring, loads, deflection, moving-part travel, pinch points and assembly access before fabrication.

## Technology and cost policy

The browser app has no third-party runtime dependencies. The selected downstream tools are free / open-source candidates:

- [Panelizer (MIT)](https://github.com/pelletier197/Panelizer) — panel modelling and nesting handoff.
- [AgentCAD (Apache-2.0)](https://github.com/jdilla1277/agentcad) — local build123d execution, STEP export and geometry inspection.
- [build123d](https://github.com/gumyr/build123d) — parametric Python CAD library used by AgentCAD's documented default runtime.

No paid APIs or cloud keys are used by these handoffs. Local CAD installation and compute are still required.

## Repository

- Default branch: `main`
- Entry point: `index.html`
- Browser runtime dependencies: none
- Validation: `node scripts/validate.mjs`, `node scripts/test-exports.mjs`, Python syntax check for the AgentCAD example.
- Evidence and limitations: [implementation status](docs/IMPLEMENTATION_STATUS.md), [source register](docs/SOURCE_REGISTER.md).

## Next engineering milestones

1. Add measured room geometry: doors, windows, columns, outlets and obstruction mapping with confidence levels.
2. Replace generic part heuristics with furniture-family-specific parametric assemblies and joint definitions.
3. Integrate verified hardware / mechanism dimensions and movement envelopes.
4. Add actual stock/material rates and local vendor quotations with date and source.
5. Add independent collision, stability, load, tipping and assembly-access checks.
6. Build an optional local-only AI agent layer using verified, permissively licensed agent/model components; no hosted provider dependency.
7. Validate AgentCAD and Panelizer handoffs in their actual applications on Windows and Linux before marking the toolchain production-ready.


## Visual inspection modes

The selected concept has three review modes:
- Concept illustration.
- Envelope blueprint with front and side dimensions.
- Separated panel-envelope overview from the current preliminary schedule.

These are design-review aids, not a CAD assembly, production drawing, nesting solution or CAM toolpath. See docs/CREATIVE_VISUAL_ENGINEERING.md.

## Editable component assembly

The current milestone adds a **manual schematic component viewer** after concept selection. Scheduled panel quantities expand into separate rectangular envelope instances; users can select, hide, drag, position in XYZ and rotate in XYZ. Draft transforms persist locally and are included in Project JSON; a separate component-placement CSV is available.

The first layout is a separated draft arrangement, not a real assembled location. Unclassified frame / mechanism parts remain unresolved. The viewer is an SVG envelope editor, not a CAD kernel, and does not validate joints, collision, loads, stability, mechanism movement or manufacturing. See [assembly editor scope and limits](docs/ASSEMBLY_EDITOR.md).

## V7 Creative Experience Studio

The optional Experience Studio exposes ten isolated visual prototypes: particle scatter, blueprint reveal, gravity page, exploded component study, jelly cards, page-road fly-through, furniture finish spin, local photo tunnel, spiral gallery and letter portal. These are previews only and do not change the core project inputs, navigation or manufacturing brief. Canvas scenes start only when selected and pause when the document is hidden; reduced-motion preferences are respected. The desktop particle study uses up to 90,000 points and adapts to smaller viewports.

- [Experience Studio implementation](experience-lab.js)
- [V7 implementation gap register](docs/V7_GAP_REGISTER.md)
- [V7 section-by-section status](docs/V7_REQUIREMENTS_STATUS.md)

The ten experiences are not a claim that the full V7 programme is complete. Furniture-family parametric assemblies, domain agents, source/licence verification, browser/device acceptance, performance profiling, accessibility and manufacturing validation remain open.

## Application structure

The browser shell is split into index.html, design-tokens.css, app.css and app.js. Room geometry, furniture visualisation, schematic component placement and the optional ten-scene Experience Studio are separate JavaScript/CSS modules. Android packaging byte-compares these assets before building the APK.

## Browser acceptance

Install dependencies and run:

```bash
npm install
npx playwright install chromium
npm run test:e2e
```

Playwright runs the acceptance suite in desktop Chromium and Pixel 7 mobile emulation. CI uploads screenshots and traces from the tests. This is not a physical-device test.

## Measured-room placement and engineering review

After choosing a concept, enter its X/Y origin inside the surveyed room, a 90-degree orientation and explicit wall clearance. The plan checks room boundary / ceiling, footprint overlap with recorded columns, obstructions and beams, plus a doorway approach zone when door data and a user-defined approach clearance are present. Unrecorded dimensions remain not evaluated. Placement and its review results are included in Project JSON.

A multidisciplinary review panel then organises evidence across spatial planning, furniture design, fabrication, CAD/drawings, mechanisms, materials/procurement, safety/installation and quality/release. These are deterministic review roles, **not AI agents or professional sign-offs**. See [placement engine limits](docs/V7_GAP_REGISTER.md) and [review role definitions](docs/ENGINEERING_REVIEW.md).
