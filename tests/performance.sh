#!/usr/bin/env bash
set -euo pipefail
output=$(mktemp -d)
echo "Mobile reports in $output"
for round in 1 2 3; do
  for page in home careers; do
    path=$page
    if [[ $page == home ]]; then path=""; fi
    file="$output/$page-$round.json"
    "${LIGHTHOUSE:-lighthouse}" "http://127.0.0.1:3410/$path" \
      --chrome-flags="--headless --disable-dev-shm-usage" \
      --only-categories=performance,accessibility,best-practices,seo \
      --output=json --output-path="$file" --quiet
    node -e '
      const report = require(process.argv[1])
      if (report.runtimeError) throw Error(report.runtimeError.message)
      const scores = Object.values(report.categories).map(c => [c.title, Math.round(c.score*100)])
      const metrics = ["largest-contentful-paint","cumulative-layout-shift","total-blocking-time"]
      console.log(report.finalDisplayedUrl, Object.fromEntries(scores),
        Object.fromEntries(metrics.map(k => [k,report.audits[k].numericValue])))
    ' "$file"
  done
done
