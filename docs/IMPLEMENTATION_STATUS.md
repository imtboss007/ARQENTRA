# ARQENTRA — implementation and verification status

**Snapshot:** AgentCAD / Panelizer handoff feature branch; not merged  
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
| Room dimensions | Implemented | Width, depth, height in mm; source and confidence captured separately |
| Photo preview | Implemented | Browser object URL; no upload |
| Budget input | Implemented | Range control and INR display |
| Workshop profile | Implemented | Carpentry, welding, CNC, laser, stone/glass toggles |
| Concept discovery | Implemented | Deterministic local rules in the `library` object |
| Transformable furniture | Implemented | Concept entries include wardrobe/desk, sofa/desk/dining wing, storage bed, expandable dining, wall bed/desk, etc. |
| Budget-fit ranking | Implemented | Rule-based estimate and budget comparison |
| Editable product envelope | Implemented | Width, depth, height fields |
| Preliminary part schedule | Implemented with nominal thickness classification | Explicit material thicknesses are used; unspecified board parts use selected default; frames/mechanisms remain TBC |
| Hardware list | Implemented | Preliminary generic hardware schedule |
| Workshop sequence | Implemented | Generic planning sequence |
| Project JSON | Implemented | Browser download |
| Cut-list CSV | Implemented | Browser download |
| DXF | Implemented with limitations | Rectangular panel outlines and labels; no holes, kerf, grain or CAM |
| OpenPlan3D room-shell JSON | Implemented from documented schema | Four-wall room shell, floor and room metadata; openings and columns are not invented |\n| Panelizer project JSON | Implemented from inspected source schema | Version-1 panel design with panel dimensions, thickness, positions, material identity and grain; no stock inventory assumed |\n| AgentCAD build123d script | Implemented as local handoff | Self-contained Python script creates separate panel-envelope solids; AgentCAD CLI must be installed locally to produce STEP |\n| Frame / mechanism CAD | Not modelled | Unspecified rail, frame, steel and mechanism members are excluded and called out for separate engineering |
| Room priority and site constraints | Implemented | Priority influences concept ranking; notes travel into project JSON and build brief |
| Print / PDF | Implemented | Browser print dialog |
| Local persistence | Implemented with limitations | Brief stored in localStorage; photo is not persisted |
| AI agent / LLM | Not implemented | No model or agent dependency |
| Room plan / measured openings | Partially implemented | Internal room width/depth/height are exported as a rectangular shell; exact doors, windows and columns still need measured positions |
| Parametric CAD / STEP | Not implemented | No CAD geometry kernel connected |
| CNC toolpaths | Not implemented | DXF outline is not CAM |
| Auth / cloud sync / database | Not implemented | Intentionally no backend in MVP |

## 3. Source status

The supplied V7 register contains heterogeneous entries (repositories, products, commercial services, skill collections and named tools) and duplicate entries. They must be counted by verified identity and type, not treated as one flat repository list.

No external application source code is embedded. File-format handoffs are implemented against the inspected OpenPlan3D and Panelizer schemas. AgentCAD integration is a local generated-script handoff, not a browser-hosted CAD engine. The remaining candidates are still under evaluation:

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
- The DXF export encodes a rectangular furniture footprint outline and a label. It is not a fabrication profile set, complete drawing, postprocessed CAM output or machine-ready program.
- The OpenPlan3D export encodes a four-wall room shell in centimetres, with a 120 mm assumed wall thickness and no doors/windows/columns. Import it into OpenPlan3D and add surveyed openings and obstacles before placing furniture.
- A fabricator / engineer must verify final design, mechanism, material, load, anchoring, clearances and safety before manufacturing.

## 5. Validation status

