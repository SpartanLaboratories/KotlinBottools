# Command definitions: as built

- **Covers:** [SpartanLaboratories/KotlinBottools#111](https://github.com/SpartanLaboratories/KotlinBottools/issues/111),
  *"Phase 3 · 2 — Command definitions: one description, the builder's scope, parts and the freeze"*.
- **Plan:** [`plan.md`](plan.md).

---

## Deviations

### One case of the rules has another name

- **Departs from:** [plan §8.3](plan.md#83-component-set), the case `a deadline that is not above zero or is above 2.5
  seconds is reported` of `DefinitionRulesTest`.
- **As built:** `a deadline that is not above zero or is above two and a half seconds is reported`. What the case does and
  asserts is the plan's.
- **Reasoning:** the name of a method cannot hold a full stop on the JVM, so the plan's name does not compile.
- **What that part of the plan was based on:** nothing outside the plan.

### The tests go beyond the plan's list

- **Departs from:**
  - [plan §8.2](plan.md#82-gating-set), with three gating cases and a KDoc for them;
  - [plan §8.3](plan.md#83-component-set), with fourteen component classes and 81 cases;
  - [plan §8.5](plan.md#85-sets-this-change-does-not-use-and-the-count), by which the nonfunctional set is not used and the
    change adds 100 cases in 17 classes.
- **As built:** 117 cases in 19 new classes: gating 5, component 93, deterministic 16 and nonfunctional 3. The module's
  `test` task runs 984 tests in 140 classes. The 17 further cases are:
  - `CommandDefinitionGatingTest`, 5 where the plan has 3:
    - `a command cannot open the locked group it stands in`;
    - `a built definition refuses a further write`;
  - `BoundArgumentsTest`, 6 where the plan has 5:
    - `a required option whose binding failed throws the failure it holds`;
  - `NodeSettingsTest`, 9 where the plan has 8:
    - `a visibility reaches a leaf through a group that states none`;
  - `DefinitionRulesTest`, 16 where the plan has 13:
    - `each later node of a name is reported, and names the plugin of the first`;
    - `names that differ in case are two names`;
    - `a fault of no command stands before the nodes of its contribution, which are still checked`;
  - `CommandPartTest`, 19 where the plan has 14:
    - `a part's commands take the access and the visibility of the group it is mounted in`;
    - `a part mounted twice in one scope declares its names twice`;
    - `a part that runs too deep leaves none of its commands behind`;
    - `a part that mounts itself twice stops at the first run too deep`;
    - `a scope kept by a part that threw takes nothing more`;
  - `BotToolsDslTest`, a new component class in `annotation`, with 2:
    - `is a DSL marker`;
    - `has binary retention`;
  - `CommandDefinitionNonFunctionalTest`, a new nonfunctional class in `command.definition`, with 3:
    - `a write after the build is refused from every other thread`;
    - `many threads read one tree and see the same nodes`;
    - `of many threads that close one seal, exactly one finds it open`.

  The KDoc of `CommandDefinitionGatingTest` covers its five cases.
- **Reasoning:** each case but the two gating ones holds behaviour that [plan §5](plan.md#5-design),
  [§9](plan.md#9-risks-and-edge-cases) or a KDoc states and that no case of the plan shows.
  - The gating set had no case for the two promises a mistake would cost most: that nothing opens a locked group, and that
    a built definition takes nothing more.
  - Without the case on a mounted part's access, a part could stand open in a locked group and every test would pass.
  - A part that mounts itself twice is run 16 times. Were every mount run before the cut, it would be 65535 times, with
    the same violation at the end.
  - Neither the compiler nor the ABI dump notices when `@DslMarker` goes, and the marker's two siblings in `annotation`
    each have a class of their own.
  - Plan §8.5 leaves the nonfunctional set out because nothing runs invocations side by side. The tree and the seal still
    promise something to threads: a tree is shared freely, and a late write is refused from any thread. No case has several
    threads write one builder, which plan §9 does not support.
- **What that part of the plan was based on:** nothing outside the plan. The behaviours are the phase design's
  ([§7.2](../architecture.md#72-definitions)) and those of plan §5.

### The cases of the messages have other names

- **Departs from:** [plan §8.4](plan.md#84-deterministic-set), the names of twelve of the fourteen cases of
  `DefinitionTextsDeterministicTest`.
- **As built:** what each case does and asserts is the plan's. The names are:

  | Plan | As built |
  |---|---|
  | `parts nested too deep` | `parts nested too deep are reported with the depth that is taken` |
  | `a group at the third level` | `a group at the third level is reported with what can stand there` |
  | `an empty group` | `an empty group is reported as holding no command` |
  | `a repeated option` | `a repeated option is named` |
  | `a greedy option that is not last` | `a greedy option that is not the last is named and told where it has to stand` |
  | `a refused default` | `a refused default names the option and leaves the value out` |
  | `no handler` | `a missing handler is reported` |
  | `two handlers` | `a second handler is reported` |
  | `a deadline out of bounds` | `a deadline out of bounds is reported with the bounds` |
  | `a failure of one problem` | `a failure of one problem names its command and plugin` |
  | `a failure of several problems` | `a failure of several problems counts them and gives each a line` |
  | `a failure of a problem of no command` | `a failure of a problem of no command names the plugin alone` |

- **Reasoning:** a name that states what the message does says what broke when the case fails.
- **What that part of the plan was based on:** nothing outside the plan.

### The README says "with every problem found"

- **Departs from:** [plan §6.28](plan.md#628-readme-changelog-and-contributing) as first written, by which a
  `CommandDefinitionFailure` comes "with every problem of the definition".
- **As built:** "with every problem found". The plan's text was corrected with the README, in commit `525603f`, so the two
  agree.
- **Reasoning:** what a fault of depth cuts off is checked only once that fault is gone, so one failure does not always list
  every problem of the definition. The KDoc of `build` and of `CommandDefinitionFailure` says the same.
- **What that part of the plan was based on:** nothing outside the plan.
