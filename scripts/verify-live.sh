#!/bin/sh
# Merge'dan keyin jonli saytni tekshiradi (~30 s).
# Foydalanish: sh scripts/verify-live.sh [url]
set -e
URL="${1:-https://clash-of-uni.vercel.app/}"
TMP="$(mktemp)"
trap 'rm -f "$TMP"' EXIT
echo "== $URL =="
curl -fsS "$URL" -o "$TMP"
FAIL=0
for FRAG in "DIGITAL TWIN v" "buildSigns" "CROSSINGS" "mapPan" "sayrNavBox"; do
  if grep -q "$FRAG" "$TMP"; then echo "OK   $FRAG"; else echo "MISS $FRAG"; FAIL=1; fi
done
CODE="$(curl -s -o /dev/null -w '%{http_code}' "${URL%/}/data/roads.bin")"
echo "roads.bin HTTP $CODE"
[ "$CODE" = "200" ] || FAIL=1
ls -l "$TMP"
exit "$FAIL"
