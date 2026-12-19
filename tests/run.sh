#!/bin/sh
# Runs the browser tests in headless Edge (own temporary profile).
cd "$(dirname "$0")"
edge="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
profile="$(mktemp -d)"
fail=0
for page in pill-width.html; do
  result=$("$edge" --headless=new --disable-gpu --user-data-dir="$(cygpath -w "$profile")" --virtual-time-budget=20000 --dump-dom "file:///$(cygpath -m "$PWD/$page")" 2>/dev/null | grep -o '<pre id="out">[^<]*' | cut -c15-)
  echo "$page: $result"
  case "$result" in PASS*) ;; *) fail=1 ;; esac
done
rm -rf "$profile"
node measured.mjs || fail=1
exit $fail
