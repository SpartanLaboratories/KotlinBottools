# The list codec's parse refuses an item that its encode refuses: as built

- **Covers:** [SpartanLaboratories/KotlinBottools#91](https://github.com/SpartanLaboratories/KotlinBottools/issues/91),
  *"TextCodecs.list: parse accepts an item whose stored form is empty, which encode then refuses"*.
- **Plan:** [`plan.md`](plan.md).

---

## Deviations

### The gating set has a case for the refusal too

- **Departs from:** [`plan.md`, Regression test](plan.md#regression-test), which places the test in the component set
  alone.
- **As built:** besides the component test, `TextCodecsGatingTest` has the test `` a list's parse refuses an item whose
  stored form is empty ``: a list over the shared `CleaningCodec` fails to parse a lone U+0000 with a
  `ValueFormatException` whose `expected` is the list's `expects`. The class KDoc names the case.
- **Why:** no other gating test reaches this refusal, so the gating set, one of the fast sets run before every push, would
  pass with the fix removed. With this case it fails: over the `ListCodec` from before the fix, `parse` succeeds and the
  test does not pass.
