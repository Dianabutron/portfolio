# 04 — Backlog and measurement

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

*Case: CX diagnostic of digital banking with LLM classification*

The ranking and baseline come from [`results/backlog.csv`](../results/backlog.csv) and [`results/baseline.csv`](../results/baseline.csv). The epics and targets below are **proposals** for a product team, not results.

---

## 1. Ranking by impact

```
impact = negative reviews about the topic × their average severity
```

| Rank | Topic | Negative reviews | Average severity | Share of total impact | Top-3 problem in banks |
|---|---|---|---|---|---|
| 1 | Stability & speed | 252 | 2.58 | 37.3% | A, B, C, D, E |
| 2 | Updates & compatibility | 160 | 2.39 | 21.9% | A, B, C, E |
| 3 | QR payments | 56 | 2.52 | 8.1% | D |
| 4 | Login & access | 52 | 2.65 | 7.9% | C, E |
| 5 | Other services | 44 | 2.32 | 5.9% | D |
| 6 | Transfers | 37 | 2.73 | 5.8% | — |
| 7 | Enrollment & device | 31 | 2.81 | 5.0% | A |

*Source: `results/backlog.csv`.*

The top two topics carry 59.2% of the impact (*derived*: 37.3% + 21.9%). The order is a starting point for a backlog conversation: it does not know how hard each fix is.

## 2. Proposed epics

What customers describe, in their own words, turned into work a team can own.

| # | Epic | What reviews describe | First moves (proposal) |
|---|---|---|---|
| 1 | **App that opens and stays up** | Endless loading screen, false "no internet connection" errors (often only on Wi-Fi), freezes at login, service off at night and on holidays | Track startup time and crash-free sessions per release; show a clear status message during planned downtime; fix the Wi-Fi login error first, since it has a clear signature |
| 2 | **Updates that never lock customers out** | Forced update before login while the store shows no update yet; new versions that drop older phones with no warning | Staged rollouts; keep the previous version working for a grace period; announce minimum OS versions before a release, not after |
| 3 | **QR payments that finish** | Scanning from the gallery removed; payments left "pending"; the one-time code that confirms a QR payment arrives late or not at all | Restore gallery scanning; show the receipt on the confirmation screen; monitor time-to-code for the payment confirmation |
| 4 | **Getting back in without a branch visit** | Users blocked after one wrong attempt; biometric login broken after an update; recovery that needs a card the customer does not have | Self-service unlock with identity check; keep biometrics enrolled across updates |
| 5 | **Answer the reviews** | 42.4% of negative Google Play reviews get a reply (`results/overview.csv`) | Reply to every negative review that names a problem, with the fix or the status |

## 3. Baseline

Measured on the last three complete months, **July to September 2026 (739 reviews)**, pooled across the five banks.

| Metric | Baseline |
|---|---|
| Average stars | 3.48 |
| Negative reviews | 39.1% |
| Negative reviews about Stability & speed (% of all reviews) | 13.3% |
| Negative reviews about Updates & compatibility | 6.6% |
| Negative reviews about Login & access | 4.2% |
| Negative reviews about QR payments | 3.2% |
| Negative reviews about Other services | 2.0% |

*Source: `results/baseline.csv`.*

A bank's product team would compute the same table for its own app only: the pooled figures mix five products.

## 4. How to measure progress (proposal)

- **Rerun monthly.** Collect, clean, classify and analyze; the cost of the classification step is in [02-method.md](02-method.md), section 4.
- **Read a quarter, not a month.** Compare each new three-month window with the baseline.
- **Targets, set per epic, as relative changes.** For example: halve the share of negative Updates & compatibility reviews within two quarters of adopting staged rollouts. A target is a hypothesis about the epic; if the share does not move, the epic did not address what customers feel.
- **Pair with internal data.** Reviews show what customers notice. Crash rates, startup times and support tickets show how often it happens. A drop in reviews without a drop in crashes is noise.
