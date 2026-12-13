# ARQENTRA — multidisciplinary engineering review

## Purpose

The engineering review is a deterministic evidence-gate layer over the existing room, furniture, part-schedule, placement and component-envelope data. It makes discipline-specific unknowns visible and gives each review a next action.

It is not an AI agent team, a professional design sign-off, a structural calculation package or a manufacturing release authority.

## Review roles

1. **Spatial planning** — reflects the measured-room boundary, fixed-feature and doorway-approach checks returned by the placement model.
2. **Furniture design** — checks the existence of a positive furniture envelope and keeps joinery / mating-interface definition outstanding.
3. **Fabrication engineering** — surfaces unresolved schedule rows and the missing stock, nesting, tooling and CAM validation.
4. **CAD and drawing** — distinguishes the schematic component viewer and flat-panel STEP handoff from a true parametric assembly and production drawings.
5. **Mechanism engineering** — identifies movement / hardware language and requires rated hardware, travel, locking, clearance and pinch-zone evidence.
6. **Materials and procurement** — distinguishes concept material labels and planning estimates from verified specifications, supplier quotes and lead-time evidence.
7. **Safety and installation** — keeps load, stability, tipping, anchoring, ergonomics, circulation and moving-part safety not evaluated until evidence exists.
8. **Quality and release** — requires independent drawing review, dimensional inspection, assembly trial and a controlled sign-off checklist.

## Status meanings

- **Passed** — only the named deterministic check passed using the inputs supplied.
- **Failed** — a named check returned a failure.
- **Warning** — an assumption or unresolved technical detail is present.
- **Not evaluated** — required data or independent verification is absent.
- **Not applicable** — only used when a reviewer can justify that a gate does not apply.

The overall status prioritises failed, then warning, then not evaluated. An overall warning is not an approval. A role may contain individual checks with different states.

## Evidence and limits

The review currently consumes:
- room dimensions and provenance;
- measured room elements;
- editable furniture envelope;
- preliminary parts / nominal thickness schedule;
- room-placement validation;
- manual component-envelope assembly metadata;
- concept descriptions, features, material labels and hardware labels.

The review does not calculate:
- structural loads, deflection, fatigue or connection strength;
- tipping, anchoring, substrate pull-out or floor capacity;
- human reach, ergonomic dimensions, egress or service access;
- mechanism travel, rated capacity, locking, wear or pinch forces;
- GD&T, tolerance stacks, weld sizing, inspection gauges or process capability;
- real-time material pricing or sourcing.

The engine is deliberately labelled deterministic and non-AI. There is no LLM, autonomous agent runtime, model download, tool execution, credential handling or external AI API in this implementation. A future agent architecture must use typed tools, evidence references, permissions, explicit human approvals and rollback before any agent can update engineering decisions.
