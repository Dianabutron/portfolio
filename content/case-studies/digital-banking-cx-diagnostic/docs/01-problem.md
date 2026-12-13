# 01 — Context and problem

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

*Case: CX diagnostic of digital banking with LLM classification*

**In one line:** app-store reviews are the largest public record of what goes wrong in Bolivian mobile banking, but nobody reads thousands of them. This diagnostic classifies every review with an LLM, with no manual labeling, and turns the result into a ranked backlog and a baseline to measure against.

---

## 1. Context

Mobile banking is where most Bolivian bank customers now meet their bank: they log in, pay with QR, send transfers and pay bills from the app. When the app fails, the customer cannot pay, and there is no workaround besides a branch queue.

App-store reviews are an imperfect but useful signal of that experience:

- **They are public and continuous.** Anyone can read them, for any bank, every day, without access to internal data.
- **They describe the failure in the customer's words.** "The QR payment takes four minutes to arrive" is more specific than a satisfaction score.
- **They are skewed.** People write when something breaks or delights them. Reviews measure what hurts enough to complain about, not how common a problem is among all customers.

This case uses five banks' apps, named A to E. The banks are anonymous on purpose: the goal is a method a product team can run on its own app, not a ranking of brands.

| | |
|---|---|
| Banks | 5 Bolivian banks with a mobile banking app (A–E) |
| Stores | Google Play (Spanish, Bolivia) and the App Store (Bolivia) |
| Window | 1 December 2025 to 30 September 2026 (ten complete months) |
| Reviews after cleaning | 2,193 (2,009 Google Play, 184 App Store) |
| Reviews with 1–2 stars | 33.2% |
| Median length | 5 words |

## 2. Problem

A product owner for a banking app hears about problems from many directions at once: the call centre, branch staff, social media, management, and the app stores. Each source is loud about something different. Without a common count, the backlog follows whoever spoke last.

The question this diagnostic answers:

> **Which problems hurt mobile banking customers most, how severe are they, and what baseline would show that fixing them worked?**

It is built for the person who orders the backlog: a product owner or product manager for a banking app, with the CX and engineering leads who would act on it.

## 3. What a useful answer needs

1. **Every review classified the same way.** One taxonomy for topic, sentiment and severity, applied to all 2,193 reviews.
2. **No manual labeling.** The point is a process a team can rerun every month at low cost. An LLM labels every review against a fixed taxonomy; the labels are constrained to valid values, and the cost of each rerun is known in advance.
3. **A ranking that weighs frequency against severity.** Twenty reviews about a cosmetic detail should not outrank ten about money that never arrived.
4. **A baseline.** The same metrics, frozen for a recent window, so the next quarter's reviews can show whether anything changed.

The method is in [`02-method.md`](02-method.md).
