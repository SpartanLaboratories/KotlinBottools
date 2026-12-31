# Who may run a command: as built

## Header / Association

- **Covers:**
  [SpartanLaboratories/KotlinBottools#114](https://github.com/SpartanLaboratories/KotlinBottools/issues/114),
  *"Phase 3 · 5 — Who may run a command: the decision, the lock and the grants seam"*, a sub-issue of
  [#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5).
- **Plan:** [`plan.md`](plan.md). **Parent design:** unit `command-access` of
  [`../architecture.md`](../architecture.md) ([§13.1](../architecture.md#131-the-units), row 5), with the system it
  implements in [§7.5](../architecture.md#75-access).
- **Consequences:** [`consequences.md`](consequences.md) holds what the change leaves behind.

---

## Deviations

### The tests hold more than the plan lists

- **Departs from:** the list of `AccessDecisionTest` in [plan §8.3](plan.md#83-component-set), by two cases; and with it
  the counts of [§8.5](plan.md#85-sets-this-change-does-not-use-and-the-count) and of stage s3 in
  [§5.11](plan.md#511-stages).
- **As built:** `AccessDecisionTest` has 14 cases and not 12. The two more are
  `an Error that the implementation throws passes through` and
  `an Error that the implementation returns as a failure passes through`. Each asks `mayRun` and asserts that the very
  instance the grants threw, or returned in a failure, comes out of the call.

  | Count | Plan | As built |
  |---|---|---|
  | Cases that stage s3 adds | 21 | 23 |
  | Cases that `bottools-core` gains, in eight classes | 39 | 41 |
  | Component tests of `bottools-core` | 781 | 783 |
  | Tests of its `test` task, in 161 classes | 1116 | 1118 |

- **Reasoning:** [plan §1](plan.md#1-requirements) asks for a test of each part of the design, and no case showed the
  last row of [§5.7](plan.md#57-when-the-grants-cannot-answer): an `Error` passes through and does not become a refusal.
  `SuspendCatchingTest` holds it for the helper that the decision calls, for an `Error` that is thrown, and not for the
  decision itself or for an `Error` in a failure that the grants return.
- **What that part of the plan was based on:** the contract of `suspendCatching`, which never catches an `Error`.
