# ARQENTRA — V7 prompt applicability and implementation trace

**Target:** interior design, spatial planning and transformable furniture with fabrication planning.  
**Rule:** this product does not inherit unrelated capabilities merely because they appear in a universal source list.

| V7 section | ARQENTRA interpretation | Current status |
|---|---|---|
| 0 Inventory-first | No artificial 400+ technique target; deduplicate verified capabilities. | Applied to the source register. Audit is partial and clearly bounded. |
| 1 Multidisciplinary roles | Spatial design, furniture invention, mechanisms, materials, CAD, manufacturing validation, UX, QA. | Product roles identified; not yet deployed as agents. |
| 2 Application identification | New project; inspect before choosing architecture. | Empty repository verified before first commit. |
| 3 Source register | Verify identity, code/docs, licence, dependencies and compatibility. | Seven relevant repositories checked; remaining supplied entries not investigated. |
| 4 Technique inventory | Record actual app capabilities, not generic technique counts. | Initial inventory is in `IMPLEMENTATION_STATUS.md`. |
| 5 Design references | Apply relevant usability and visual patterns; reject manipulative / irrelevant patterns. | Warm editorial interior-studio direction applied. Full reference-by-reference audit remains open. |
| 6 Motion principles | Motion supports selection and transitions; reduced motion must work. | Minimal transitions and reduced-motion stylesheet present; full motion validation not run. |
| 7 Design language | A coherent interior-design identity, not 25 superficial themes. | Warm contemporary / natural material direction implemented. |
| 8 Motion graphics / VFX | Use relevant visual effects with a clear task or storytelling purpose; keep effects isolated when experimental. | **Prototype implemented:** ten optional V7 experiences in `experience-lab.js`, including a 90,000-point desktop particle study, blueprint reveal, gravity, exploded component study, jelly cards, page road, finish spin, local photo tunnel, spiral gallery and letter portal. Performance profiling and screenshot QA remain open. |
| 9 Data visualisation | Use only if spatial / cost / material data benefits from it. | Not needed in this MVP. |
| 10 AI-native interfaces | Agent activity and approval UI only after real agents exist. | No AI agent is claimed as integrated. AgentCAD is connected through a local CAD-script handoff; local AI orchestration remains unimplemented. |
| 11 Modular architecture | Keep the first app small; add geometry/CAD modules when justified. | One-file static app, no runtime dependencies. Deliberately not abstracted yet. |
| 12 Creative experience lab | Keep optional visual experiments separate from the core room-planning workflow. | **Implemented as an optional Experience Studio** with ten selectable previews; no production navigation or room data is modified. See `docs/V7_GAP_REGISTER.md`. |
| 13 Responsive engineering | Desktop/tablet/mobile layout and touch controls. | Responsive breakpoints and semantic form controls added; devices not physically tested. |
| 14 Virtualisation | Distinguish browser responsive testing from operating-system VMs. | Host-OS virtualisation is not an ARQENTRA end-user feature; device validation remains open. |
| 15 Performance / accessibility / security | Local-only photo preview, no remote dependencies, reduced motion and labelled form inputs. | Baseline safeguards included; formal WCAG, performance and security audits not run. |
| 16 Spec Kit | Specification-led work where useful. | Not installed; no toolchain required for the static MVP. |
| 17 Seven workstreams | Product, UI, source audit, motion, responsive, lab, visualisation. | Product/UI and ten-scene lab prototypes started; source audit remains partial; motion performance, responsive browser acceptance, visualisation scope and QA remain open. |
| 18 Documentation | Keep evidence-based status and source records. | README, implementation status, source register and this trace created. |
| 19 Traceability | Do not mark planned features as completed. | Initial section-level trace created; detailed requirement IDs remain future work. |
| 20 Execution phases | Audit → source verification → design → implementation → validation. | Initial audit, selected source inspection and MVP implementation completed; full product phases remain. |
| 21 AXIVESTRA / AXIMACH continuity | Do not mix unrelated repositories or features. | Not applicable; ARQENTRA is separate. |
| 22 Quality rules | No fabricated claims, paid services or untested completion statements. | No paid APIs or external runtime dependencies; limitations are disclosed. |
| 23 Creative decision engine | Bespoke room-first composition and furniture transformation. | Product direction and first visual system implemented; rendered QA remains open. |
| 24 Final execution | Deliver software, not only research. | Working static MVP committed; not a complete production product. |
| 25 Advanced visual engineering | Background, geometry, controls, colour, graphics, motion, VFX and state completeness. | Visual foundation, editable component viewer and ten optional effect prototypes added. Full design-token system, real assembly geometry, performance budgets, screenshot regression, accessibility and state-completeness audit remain open. |

## MVP interactions and exported artefacts

| Interaction | Intended result | Current state |
|---|---|---|
| Change room type and dimensions | Update the room brief and area | Implemented in browser code |
| Adjust budget | Re-rank concept options by planning estimate | Implemented in browser code |
| Upload a room photo | Preview it locally without remote upload | Implemented in browser code |
| Generate possibilities | Populate room-specific transformable-furniture ideas | Implemented in browser code |
| Select a concept | Show design intent and workshop brief | Implemented in browser code |
| Edit furniture envelope | Refresh preliminary part schedule | Implemented in browser code |
| Export JSON / CSV / DXF | Download project data / preliminary schedule / footprint | Implemented in browser code; not yet browser-tested |
| Print / save PDF | Open browser print flow | Implemented in browser code; not yet browser-tested |

## Release gate still required

A human browser check on desktop and mobile, an automated browser test, validation of downloaded JSON/CSV/DXF files, and engineering review of real furniture geometry are still required. Until those have passed, the app remains an MVP / concept-planning tool, not manufacturing-release software.


## Additional handoff implementation record

- Panelizer source schema inspected: `src/lib/persistence.ts`, `src/types/panel.ts`, `src/lib/materials.ts`, and `src/lib/stock.ts`.
- AgentCAD usage inspected: README, `docs/setup/example.md`, and `examples/cloud/bracket.py`.
- ARQENTRA exports a Panelizer v1 design file and a local AgentCAD build123d script.
- Export-function tests use a deterministic mock project to inspect CSV BOM, DXF group codes and layers, AgentCAD script structure and embedded JSON, and Panelizer panel schema.
- These tests validate handoff structure, not the actual Panelizer application import or AgentCAD STEP execution.


## Visual engineering addendum (Section 25 and ten supplied experience concepts)

| Experience | ARQENTRA decision | State |
|---|---|---|
| Particle scatter statue | Decorative 90k-particle hero; no room/model inspection benefit and high GPU/battery cost | Not selected |
| Blueprint reveal | Envelope projections from current editable dimensions | Implemented and unit-tested |
| Gravity page | Would destabilise spatial inputs and technical review | Rejected |
| Exploded view | Current model lacks component placement, joints and transforms; separated panel-envelope view is the bounded alternative | Implemented with explicit non-assembly disclaimer |
| Jelly scroll | Decorative deformation; no task benefit | Rejected |
| 3D driving page | Unrelated to room planning and furniture manufacturing | Rejected |
| Flavor spin | Bottle/product marketing interaction, not applicable to the workspace | Rejected |
| Photo tunnel | High-motion gallery pattern not needed for room capture | Rejected |
| Spiral gallery | High-motion gallery pattern not needed for room capture | Rejected |
| Letter portal | Marketing landing-page treatment, not an engineering workspace interaction | Not selected |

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
