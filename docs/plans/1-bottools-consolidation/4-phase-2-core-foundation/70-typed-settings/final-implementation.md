# Typed settings and typed access to guild settings — as built

[The plan](plan.md) is built as it is written, but for the entries below.

## Deviations

- **The line breaks of the new README text** ([plan §6.4](plan.md#64-readme-changelog-and-contributing)). The paragraph
  of `README.md` that lists what core holds is wrapped at a wider margin than the plan's quotation of it. The new
  sentences are the plan's, word for word, and are wrapped as the rest of that paragraph is, so that no other line of it
  changes.
- **Four more test cases and one more support file** ([plan §8](plan.md#8-the-tests)). The change adds 53 cases where the
  plan counts 49, and the module's `test` task runs 686 tests in the same 94 classes: gating 54, component 505,
  deterministic 88, integration 15, nonfunctional 24.
  - `SettingAccessTest` and `SettingTextAccessTest` have 16 cases each, not 15. The new ones hold what the KDoc of `write`
    and `writeParsed` says of a cancelled caller: a refusal made before the store is called is still given, and the
    store has no call. Both use `asCancelledCaller`, in `support/bottools/setting/CancelledCaller.kt`.
  - `SettingGatingTest` has 2 cases, not 1. The new one is a smoke case of what is refused or reported: a value that
    cannot be read back, a stored text that does not decode under a setting with a default, a miss, and typed text that
    no store takes. Its class KDoc names them.
  - `SettingPrivacyNonFunctionalTest` has 5 cases, not 4. The new one holds that the store's own refusal of a value does
    not hold the value.
