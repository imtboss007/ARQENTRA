# ARQENTRA — V7 prompt applicability and implementation trace

**Target:** interior design, spatial planning and transformable furniture with fabrication planning.  
**Rule:** this product does not inherit unrelated capabilities merely because they appear in a universal source list.

| V7 section | ARQENTRA interpretation | Current status |
|---|---|---|
| 0 Inventory-first | No artificial 400+ technique target; deduplicate verified capabilities. | Applied to the source register. Audit is partial and clearly bounded. |
| 1 Multidisciplinary roles | Spatial design, furniture invention, mechanisms, materials, CAD, manufacturing validation, UX, QA. | Eight deterministic engineering review roles are implemented with evidence states, findings and next actions. They are not autonomous AI agents; orchestration, permissions, human approvals and rollback remain open. |
| 2 Application identification | New project; inspect before choosing architecture. | Empty repository verified before first commit. |
| 3 Source register | Verify identity, code/docs, licence, dependencies and compatibility. | Partial audit: 160 source-name mentions normalised to 129 labels; 39 supplemental GitHub metadata identities plus the original seven deep-reviewed repositories (one overlap) = 45 distinct repository identities observed. Only the original seven have full README / licence inspection documented. Remaining labels still require identity, licence and compatibility review. |
| 4 Technique inventory | Record actual app capabilities, not generic technique counts. | Initial inventory is in `IMPLEMENTATION_STATUS.md`. |
| 5 Design references | Apply relevant usability and visual patterns; reject manipulative / irrelevant patterns. | Warm editorial interior-studio direction applied. Full reference-by-reference audit remains open. |
| 6 Motion principles | Motion supports selection and transitions; reduced motion must work. | Reduced-motion handling is implemented in app and Experience Studio; canvas loops pause while the document is hidden. Browser emulation tests pass. Frame-time, GPU, battery and physical-device motion profiling remain open. |
| 7 Design language | A coherent interior-design identity, not 25 superficial themes. | Warm natural-material identity implemented; root colour, surface, line, radius and shadow variables extracted into `design-tokens.css`. Full semantic token, typography, spacing, state and contrast audit remains open. |
| 8 Motion graphics / VFX | Use relevant visual effects with a clear task or storytelling purpose; keep effects isolated when experimental. | **Prototype implemented:** ten optional V7 experiences in `experience-lab.js`, including a 90,000-point desktop particle study, blueprint reveal, gravity, exploded component study, jelly cards, page road, finish spin, local photo tunnel, spiral gallery and letter portal. Performance profiling and screenshot QA remain open. |
| 9 Data visualisation | Use only if spatial / cost / material data benefits from it. | Not needed in this MVP. |
| 10 AI-native interfaces | Agent activity and approval UI only after real agents exist. | An eight-role deterministic evidence-review panel is implemented. No LLM, autonomous agent runtime, model API or tool-running agent is integrated. Permissions, evidence ledger, approvals and rollback remain future work. |
| 11 Modular architecture | Keep the first app small; add geometry/CAD modules when justified. | First modularisation implemented: `index.html`, `design-tokens.css`, `app.css`, `app.js`, room geometry, placement, engineering review, assembly, visual and Experience Studio modules are separate. Domain extraction and typed contracts remain open. |
| 12 Creative experience lab | Keep optional visual experiments separate from the core room-planning workflow. | **Implemented as an optional Experience Studio** with ten selectable previews; no production navigation or room data is modified. See `docs/V7_GAP_REGISTER.md`. |
| 13 Responsive engineering | Desktop/tablet/mobile layout and touch controls. | 18 Playwright browser tests pass across desktop Chromium and Pixel 7 mobile emulation. Physical Android/iOS devices and tablet-specific acceptance remain open. |
| 14 Virtualisation | Distinguish browser responsive testing from operating-system VMs. | Host-OS virtualisation is not an ARQENTRA end-user feature; device validation remains open. |
| 15 Performance / accessibility / security | Local-only photo preview, no remote dependencies, reduced motion and labelled form inputs. | Local photo preview, reduced motion, escaped SVG labels and browser interaction coverage implemented. Formal WCAG 2.2, screen-reader, contrast, CSP, dependency/SBOM, threat-model, performance and physical-device audits remain open. |
| 16 Spec Kit | Specification-led work where useful. | Not installed; no toolchain required for the static MVP. |
| 17 Seven workstreams | Product, UI, source audit, motion, responsive, lab, visualisation. | Product/UI, ten-scene Experience Studio, measured-room placement and multidisciplinary review are implemented as prototype workflows. Source audit remains partial; production CAD, motion profiling, accessibility/security and physical-device QA remain open. |
| 18 Documentation | Keep evidence-based status and source records. | README, implementation status, source register and this trace created. |
| 19 Traceability | Do not mark planned features as completed. | Section-level trace, workstream gap register, automated unit/browser tests and CI evidence are recorded. Unique requirement IDs, full acceptance matrix and signed reviews remain open. |
| 20 Execution phases | Audit → source verification → design → implementation → validation. | Initial audit, selected source inspection and MVP implementation completed; full product phases remain. |
| 21 AXIVESTRA / AXIMACH continuity | Do not mix unrelated repositories or features. | Not applicable; ARQENTRA is separate. |
| 22 Quality rules | No fabricated claims, paid services or untested completion statements. | No paid APIs or external runtime dependencies; limitations are disclosed. |
| 23 Creative decision engine | Bespoke room-first composition and furniture transformation. | Room-first concepts, editable furniture envelopes, measured placement and deterministic discipline review implemented. Parametric family knowledge, verified mechanisms and real-time spatial reconstruction remain open. |
| 24 Final execution | Deliver software, not only research. | Working static MVP committed; not a complete production product. |
| 25 Advanced visual engineering | Background, geometry, controls, colour, graphics, motion, VFX and state completeness. | Modular visual assets, ten optional previews, schematic component viewer, measured-room placement plan and discipline evidence board implemented. True parametric assembly, full design-token/state system, screenshot baselines, device performance and accessibility remain open. |

