# Subscriptions, user-data erasure and page helpers: as built

Covers [SpartanLaboratories/KotlinBottools#71](https://github.com/SpartanLaboratories/KotlinBottools/issues/71), built to
[`plan.md`](plan.md).

## Deviations

### The smoke tests share four constants more than the plan names

- **What:** the companion object of `InMemoryStorageGatingTest` also holds `NEVER`, `OTHER_KIND`, `LINK` and `ROWS`, beside
  the constants and functions that [plan §8.5](plan.md#85-gating-set) lists.
- **Why:** several of the new cases use the same rows, the same account link and the same key of another kind. No case and
  no assertion differs.

### The cases of two test classes stand in regions, in another order

- **What:** `ErasureReportTest` and `StoragePagesTest` ([plan §8.3](plan.md#83-component-set)) group their cases in regions,
  so some stand in another order than the plan's tables. In `StoredValuesTest` the region of the recorded times is named
  "Stored times and positions".
- **Why:** each region holds the cases of one behaviour, as in the other classes of the set. The cases are the plan's.

### Two deterministic test classes say in their KDoc what they now cover

- **What:** the KDoc of `StoredTextDeterministicTest` names the order of texts, and that of `RecordedTimeDeterministicTest`
  the time before the epoch. [Plan §8.4](plan.md#84-deterministic-set) gives neither text.
- **Why:** each class gains cases that its KDoc did not cover.

### The smoke, load and page helper tests cover more than the plan lists

- **What:** `InMemoryStorageGatingTest` has three cases beyond [plan §8.5](plan.md#85-gating-set), 36 in all:
  - `entries and subscriptions are listed by the UTF-8 bytes of their texts`;
  - `a paused subscription stays paused and listed whatever is recorded for it`;
  - `a stored time holds the whole millisecond it is in`.

  In `InMemoryStorageNonFunctionalTest` ([plan §8.6](plan.md#86-nonfunctional-set)), the case
  `a page costs the same however many rows come after it` also times a page of due subscriptions and a page of a guild's
  subscriptions that are read after a position. The position of the due page stands just before the first due row, so that
  a whole page follows it.

  The class has two cases more, four in all. `a page costs the same however many rows come before it` times a page of
  each of the four paged reads after a position with 1,000 rows up to it and after one with 100,000, and holds the two to
  the same bound of 10. `a due page costs the same however many paused subscriptions it leaves out` does so for a due read
  with 1,000 and with 100,000 paused subscriptions that would come before its page. The cost cases share one helper,
  `assertCostAlike`.

  `StoragePagesTest` ([plan §8.3](plan.md#83-component-set)) has two cases more, 12 in all:
  - `what the store throws reaches the collector after the pages before it`, for a cancellation and for another exception;
  - `a buffered collector that records each row meets every row once`.
- **Why:** the smoke set then holds the order of texts, the pause and the cut of a time by itself, and the load case holds
  the cost of the later pages of a scan and not only of the first. A read that walks from the first row up to its position
  is found only by a page that lies deep in the data: with such a walk put in the place of the lookup, the new case fails
  for each of the four reads, at 127 to 212 times the cost. With paused rows kept in the due order and skipped by the read,
  the case on paused subscriptions fails at 375 times the cost. The page helpers promise that a store's exception is thrown
  to the collector and that a buffered flow keeps its positions right, and the two cases hold them to it. The module's
  `test` task runs 633 tests in 88 classes where the plan expects 626.
