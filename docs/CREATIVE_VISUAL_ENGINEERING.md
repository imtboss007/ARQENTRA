# ARQENTRA visual engineering audit

Scope: the live single-page application and visual-inspection addition on the existing Android feature branch.

## Existing visual inventory observed in source

- One HTML application entry with a warm natural-material palette.
- Inline SVG room illustration, five conditional furniture illustration patterns and a schematic measured-room plan.
- CSS transitions for buttons, navigation, concept tiles and toast feedback.
- Responsive breakpoints at 950 px, 700 px and 420 px.
- Reduced-motion stylesheet.
- Local-only room photo preview; no remote image processing.
- No Canvas, Three.js, WebGL, WebGPU, shader runtime, particle engine, audio visualizer, scroll animation library or motion package.
- Concept tiles are keyboard selectable; drawing view controls are semantic buttons with aria-pressed state.

## Implemented visual capability

### Envelope blueprint

Front and side projections derive from editable furniture width, depth and height. The output is concept-level only, not a dimensioned production drawing.

### Separated panel-envelope overview

Panel rectangles and sizes derive from the preliminary part schedule. Items without classified panel thickness stay in a separate engineering-required list. This is not an assembled exploded view because the project does not yet contain assembly transforms, part coordinate frames, joints or hardware positions.

### Design decisions

- Preserve the existing overall app palette; use technical blue only for blueprint mode.
- Use material-paper treatment for the panel schedule.
- No global glass, glow, particle or parallax treatment.
- Escape SVG labels before insertion.
- Provide keyboard focus and selected states.
- Limit animation to a line reveal and short view transition; reduced-motion disables both.

## Ten supplied experience concepts

| Experience | Decision | Reason |
|---|---|---|
| Particle scatter statue | Not selected | Decorative 90k-particle hero; no engineering benefit; high GPU and battery cost |
| Blueprint reveal | Implemented | Supports dimension and envelope review |
| Gravity page | Rejected | Disrupts data entry and technical review |
| Exploded view | Bounded alternative | Panel spread implemented; true explosion awaits component placements and joints |
| Jelly scroll | Rejected | Adds distraction and motion cost |
| 3D driving page | Rejected | Unrelated to room/furniture workflows |
| Flavor spin | Rejected | Bottle/product marketing pattern |
| Photo tunnel | Rejected | High-motion gallery not needed for room photo capture |
| Spiral gallery | Rejected | Gallery treatment not needed for room capture |
| Letter portal | Not selected | Landing-page typography treatment, not an engineering workflow |

## Selected external research

| Source | Verified finding | Decision |
|---|---|---|
| MDN OKLCH | CSS perceptual colour syntax, documented as broadly available since May 2023 | No global recolour needed for this slice |
| W3C WAI reduced-motion | Guidance for using prefers-reduced-motion to reduce interaction-triggered animation | Applied to new reveal motion |
| Three.js WebGLRenderer | WebGL2 renderer, not a CAD geometry kernel | Not added to the vanilla app |
| React Bits | Copy-in React component collection; its own introduction specifies MIT plus Commons Clause | Not adopted because of framework and licence fit |
| Motion Primitives | Reusable animated components built around Motion and Tailwind; docs call the project beta | Not adopted; adds a mismatched stack for simple transitions |
| xyflow | MIT-licensed node UI toolkit | Not needed without a node-editor workflow |
| GSAP ScrollTrigger | Scroll-linked animation plugin | Not used; scroll-driven model movement is not required |

## Verification

- Unit tests cover generated envelope dimensions, unresolved frame counts, panel quantities, invalid input fallback and XML/SVG label escaping.
- Static validation checks the new view controls and JavaScript module.
- Android staging test checks all local modules are copied.
- Screenshot-based cross-device visual regression remains outstanding.

This is a scoped visual audit, not completion of the full supplied source catalogue.