"""Run from repo root with AeroDock's results/phase2/offline/ticks.zip as argv[1]."""
import csv, io, json, sys, zipfile
from pathlib import Path

with zipfile.ZipFile(sys.argv[1]) as archive:
    raw = archive.read("feedback/descent_long.csv")
ticks = list(csv.DictReader(io.StringIO(raw.decode())))
assert all(abs(float(t["time_s"]) - i / 20) < 1e-6 for i, t in enumerate(ticks))
trace = {
    "height": [round(float(row["height_m"]), 4) for row in ticks],
    "east": [round(float(row["true_e_m"]), 4) for row in ticks],
    "states": {i: row["phase"] for i, row in enumerate(ticks)
               if not i or row["phase"] != ticks[i - 1]["phase"]},
}
Path("src/data/trace.json").write_text(json.dumps(trace) + "\n")
