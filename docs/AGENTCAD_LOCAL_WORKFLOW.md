# ARQENTRA local CAD handoff — AgentCAD

ARQENTRA exports a self-contained Python model script for [AgentCAD](https://github.com/jdilla1277/agentcad), a local CAD tool for agents. AgentCAD's documented local workflow runs build123d scripts, captures the resulting solids and produces versioned STEP output, geometry metrics and previews.

## What the exported script represents

- Each panel with a known or explicitly assumed nominal thickness becomes a separate rectangular solid.
- Panels are arranged in a simple flat layout with a 30 mm visual gap.
- The default 2440 mm sheet width is a layout reference only. It is not a verified stock inventory or an optimised nesting result.
- Parts classified as frame / rail / mechanism without a reliable panel thickness are skipped and printed as not modelled.
- The script does not infer holes, joinery, rebates, edge-banding, grain constraints, hardware positions, pivots, slides, weldments, loads, wall fixings or clearances.

## Free local setup

AgentCAD's inspected README documents Python 3.10–3.12 and the local pip install agentcad route. Python 3.12 is recommended here.

~~~bash
python3.12 -m venv .venv
# Linux / macOS
source .venv/bin/activate
# Windows PowerShell: .venv\Scripts\Activate.ps1

python -m pip install --upgrade pip
pip install agentcad
agentcad init --name arqentra-project
~~~

Save the downloaded file arqentra-agentcad-panel-model.py into this project folder, then run:

~~~bash
agentcad run arqentra-agentcad-panel-model.py --label concept-v1
~~~

AgentCAD documents that this command executes the build123d script, writes a versioned STEP artifact and opens its local review workflow. Inspect the returned STEP path, geometry metrics, preview and generated STEP in the AgentCAD build directory.

## Important distinction

AgentCAD is the local CAD execution / validation tool. This export is a **CAD handoff**, not a hosted AI agent running inside the ARQENTRA website. The browser does not execute Python, install packages, access your computer's CAD software, or upload your design. The local setup is free of hosted API keys and paid services, but it still requires local compute and installation.

## Before workshop release

1. Replace all nominal assumptions with confirmed board / material specifications.
2. Add actual sheet stock dimensions, quantities, kerf, margins and grain direction in the downstream furniture planner.
3. Model joinery and hardware interfaces.
4. Add door / drawer / mechanism travel and collision checks.
5. Validate stability, tipping, anchoring, loads, deflection and assembly access.
6. Review the model and drawings with a qualified fabricator / engineer.
