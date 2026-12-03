#!/usr/bin/env python3
"""Export one traceable audit row per checked-in district building footprint.

The production geometry is a compact OSM-derived binary without OSM way IDs/tags.
Keys district-NNNNNN are stable within the current binary snapshot, not OSM IDs.
"""
import csv
import json
import os
import re
import struct

ROOT = os.path.dirname(__file__)
APP = os.path.join(os.path.dirname(ROOT), "kampus-app")
HTML = os.path.join(APP, "index.html")
OUT = os.path.join(ROOT, "BUILDING-AUDIT-INVENTORY.csv")


def district_meta():
    text = open(HTML, encoding="utf-8").read()
    match = re.search(r"window\.DISTRICTS\s*=\s*(\{.*?\});\s*</script>", text, re.S)
    if not match:
        raise RuntimeError("window.DISTRICTS JSON not found in kampus-app/index.html")
    return json.loads(match.group(1))["districts"]


def decode(path):
    raw = open(path, "rb").read()
    if len(raw) < 4:
        raise RuntimeError(f"short binary: {path}")
    n, off = struct.unpack_from("<I", raw, 0)[0], 4
    for i in range(n):
        if off + 6 > len(raw):
            raise RuntimeError(f"truncated building header {path}:{i}")
        x0, z0, count, h = struct.unpack_from("<hhBB", raw, off)
        off += 6
        if count < 3 or off + 4 * (count - 1) > len(raw):
            raise RuntimeError(f"invalid polygon {path}:{i}")
        pts = [(x0, z0)]
        px = pz = 0
        for _ in range(count - 1):
            dx, dz = struct.unpack_from("<hh", raw, off)
            off += 4
            px += dx
            pz += dz
            pts.append((x0 + px, z0 + pz))
        xs, zs = [p[0] for p in pts], [p[1] for p in pts]
        yield i + 1, count, h, min(xs), min(zs), max(xs), max(zs)
    if off != len(raw):
        raise RuntimeError(f"unexpected trailing bytes in {path}: {len(raw)-off}")


def main():
    meta = district_meta()
    fields = ["audit_key", "district", "district_index", "source_snapshot", "identity_note",
              "vertex_count", "encoded_height", "min_x_q", "min_z_q", "max_x_q", "max_z_q",
              "audit_status", "visual_review", "photo_source", "model_action", "review_notes"]
    total = 0
    with open(OUT, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=fields)
        writer.writeheader()
        for district, info in meta.items():
            path = os.path.join(APP, "data", f"d_{district}.bin")
            for idx, npts, height, x0, z0, x1, z1 in decode(path):
                writer.writerow({"audit_key": f"{district}-{idx:06d}", "district": district,
                                 "district_index": idx, "source_snapshot": "kampus-app/data/" + os.path.basename(path),
                                 "identity_note": "stable binary-order key; OSM way ID/tag absent in compact export",
                                 "vertex_count": npts, "encoded_height": height,
                                 "min_x_q": x0, "min_z_q": z0, "max_x_q": x1, "max_z_q": z1,
                                 "audit_status": "not-yet-visually-reviewed", "visual_review": "pending",
                                 "photo_source": "", "model_action": "", "review_notes": ""})
                total += 1
            expected = info.get("count")
            if expected is not None and idx != expected:
                raise RuntimeError(f"{district}: decoded {idx}, metadata says {expected}")
    print(f"Exported {total} individual building audit rows -> {OUT}")


if __name__ == "__main__":
    main()
