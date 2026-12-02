#!/bin/sh
# Run headless JS tests with macOS JavaScriptCore (no Node needed).
cd "$(dirname "$0")/../.." || exit 1
JSC=/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc
S=ecg-site/js
for t in tools/tests/test_*.js; do
  echo "== $t"
  "$JSC" tools/tests/shim.js $S/core/dom.js $S/core/store.js $S/ecg/synth.js $S/ecg/rhythms.js $(ls ecg-site/data/*.js 2>/dev/null) "$t" || exit 1
done
