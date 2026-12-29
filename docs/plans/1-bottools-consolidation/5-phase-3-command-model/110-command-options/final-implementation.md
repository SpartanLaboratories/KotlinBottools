# Command options: as built

**Plan:** [`plan.md`](plan.md).

## Deviations

- **The smoke cases cover more** (`OptionsGatingTest`; plan §8.2). It has 5 cases, not 3: one shows that a default and
  the invoker stand in when nothing is given and that an optional option then has no value, the other that an option with
  choices reads a choice by its name and refuses another text. Its KDoc says so. Why: every way a value is decided has a
  smoke case.
- **Two more cases for choices** (`OptionTextsDeterministicTest`; plan §8.4). It has 13 cases, not 11: a choice's name is
  matched in any case of its ASCII letters alone, and a choice of `0.0` is found by `0` and not by `-0`. Why: both are
  stated behaviour that no planned case shows.
- **Two cases assert more** (`MentionableIdTest`, `OptionKeyTest`; plan §8.3). Two roles of different ids are not equal,
  and the copy of the choices is shown for each of the five factories that take choices, not for `stringOption` alone.
  Why: the planned rows leave these without a test.
- **The cases of the messages have other names** (`ArgumentErrorTextsDeterministicTest`; plan §8.4). Each of the ten
  names states the behaviour; what they assert is as planned. Why: a name then says what holds.
- **The count** (plan §8.7). The change adds 91 test cases in 13 classes, not 87: gating 5 and deterministic 44, the other
  sets as planned. The module's `test` task runs 867 tests in 121 classes.
