#!/usr/bin/env bash
# Pulls actual landing-page costs from AWS Cost Explorer.
# Usage: ./pull-costs.sh [from-date] [to-date]   (to-date is inclusive)
#        (dates default to 2026-11-01 .. 2026-11-25; uses the active AWS profile, e.g. AWS_PROFILE=<profile>)
# Each Cost Explorer API request costs $0.01; this script makes two.
#
# The account also holds a few unrelated resources, so the query is scoped to the
# site's services: CloudFront, Route 53, and ACM, plus S3 in us-east-1 only.
# (CloudFront usage is reported under edge regions, so it isn't region-filtered.)
set -euo pipefail

FROM="${1:-2026-11-01}"
TO="${2:-2026-11-25}"
END="$(python3 -c 'import datetime,sys; print(datetime.date.fromisoformat(sys.argv[1]) + datetime.timedelta(days=1))' "$TO")"
OUT_DIR="$(cd "$(dirname "$0")" && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

FILTER='{"Or":[
  {"Dimensions":{"Key":"SERVICE","Values":["Amazon CloudFront","Amazon Route 53","AWS Certificate Manager"]}},
  {"And":[
    {"Dimensions":{"Key":"SERVICE","Values":["Amazon Simple Storage Service"]}},
    {"Dimensions":{"Key":"REGION","Values":["us-east-1"]}}
  ]}
]}'

aws ce get-cost-and-usage --time-period "Start=${FROM},End=${END}" --granularity MONTHLY \
  --metrics UnblendedCost UsageQuantity --filter "$FILTER" \
  --group-by Type=DIMENSION,Key=SERVICE Type=DIMENSION,Key=USAGE_TYPE --output json >"$TMP/by-usage.json"
aws ce get-cost-and-usage --time-period "Start=${FROM},End=${END}" --granularity DAILY \
  --metrics UnblendedCost --filter "$FILTER" \
  --group-by Type=DIMENSION,Key=SERVICE --output json >"$TMP/daily.json"

python3 - "$OUT_DIR" "$FROM" "$TO" "$TMP" <<'EOF'
import collections, csv, json, sys

out, start, end, tmp = sys.argv[1:]
prefix = f"{out}/{start}_{end}"

totals = collections.defaultdict(lambda: [0.0, 0.0, ""])
for period in json.load(open(f"{tmp}/by-usage.json"))["ResultsByTime"]:
    for g in period["Groups"]:
        m = g["Metrics"]
        t = totals[tuple(g["Keys"])]
        t[0] += float(m["UsageQuantity"]["Amount"])
        t[1] += float(m["UnblendedCost"]["Amount"])
        t[2] = m["UsageQuantity"]["Unit"]
with open(f"{prefix}-by-usage-type.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["service", "usage_type", "usage_quantity", "unit", "cost_usd"])
    for (svc, usage), (qty, cost, unit) in sorted(totals.items(), key=lambda kv: (-kv[1][1], kv[0])):
        w.writerow([svc, usage, f"{qty:.6f}", unit, f"{cost:.6f}"])

days = collections.defaultdict(dict)
for period in json.load(open(f"{tmp}/daily.json"))["ResultsByTime"]:
    for g in period["Groups"]:
        days[period["TimePeriod"]["Start"]][g["Keys"][0]] = float(g["Metrics"]["UnblendedCost"]["Amount"])
services = sorted({s for d in days.values() for s in d})
with open(f"{prefix}-daily.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["date"] + services + ["total_usd"])
    for day in sorted(days):
        w.writerow([day] + [f"{days[day].get(s, 0):.4f}" for s in services] + [f"{sum(days[day].values()):.4f}"])

print(f"Total {start}..{end}: ${sum(t[1] for t in totals.values()):.4f}")
EOF

echo "Wrote ${OUT_DIR}/${FROM}_${TO}-by-usage-type.csv and ${OUT_DIR}/${FROM}_${TO}-daily.csv"