- GitHub file creation returned commit SHA: `3fb6a63840ba3934be5b2163c7a00bfd86e05e49`.
- GitHub Actions run [#1](https://github.com/imtboss007/ARQENTRA/actions/runs/49099648148) for head commit `8b3a9aae058d11c8998a7f24ad0423d1a3e3075d` completed with **success**. The `static-checks` job passed checkout, Node setup and `node scripts/validate.mjs`.
- The Node validation parses the inline JavaScript without executing browser code and checks required UI elements and implementation markers.
- GitHub Actions run [#21](https://github.com/imtboss007/ARQENTRA/actions/runs/49110744260) completed successfully on the current feature head. It generated a Python model through ARQENTRA's actual browser export function, installed AgentCAD 0.8.5, initialized a local project, executed that generated script, verified a non-empty STEP file and uploaded the artifact (24,753 bytes).
- The same run passed the static validator, deterministic CSV / DXF / AgentCAD / Panelizer export tests, and Python syntax compilation.
- The STEP artifact is a deterministic CI example generated from a sample wardrobe brief, not a user-specific room design.
- No live browser, actual Panelizer application import session, mobile device, visual regression or manufacturing test has yet been executed. These remain explicit release gates.

## 6. Priority next steps

1. Import a generated OpenPlan3D file into the actual OpenPlan3D editor and verify room detection, dimensions and room metadata.
2. Enable GitHub Pages and test the live app in desktop and mobile browsers.
3. Add structured door/window/column measurements and constraint-aware furniture placement.
4. Create a proper parametric furniture schema and deterministic geometry validation.
5. Compare verified open-source CAD and cabinet engines; select one, not several overlapping engines.
6. Add real cost tables with editable local supplier rates, source and update date.
7. Build independent validation for clearances, collisions, tipping, mechanism travel and assembly access.
8. Add a second validation path and test evidence before labelling outputs fabrication-ready.


## 7. AgentCAD and Panelizer handoff scope

- AgentCAD source inspected: README, default build123d example, setup example, Python project manifest and licence.
- AgentCAD version observed in its manifest: 0.8.5; Alpha classifier; Python 3.10–3.12; Apache-2.0.
- AgentCAD run flow observed in its README: local pip install, init, run build123d script, preview and versioned STEP output.
- Panelizer source inspected: persistence schema, panel type, material type and stock type; MIT.
- Panelizer JSON export uses `format: "panelizer"`, `version: 1`, `panels`, `materials`, `stocks`, `unit`, `precision`, `kerf`, `margin` and `cutStyle`.
- Panelizer positions are panel-centre coordinates; the exported panels lie flat with thickness along world Y. No sheet stock is invented.
- AgentCAD panel geometry is a flat arrangement of rectangular solids. It is not a full assembled wardrobe / sofa / bed. No joint cuts, drilling, hardware, moving mechanism or load-bearing frame is created.
- The browser-generated AgentCAD script function was exercised with a deterministic sample wardrobe payload and successfully executed by AgentCAD 0.8.5 in GitHub Actions, producing a non-empty STEP artifact. The actual project concept still needs to be exported from the app and run locally.


## 6. Room geometry editor milestone — added to the Android feature branch

- Structured room-model schema version 1 stores internal width, depth and ceiling height, measurement provenance, confidence, and optional doors, windows, columns, beams and fixed obstructions.
- Manual editor supports wall-based opening offsets and window sill height, plus X/Y footprint coordinates and bottom elevation for fixed features.
- A schematic plan view renders only entered geometry. It is not a scan or automatic reconstruction.
- Geometry checks report passed, failed, warning or not evaluated. Missing dimensions remain null and are not guessed.
- Project JSON includes the complete roomModel record. The existing OpenPlan3D shell-only handoff is unchanged because its opening/column mapping has not been re-verified.
- Automated coverage is added in scripts/test-room-model.mjs; check workflow results on the commit containing this milestone.


## 7. Visual engineering milestone — blueprint and panel-envelope views

- Added three furniture inspection modes: existing concept illustration, envelope blueprint and separated panel-envelope overview.
- Blueprint projections use live editable furniture width, depth and height. They are concept-level projections, not production drawings.
- Panel spread visualises the preliminary part schedule. Frame / mechanism items without classified thickness remain explicitly listed as not modelled.
- Added responsive view-mode controls, keyboard focus treatment, reduced-motion handling and SVG label escaping.
- No third-party animation, rendering or UI dependency was added.
- Android asset staging now includes design-visuals.js and CI verifies the staged module.
- SVG output is unit-tested for dimensions, unresolved components, invalid envelopes and label escaping. Screenshot-based desktop/tablet/Android visual regression remains outstanding.


## 8. Manual schematic component assembly milestone — added to the Android feature branch

- Expanded preliminary schedule quantities into individual envelope instances.
- Added a dependency-free SVG isometric viewer with per-component selection, visibility, XYZ position, XYZ rotation and pointer dragging in the X/Y plane.
- Manual transforms are keyed to schedule row and instance, reconciled when envelope dimensions or nominal board thickness changes, and saved locally per concept.
- Project JSON now includes the editable assembly record; a separate component-placement CSV export is available.
- Rows without positive dimensions and classified thickness remain unresolved rather than being guessed into solids.
- Initial placements are a separated draft layout, not inferred final assembly positions. Draft and user-positioned are editing states, not engineering approval.
- The viewer is a schematic rectangular-envelope editor, not CAD. It does not define joint geometry, mating faces, hardware, mechanisms, collision, clearance, load, stability or manufacturing validation. AgentCAD still exports the existing flat panel layout and does not consume this transform model.
- Automated model / viewer tests and Android byte-for-byte asset staging checks are added. CI outcome is pending until the latest commit's workflows finish. Physical-device interaction and screenshot visual QA remain outstanding.
- Detailed scope: docs/ASSEMBLY_EDITOR.md.


## 9. V7 Experience Studio and browser acceptance

- Added ten optional visual prototypes in experience-lab.js: particle scatter, blueprint reveal, gravity page, exploded component study, jelly cards, page road, furniture finish spin, local photo tunnel, spiral gallery and letter portal.
- Desktop-sized canvas uses 90,000 points; smaller viewports use an 18,000-point budget. Canvas scenes activate only when selected and pause while the document is hidden.
- The photo tunnel reuses the local room-photo preview; it does not upload the image.
- Added Playwright 1.66.0 desktop Chromium and Pixel 7 mobile-emulation tests. Coverage includes all ten scenes, key scene interactions, reduced motion, local image usage, the assembly viewer and responsive picker layout.
- CI includes screenshot / trace artifact upload. Passing emulation tests are not physical Android acceptance.

## 10. Application asset modularisation

- Extracted the inline style block to design-tokens.css and app.css.
- Extracted the main application controller into app.js.
- Kept room model, room geometry UI, design visuals, schematic assembly model/viewer and Experience Studio in their own files.
- Android staging copies all assets and compares source/staged bytes.
- The page entry point is now approximately 20 KB instead of approximately 85 KB. This is a structural split only; the concept catalogue and portions of the main controller are still coupled and need further domain-level extraction.

## 11. Measured-room furniture placement and eight-role review

- Added a placement model for room-coordinate furniture origin (X/Y), 0/90/180/270-degree footprint orientation, vertical elevation and explicit wall / skirting clearance.
- The plan checks room boundary / ceiling, bounding-footprint overlap with measured columns / obstructions / beams, and doorway approach corridors only when door measurements and a user-supplied approach clearance exist.
- Missing dimensions and blank clearances remain not evaluated. Placement is stored per selected concept and exported in Project JSON with the check results.
- Added an eight-role deterministic review panel (spatial, furniture, fabrication, CAD/drawing, mechanism, materials/procurement, safety/installation, QA/release) with statuses, evidence notes and next actions.
- The review module is not an AI multi-agent runtime or professional sign-off. It deliberately reports missing structural, kinematic, ergonomic, sourcing, production drawing and independent inspection evidence.
- Unit and Playwright browser acceptance cover the placement engine and panel. Successful end-to-end validation is GitHub Actions run [#183](https://github.com/imtboss007/ARQENTRA/actions/runs/49142821132) on head `e7d1e6f6c749bdbeb7c857a21219c403bf2f0f4d`: 18 desktop/mobile emulation tests passed; static/unit/export/placement/review checks, Android asset staging, Gradle APK build and package-ID verification all passed.
- Detailed review rules: docs/ENGINEERING_REVIEW.md.


## 12. V7 end-to-end verification record

- Successful GitHub Actions run [#183](https://github.com/imtboss007/ARQENTRA/actions/runs/49142821132) built the Capacitor Android debug APK after running browser and source checks.
- Browser acceptance: 18/18 Playwright tests passed across desktop Chromium and Pixel 7 mobile emulation. This is browser emulation, not physical-device acceptance.
- Android build: `BUILD SUCCESSFUL`; AAPT verified package `com.arqentra.space`.
- APK artifact: `ARQENTRA-Android-Debug-APK`, artifact ID `16688536967`, 3,832,064 bytes, expires 2027-01-12.
- APK SHA-256: `fc8b23e85944b413f273ae321ee4b37d184b48b353102479d30763d2d3539b8c`.
- Browser evidence artifact: `ARQENTRA-Browser-Acceptance`, artifact ID `16687728530`; screenshots and test evidence from desktop / mobile emulation.
- No physical Android/iOS device, actual furniture assembly STEP, live Panelizer import, structural test or manufacturing release has been verified.
