# ARQENTRA — implementation and verification status

**Snapshot:** initial MVP commit on `main`  
**Application scope:** interior design, spatial planning and transformable-furniture invention.

## 1. Repository audit

- Repository: `imtboss007/ARQENTRA`
- At initial inspection the repository contained no files (GitHub returned 404 for the contents endpoint with the message “This repository is empty”).
- Default branch reported by GitHub: `main`.
- Initial implementation committed to `index.html`.
- The repository is currently public according to the GitHub repository metadata retrieved before the first commit.

## 2. Capability inventory — target app

| Capability | State in this commit | Evidence / boundary |
|---|---|---|
| Project / room brief | Implemented | Form fields in `index.html` |
| Room dimensions | Implemented | Width, depth, height in mm |
| Photo preview | Implemented | Browser object URL; no upload |
| Budget input | Implemented | Range control and INR display |
| Workshop profile | Implemented | Carpentry, welding, CNC, laser, stone/glass toggles |
| Concept discovery | Implemented | Deterministic local rules in the `library` object |
| Transformable furniture | Implemented | Concept entries include wardrobe/desk, sofa/desk/dining wing, storage bed, expandable dining, wall bed/desk, etc. |
| Budget-fit ranking | Implemented | Rule-based estimate and budget comparison |
| Editable product envelope | Implemented | Width, depth, height fields |
| Preliminary part schedule | Implemented | Generated from concept envelope; not certified |
| Hardware list | Implemented | Preliminary generic hardware schedule |
| Workshop sequence | Implemented | Generic planning sequence |
| Project JSON | Implemented | Browser download |
| Cut-list CSV | Implemented | Browser download |
| DXF | Implemented with limitations | Schematic top-view footprint only |
| Print / PDF | Implemented | Browser print dialog |
| Local persistence | Implemented with limitations | Brief stored in localStorage; photo is not persisted |
| AI agent / LLM | Not implemented | No model or agent dependency |
| 2D measured room plan | Not implemented | No doors/windows/obstacles model yet |
| Parametric CAD / STEP | Not implemented | No CAD geometry kernel connected |
| CNC toolpaths | Not implemented | DXF outline is not CAM |
| Auth / cloud sync / database | Not implemented | Intentionally no backend in MVP |

## 3. Source status

The supplied V7 register contains heterogeneous entries (repositories, products, commercial services, skill collections and named tools) and duplicate entries. They must be counted by verified identity and type, not treated as one flat repository list.

For this commit, external projects are **not integrated**. Earlier candidate research identified these for deeper inspection:

- LangGraph — potential stateful workflow orchestration.
- LiteReality-Agent — potential scanned-room reconstruction; input hardware and licence details require review.
- agentcad — potential local CAD agent interface and STEP export path.
- FreeCADTool / FreeCAD MCP Bridge — potential CAD automation routes; compatibility, licence and installation require review.
- OpenPlan3D — potential room-plan editor / import reference.
- WoodworkingShop, Panelizer, CabinetDrafter and Morti — potential cabinet and panel-furniture logic.

These are candidates, not verified dependencies of this application. Reuse requires inspection of current source, exact licence, transitive dependencies, model / asset licences, supported input formats, installation, actual execution and an integration test. The current web app contains no copied external code.

## 4. Cost and geometry assumptions

- INR totals are planning estimates generated from the local concept catalogue and a room-area scaling factor; no vendor quotation or live price feed is used.
- Schedule dimensions are preliminary concept dimensions. The prototype applies generic nominal thickness labels and does not calculate joinery allowances, grain direction, edge banding allowances, hardware clearances, deflection, load capacity, tipping, fixing substrate, weld sizing or tolerances.
- The DXF export encodes a rectangular footprint outline and a label. It is not a fabrication profile set, complete drawing, postprocessed CAM output or machine-ready program.
- A fabricator / engineer must verify final design, mechanism, material, load, anchoring, clearances and safety before manufacturing.

## 5. Validation status

- GitHub file creation returned commit SHA: `3fb6a63840ba3934be5b2163c7a00bfd86e05e49`.
- GitHub Actions run [#1](https://github.com/imtboss007/ARQENTRA/actions/runs/49099648148) for head commit `8b3a9aae058d11c8998a7f24ad0423d1a3e3075d` completed with **success**. The `static-checks` job passed checkout, Node setup and `node scripts/validate.mjs`.
- The Node validation parses the inline JavaScript without executing browser code and checks required UI elements and implementation markers.
- No interactive browser runtime, mobile device, visual regression, downloaded-file integrity or manufacturing test has yet been executed. Therefore UI / export behaviour is not marked as browser- or engineering-verified.

## 6. Priority next steps

1. Fetch the committed file from GitHub and run a static JavaScript parse check.
2. Enable / verify GitHub Pages and test the live app in desktop and mobile browsers.
3. Add door/window/column measurement and floor-plan coordinates.
4. Create a proper parametric furniture schema and deterministic geometry validation.
5. Compare verified open-source CAD and cabinet engines; select one, not several overlapping engines.
6. Add real cost tables with editable local supplier rates, source and update date.
7. Build independent validation for clearances, collisions, tipping, mechanism travel and assembly access.
8. Add a second validation path and test evidence before labelling outputs fabrication-ready.
