# ARQENTRA — Space to Make

ARQENTRA is an interior-design and furniture-invention workspace. The first MVP takes a room brief and budget, suggests transformable furniture concepts, and produces a concept-level workshop planning pack.

## Run it

This first release is dependency-free:

- Open `index.html` in a modern browser, or
- Publish the repository with GitHub Pages (Settings → Pages → deploy from the `main` branch / root).

No Node toolchain, paid API, account, or server is required for this prototype.

## What works in v0.1.0

- Room type, dimensions, project name, budget, design direction and workshop capabilities.
- Local-only JPG / PNG / WebP photo preview. The photo is not uploaded.
- Rule-based concept discovery with estimated budget fit.
- Transformable furniture concepts for living rooms, bedrooms, dining rooms, kitchens, studios and home offices.
- Select a concept and edit its overall width, depth and height.
- Concept-level part schedule, hardware list and workshop sequence.
- Export project brief as JSON, part schedule as CSV, a schematic furniture footprint as DXF, an OpenPlan3D-compatible room-shell JSON file, or print the brief to PDF from the browser.
- Local browser persistence for the room brief.

## Important engineering boundary

This is a working **concept-planning MVP**, not an AI-generated CAD system. Its concept ranking is deterministic rule-based logic; it does not call an AI model or remote agent. Price figures are rough planning estimates and are not supplier quotations. The DXF is a simple footprint outline, not a manufacturing drawing or CAM toolpath. Part schedules are preliminary and require dimensional, joint, clearance, material and structural engineering review before manufacture.

The first release deliberately avoids paid APIs and external runtime dependencies. Specialist open-source projects are being audited for compatibility and licence fit before reuse; none should be assumed integrated until there is evidence in the code and tests.

## Product direction

Show the real space → set the budget → discover spatial and transformable-furniture options → select and adjust a concept → prepare a workshop planning package → validate before fabrication.

## Repository

- Default branch: `main`
- Entry point: `index.html`
- Build system: none (static browser application)
- External runtime dependencies: none
- Storage: browser localStorage for the brief; uploaded image preview remains in memory only

## Next engineering milestones

1. Add measured room geometry: doors, windows, columns, outlets and obstruction mapping with confidence levels.
2. Replace preliminary schedules with parametric, constraint-checked geometry.
3. Integrate a verified local CAD toolchain for STEP / detailed DXF exports.
4. Add material and hardware rate tables that users can edit and date-stamp.
5. Add an agent workflow only after model, agent and CAD repository licences and runtime requirements are verified.
6. Add automated browser, accessibility, responsive and export validation.

The room-shell export follows the documented web-project JSON structure of [OpenPlan3D](https://github.com/laanlabs/openPlan3D); it contains a rectangular room boundary only. Add measured doors, windows and columns in the planner before using it for layout.\n\nSee [the current implementation and verification report](docs/IMPLEMENTATION_STATUS.md).
