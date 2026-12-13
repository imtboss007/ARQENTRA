# ARQENTRA room geometry editor

This module adds structured, editable room geometry to the existing browser application. It is a manual measurement model and a schematic 2D plan view; it is not an automated room scan or a 3D reconstruction engine.

## Coordinate convention

- Units are millimetres.
- The origin is the south-west internal floor corner.
- X increases east across room width.
- Y increases north across room depth.
- North/south wall offsets are measured from the west end.
- East/west wall offsets are measured from the south end.
- Column, beam and obstruction X/Y values describe the lower-left footprint corner.

## Data captured

The room envelope stores width, depth and ceiling height, together with a source and confidence selection. Optional room elements include doors, windows, columns, beams and fixed obstructions.

Door/window records can store wall, offset, opening width/height, window sill height and a schematic swing direction. Fixed-feature records can store X/Y position, footprint width/depth, bottom elevation and height.

Blank values remain null. The editor does not derive or fill missing measurements from the room photograph. The existing photograph remains a local preview only.

## Validation semantics

- Passed: the supplied numerical geometry is within the entered room bounds and the user marked its source as user-provided with high confidence. This is not structural or installation approval.
- Warning: numerical bounds are consistent, but source or confidence is not fully confirmed (for example an image estimate).
- Failed: supplied dimensions extend outside the room, openings overlap on one wall, or a feature violates the ceiling envelope.
- Not evaluated: a required dimension or room envelope measurement is missing. No missing value is assumed.

The plan view visualises stored values only. It does not calculate structural adequacy, door-hardware clearances, swing accessibility, circulation, wall construction, anchor capacity, services or furniture interference.

## Exports and compatibility

ARQENTRA Project JSON includes a versioned roomModel object containing provenance and room elements. The existing OpenPlan3D JSON handoff remains the verified shell-only schema with empty doors/windows/columns arrays; this change intentionally does not invent an unverified downstream opening schema. Use Project JSON to preserve the complete ARQENTRA room geometry record.

Existing AgentCAD, Panelizer, DXF and CSV furniture handoffs are not altered by this room-model milestone.

## Tests

Run:

~~~bash
node scripts/validate.mjs
node scripts/test-room-model.mjs
node scripts/test-exports.mjs
~~~

The room-model tests cover door and window bounds, sill/ceiling checks, overlapping openings, columns, incomplete geometry, estimated provenance and invalid records.