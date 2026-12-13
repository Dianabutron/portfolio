# 02 — Method: data, taxonomy and classification

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

*Case: CX diagnostic of digital banking with LLM classification*

Every step is a script in [`scripts/`](../scripts/). Run in order, they rebuild every number in this case.

---

## 1. Collection and cleaning

| Step | Script | What it does |
|---|---|---|
| Collect | `collect.py` | Downloads every Spanish-language Google Play review for Bolivia since 1 December 2025, and the App Store's public Bolivia review feed (latest 500 per app) |
| Clean | `clean.py` | Drops reviewer names and store ids; replaces bank, app, product and wallet names with `[banco]` (the reviewed bank) or `[otra entidad]` (any other); removes e-mails, links, long numbers and names of private people; removes exact duplicates; keeps ten complete months, 1 December 2025 to 30 September 2026 |

The store ids of the five apps live in a local file that is not published (`config/apps.local.json`; the format is in `config/apps.example.json`), so the dataset cannot be traced back to a bank.

After cleaning: **2,193 reviews**, published in [`data/reviews.csv`](../data/reviews.csv).

| Bank | Reviews |
|---|---|
| A | 840 |
| B | 445 |
| C | 313 |
| D | 315 |
| E | 280 |

## 2. Taxonomy

Each review gets four labels. The definitions are in [`scripts/taxonomy.py`](../scripts/taxonomy.py), shared by the LLM prompt and the analysis.

**Topic: one per review, the main problem.** When a review mentions several, the one that hurts the customer most wins.

| Topic | Covers |
|---|---|
| `access_login` | Password or PIN, biometric login, blocked user, one-time codes |
| `enrollment_device` | Registering, activating the app, linking or changing the phone, identity checks, opening an account digitally |
| `stability_performance` | Crashes, will not open, freezes, slow, generic errors, system down |
| `updates_compatibility` | Broken after an update, phone or OS not supported, "insecure device" blocks, forced updates |
| `transfers` | Failed, pending or slow transfers, limits, saved contacts |
| `qr_payments` | Generating, scanning, QR payments that fail or arrive late |
| `cards_fx` | Card blocking or enabling, online and foreign purchases, buying or sending dollars |
| `other_services` | Bill payments, top-ups, loans, statements, savings |
| `customer_support` | Call centre, chat, having to visit a branch, no answer |
| `usability` | Navigation, confusing screens, missing information, design |
| `security_fraud` | Fraud, unauthorized movements, the app feeling unsafe |
| `general_praise` / `general_complaint` | Positive or negative with no specific topic |

**Sentiment:** positive, neutral or negative.

**Severity (impact on the customer):**

| Level | Meaning |
|---|---|
| 0 | No problem described |
| 1 | Low: annoyance or suggestion; the task still gets done |
| 2 | Medium: the task is slowed or needs a workaround |
| 3 | High: cannot log in, use the app or complete a money task |
| 4 | Critical: money lost, missing or stuck, or fraud |

**Feature request:** true when the review asks for something the app does not offer.

## 3. LLM classification, with no manual labeling

The goal is a process a team can rerun every month without anyone reading reviews by hand, so no review is labeled manually.

**The production path is `classify.py`.** It sends the reviews to the Claude API in groups of 25. The response is constrained by a JSON schema to the taxonomy's exact values (structured outputs), so every label is valid by construction. The full run goes through the Message Batches API, at half the standard price. The prompt gives the model the taxonomy, says that bank names were masked, and tells it that the text decides over the star rating: a five-star review that describes a failure is still about that failure.

**How the labels in this repository were made.** To keep this exercise free, the 2,193 labels in [`data/labels_llm.csv`](../data/labels_llm.csv) were produced by Claude inside a Claude Code working session, with the same taxonomy, the same rules and the same output format as `classify.py`, instead of through paid API calls. Every review was read. Those with only generic praise ("excelente app") got the default label `general_praise`, positive, severity 0; the rest were labeled one by one. A final pass listed every 1–2 star review still labeled as praise and corrected the one that was a complaint. Running `classify.py` with an API key replaces the file with API labels in the same format; everything after it runs unchanged.

## 4. What a rerun costs

`estimate_cost.py` builds the same 25-review requests as `classify.py`, counts their size and applies list prices. It is an estimate, and its assumptions are written at the top of the script (about 3.5 characters per token for Spanish, about 35 output tokens per label, a little thinking per request, no caching discount).

| Model | Requests | Estimated cost, Batches API | Estimated cost, standard |
|---|---|---|---|
| Claude Opus 5.5 | 88 | $1.40 | $2.81 |
| Claude Sonnet 5.5 | 88 | $0.70 | $1.40 |
| Claude Haiku 5.5 | 88 | $0.04 | $0.09 |

*Source: [`results/cost_estimate.csv`](../results/cost_estimate.csv); list prices as of December 2026.*

Choosing a model is a trade-off between cost and judgment. Topic and sentiment are close to keyword work; severity needs judgment (is the money stuck, or only late?). A team would label once with the strongest model, rerun the same month with a cheaper one, and keep the cheaper one only if the backlog order does not change.

## 5. From labels to a backlog

`analyze.py` ranks problem topics by an **impact score**:

```
impact = negative reviews about the topic × their average severity
```

Frequency alone would favour common annoyances; severity alone would favour rare disasters. The product of the two puts them on one scale. It is a starting order for a backlog discussion, not a business case: it does not know how hard each fix is.

## 6. Limits

| Limit | Effect | What would fix it |
|---|---|---|
| No manual check of the labels | There is no measured accuracy; some labels are judgment calls, mostly between `stability_performance` and `updates_compatibility`, and between severity 2 and 3 | Label a small random sample by hand once, or compare two models on the same month |
| Reviewers are self-selected | Shares describe complaints, not the whole customer base | Pair with in-app surveys or support tickets |
| The App Store feed only returns the latest 500 reviews per app | iOS is under-represented (184 of 2,193) | Use an App Store Connect export for one's own app |
| One topic per review | Secondary problems are not counted | Allow multiple topics per review |
| Bank volumes differ (A has 3× E's reviews) | Pooled shares lean towards bank A | Results by bank are reported separately |
