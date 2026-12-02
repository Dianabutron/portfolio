# 01 — Market: mobile wallets in Bolivia

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

**The opportunity in one line:** mobile wallets already carry about 4 in 10 retail payments in Bolivia, but under 8% of the money — they won the everyday small payment, not the wallet of record. That gap is what this module is designed for.

All figures below come from the Banco Central de Bolivia (BCB). Figures marked *derived* are my own arithmetic on BCB numbers. Sources are listed at the end.

---

## 1. The market is growing at triple-digit rates

| Mobile wallet | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|
| Value of transactions (BOB millions) | 4,519 | 12,349 | 27,501 | 71,980 |
| Number of transactions (millions) | 62.4 | 105.4 | 337.6 | 691.3 |

- Value grew **16x in three years** — a compound annual growth rate of about **152%** *(derived)*.
- Transactions grew **11x** in the same period, about **123%** a year *(derived)*.
- Wallets issued reached **6.7 million in 2025**, up from 4.4 million in 2024 and **+319% over five years**.
- The trend held into 2026: transaction value reached **BOB 58,181 million by June 2026, +110%** year on year.

![Mobile wallet transaction value, 2022–2025](./charts/01-valor-billetera-movil.svg)

## 2. Cards are losing ground while digital transfers accelerate

| Transactions (millions) | 2022 | 2025 | Change |
|---|---|---|---|
| Electronic fund transfers (OETF) | 141.1 | 1,036.4 | +634% *(derived)* |
| Mobile wallet | 62.4 | 691.3 | +1,007% *(derived)* |
| Electronic cards | 83.3 | 76.6 | −8% *(derived)* |

- Card transactions **fell 23% in 2025** alone.
- QR instant payments processed **892 million transactions in 2025 (+131%)** — about 28 per second — and now make up **86% of all electronic transfers**.
- QR is interoperable by regulation, so a new wallet does not need to build its own merchant acceptance network to be useful on day one.

![Transactions by instrument, 2022–2025](./charts/02-operaciones-por-instrumento.svg)

## 3. The gap: wallets won the count, not the value

| Mobile wallet share of retail payments | H1 2025 | H1 2026 |
|---|---|---|
| Share of number of transactions | 37.0% | 41.8% |
| Share of value | 4.2% | 7.7% |

Wallets handle **42% of retail transactions but under 8% of their value**. The average wallet transaction in 2025 was about **BOB 104** *(derived: value ÷ transactions)*.

My reading: people use wallets for small, frequent payments — the QR at the corner store, splitting a bill — and keep larger, less frequent money movements on bank channels. That is a hypothesis, not a finding: the BCB data shows the gap, not its cause. Discovery (see `02-users.md`) is where it gets tested.

![Mobile wallet share of retail payments](./charts/04-participacion-pagos-minoristas.svg)

## 4. A concentrated field of issuers

Only **five entities** are authorized to issue mobile wallets:

| Issuer | Type |
|---|---|
| Tigo Money (E-FECTIVO ESPM S.A.) | Mobile payment service company (ESPM) |
| Banco Nacional de Bolivia | Bank |
| Yape (Banco de Crédito de Bolivia) | Bank |
| Banco Ganadero | Bank |
| Yasta (Banco Unión) | Bank — joined July 2024 |

Four of five are banks. Their wallets extend an existing bank account; the product is built around the account, not around the user's daily life outside banking.

## 5. Why this matters for a wallet inside a convergent super app

A super app that already sits on a user's phone for other daily needs — connectivity, top-ups, entertainment, bill payment — starts with three things a bank wallet has to buy:

1. **Daily engagement** that does not depend on the user needing to move money
2. **A user base and identity data** that can shorten onboarding, subject to KYC rules
3. **Recurring payment moments of its own** (top-ups, bills) that seed the habit

What it lacks is the trust and the balance that make people keep larger amounts in a bank wallet. That is exactly the gap in section 3, and it frames the design question for this case:

> **How might a wallet inside a convergent super app move from small, frequent payments to becoming a place users keep and move larger amounts — without losing the speed that won the small payments?**

## 6. Open questions before the PRD

- [ ] **Regulation.** Supreme Decree 5384 (May 7, 2025) and ASFI Resolution 540/2025 (July 3, 2025) changed rules for payment-system participants. Their text needs to be read before writing non-functional requirements.
- [ ] **2024 data.** The BCB notes that 2024 mobile wallet figures vary because issuers reclassified operations. Year-over-year comparisons that use 2024 should carry that caveat.
- [ ] **The value gap.** Is it about trust, limits, use cases, or habit? To be tested in discovery.

---

## Sources

Retrieved December 1, 2026.

- Banco Central de Bolivia — [Informe de Vigilancia del Sistema de Pagos 2025](https://www.bcb.gob.bo/webdocs/publicacionesbcb/2026/05/24/IVSP%202025vf.pdf) (wallets issued, issuers, 2025 totals, QR)
- Banco Central de Bolivia — [Informe de Estabilidad Financiera, julio 2026](https://www.bcb.gob.bo/webdocs/politicasbcb/IEF%20jul26%20VF.pdf) (H1 2026 shares)
- Banco Central de Bolivia — [Boletín mensual, diciembre 2025](https://www.bcb.gob.bo/webdocs/sistema_pagos/Bolet%C3%ADn%20mensual%20Diciembre%202025.pdf) and [junio 2026](https://www.bcb.gob.bo/webdocs/sistema_pagos/Bolet%C3%ADn%20mensual%20Junio%202026.pdf) (annual series by instrument)
