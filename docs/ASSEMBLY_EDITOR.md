# ARQENTRA — manual schematic component assembly

## Purpose

This milestone adds a local, editable placement view over the existing preliminary part schedule. It is a deliberate bridge from schedule rows toward a future parametric furniture assembly model; it does not claim that the schedule already contains a correct furniture assembly.

## Implemented

- Expands each scheduled part quantity into separate component instances.
- Uses the schedule's panel envelope as a neutral local coordinate frame: width = X, nominal thickness = Y, height = Z.
- Renders each instance as an isometric rectangular envelope in an SVG viewer.
- Supports selection, visibility toggling, numeric X/Y/Z positioning, XYZ Euler rotation, and pointer dragging in the X/Y plane.
- Preserves manual transforms when the selected concept's dimensions or nominal board thickness change, keyed to schedule row and instance.
- Keeps per-concept placement edits in local browser storage.
- Includes the active assembly record in Project JSON and provides a separate component-placement CSV export.
- Resets to a clearly separated draft layout; the generated starting positions are only a visual arrangement to prevent overlap.

## Data rules

Only rows with positive width, height and classified positive thickness create solid envelopes. Rows with missing or unclassified thickness, invalid dimensions, or no positive quantity stay in the unresolved list. Frame members, steel tubes, mechanisms and mixed-thickness parts are not guessed into solids.

Each component stores its schedule row, instance number, nominal size, transform, visibility and placement status. The status draft means the initial separated layout. The status user-positioned means the transform was edited by the user; it is not an engineering approval state.

## Engineering limits

The viewer is a dependency-free SVG isometric renderer, not a CAD geometry kernel or a native 3D assembly file. The current preliminary schedule does not provide mating faces, joint definitions, drilling, hardware interfaces, mechanism kinematics, tolerances, load cases or verified component orientations. The viewer therefore treats every part envelope as a neutral rectangular solid and does not infer assembly fit.

No collision, interference, clearance, stability, tipping, load, deflection, anchoring, weld, mechanism-travel or manufacturing validation is performed. Initial component positions are intentionally separated and are not intended installation positions. The separate AgentCAD STEP handoff remains the existing flat-panel layout; it does not yet consume this assembly transform record.

## Validation and release gates

- scripts/test-assembly.mjs covers quantity expansion, unresolved parts, transform edits, visibility, schedule reconciliation, reset, persistence serialization, placement CSV and SVG output.
- Static validation parses the browser script and both assembly modules.
- Android staging copies and byte-compares both assembly modules with the source files.
- CI confirms source-level tests and APK compilation; physical-device interaction tests and screenshot-based desktop/tablet/mobile visual QA remain separate release gates.
