import json
import shutil
import sys
from pathlib import Path

result_path = Path(sys.argv[1] if len(sys.argv) > 1 else "agentcad-result.json")
result = json.loads(result_path.read_text(encoding="utf-8"))
if result.get("status") != "success":
    raise SystemExit(f"AgentCAD build did not succeed: {result.get('message') or result.get('status')}")
step_value = (result.get("outputs") or {}).get("step")
if not step_value:
    raise SystemExit("AgentCAD response did not include outputs.step")
step_path = Path(step_value)
if not step_path.is_absolute():
    step_path = Path.cwd() / step_path
if not step_path.is_file() or step_path.stat().st_size == 0:
    raise SystemExit(f"STEP output is missing or empty: {step_path}")
shutil.copyfile(step_path, Path("arqentra-agentcad-smoke.step"))
print(f"AgentCAD STEP smoke test passed: {step_path} ({step_path.stat().st_size} bytes)")