## MVP interactions and exported artefacts

| Interaction | Intended result | Current state |
|---|---|---|
| Change room type and dimensions | Update the room brief and area | Implemented in browser code |
| Adjust budget | Re-rank concept options by planning estimate | Implemented in browser code |
| Upload a room photo | Preview it locally without remote upload | Implemented in browser code |
| Generate possibilities | Populate room-specific transformable-furniture ideas | Implemented in browser code |
| Select a concept | Show design intent and workshop brief | Implemented in browser code |
| Edit furniture envelope | Refresh preliminary part schedule | Implemented in browser code |
| Export JSON / CSV / DXF | Download project data / preliminary schedule / footprint | Implemented and covered by automated export tests; Project JSON includes room placement, assembly transforms and engineering-review results |
| Print / save PDF | Open browser print flow | Browser print flow implemented; physical printer / PDF fidelity not separately acceptance-tested |

## Release gate still required

Automated desktop Chromium and Pixel 7 emulation (18 tests) and deterministic JSON/CSV/DXF export tests now pass. Still required: physical Android/iOS devices, tablet and screen-reader/contrast review, performance/security audits, actual downstream CAD imports of project designs, and workshop/manufacturing validation. The app remains an MVP / concept-planning tool, not manufacturing-release software.


## Additional handoff implementation record

- Panelizer source schema inspected: `src/lib/persistence.ts`, `src/types/panel.ts`, `src/lib/materials.ts`, and `src/lib/stock.ts`.
- AgentCAD usage inspected: README, `docs/setup/example.md`, and `examples/cloud/bracket.py`.
- ARQENTRA exports a Panelizer v1 design file and a local AgentCAD build123d script.
- Export-function tests use a deterministic mock project to inspect CSV BOM, DXF group codes and layers, AgentCAD script structure and embedded JSON, and Panelizer panel schema.
- These tests validate handoff structure, not the actual Panelizer application import or AgentCAD STEP execution.


## Visual engineering addendum (Section 25 and ten supplied experience concepts)

| Experience | ARQENTRA decision | State |
|---|---|---|
| Particle scatter statue | Optional canvas furniture silhouette with adaptive point budget (90,000 desktop / 18,000 narrow viewport) | Prototype implemented; device performance profiling remains open |
| Blueprint reveal | User-controlled wipe between schematic drawing and illustrative material scene | Prototype implemented and browser-tested |
| Gravity page | Isolated mock page falls / restores without moving actual workspace controls | Prototype implemented and browser-tested |
| Exploded view | Reuses manually positioned component-envelope viewer where available; no joints or assembly fit are inferred | Prototype implemented with explicit non-assembly disclaimer |
| Jelly scroll | Restrained elastic card interaction in isolated studio | Prototype implemented and browser-tested |
| 3D driving page | Canvas perspective road as isolated brand-story preview, not route navigation | Prototype implemented and browser-tested |
| Flavor spin | Adapted as furniture-finish spin / configurator | Prototype implemented and browser-tested |
| Photo tunnel | Uses only the already-loaded local room-photo preview | Prototype implemented; no network upload |
| Spiral gallery | Optional concept sequence with drag / spin interaction | Prototype implemented and browser-tested |
| Letter portal | Isolated project-brief typography reveal | Prototype implemented and browser-tested |

The warm material palette is preserved. Technical blue is scoped to the blueprint drawing surface; the panel spread uses a material-paper surface. No generic effects showcase, paid service or external visual runtime was added. The app still does not claim a Three.js/WebGL viewer, shader engine, particle scene or production assembly drawing.


## Additional V7 Experience Studio milestone

- Added `experience-lab.js` and `experience-lab.css` as isolated, dependency-free modules.
- Exposed all ten supplied experience concepts as optional previews in the application.
- Particle count adapts by viewport: 90,000 points at desktop-sized viewports; 18,000 at smaller viewports.
- Photo tunnel uses the local room photo already previewed in the application; it does not upload the image.
- Exploded view reuses the current component-envelope SVG when it exists; it does not claim verified joints or assembly geometry.
- Canvas previews pause while the document is hidden; reduced-motion preference uses static canvas output and disables CSS motion.
- Automated unit / static checks and Android staging checks are included in CI.
- Browser screenshot, device performance, keyboard/screen-reader and cross-device acceptance remain outstanding.


## Current V7 gap register

See `docs/V7_GAP_REGISTER.md` for the workstream-by-workstream implemented / missing matrix, all ten visual concepts, source audit counts, release-truth rules and prioritised next batches.


## Measured-room placement and multidisciplinary review

- The placement model supports a manual room-coordinate origin (X/Y), 0/90/180/270-degree orientation, vertical elevation, explicit wall / skirting clearance and optional user-defined doorway approach clearance.
- Checks include room boundary / ceiling, footprint overlap with measured columns, obstructions and beams, and door approach corridor only when its required inputs are supplied. Missing measurements and blank clearances remain not evaluated.
- Placement is saved per concept and included in Project JSON with its validation result.
- Eight deterministic engineering review roles expose evidence states and next actions: spatial, furniture, fabrication, CAD / drawing, mechanisms, materials / procurement, safety / installation and quality / release. They are not AI agents or professional sign-offs.
- See `docs/V7_GAP_REGISTER.md` and `docs/ENGINEERING_REVIEW.md` for limits and next engineering batches.
