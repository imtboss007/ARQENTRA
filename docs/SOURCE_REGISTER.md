# ARQENTRA — initial GitHub source verification register

This is a first, targeted audit of sources most relevant to ARQENTRA's interior-planning, furniture and CAD workflows. It is **not** a claim that every name in the supplied Universal Master Prompt has been investigated.

## Verification method

For each entry below, GitHub repository metadata, the repository README, and the stated licence file were retrieved through the connected GitHub source. Package manifests were inspected where listed. No source code has been copied into ARQENTRA in this release. Repository visibility and default branches are observations at the time of inspection; they can change.

## Verified counts — current scoped audit

- Unique GitHub repositories verified: **7**.
- Unique source entries investigated in this shortlist: **7**.
- Repository licence distribution: **4 MIT**, **2 Apache-2.0**, **1 AGPL-3.0**.
- README and licence inspected: **7 repositories**.
- Package / Python project manifests inspected: **5 repositories**.
- Functional categories represented: **2 spatial / room tools**, **2 furniture / panel-design tools**, **2 CAD automation tools**, and **1 agent-orchestration framework**. Categories describe primary fit and are not additional repository counts.
- Codebases copied or embedded into ARQENTRA: **0**.
- File-format interoperability implemented: **1** (OpenPlan3D documented web-project JSON room-shell export).
- External repo installation / integration tests completed inside ARQENTRA: **0**.
- Total source entries in the full supplied prompt: **not yet counted**. The remaining heterogeneous entries must be normalised and deduplicated before that number can be reported.

## First shortlist

| Source | GitHub verification | Licence observed | What the inspected source says it does | ARQENTRA decision |
|---|---|---|---|---|
| [LiteReality-Agent](https://github.com/LiteReality/LiteReality-Agent) | Public repository; `main`; README and `pyproject.toml` inspected | Apache-2.0 in `LICENSE` | Alpha room-scene reconstruction toolkit; README describes a RoomPlan scan workflow to editable / simulation-ready 3D scenes. `pyproject.toml` requires Python 3.10–3.12 and lists Anthropic, OpenAI, Google GenAI and Claude Agent SDK integrations alongside geometry / vision dependencies. | **Do not integrate as-is under the no-paid-services constraint.** Scanner/input compatibility, model-provider removal/local alternatives, model weights and all third-party licences need a separate audit. |
| [agentcad](https://github.com/jdilla1277/agentcad) | Public repository; `main`; README, `pyproject.toml` and `LICENSE` inspected | Apache-2.0 | README describes a local agent-oriented CAD CLI using build123d scripts, with STEP, PNG and mesh exports, geometric metrics, validation, diffing and browser preview. Manifest inspected: version 0.8.5, Python 3.10–3.12, build123d / OpenCascade-related dependencies; classifiers mark Alpha. | **Selected for local CAD handoff.** ARQENTRA exports a self-contained build123d script using AgentCAD documented imports and show_object capture. This is not a browser-hosted integration; install AgentCAD locally and execute the script to generate STEP. Actual STEP run and geometry verification remain outstanding. |
| [WoodworkingShop](https://github.com/RajwanYair/WoodworkingShop) | Public repository; `main`; README, `package.json` and `LICENSE` inspected | MIT | README and package manifest describe a browser woodworking / cabinet design tool with cut-list optimisation and CNC exports. Manifest observed version 5.36.0 and React 19 / Vite / Tailwind toolchain; substantial application and test tooling. | **Strong panel-furniture candidate.** Evaluate data model, nesting accuracy, export fidelity, component reuse and dependency licences. No code integrated yet. |
| [OpenPlan3D](https://github.com/laanlabs/openPlan3D) | Public repository; `main`; README, `package.json` and `LICENSE` inspected | MIT | README describes a browser 2D/3D floor-plan editor with walls, doors, windows, furniture and local project handling. Manifest observed version 0.9.0, SvelteKit / Svelte 5 / Three.js, and Firebase among dependencies. | **Selected for file-format interoperability.** ARQENTRA exports a four-wall room shell using the documented web-project JSON format. The editor code itself is not embedded; measured doors/windows/columns still need to be added. SvelteKit / Three.js app remains a separate candidate for later full integration. |
| [Panelizer](https://github.com/pelletier197/Panelizer) | Public repository; `main`; README, `package.json` and `LICENSE` inspected | MIT | README describes browser-based panel furniture design, 3D assembly, overlap warnings, cut lists, sheet optimisation, grain handling and DXF export. Manifest uses React 19, Three.js, React Three Fiber and Zustand. | **Selected for file-format interoperability.** ARQENTRA exports a version-1 Panelizer design with validated panel fields (normal, length, width, thickness, centre position, material ID, grain), plus material metadata. Sheet stock is deliberately left empty so real stock is not invented. Actual import into Panelizer remains outstanding. |
| [LangGraph](https://github.com/langchain-ai/langgraph) | Public repository; `main`; README and `LICENSE` inspected | MIT | README positions it as a low-level framework for stateful agent workflows. | **Potential orchestration layer later**, once ARQENTRA has stable typed tools for spatial analysis, concept selection, costing and CAD. It is not itself a furniture agent or CAD engine. Not connected yet. |
| [FreeCADTool](https://github.com/Graphene-Lab/FreeCADTool) | Public repository; `main`; README and `LICENSE.md` inspected | AGPL-3.0 | README describes a C#/.NET agent plugin for parametric operations in FreeCAD and exports including STEP, STL, 3MF, OBJ and IGES. | **Licence review required.** AGPL has different copyleft obligations from MIT / Apache. Do not embed or adapt before a deliberate licence decision. Not connected. |

## Important constraints

- A GitHub repository being public does not mean every model, dataset, sample asset, font, CAD part or linked service inside it has the same licence.
- An MIT / Apache application licence does not automatically clear its transitive dependencies or hosted services.
- "Open source" does not mean zero compute cost. Local 3D reconstruction and CAD may need substantial memory, CPU, GPU and platform-specific dependencies.
- The current ARQENTRA web app is dependency-free and contains no code copied from these repositories.
- No candidate above has yet passed an installation, integration or manufacturing-output test inside ARQENTRA.

## Remaining supplied sources

All other named repositories, libraries, skills, commercial services, reference collections and ambiguous names in the V7 prompt remain **NOT INVESTIGATED** in this initial pass. Their count is not represented as a verified repository count. Duplicate names and repeated URLs must be deduplicated after identity checks.
