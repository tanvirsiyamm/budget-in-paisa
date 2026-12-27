# Monthly budget in paisa

Compare planned and actual spending using integer currency units.

**Project** · Money Tracker &nbsp; / &nbsp; **Runtime** · Node.js 20+ &nbsp; / &nbsp; **Dependencies** · None

A monthly budget can look balanced even when small rounding errors accumulate. Here a household starts with BDT 2,500 and records two purchases. The parser reads decimal strings directly into paisa so the last two digits survive every addition.

## Follow the example

```mermaid
flowchart LR
    A["BDT input"] --> B["Parse into paisa"] --> C["Sum spending"] --> D["Show remaining BDT"]
```

```text
Budget: 2500.00 BDT
Expenses: 1240.75 + 399.95
Remaining: 859.30 BDT
```

## Run locally

```sh
git clone https://github.com/tanvirsiyamm/budget-in-paisa.git
cd budget-in-paisa
node index.js
node --test index.test.js
```

## Design decisions

Each amount is a nonnegative string with at most two decimal places. BigInt keeps the arithmetic exact. A negative balance represents overspending and remains visible. The demo covers one currency and leaves refunds and recurring entries to a separate workflow.

[Read the implementation](index.js) · [Explore the tests](index.test.js) · [More projects](https://github.com/tanvirsiyamm)

---

This small, standalone demonstration uses fictional data and was prepared with AI assistance for my portfolio. The full application and its operational data stay private.
