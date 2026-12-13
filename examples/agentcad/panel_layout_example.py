"""ARQENTRA AgentCAD example: simple flat panel-envelope layout.

Run through AgentCAD, not plain Python:
    agentcad run examples/agentcad/panel_layout_example.py --label example --preview

This demonstrates build123d geometry only. It is not a complete furniture assembly.
"""
from build123d import Align, Box, Compound, Pos

PANELS = [
    {"name": "Wardrobe gable", "qty": 2, "width": 2200, "height": 600, "thickness": 18},
    {"name": "Wardrobe shelf", "qty": 4, "width": 1764, "height": 564, "thickness": 18},
    {"name": "Back panel", "qty": 1, "width": 1800, "height": 2200, "thickness": 6},
]
SHEET_WIDTH_MM = 2440
GAP_MM = 30
solids = []
x = 0
y = 0
row_height = 0

for part in PANELS:
    for _ in range(part["qty"]):
        width = float(part["width"])
        height = float(part["height"])
        if x + width > SHEET_WIDTH_MM and x > 0:
            x = 0
            y += row_height + GAP_MM
            row_height = 0
        panel = Pos(x, y, 0) * Box(
            width,
            height,
            float(part["thickness"]),
            align=(Align.MIN, Align.MIN, Align.MIN),
        )
        solids.append(panel)
        x += width + GAP_MM
        row_height = max(row_height, height)

if not solids:
    raise ValueError("The sample contains no panel solids.")

# AgentCAD injects show_object and captures the Compound for STEP export.
show_object(Compound(children=solids))
