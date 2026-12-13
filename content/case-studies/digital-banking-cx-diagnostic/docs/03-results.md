# 03 — Results

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

*Case: CX diagnostic of digital banking with LLM classification*

Every number here comes from [`results/`](../results/), produced by `scripts/analyze.py` from the labels in `data/labels_llm.csv`. Labels were not checked against manual labels (see [02-method.md](02-method.md), section 6).

---

## 1. Overview

| Metric | Value |
|---|---|
| Reviews analyzed | 2,193 (five banks, 1 Dec 2025 to 30 Sep 2026) |
| Average stars | 3.59 |
| Negative reviews | 35.0% |
| Negative reviews that name a specific problem | 93.0% |
| Reviews describing a high or critical problem (severity 3–4) | 18.1% |
| Reviews asking for a new feature | 2.7% |
| Negative Google Play reviews the bank answered | 42.4% |

*Source: `results/overview.csv`.*

Two things stand out. Almost every negative review is specific: it says what broke, which makes reviews usable as a backlog input and not only as a mood score. And customers rarely ask for new features; they ask for the existing ones to work.

## 2. What hurts: two topics are most of the problem

![Share of problem reviews by topic](../charts/01-problem-topics.svg)

| Topic | Negative reviews | Share of problem reviews | Average severity | Severity 3–4 |
|---|---|---|---|---|
| Stability & speed | 252 | 35.3% | 2.58 | 147 |
| Updates & compatibility | 160 | 22.4% | 2.39 | 96 |
| QR payments | 56 | 7.8% | 2.52 | 28 |
| Login & access | 52 | 7.3% | 2.65 | 37 |
| Other services | 44 | 6.2% | 2.32 | 22 |
| Usability | 39 | 5.5% | 1.15 | 0 |
| Transfers | 37 | 5.2% | 2.73 | 24 |

*Source: `results/topics.csv`. "Problem reviews" are negative reviews with a specific topic.*

- **Stability and updates together are 57.7% of problem reviews** (*derived*: 35.3% + 22.4%). The app does not open, freezes, reports "no connection" when the connection is fine, or stops working after an update. Many update reviews describe the same trap: the app demands an update that the store does not offer yet, or the new version drops the customer's phone.
- **Usability is common but mild.** 200 reviews mention it, mostly to praise ease of use; the 39 negative ones have the lowest severity (1.15). It is a design topic, not an outage topic.
- **Transfers and enrollment are rare but severe** (2.73 and 2.81 average severity): when they fail, money or access is stuck.

## 3. Frequency against severity

![Negative reviews against average severity by topic](../charts/02-frequency-severity.svg)

Most problem topics sit between 2.3 and 2.8 in average severity; what separates them is volume. Stability & speed is both the most frequent and above-average in severity, which puts it alone in the top-right corner.

## 4. Each bank has a different first problem

| Bank | Reviews | Negative | Largest problem topic (share of the bank's problem reviews) |
|---|---|---|---|
| A | 840 | 11.3% | Stability & speed (28.0%), then Enrollment & device (15.1%) and Updates (15.1%) |
| B | 445 | 34.8% | Updates & compatibility (44.4%) |
| C | 313 | 74.4% | Stability & speed (45.7%) |
| D | 315 | 51.4% | Stability & speed (36.9%), with QR payments at 14.1%, the highest of any bank |
| E | 280 | 43.9% | Stability & speed (32.8%), then Updates (28.4%) |

*Source: `results/topics_by_bank.csv`.*

A pooled backlog would hide this. Bank B's problem is how it ships updates; bank C's is the app staying up; bank D's customers feel QR failures more than anyone. The same pipeline, run per bank, gives each product owner a different first item.

## 5. Over time

![Negative reviews by month](../charts/03-monthly-negative.svg)

| Month | Reviews | Negative |
|---|---|---|
| 2025-12 | 456 | 12.1% |
| 2026-01 | 176 | 54.5% |
| 2026-04 | 274 | 31.8% |
| 2026-07 | 156 | 58.3% |
| 2026-09 | 338 | 30.5% |

*Source: `results/monthly.csv` (selected months).*

The monthly share swings widely. December 2025 is low because of a burst of five-star reviews for one bank, not because apps worked better that month. Because single months move this much, the baseline in [04](04-backlog-and-measurement.md) uses three months, and a real tracker would follow each bank separately and mark its release dates on the chart.
