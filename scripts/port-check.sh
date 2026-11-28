#!/bin/sh
# Port sjekk (v0.14 audit): 3 ta takrorlanuvchi regressiyani tekshiradi.
#   a) brand  — DIGITAL TWIN vX (package.json versiyasidan aniqlanadi)
#   b) Finance kampusi «Ichki ko'rinish» gate — main || finance (foydalanuvchi qarori)
#   c) header — v0.2 "Digital Twin" sarlavhasi qoldiq emasligi
# Foydalanish: sh scripts/port-check.sh
set -e
FAIL=0
note() { printf '%s %s\n' "$1" "$2"; }

VER="$(sed -n 's/.*"version": *"\([0-9]*\.[0-9]*\)\.[0-9]*".*/v\1/p' kampus-app/package.json | head -1)"
if [ -z "$VER" ]; then note "FAIL" "package.json dan versiya aniqlanmadi"; exit 1; fi
note "==" "kutilayotgan brand: DIGITAL TWIN $VER"

# a) brand har joyda
for f in tsue3d/smoke.py tsue3d/src/index.v2.template.html kampus-app/index.html; do
  if grep -q "DIGITAL TWIN $VER" "$f"; then note "OK  " "brand $VER — $f";
  else note "FAIL" "brand $VER TOPILMADI — $f"; FAIL=1; fi
done
# game.v2.js'da to'liq brend emas, balki sarlavhadagi versiya bo'ladi (masalan "KAMPUS: TDIU — v0.14")
if grep -q "KAMPUS: TDIU — $VER" tsue3d/src/game.v2.js; then note "OK  " "sarlavha $VER — game.v2.js";
else note "FAIL" "game.v2.js sarlavhasi $VER emas"; FAIL=1; fi

# b) Finance gate
if grep -q "b.campus === 'main' || b.campus === 'finance'" tsue3d/src/game.v2.js; then
  note "OK  " "Finance gate (main || finance) — game.v2.js"
else
  note "FAIL" "Finance gate yo'q — v0.7.2'dagi foydalanuvchi qarori yo'qoldi"; FAIL=1
fi

# c) v0.2 header qoldig'i yo'q
if grep -q 'v0.2 "Digital Twin"' tsue3d/src/game.v2.js; then
  note "FAIL" 'game.v2.js da v0.2 "Digital Twin" headeri qolgan'; FAIL=1
else
  note "OK  " "v0.2 header qoldig'i yo'q"
fi

exit "$FAIL"
