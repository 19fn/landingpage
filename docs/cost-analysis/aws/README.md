# AWS Cost Analysis: Landing Page

Actual cost of the AWS-hosted landing page (`<custom-domain>`), pulled from AWS Cost Explorer on 2026-12-21.

- **Stack:** private S3 bucket behind CloudFront (Origin Access Control and a CloudFront Function for the apex redirect), ACM certificate, and a Route 53 hosted zone. All of it is defined in `infrastructure/aws/`.
- **Cost type:** Unblended cost, USD
- **Scope:** CloudFront, Route 53, and ACM, plus S3 in `us-east-1`. The account also has a few unrelated resources in other regions, all under $0.0001 in the window, and they're excluded.
- **Period:** Nov 1–25, 2026, which is the same 25-day window as the Azure baseline (Oct 1–25). All days are final.

## Comparison window: Nov 1–25, 2026

| Category | Nov 1–25 | Share |
|---|---:|---:|
| Route 53 hosted zone | $0.500 | 98.6% |
| S3 requests + storage (CloudFront origin fetches) | $0.0048 | 0.9% |
| Route 53 DNS queries | $0.0025 | 0.5% |
| CloudFront requests, data transfer, and functions | $0.000 | 0% |
| ACM certificate | $0.000 | 0% |
| **Total** | **$0.51** | |

- **Traffic:** about 26.3K CloudFront requests and 0.07 GB out (US, EU, and Canada edges), plus about 24.6K CloudFront Function runs. That's about 2.8× the Azure window's 9.5K requests.
- **CloudFront cost nothing.** All of that usage is within CloudFront's always-free monthly allowance (1 TB out, 10M requests, 2M function runs). That allowance doesn't expire, so this isn't a temporary 12-month free tier.
- **S3:** about 11.7K GET requests from CloudFront to the origin ($0.0047), and well under 1 GB stored.
- **Daily cost:** $0.50 on Nov 1, then $0.0001–$0.0006 a day.

Files: `2026-11-01_2026-11-25-by-usage-type.csv` (cost and usage per usage type) and `2026-11-01_2026-11-25-daily.csv` (cost per day and service).

## Azure vs AWS

| | Azure (Oct 1–25) | AWS (Nov 1–25) |
|---|---:|---:|
| CDN fixed fee | $28.23 (Front Door Standard base fee) | $0 |
| DNS | $0.41 | $0.50 |
| Storage, traffic, and requests | $0.08 | $0.007 |
| **Total** | **$28.72** | **$0.51** |
| Requests served | ~9.5K | ~26.3K |

- **98% cheaper over the same 25 days, while serving about 2.8× the traffic.** The whole difference is Front Door's flat base fee. CloudFront has no equivalent.
- **Run rate:** about **$0.51/month and $6/year**, compared with about $35.60/month and $419/year on Azure. That saves about **$35/month, or about $413/year**, which matches the original estimate.
- **DNS is now the whole bill.** Route 53 charges the $0.50 hosted-zone fee in full on the 1st of each month, while Azure DNS prorates daily. That's why AWS DNS looks slightly higher in a 25-day window. Over a full month the two cost the same.

## Files

- `2026-11-01_2026-11-25-by-usage-type.csv` and `2026-11-01_2026-11-25-daily.csv`: the Nov 1–25 comparison window
- `pull-costs.sh`: re-runs the queries (requires AWS credentials for the site's account, for example `AWS_PROFILE=<profile> ./pull-costs.sh 2026-11-01 2026-11-25`). Each run makes two Cost Explorer requests at $0.01 each.

See `../azure/README.md` for the Azure baseline.
