#!/bin/sh
# usage: tools/tests/validate.sh [content files...]   (default: all ecg-site/data/content-*.js)
cd "$(dirname "$0")/../.." || exit 1
JSC=/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc
S=ecg-site/js
FILES="$*"; [ -z "$FILES" ] && FILES=$(ls ecg-site/data/content-*.js 2>/dev/null)
"$JSC" tools/tests/shim.js $S/core/dom.js $S/ecg/synth.js $S/ecg/rhythms.js $FILES tools/tests/validate_content.js
