# Registration: Discord's rules as violations, and the projection to JDA's command data

## Association

- **Covers:**
  [SpartanLaboratories/KotlinBottools#113](https://github.com/SpartanLaboratories/KotlinBottools/issues/113),
  *"Phase 3 · 4 — Registration: Discord's rules as violations, and the projection to JDA's command data"*, a sub-issue
  of [#5](https://github.com/SpartanLaboratories/KotlinBottools/issues/5), *"Phase 3 — Command model: definitions,
  validation, typed invocation, dispatch and help"*, which is a sub-issue of
  [#1](https://github.com/SpartanLaboratories/KotlinBottools/issues/1).
- **Architecture:** [`../architecture.md`](../architecture.md), unit `command-registration`
  ([§13.1](../architecture.md#131-the-units), row 4), with the system it implements in
  [§7.4](../architecture.md#74-registration), the packages in [§5.1](../architecture.md#51-packages), the contracts with
  the other units in [§13.2](../architecture.md#132-the-contracts-between-the-units), the criteria it meets in
  [§13.3](../architecture.md#133-which-unit-meets-which-criterion) and the route in
  [§13.5](../architecture.md#135-the-route).
- **Research:** this unit has no research of its own. It rests on the phase's,
  [`../research/README.md`](../research/README.md), above all
  [`testing-without-discord.md`](../research/testing-without-discord.md), and on
  [Discord's rules for application commands](../../research/discord-platform-rules.md#31-application-commands).
- **Branch:** `feat/issue-113-command-registration`, cut from `main`; this plan is committed on it with the work it
  describes ([§10](#10-version-control)).
- **What this plans:** in `bottools-core`, Discord's rules in the pass of the freeze, descriptions and choice names kept
  without the spaces around them, the internal projection of a tree to JDA's `CommandData`, the expected JSON files it
  is compared with, the comparison of the registration of both styles, and the README, CHANGELOG and CONTRIBUTING lines
  that describe it.
- **Status:** planning only.
- **Version:** unchanged, `1.0.0-SNAPSHOT`; nothing is published.

---

## 1. Requirements

**Goals.**

1. **A tree can be registered as it is.** What Discord would refuse of a definition is a violation of the freeze, found
   in the same pass as the model's own rules and reported with them, all at once, each with its path and its plugin.
2. **The spaces around a description and around the name of a choice are left out,** before any limit applies. A blank
   description, and a blank name of a choice, has nothing left then and is refused for its length: at least 1
   character has to be left.
3. **The names of commands, groups and options are refused** where Discord would refuse them, and never changed. The
   value of a choice stays as written.
4. **An option is held to what its factory takes without a check:** its name, its description, its bounds, its choices
   and its place among the options.
5. **A tree is turned into JDA's `CommandData`** by one internal, pure function. It sends nothing.
6. **The default permission of a command at the top is that of the least strict leaf under it,** and no two permissions
   are ever combined. Its contexts are the server alone when every leaf under it is server-only or needs a level, and
   the server and the bot's direct messages otherwise. It is installed in servers.
7. **The registration is compared with expected JSON,** written by hand from Discord's documentation, after a round trip
   through JDA.
8. **A feature that both styles can state is registered alike in both.**

**What stays as it is.** Of a group's settings, its commands take the visibility alone, as a default; its access
combines with theirs, and its help stays its own. An acknowledgement is a leaf's alone.

**What a caller gets.**

- **Every problem of a definition at once** when the bot starts, before anything is sent to Discord, each naming the
  command, the option or the number of the choice, what was found and what is allowed.
- **A choice that a typed word finds by its name** whatever spaces stand around either.

**Acceptance criteria.**

- The behaviour is that of [§5](#5-design), and each part of it has a test in [§8](#8-the-tests).
- `./gradlew :bottools-core:check` passes with the ABI dump unchanged.
- Every expected file states the contexts, the installation types and the default permission of each command outright.
- `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` carry the text of [§6.8](#68-readme-changelog-and-contributing).
- Two of the phase's criteria are met here: the validator as a pure function for Discord's rules, in the component set,
  and the registration compared with JDA's JSON, in the deterministic set
  ([phase design §13.3](../architecture.md#133-which-unit-meets-which-criterion)).

---

## 2. Current state

### 2.1 Baseline

The baseline is `main` at `0771ed0`, with [#110](https://github.com/SpartanLaboratories/KotlinBottools/issues/110),
[#111](https://github.com/SpartanLaboratories/KotlinBottools/issues/111) and
[#112](https://github.com/SpartanLaboratories/KotlinBottools/issues/112) landed. `bottools-core`'s `test` task runs 1020
tests in 146 classes: gating 82, component 719, deterministic 158, integration 26, nonfunctional 35
([#112 as built](../112-command-classes/final-implementation.md#31-the-verification-runs)). The ABI dump has 1129 lines.
The module has no `src/test/resources`. No built module defines a command, so nothing that exists has to change for the
new rules.

**What this unit consumes, as built.** Paths are under `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`.

- `command/definition/DefinitionRules.kt`: `DefinitionRule` (`:16`), a function from the expanded definition to its
  faults; `Fault(place, message)` (`:24`); `MODEL_RULES` (`:27`), eight rules; `violationsOf` (`:49`), which sorts the
  faults by place and keeps the order of the rules at one place.
- `command/definition/Freeze.kt:15`, `freeze`, which applies `MODEL_RULES` (`:20`) and returns the tree or a
  `CommandDefinitionFailure` with every violation.
- `command/definition/ExpandedDefinition.kt`: `commands` (`:19`), `places` (`:22`, contributions included), `groups`
  (`:26`), `leaves` (`:29`); `ExpandedNode` (`:57`) with its `facts`, `ExpandedGroup` (`:71`), `ExpandedLeaf` (`:80`).
- `command/definition/CommandNode.kt`: `Group.children` (`:59`), `Leaf.options` (`:86`), `Leaf.isServerOnly` (`:89`),
  and `NodeFacts` (`:110`), which `Expansion.kt:54` alone makes, from `node.description` (`:56`).
- `command/access/Access.kt`: the internal `AccessLevel`, declared in order of strictness, and the `level` of an
  `Access` (`:21`). A node's access is already combined with those above it.
- `command/option/`: `OptionKey.isRequired` (`OptionKey.kt:35`); `OptionSpec` (`OptionSpec.kt:18`), a data class of
  which the module uses `copy(fallback = …)` alone (`OptionKey.kt:56`, `:67`, `:103`) and never the equality;
  `OptionKind.discordType` (`OptionKind.kt:44`); `OptionValues` with its bounds, `holds` (`OptionValues.kt:49`) and
  `textOf` (`:58`); and the private `DISCORD_NUMBERS` (`:257`) and `DISCORD_WHOLE_NUMBERS` (`:258`), which hold where an
  option declares no range.
- `text/CodecSupport.asciiLowercase`.

**What a typed name is matched with today.** `command/option/OptionBinding.kt:34` trims and lowers what a person typed,
and `:38` compares it with the declared name of each choice, only lowered. So a choice declared as ` Red ` is never
found by its name.

**What it sits beside.** The files of the unbuilt `legacy/` do not change and leave with that folder. Paths here are
under `legacy/src/main/kotlin/bottools/`.

| Existing file | What it does | Verdict |
|---|---|---|
| `commands/Command.kt:103`, `:274`, `:316`, `:329` | each command builds its own `SlashCommandData` while it is constructed, lowers its name, and cuts a help text over 100 characters to its first line for a description; no permission and no contexts are set | replaced by the rules, which refuse a name and change none, and by `toCommandData()` |
| `commands/SubCommand.kt:40` | a child enters its data in its parent's | replaced by the projection of a group |
| `commands/Option.kt:6` | an `OptionData` whose type is given by a word | replaced by the option keys of #110 and the projection |
| `commands/MessageInteractionCommand.kt:12` | the data of a message menu | [#127](https://github.com/SpartanLaboratories/KotlinBottools/issues/127) `context-menus` |
| `main/Bot.kt:137`, `:148`, `:188` | keeps the list of `CommandData` and sends it | the call is the registrar's, of [#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7) |

Two landed tests are also in scope: `DefinitionStylesTest`, whose helper compares the nodes of both styles and gains the
registration, and `DefinitionRulesTest`, one of whose cases asserts what Discord's rules now refuse.

### 2.2 Outside-world facts this unit rests on

| Fact | Source |
|---|---|
| The name of a slash command, a subcommand, a group or an option matches `^[-_ʼ\p{L}\p{N}\p{sc=Deva}\p{sc=Thai}]{1,32}$` and uses the lower-case variant of any letter that has one | [Discord's rules, §3.1](../../research/discord-platform-rules.md#31-application-commands) |
| A description has 1 to 100 characters. At most 25 options in a command and 25 commands and groups in a group; required options first; at most 25 choices, with names of 1 to 100 and texts of up to 100 characters; `min_length` 0 to 6000, `max_length` 1 to 6000; numbers within ±(2^53 − 1); 100 slash commands | [§3.1](../../research/discord-platform-rules.md#31-application-commands) |
| The names, the descriptions and the values of one command, with its options, its choices and everything under it, have at most 8,000 characters together | [§3.1](../../research/discord-platform-rules.md#31-application-commands) |
| A name is unique among the commands of one type that are registered in one place. A slash command and a menu entry can have the same one | [§3.1](../../research/discord-platform-rules.md#31-application-commands) |
| A default permission stands on a command at the top alone; `"0"` as one hides a command from everyone but administrators. `contexts` and `integration_types` exist for commands registered globally alone | [§3.1](../../research/discord-platform-rules.md#31-application-commands) |
| JDA 6.7.0 throws at the first fault it meets. It has constants for each limit but the 8,000 characters, which it does not check. It counts code points | JDA 6.7.0 itself (`gradle/libs.versions.toml:2`), run at this baseline |
| JDA refuses an empty description and takes a blank one. It takes a choice name that is blank, padded or repeated, a choice outside the option's bounds, and a range from 5 to 1; it refuses a shortest length of 0, a longest of 0, a number beyond ±(2^53 − 1) or not finite, and the kinds of channel for which `ChannelType.isGuild` is false (`PRIVATE`, `GROUP`, `GUILD_DIRECTORY`, `UNKNOWN`) | the same |
| JDA's own check of a name, `[\w-]+` over Unicode's letters, digits and marks, is not Discord's pattern. Over every code point the two agree on 137,087; JDA alone takes 2,526, such as the zero-width joiner; the documentation alone takes 933, such as `½` and `²` | the same |
| `DataObject.toPrettyString` writes the keys of an object in one sorted order | [F1](../research/testing-without-discord.md#f1-jdas-command-json-has-no-stable-key-order-and-its-pretty-form-sorts-keys) |
| `Commands.fromList` reads what `toData()` writes and fills in JDA's defaults | [F2](../research/testing-without-discord.md#f2-jda-parses-its-own-json-back-filling-its-defaults) |
| A default permission of Manage Server is written `"32"`, of Administrator `"8"`, and of everyone `null`. JDA's own defaults are both contexts, the server's installation and everyone | JDA 6.7.0, run at this baseline |
| The bound or the choice of a number option is written as a decimal in an expected file (`2.0`), because JDA keeps the kind of number that it read | the same |

### 2.3 What has been compiled

In a copy of the repository at this baseline, with its own build:

- **The design of [§5](#5-design) and [§6](#6-file-by-file-changes) is built and passes**
  `./gradlew :bottools-core:check :bottools-data-sqlite:check`: 1076 tests in 153 classes in `bottools-core`, 40 in 3 in
  `bottools-data-sqlite`, none failed or skipped, with detekt, Dokka and `apiCheck`, and the dump unchanged at 1129
  lines. The umbrella's jars and the aggregated reference pass too.
- **Each stage** ([§5.14](#514-stages)) passes its own check on the sources as they are after it, with the counts of
  [§8.6](#86-sets-this-change-does-not-use-and-the-count).
- **Of the landed tests as they stand, one case fails,** `names that differ in case are two names`, as
  [§8.3](#83-component-set) expects.
- **The tests catch a faulty change.** Each of 35 changes to the main code, one at a time, failed one test or more.
  Among them: any of the three texts kept as written; Discord's rules left out, or placed before the model's; either
  pattern of a name alone; the case of a name not held; lengths counted in UTF-16 units; each limit moved by one; the
  number of choices not counted; choice names compared exactly, or in any case of any letter; a parsed choice's text
  measured; an empty length or range taken; the permission of the strictest leaf; the contexts of any leaf, or of
  server-only leaves alone; groups put after subcommands; bounds stated beside choices; a shortest length of 0 stated;
  contexts or permission left to JDA.
- **The expected files catch a faulty registration and a faulty file.** Each of these failed the comparison: another
  bound; a key spelled wrongly; a command without its contexts or its default permission; two subcommands or two choices
  in the other order; the bound of a number option without its decimal point; a bound stated beside choices; one command
  twice.

---

## 3. Assumptions

| Assumption | If it turns out false |
|---|---|
| Discord counts code points, as JDA does | The one property that measures a text changes, and the messages with it |
| The value of a number choice counts toward the 8,000 characters by its decimal text. Discord's documentation says that values count and not how a number does | The count of a value changes. As it is, it never lets a command through that Discord would refuse for a number counted as text |
| Discord takes every name that both its documented pattern and JDA's check take | The pattern that is too wide is narrowed. The first registration with Discord shows it ([#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7)) |
| An option with choices needs no bounds in what Discord is given. Its documentation does not say whether both can stand together | The bounds are stated beside the choices, in one line of the projection and in `options.json` |
| Discord takes a choice's text that is blank or has spaces around it, as JDA does | A rule joins those on a choice |

---

## 4. Non-goals

Each with its owner, where it has one:

- **The call that registers,** and what a registration in one server does with contexts and installation types: the
  registrar of the bot runtime, [#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7).
- **Aliases as slash commands,** and their count:
  [#116](https://github.com/SpartanLaboratories/KotlinBottools/issues/116) `typed-paths`.
- **Suggestions while a person types,** their flag, and the rule against choices beside a source:
  [#126](https://github.com/SpartanLaboratories/KotlinBottools/issues/126) `command-suggestions`. No option has a source
  yet.
- **Entries in a person's or a message's menu,** 15 of each, and their names, which follow another pattern and can be
  those of slash commands: [#127](https://github.com/SpartanLaboratories/KotlinBottools/issues/127) `context-menus`.
  None can be declared yet.
- **Names and descriptions in several languages:** a non-goal of the
  [phase design](../architecture.md#4-non-goals).
- **The age restriction of a command** (`nsfw`): no setting declares it.
- **Reordering.** Options stand as they were declared, and a required one that stands too late is reported. So a
  required text that takes the rest of the line cannot stand after an option that may be absent.
- **Any decision when a command runs:** nothing Discord's client enforces is read then.
- **Trimming anything else.** The long `help` text stays as written, and so does what `Command.description` of a command
  class returns (`command/definition/Command.kt:18`), which is what its author gave it. The tree takes the text from
  there and trims it.

---

## 5. Design

### 5.1 Shape

```mermaid
flowchart LR
    given[contributions] --> expanded[expanded definition]
    expanded --> pass{"one pass: MODEL_RULES,<br/>then DISCORD_RULES"}
    pass -- a fault --> failure[CommandDefinitionFailure]
    pass -- none --> tree[CommandTree]
    tree --> projection["toCommandData()"]
    projection --> registrar["the registrar of #7"]
```

| Where | What it holds |
|---|---|
| `Choice`, `OptionSpec`, `NodeFacts` | the texts, without the spaces around them |
| `command/definition/DiscordTexts.kt` | what a name, a description and a length have to be |
| `command/definition/DiscordRules.kt` | the list of the rules, and those on commands and groups |
| `command/definition/DiscordOptionRules.kt` | the rules on options and their choices |
| `command/registration/CommandProjection.kt` | the projection of a tree |

The two rule files are apart because detekt takes at most eleven functions in one file.

### 5.2 Texts without the spaces around them

- **The rule** is Kotlin's `trim()`: whitespace of every kind at both ends goes, line breaks and no-break spaces
  included; what stands inside stays.
- **Where.** Each text is trimmed by the record that holds it, when the record is made: the name of a choice in
  `Choice`; the description of an option in `OptionSpec`; the description of a command or a group in `NodeFacts`. All
  readers read these records, so all agree.
- **Why not in one step of the freeze.** A handler reads its option by the very key it declared (`context[option]`,
  `command/context/CommandContext.kt:55`), so the freeze cannot put a trimmed copy in its place. And `Expansion.kt:54`
  is the one place that makes `NodeFacts`, in both styles.
- **Why not in the factories.** Each of the eleven functions of `OptionFactories.kt` takes a description and five of
  them take choices, so the same step would stand sixteen times; and a helper for it would be a twelfth function, one
  more than detekt allows in a file.
- **Three things follow:**
  1. A description or a name of a choice that is blank has nothing left, so it is refused for its length: it fails the
     lower limit of 1 and is reported with a length of 0.
  2. The tree and the registration both hold the trimmed text. So do the rules, the binding of an argument and, later,
     the help page.
  3. The names of two choices are compared without the spaces around them, and in any ASCII case, because that is how a
     typed word is matched with them.
- **What it cures.** The comparison of `command/option/OptionBinding.kt:38` is right as soon as the declared name has no
  spaces around it: ` Red ` is found by `Red`, by `red` and by ` RED `. That file does not change.
  `ArgumentError.NotAChoice` then lists the names as a person sees them.
- **What it changes beside that.** Two choices are equal when their trimmed names and their values are. `OptionSpec`
  stops being a data class, because the property would not be its parameter; an explicit `copy(fallback)` keeps the one
  use the module makes of it. Nothing compares two of them.

### 5.3 Where the rules stand

The rules are in `command.definition`, beside the model's. The freeze applies them, and they read the expanded
definition, both of that package. In `command.registration` the two packages would use each other, which the phase
design's [§5.2](../architecture.md#52-dependency-direction) rules out ("There are no cycles"). So `command.registration`
holds the projection alone, and uses `definition`, `option` and `access`. The phase design's
[§5.1](../architecture.md#51-packages) lists the rules under `command.registration`; it takes the first dated note of
[§7](#7-documentation-impact).

There is one pass. Faults come in the order of the definition, and at one place in the order of the rules, the model's
before Discord's. Each broken rule gives its own violation, so one mistake can break two: an empty text of a choice has
no length that Discord takes, and is not a value its option takes. Nothing is merged and nothing is left out.

The phase design's [§7.4](../architecture.md#74-registration) lists the rules of this unit. Two of them exist already,
and two wait for what they speak of:

- **The depth** is `cutScopes`.
- **A name that is unique for its type** is `repeatedNames`, which compares names as written, whatever their type. Every
  command at the top is a slash command until [#127](https://github.com/SpartanLaboratories/KotlinBottools/issues/127)
  adds the entries of the menus, so today that is the same ([§11](#11-interfaces-with-sibling-units)). Two names that
  differ in case alone are two names, and the one with an upper-case letter is refused for its case.
- **No choices beside a source of suggestions** waits for #126, and **the 15 entries of each menu** for #127
  ([§4](#4-non-goals)).

An empty group is the model's `emptyGroups`, so every group of a tree has a leaf.

### 5.4 The rules

In the messages, `<n>` and the like stand for values.

| Rule | Stands on | Message |
|---|---|---|
| `faultyNames` | every command and group; up to three for one name, in this order | `The name is <n> characters long: it has to be 1 to 32`; `The name can hold only letters, digits, - and _`; `The name has to be in lower case` |
| `faultyDescriptions` | every command and group | `The description is <n> characters long: it has to be 1 to 100` |
| `commandsPastTheLimit` | each command or group at the top after the hundredth, in the order they were declared in, whichever plugin declared it | `It is number <n> at the top level, where at most 100 can stand` |
| `crowdedGroups` | the group, at either level | `The group holds <n> commands and groups: it can hold at most 25` |
| `longCommands` | the command or group at the top | `It is <n> characters long with everything in it: it can be at most 8000` |
| `crowdedCommands` | the leaf | `The command has <n> options: it can have at most 25` |
| `lateRequiredOptions` | the leaf, once for each required option after the first that is not | `The option <o> is required, so it has to stand before every option that is not` |
| `faultyOptions` | the leaf, option by option, each option's problems together ([§5.7](#57-the-options-of-a-command)) | those of the next table |

The messages of `faultyOptions`, in the order they are reported for one option `<o>`:

| What | Message |
|---|---|
| its name | the three messages of a name, with the subject `The name of the option <o>` |
| its description | the message of a description, with the subject `The description of the option <o>` |
| the length of a text, at most one message | `The length of the option <o> is 3 to 1: it holds nothing`, or `The length of the option <o> is 0 to 6001: it has to start at 0 or more and end at 1 to 6000` |
| the range of a number, at most one message | `The range of the option <o> is 5 to 1: it holds nothing`, or `The range of the option <o> is <a> to <b>: it has to be within -9007199254740991 to 9007199254740991` |
| the kinds of a channel | `The kinds of channel of the option <o> include GROUP, PRIVATE, which no server has`, the kinds in the order they were declared in |
| more than 25 choices | `The option <o> has <n> choices: it can have at most 25` |
| then, choice by choice, the choice's name | `The name of choice <i> of the option <o> is <n> characters long: it has to be 1 to 100` |
| a name that an earlier choice has | `The name of choice <i> of the option <o> is that of choice <j>, ignoring case`, `<j>` the first that has it |
| its value, for a text | `The value of choice <i> of the option <o> is <n> characters long: it has to be 1 to 100` |
| a value outside the option's bounds | `The value of choice <i> of the option <o> is one that the option would refuse itself` |

Choices are numbered from 1. No message holds the value of a choice or the default of an option. A choice is named by
its number, because its name can be what is wrong with it. The messages follow the style of the landed rules
(`The option <name> is declared more than once`).

### 5.5 Names

- **One function holds a name** of a command, a group and an option to the same three things. It reports the length
  first, then the characters, then the case.
- **The characters.** A name keeps both patterns: Discord's as its documentation writes it, and JDA's own check. Each
  takes characters the other refuses, and a name that JDA refuses cannot be sent. They stand apart, each word for word
  as its source has it, so that either can be held against that source:

  ```kotlin
  private val DOCUMENTED_NAME = Regex("""[-_ʼ\p{L}\p{N}\p{sc=Deva}\p{sc=Thai}]*""")
  private val JDA_NAME = Regex("""(?U)[\w-]*""")
  ```

  Both end in `*`, so an empty name is reported for its length alone.
- **The case.** The name equals its own `lowercase()`, which does not depend on the locale. A letter without a
  lower-case variant passes.
- **A name is never trimmed and never lowered.** ` a` and `Ping` are refused.
- **Taken,** for example: `a-b_c9`, `привет`, `地図`, `नमस्ते`, `สวัสดี`, and 32 characters outside the Basic Multilingual
  Plane. **Refused:** an empty name, 33 letters, `Ping`, `Ä`, `a b`, `a.b`, `½`, and `a` and `b` joined by U+200D.

### 5.6 Lengths, and the size of a command

- **A length is a number of code points,** as JDA counts: one emoji of one code point is one character.
- **The limits are JDA's constants,** so the rules and JDA cannot differ on them. One is this library's own, the 8,000
  characters, for which JDA has no constant and no check.
- **The size of a command at the top** is the sum of the names, the descriptions and the values of the command and of
  everything under it: each group and leaf, each option, and each choice with its name and its value. The value of a
  choice counts as the text Discord is given for it, or, for a number, as the number's own text (`toString()`). It is
  reported on the command at the top, because that is what Discord measures. 8,000 is taken, 8,001 is not.

### 5.7 The options of a command

- **How many, and which first.** At most 25. An option is required when a person has to give it: neither optional, nor
  with a default, nor with the invoker as one (`OptionKey.isRequired`). Every required option after the first that is
  not is reported by its own name; nothing is reordered, because the order is also the order in which arguments are
  typed.
- **Bounds.** A length starts at 0 or more and ends at 1 to 6000. A range of numbers, whole or not, lies within
  −(2^53 − 1) to 2^53 − 1. Either holds something. An empty one is reported as such and as nothing else; a range with
  `NaN` counts as empty, and an infinite one as beyond the limits. An option without declared bounds breaks none of
  this. Bounds are held to this beside choices too, although Discord is not given them there
  ([§5.10](#510-an-options-data)).
- **The kinds of a channel** are those a server has, by JDA's `ChannelType.isGuild`. All others are named in one
  message.
- **Choices.** At most 25. A name of 1 to 100 characters. No other choice has the name in any ASCII case, by
  `CodecSupport.asciiLowercase`, the comparison the binding uses; `Ä` and `ä` are two names. Two choices with one value
  are taken: a person sees two names. A text has 1 to 100 characters, measured as written, spaces included. The option
  itself takes each value (`OptionValues.holds`): the declared bounds, or Discord's where none are declared.
- **A choice of an option that a parser reads** (`textOption`) has a value of the application's type. Discord is given
  the choice's name as its text (`OptionValues.textOf`), so the text's length is not measured on the value, not even
  when the value is itself a text: a choice `None` with an empty text as its value is fine, and a name of 101 characters
  gives one problem and not two.

### 5.8 The projection

- **`CommandTree.toCommandData()`** gives one slash command for each command or group at the top, in the order of the
  tree. It returns `List<CommandData>` and not `List<SlashCommandData>`, so that
  [#127](https://github.com/SpartanLaboratories/KotlinBottools/issues/127) adds its entries to the same list. An empty
  tree gives an empty list.
- **It is pure.** It reads the tree alone, and each call makes its own data, because JDA's data can be changed by
  whoever holds it.
- **A command at the top** gets its name, which is the last word of its path, its description, its default permission,
  its contexts and its installation type, all stated outright and none left to a default of JDA. Then a leaf gets its
  options, and a group its children.
- **The children of a group are added one at a time, in the order they were declared in.** JDA has one call for
  subcommands and one for groups. Two calls with everything of a kind would put all of one kind first, and a person sees
  the order. A group below a group holds leaves alone, because the model has no third level of groups.
- **It checks nothing.** A tree is built only of what Discord takes, so JDA refuses nothing of it.

### 5.9 Who sees a command, and where

- **The default permission** follows from the least strict level under the command at the top, over all its leaves, each
  with its access as the tree holds it, that is, combined with that of the groups above it:

  | The least strict leaf | Default permission | In the JSON |
  |---|---|---|
  | open to everyone | none | `null` |
  | needs `Manager` | Manage Server | `"32"` |
  | needs `Administrator` | Administrator | `"8"` |

  The permissions are never combined, for the reason the [phase design](../architecture.md#74-registration) gives. A
  lock (`Access.locked()`) changes nothing: it says who can open the command further, and not who may run it.
- **The contexts** are the server alone when every leaf under the command is server-only or needs a level, and the
  server and the bot's direct messages otherwise. A level is one of a server, so a command that needs one has no use in
  a direct message. One leaf that everyone may run anywhere opens the whole command to direct messages, because Discord
  states contexts for the command at the top alone; the dispatcher refuses its server-only leaves there
  ([#120](https://github.com/SpartanLaboratories/KotlinBottools/issues/120)).
- **The installation type** is the server's.

### 5.10 An option's data

- **What it holds:** the type of Discord's (`OptionKind.discordType`), the name, the description, and whether it is
  required. Defaults are not part of it: Discord has no field for one.
- **Bounds,** where the option declares them and has no choices: the longest length, and the shortest only when it is
  above 0, because JDA refuses a stated 0, which is also what holds when none is stated; the range of a whole number as
  whole numbers and of a number as decimals; the kinds of a channel. An empty set of kinds states none, which is every
  kind.
- **Beside choices the bounds are left out.** A person picks one of the choices, and each is inside the bounds.
- **Choices,** in order, each with its name and its value: the text of `OptionValues.textOf` where there is one, which
  is the value of a text option and the name for an option that a parser reads; a decimal for a number option; a whole
  number for the rest.

### 5.11 The expected files and the comparison

- **Three files** under `bottools-core/src/test/resources/registration/`, a folder this unit makes: `options.json`,
  `groups.json` and `access.json`. Each is a JSON array of commands, written by hand from Discord's documentation. No
  build file changes: Gradle takes the folder by its name. What each holds is in [§8.4](#84-deterministic-set).
- **The comparison.** The file is parsed and read by `Commands.fromList`. Both sides are written by
  `toData().toPrettyString()` and compared as maps, keyed by the command's type and name. So the order of keys and of
  commands does not count, and that of options, of choices and of the commands in a group does.
- **Three guards,** without which the round trip hides a mistake in a file:
  - JDA fills in what a file leaves out, so every command has to state its `contexts`, its `integration_types` and its
    `default_member_permissions`.
  - JDA drops a key it does not know, so every key of the file, at any depth, has to be one that JDA writes at that
    place.
  - A file that holds two commands of one type and name fails, because the map would hold only one of them.
- **How a file is written:** `"options": []` stands on a command or subcommand without options; a bound or a choice of a
  number option has a decimal point (`2.0`); bounds are not stated beside choices; a minimum length of 0 is not stated.
- **No structural comparison with numbers made alike is needed:** the round trip holds as it is, on the one condition of
  the decimal point. So the [phase design's assumption](../architecture.md#3-assumptions) on it holds.

One command of `access.json`, the one for `manager`:

```json
{
  "type": 1,
  "name": "manager",
  "description": "For those with Manage Server",
  "contexts": [0],
  "integration_types": [0],
  "default_member_permissions": "32",
  "options": []
}
```

### 5.12 Both styles registered alike

- **The helper of `DefinitionStylesTest`** that compares the nodes of both styles also compares what each style
  registers. It is renamed from `assertSameNodes` to `assertSameInBoth`, and every feature in the table gains the
  comparison with no case more.
- **One control more,** `the comparison sees every part of a registration`, shows that it can fail: a tree that differs
  in the name, the description, the level, an option, being server-only, or the order of a group's commands gives
  another registration.
- **The help text, the visibility and the acknowledgement** of a command are not registered, so the control leaves them
  out.

### 5.13 Tiers and linkage

- **Nothing public is added, and no public signature changes:** the constructor of `Choice` and its `name` keep their
  JVM signatures, so the ABI dump stays as it is.
- **`Choice` keeps its tier,** and its KDoc states that the spaces are left out.
- **The rules and the projection are internal,** as the phase design's [§7.4](../architecture.md#74-registration) has
  them; the bot runtime calls them from the same module.
- **A definition that builds today can be refused.** Nothing is published, and no built module defines a command.

### 5.14 Stages

A stage is done when its KDoc ([§7](#7-documentation-impact)) and its tests are written and its own check, in the second
table, passes. Each ends compiling. Each stage needs the ones before it.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| s1 | Texts without the spaces around them | A description and the name of a choice are kept without the spaces around them, so the tree, the registration and a typed word agree | work | choice: the name of a choice; option: the description of an option; node: the description of a command and of a group; tests: each record, the tree in both styles and a typed name |
| s2 | Discord's rules | A definition that Discord would refuse is refused when it is built, with every problem at once | work | texts: names, descriptions and lengths; nodes: commands and groups; options: the options of a command and their choices; freeze: the rules join the one pass; tests: what is reported, and the messages |
| s3 | The registration data | A tree becomes the commands Discord is given, with who sees each and where | work | projection: the tree to JDA's data; files: the expected JSON; tests: the comparison, the permissions and contexts, and JDA's own checks; contributing: how an expected file is written |
| s4 | Both styles registered alike | Each feature is registered the same whether it is written in a block or as a class | work | table: the comparison of the registration; control: a case that sees every part of a registration |
| s5 | Proof | The modules, the API reference and the umbrella's jars pass with the change | check | modules: check bottools-core and bottools-data-sqlite; reference: the umbrella's jars and the aggregated reference |

| Stage | Files | Test classes | Cases | Its own check |
|---|---|---|---|---|
| s1 | [§6.1](#61-commandoptionchoicekt-optionspeckt-and-optionkeykt), [§6.2](#62-commanddefinitioncommandnodekt) | `ChoiceTest`, `OptionKeyTest`, `OptionBindingTest`, `CommandTreeTest`, one case each | 4 | `./gradlew :bottools-core:check` |
| s2 | [§6.3](#63-commanddefinitiondiscordtextskt) to [§6.6](#66-the-landed-files-of-the-freeze) | `DiscordTextsDeterministicTest` 14, `DiscordRulesTest` 8, `DiscordOptionRulesTest` 15; one case of `DefinitionRulesTest` changes | 37 | `./gradlew :bottools-core:check :bottools-data-sqlite:check` |
| s3 | [§6.7](#67-commandregistrationcommandprojectionkt), the expected files, `CONTRIBUTING.md` | `RegistrationJsonDeterministicTest` 3, `CommandProjectionTest` 7, `DiscordRulesJdaIntegrationTest` 2, `RegistrationGatingTest` 2 | 14 | `./gradlew :bottools-core:check` |
| s4 | none but its test | `DefinitionStylesTest` | 1 | `./gradlew :bottools-core:check` |
| s5 | none | the runs of [§8.7](#87-what-to-run-r-1025) | — | those runs |

`README.md` and `CHANGELOG.md` are no stage: [§6.8](#68-readme-changelog-and-contributing) has their text, and they are
written once the last stage is done, when the change is described as it was built.

### 5.15 Logging

Nothing here logs, and no event name is added. The failure text of `CommandDefinitionFailure` keeps its form and can be
longer.

### 5.16 Error handling, signature by signature

A faulty definition is an expected failure and is in the `Result` of `build()`. A problem of a text is data: a list, or
`null`. No `Result` is unwrapped in this unit's main code. Nothing here is mutable after it is made, and nothing
suspends or starts a thread: the rules and the projection can run from any thread, and two calls share nothing that
changes.

| Signature | On failure | Expected failures | Programmer errors |
|---|---|---|---|
| `CommandTreeBuilder.build()`, and `commandTree(acknowledgement, block)`, which returns what `build` gives | a failed `Result` with `CommandDefinitionFailure`, which now also lists what Discord would refuse | a faulty definition | unchanged; nothing throws for a faulty definition |
| the constructors of `Choice`, `OptionSpec` and `NodeFacts`, and `OptionSpec.copy` | cannot fail; a text that Discord refuses is reported when the tree is built | — | — |
| `nameProblems`, `descriptionProblem`, `lengthProblem` and each rule | cannot fail; a problem is their value, an empty list or `null` where there is none | — | — |
| `CommandTree.toCommandData()` | cannot fail for a tree that was built | — | an `IllegalArgumentException` or `IllegalStateException` of JDA would mean that a rule is missing, a mistake in this library; it is not caught and not turned into a `Result` |

The integration tests ([§8.5](#85-integration-set)) hold that JDA takes what stands at every limit.

---

## 6. File-by-file changes

Main paths are under `bottools-core/src/main/kotlin/com/spartanlabs/bottools/`, and test paths under
`bottools-core/src/test/kotlin/com/spartanlabs/testing/`, unless they name a module or a folder of the root. The tests
are specified in [§8](#8-the-tests).

| File | Change | Stage |
|---|---|---|
| `command/option/Choice.kt` ([BLUF, stage 1](bluf-files/src/stage-1/1-Choice.md)) | the name is kept trimmed | s1 |
| `command/option/OptionSpec.kt` ([BLUF, stage 1](bluf-files/src/stage-1/1-OptionSpec.md)) | a class, with the description kept trimmed and its own `copy` | s1 |
| `command/option/OptionKey.kt` ([BLUF, stage 1](bluf-files/src/stage-1/1-OptionKey.md)) | KDoc alone | s1 |
| `command/definition/CommandNode.kt` ([BLUF, stage 1](bluf-files/src/stage-1/1-CommandNode.md)) | `NodeFacts` keeps the description trimmed; KDoc | s1 |
| `command/definition/DiscordTexts.kt` ([BLUF, stage 2](bluf-files/src/stage-2/2-DiscordTexts.md)) | new | s2 |
| `command/definition/DiscordRules.kt` ([BLUF, stage 2](bluf-files/src/stage-2/2-DiscordRules.md)) | new | s2 |
| `command/definition/DiscordOptionRules.kt` ([BLUF, stage 2](bluf-files/src/stage-2/2-DiscordOptionRules.md)) | new | s2 |
| `command/definition/Freeze.kt` ([BLUF, stage 2](bluf-files/src/stage-2/2-Freeze.md)) | the rules join the pass | s2 |
| `command/option/OptionValues.kt` ([BLUF, stage 2](bluf-files/src/stage-2/2-OptionValues.md)) | two constants become `internal`; a region's title | s2 |
| `command/definition/DefinitionRules.kt` ([BLUF, stage 2](bluf-files/src/stage-2/2-DefinitionRules.md)), `command/definition/CommandViolation.kt` ([BLUF, stage 2](bluf-files/src/stage-2/2-CommandViolation.md)), `command/definition/CommandTreeBuilder.kt` ([BLUF, stage 2](bluf-files/src/stage-2/2-CommandTreeBuilder.md)) | KDoc alone | s2 |
| `command/registration/CommandProjection.kt` ([BLUF, stage 3](bluf-files/src/stage-3/3-CommandProjection.md)) | new, in a new package | s3 |
| `component/bottools/command/option/ChoiceTest.kt` ([BLUF, stage 1](bluf-files/test/stage-1/1-ChoiceTest.md)) | one case more | s1 |
| `component/bottools/command/option/OptionKeyTest.kt` ([BLUF, stage 1](bluf-files/test/stage-1/1-OptionKeyTest.md)) | one case more | s1 |
| `component/bottools/command/option/OptionBindingTest.kt` ([BLUF, stage 1](bluf-files/test/stage-1/1-OptionBindingTest.md)) | one case more | s1 |
| `component/bottools/command/definition/CommandTreeTest.kt` ([BLUF, stage 1](bluf-files/test/stage-1/1-CommandTreeTest.md)) | one case more | s1 |
| `support/bottools/command/definition/Definitions.kt` ([BLUF, stage 2](bluf-files/test/stage-2/2-Definitions.md)) | two helpers more | s2 |
| `component/bottools/command/definition/DiscordRulesTest.kt` ([BLUF, stage 2](bluf-files/test/stage-2/2-DiscordRulesTest.md)) | new | s2 |
| `component/bottools/command/definition/DiscordOptionRulesTest.kt` ([BLUF, stage 2](bluf-files/test/stage-2/2-DiscordOptionRulesTest.md)) | new | s2 |
| `component/bottools/command/definition/DefinitionRulesTest.kt` ([BLUF, stage 2](bluf-files/test/stage-2/2-DefinitionRulesTest.md)) | one case changes; two helpers move out | s2 |
| `deterministic/bottools/command/definition/DiscordTextsDeterministicTest.kt` ([BLUF, stage 2](bluf-files/test/stage-2/2-DiscordTextsDeterministicTest.md)) | new | s2 |
| `support/bottools/command/registration/Registrations.kt` ([BLUF, stage 3](bluf-files/test/stage-3/3-Registrations.md)) | new | s3 |
| `component/bottools/command/registration/CommandProjectionTest.kt` ([BLUF, stage 3](bluf-files/test/stage-3/3-CommandProjectionTest.md)) | new | s3 |
| `deterministic/bottools/command/registration/RegistrationJsonDeterministicTest.kt` ([BLUF, stage 3](bluf-files/test/stage-3/3-RegistrationJsonDeterministicTest.md)) | new | s3 |
| `gating/bottools/command/registration/RegistrationGatingTest.kt` ([BLUF, stage 3](bluf-files/test/stage-3/3-RegistrationGatingTest.md)) | new | s3 |
| `integration/bottools/command/definition/DiscordRulesJdaIntegrationTest.kt` ([BLUF, stage 3](bluf-files/test/stage-3/3-DiscordRulesJdaIntegrationTest.md)) | new | s3 |
| `bottools-core/src/test/resources/registration/options.json` ([BLUF, stage 3](bluf-files/test/stage-3/3-options.json.md)), `groups.json` ([BLUF, stage 3](bluf-files/test/stage-3/3-groups.json.md)), `access.json` ([BLUF, stage 3](bluf-files/test/stage-3/3-access.json.md)) | new | s3 |
| `component/bottools/command/definition/DefinitionStylesTest.kt` ([BLUF, stage 4](bluf-files/test/stage-4/4-DefinitionStylesTest.md)) | the comparison of the registration, and one case more | s4 |
| `CONTRIBUTING.md` ([BLUF, stage 3](bluf-files/src/stage-3/3-CONTRIBUTING.md)) | as [§6.8](#68-readme-changelog-and-contributing) | s3 |
| `README.md` ([BLUF, stage 3](bluf-files/src/stage-3/3-README.md)), `CHANGELOG.md` ([BLUF, stage 3](bluf-files/src/stage-3/3-CHANGELOG.md)) | as [§6.8](#68-readme-changelog-and-contributing) | after s5 |

No module gains a dependency. Source files carry the repository's `//region` import layout.

### 6.1 `command/option/Choice.kt`, `OptionSpec.kt` and `OptionKey.kt`

**`Choice`.** The constructor's `name` becomes a parameter, and a property `name` holds it trimmed:

```kotlin
public class Choice<out T : Any>(name: String, public val value: T) {
    public val name: String = name.trim()
    // equals, hashCode and toString
}
```

`value` is taken as it is given. `equals`, `hashCode` and `toString` stay and read the property.

**`OptionSpec`** goes from a data class to a class. Its parameter `description` is held, trimmed, by a `val
description: String = description.trim()`. `name`, `values`, `choices` and `fallback` stay as they are, with their
defaults, and so does `holdsDefault`. A new member `fun copy(fallback: Fallback<T>): OptionSpec<T>` returns a new one
with the given `fallback` and everything else the same; the old one stays as it is.

**`OptionKey.kt`** changes in KDoc alone: its three calls of `copy(fallback = …)` compile as they are.
`OptionFactories.kt` and `OptionBinding.kt` do not change.

### 6.2 `command/definition/CommandNode.kt`

`NodeFacts` takes the same form: its parameter `description` is held, trimmed, by a `val description: String =
description.trim()`. It stays a plain class of six values, which is detekt's most. `CommandNode.description` changes in
KDoc alone, and `Expansion.kt` does not change.

### 6.3 `command/definition/DiscordTexts.kt`

New. What a name, a description and a length have to be.

- **Two private ranges:** from 1 to `CommandData.MAX_NAME_LENGTH`, and from 1 to
  `CommandData.MAX_DESCRIPTION_LENGTH`. JDA has the same two limits for a command, a group and an option alike, and a
  comment says so.
- **The two patterns** of [§5.5](#55-names), private, each a raw string with the comment `//language=RegExp`. A comment
  says that each takes characters the other refuses, and that an empty name is left to its length.
- **The declarations:**

```kotlin
internal fun nameProblems(subject: String, name: String): List<String>
internal fun descriptionProblem(subject: String, description: String): String?
internal fun lengthProblem(subject: String, text: String, lengths: IntRange): String?
internal val String.characters: Int
```

`subject` starts each message, so one function serves a command's name and an option's.

- **`nameProblems`** returns, in this order and each only where it applies: the problem of `lengthProblem` over the
  range of a name; `<subject> can hold only letters, digits, - and _`, unless both patterns match the whole name; and
  `<subject> has to be in lower case`, unless the name equals its `lowercase()`. A name that Discord takes gives an
  empty list.
- **`descriptionProblem`** is `lengthProblem` over the range of a description.
- **`lengthProblem`** returns `null` when `text.characters` is in `lengths`, and otherwise
  `<subject> is <n> characters long: it has to be <first> to <last>`, with `<n>` as `text.characters`.
- **`characters`** is the number of code points of the whole string.

### 6.4 `command/definition/DiscordRules.kt`

New. The list of Discord's rules, in the order of the reports, and those on commands and groups.

```kotlin
internal val DISCORD_RULES: List<DefinitionRule> =
    listOf(::faultyNames, ::faultyDescriptions, ::commandsPastTheLimit, ::crowdedGroups, ::longCommands) +
        DISCORD_OPTION_RULES
```

- **Private constants:** `Commands.MAX_SLASH_COMMANDS` for the commands at the top; `CommandData.MAX_OPTIONS` for the
  children of a group; and 8000 for the size of a command, with a comment that says JDA has no constant for it and does
  not check it.
- **The five rules** are private functions, each a `DefinitionRule` that returns a new list and changes nothing.
  - `faultyNames`: for every node, one fault for each problem of `nameProblems("The name", <name>)`, in its order.
  - `faultyDescriptions`: for every node whose `facts.description` has a `descriptionProblem`, with the subject
    `The description`, one fault.
  - `commandsPastTheLimit`: faults each of `definition.commands` after the first 100, with its number in
    `definition.commands`, counted from 1. The first one faulted is number 101.
  - `crowdedGroups`: faults each of `definition.groups` whose `scope.nodes` holds more than 25, with that count.
  - `longCommands`: counts each of `definition.commands` and faults those above 8000, with the count.
- **Private helpers:**
  - the nodes of a definition: its `places` that are an `ExpandedNode`;
  - the name of a node: the last word of its path;
  - the size of a node: its name's characters and its description's, plus, for a group, the sizes of its
    `scope.nodes`, which goes down recursively, and for a leaf the size of each of its options. The `when` over the
    kinds of node is exhaustive, so a new kind does not compile until it is counted;
  - the size of an option, a function generic in the option's type, since `textOf` takes a choice of that type: the
    characters of its name and its description, plus for each choice those of its name and of
    `values.textOf(choice)`, or, where that is `null`, of `value.toString()`.

A comment on the size says that Discord counts the names, the descriptions and the values of a command and of everything
in it.

### 6.5 `command/definition/DiscordOptionRules.kt`

New. The rules on the options of a command and on their choices.

```kotlin
internal val DISCORD_OPTION_RULES: List<DefinitionRule> =
    listOf(::crowdedCommands, ::lateRequiredOptions, ::faultyOptions)
```

- **Private constants,** from `CommandData.MAX_OPTIONS`, `OptionData.MAX_CHOICES`, `MAX_STRING_OPTION_LENGTH`,
  `MAX_CHOICE_NAME_LENGTH` and `MAX_CHOICE_VALUE_LENGTH`, the last two as ranges from 1.
- **`crowdedCommands`:** one fault for each leaf of `definition.leaves` with more than 25 options.
- **`lateRequiredOptions`:** for each leaf, skips the options at its start that are required, and faults each required
  one of those that are left, naming it.
- **`faultyOptions`:** for each leaf, for each of its options in order, every problem of that option, each as a fault on
  the leaf.
- **The problems of one option,** a private function generic in the option's type, in this order: `nameProblems` with
  the subject `The name of the option <o>`; the `descriptionProblem` with the subject
  `The description of the option <o>`; the one problem of its bounds; the problem of more than 25 choices; and the
  problems of its choices.
- **The problems of the choices.** The names of all choices are first folded once by `CodecSupport.asciiLowercase`. A
  comment says that a typed name is matched in any ASCII case. Then for each choice, with its number counted from 1 and
  the label `choice <i> of the option <o>`, in this order:
  1. the `lengthProblem` of its name, subject `The name of <label>`;
  2. if an earlier choice has the same folded name,
     `The name of <label> is that of choice <j>, ignoring case`, `<j>` the first that has it;
  3. only where the option's values are `OptionValues.Text`, the `lengthProblem` of `values.textOf(choice)`, subject
     `The value of <label>`. A comment says that where a parser reads the values, Discord is given the name of a choice
     as its text;
  4. unless `values.holds(choice.value)`, `The value of <label> is one that the option would refuse itself`.
- **The problem of the bounds,** a private function over `OptionValues` with an exhaustive `when`, so a new kind of
  option has to say what bounds it has. It returns at most one message, and `null` for an option without declared
  bounds. Here `<label>` is `the option <o>`:
  - `Text` with a `length`: `The length of <label> is <a> to <b>: it holds nothing` when the range is empty; `null` when
    it starts at 0 or more and ends at 1 to 6000; otherwise
    `The length of <label> is <a> to <b>: it has to start at 0 or more and end at 1 to 6000`;
  - `WholeNumber` and `Decimal` with a `range`: `The range of <label> is <a> to <b>: it holds nothing` when
    `isEmpty()`; `null` when both ends are in `DISCORD_WHOLE_NUMBERS` or `DISCORD_NUMBERS` respectively; otherwise
    `The range of <label> is <a> to <b>: it has to be within <low> to <high>`. `<a>` and `<b>` are the ends' own texts,
    and `<low>` and `<high>` are the ends of `DISCORD_WHOLE_NUMBERS` for both kinds, so that no exponent form appears;
  - `Channel`: when `types` holds kinds whose `isGuild` is false, one message that names them all, joined with
    commas in the order of the set, which is the order they were declared in;
  - `Parsed`, `YesNo`, `User`, `Role`, `Mentionable` and `Attachment`: `null`.

### 6.6 The landed files of the freeze

- **`Freeze.kt`:** one expression changes, to `violationsOf(definition, MODEL_RULES + DISCORD_RULES)`.
- **`OptionValues.kt`:** `DISCORD_NUMBERS` and `DISCORD_WHOLE_NUMBERS` become `internal`, with KDoc, and the title of
  their region, `What Discord takes where an option declares no bounds of its own` (`:255`), becomes
  `What Discord takes`. `DISCORD_LENGTHS` (`:256`) stays private. The rules on a range read the two, so that a range and
  the values of an option without one keep to the same numbers.
- **`DefinitionRules.kt`, `CommandViolation.kt`, `CommandTreeBuilder.kt`:** KDoc alone ([§7](#7-documentation-impact)).

### 6.7 `command/registration/CommandProjection.kt`

New, in the new package `command.registration`. It has one internal function and private helpers, ten functions in all.

```kotlin
internal fun CommandTree.toCommandData(): List<CommandData>
```

It maps `commands`, in order, to their slash commands, and returns a new list of new data each call. The helpers:

1. **A node as a slash command.** Gathers the leaves at and under the node. Makes `Commands.slash(name, description)`,
   sets the default permission, the contexts and the integration types (`IntegrationType.GUILD_INSTALL` alone) from
   those leaves. Then, for a leaf, adds the data of its options in order; for a group, adds each child, one at a time.
2. **A child added to a slash command.** A leaf is added as a subcommand. A group is added as a subcommand group with
   its name and description, holding the subcommand of each of its leaves in order; a comment says that below a group at
   the second level stand commands alone.
3. **A leaf as a subcommand:** `SubcommandData(name, description)` with the data of its options.
4. **The default permission** of a list of leaves: by the smallest `access.level` among them, `ENABLED` for
   `EVERYONE`, `enabledFor(Permission.MANAGE_SERVER)` for `MANAGER` and `enabledFor(Permission.ADMINISTRATOR)` for
   `ADMINISTRATOR`, all of `DefaultMemberPermissions`. A comment says that Discord hides a command from everyone who has
   not the permission, and states it for a whole command at the top. A tree has no empty group, so there is always a
   leaf.
5. **The contexts** of a list of leaves: `GUILD` alone when every leaf `isServerOnly` or has a level above `EVERYONE`,
   and `GUILD` with `BOT_DM` otherwise. The two sets are private values of the file, and a comment says that a level is
   one of a server.
6. **An option's data:** `OptionData(kind.discordType, name, description, isRequired)`, then its limits.
7. **The limits of an option,** generic in its type. With no choices, the limits of its values. Then each choice in
   order, with the value `values.textOf(choice)`, or the choice's own where that is `null`: a `String` as a text, a
   `Double` as a decimal, any other `Number` as a `Long`. Only the factories of texts and numbers take choices, so no
   other type of value reaches it.
8. **The limits of values,** an exhaustive `when` over `OptionValues`. `Text` with a `length`: the shortest length only
   when it is above 0, with a comment that JDA takes no shortest length of 0, which is what holds where none is stated,
   and then the longest. `WholeNumber` with a `range`: the required range of its two whole numbers. `Decimal` with a
   `range`: the required range of its two decimals. `Channel`: its `types`. The other kinds: nothing.
9. **The name of a node,** the last word of its path, as a private property.
10. **The leaves of a node:** the node itself for a leaf, and those of its children, in order, for a group.

The `when`s over the kinds of node are exhaustive.

### 6.8 README, CHANGELOG and CONTRIBUTING

**`README.md:32`:** "Commands can be declared and checked, and nothing runs them yet." becomes:

> Commands can be declared and checked, and nothing registers or runs them yet.

**`README.md:38-39`:** "… and gives one immutable `CommandTree`, or one `CommandDefinitionFailure` with every problem
found." becomes:

> … and gives one immutable `CommandTree`, or one `CommandDefinitionFailure` with every problem found, what Discord
> itself would refuse included.

**`CHANGELOG.md`,** the last entry of `[Unreleased]`, `### Added`, after "Commands written as classes in
`bottools-core`, …":

> - Discord's rules in `bottools-core`, the third part of the command model: `build` also reports whatever of a
>   definition Discord would refuse, so that a `CommandTree` can be registered as it is. It reports a name that is not 1
>   to 32 letters, digits, hyphens and underscores in lower case; a description that is not 1 to 100 characters; more
>   than 100 commands and groups at the top or 25 in a group; more than 25 options in a command or 25 choices in an
>   option; a required option after one that is not; a length, a range or a kind of channel that Discord does not take,
>   or that holds nothing; a choice whose name or text is not 1 to 100 characters, whose name another choice has in any
>   ASCII case, or whose value its option would refuse; and a command of more than 8000 characters with everything in
>   it. The spaces around a description and around the name of a choice are left out. A tree is also turned into the
>   data that registers its commands, with who sees each and where; nothing sends it to Discord yet.

**`CONTRIBUTING.md`** (stage s3), a bullet after the one on `DefinitionStylesTest` (`:50-51`):

> - The expected registration files, under `bottools-core/src/test/resources/registration/`, are written by hand from
>   Discord's documentation, not copied from a test run. Each command in them states its `contexts`, its
>   `integration_types` and its `default_member_permissions`, and a bound of a number option is written with a decimal
>   point, as in `2.0`.

In the row of `bottools-core` (`:59`), the contents end:

> …, the freeze, Discord's rules, the tree and the data that registers it

### 6.9 The ABI dump and the version

The dump does not change: 1129 lines, and `apiCheck` passes without `apiDump`. The version stays `1.0.0-SNAPSHOT`
(`gradle.properties:3`), and nothing is published.

---

## 7. Documentation impact

**Level 1.** KDoc on every new or changed declaration that is not private, with `@param`, `@return` and `@receiver`
where they apply; private code gets line comments that say why. New declarations:

| Declaration | What its KDoc states |
|---|---|
| `DISCORD_RULES` | what Discord asks of a registration; a definition that keeps these rules and `MODEL_RULES` can be registered as it is; faults at one place come in this order |
| `DISCORD_OPTION_RULES` | what Discord asks of the options of a command; at one command, faults are reported in this order |
| `nameProblems` | what is wrong with the name of a command, a group or an option; `@param subject` what the name is, which starts each problem; `@param name`; `@return` a problem for each thing that Discord would refuse |
| `descriptionProblem` | the same for a description; `@param subject`, `@param description`; `@return` the problem, or `null` for a description that Discord takes |
| `lengthProblem` | what is wrong with the length of a text; `@param subject`, `@param text`, `@param lengths` the lengths it can have; `@return` the problem, or `null` for a text of such a length |
| `String.characters` | how many characters Discord counts in a text: its code points, so that one emoji is one character |
| `CommandTree.toCommandData` | what Discord is given to register the commands of a tree: a slash command for each command and group at the top; a tree is built only of what Discord takes, so JDA refuses nothing of it; nothing is sent to Discord; `@receiver` the tree; `@return` the data, in the order of the tree, each call making its own, since JDA's data can be changed |

KDoc that changes in landed files:

| Declaration | New text |
|---|---|
| `Choice`, `@param name` in place of `@property name` | "what a person sees and may type. The spaces around it are left out." |
| `Choice.name` | "What a person sees and may type, in any ASCII case, without the spaces around it." |
| `OptionKey.description` | "The declared description, without the spaces around it." |
| `OptionSpec`, `@param description` in place of `@property description` | "the declared description. The spaces around it are left out." |
| `OptionSpec.description` | "What the option is for, without the spaces around it." |
| `OptionSpec.copy` | "The same with another [fallback]. This one stays as it is." `@param fallback` "what holds when nothing is given." `@return` "a new one." |
| `CommandNode.description` | "What it is for, in short, without the spaces around it." |
| `NodeFacts`, `@param description` in place of `@property description` | "what it is for, in short. The spaces around it are left out." |
| `NodeFacts.description` | "What it is for, in short, without the spaces around it." |
| `DISCORD_NUMBERS` | "The numbers Discord takes: those of an option without a range, and the most that a range can hold." |
| `DISCORD_WHOLE_NUMBERS` | "The whole numbers Discord takes: those of an option without a range, and the most that a range can hold." |
| `MODEL_RULES` | "What the command model asks of a definition. At one place, faults are reported in this order, and before those of [DISCORD_RULES]." |
| `Fault.message` | "what is wrong, in English. It never holds the default of an option or the value of a choice." |
| `CommandViolation.message` | "what is wrong, in English and for a log. It never holds the default of an option or the value of a choice." |
| `CommandTreeBuilder.build` | a new paragraph and list after "What a fault of depth cuts off is checked once that fault is gone.", the text below |

```text
It is also held to what Discord takes, so that a tree can be registered as it is:

- the name of a command, a group or an option has 1 to 32 letters, digits, `-` and `_`, in lower case;
- a description has 1 to 100 characters, without the spaces around it;
- at most 100 commands and groups stand at the top, each of at most 8000 characters with everything in it, and at
  most 25 in a group;
- a command has at most 25 options, and those a person has to give stand first;
- a length and a range hold something, and neither they nor the kinds of a channel hold anything that Discord
  does not take;
- an option has at most 25 choices. The name of each has 1 to 100 characters, without the spaces around it, and
  no other choice has it in any ASCII case. The option takes the value of each, and a text has 1 to 100
  characters.
```

The KDoc of `Command.description`, of the factories, of `CommandScope` and of `commandTree`, which points to `build`,
stays.

**Level 2.** The API reference changes in the pages of `Choice`, `OptionKey`, `CommandNode`, `CommandViolation` and
`CommandTreeBuilder` alone; no page is added.

**Level 3.** `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` ([§6.8](#68-readme-changelog-and-contributing)); this
plan; and five dated notes on older documents, written with the as-built record, where `<day>` is the day they are
written.

1. In [`../architecture.md` §5.1](../architecture.md#51-packages), after the dated note on the kinds of channel:

   ```markdown
   > **Dated note, <day> — where Discord's rules stand**
   > ([`113-command-registration/plan.md`](113-command-registration/plan.md#53-where-the-rules-stand)). **Here:**
   > Discord's rules stand in `command.registration`, as in the graph of §5.2 and the Registration row of §6. **Now:**
   > they stand in `command.definition`, beside the model's own, because the freeze applies them, and
   > `command.registration` holds the projection alone.
   ```

2. In [`../architecture.md` §7.4](../architecture.md#74-registration), after the last bullet of its list, the one on the
   comparison with JDA's JSON, and before "**Failure model.**":

   ```markdown
   > **Dated note, <day> — the length of a text**
   > ([`113-command-registration/plan.md`](113-command-registration/plan.md#52-texts-without-the-spaces-around-them)).
   > **Here:** the lengths. **Now:** the spaces around a description and around the name of a choice are left out first,
   > and the lengths hold for what is left.
   ```

3. In the [consequences of #110, §5](../110-command-options/consequences.md#5-known-gaps), under its first point,
   "Nothing reports a faulty option yet", after its dated note of 2026-12-29:

   ```markdown
     > **Dated note, <day>.** `command-registration` (#113) reports an empty range, two choices of one name and
     > everything else of an option that Discord would refuse
     > ([its plan, §5.7](../113-command-registration/plan.md#57-the-options-of-a-command)). Nothing of this point is
     > left.
   ```

4. In the [consequences of #111, §5](../111-command-definition/consequences.md#5-known-gaps), under the point
   "Discord's own rules are not checked":

   ```markdown
     > **Dated note, <day>.** `command-registration` (#113) checks them
     > ([its plan, §5.4](../113-command-registration/plan.md#54-the-rules)). Of two names that differ in case alone, the
     > one in upper case is refused.
   ```

5. In the [consequences of #112, §5](../112-command-classes/consequences.md#5-known-gaps), under its point of the same
   name:

   ```markdown
     > **Dated note, <day>.** `command-registration` (#113) checks them, for a class as for a block
     > ([its plan, §5.4](../113-command-registration/plan.md#54-the-rules)). Of two names that differ in case alone, the
     > one in upper case is refused.
   ```

**Level 4.** The boards are generated; none is edited by hand.

---

## 8. The tests

- JUnit 5 through `kotlin.test`. **No test uses a mock.**
- Each class has a KDoc of the repository's form, "Component tests - …"; inside it, line comments only. Imports follow
  the repository's region layout.
- The component tests tell which nodes are reported, or how many problems; the deterministic tests hold the exact
  messages and their order ([§5.4](#54-the-rules)).

In the tables, `d` is a description that does not matter.

### 8.1 Shared support

`support/bottools/command/definition/Definitions.kt` gains two helpers, taken over from private ones of
`DefinitionRulesTest.kt:343-359`, which now uses them:

```kotlin
internal fun CommandScope.leafWith(vararg options: OptionKey<*>): Unit
internal fun faultsWith(vararg options: OptionKey<*>): List<CommandViolation>
```

`leafWith` declares a leaf named `leaf` with the description `d`, these options in order and a handler. `faultsWith`
returns the violations of such a leaf, and fails the test if the definition is taken. `assertTakes` of
`DefinitionRulesTest` declares its leaf with `leafWith` and compares the leaf's options.

New: `support/bottools/command/registration/Registrations.kt`, with

```kotlin
internal fun List<CommandData>.sent(): Map<Pair<Command.Type, String>, String>
```

which maps each command's type and name to the pretty JSON of its `toData()`. All three helpers have KDoc.

### 8.2 Gating set

`gating/bottools/command/registration/RegistrationGatingTest.kt` (s3, 2 cases). KDoc: "Gating tests - the smoke cases
of the registration: a definition that Discord would refuse is refused with every problem, and a tree becomes the
commands Discord is given."

| Case | Does | Asserts |
|---|---|---|
| `a definition that Discord would refuse gives every problem at once` | declares a leaf `Ping`, and a leaf `paint` with a blank description and a text option with the choices `Red` and ` red ` | three violations, of the paths `Ping`, `paint` and `paint` |
| `a tree becomes one slash command for each command at the top` | a leaf `ping`, and a group `movie` with `Access.Manager` that holds the leaf `search` with a text option `title` | the data is named `ping` and `movie`; `movie` is slash data whose one subcommand has the option `title` |

### 8.3 Component set

#### `DiscordRulesTest` (8 cases, s2)

`component/bottools/command/definition/DiscordRulesTest.kt`. KDoc: "Component tests - what Discord asks of the commands
and groups of a definition: their names, their descriptions, how many can stand at one place, and how long a command can
be with everything in it." A helper gives the path of each violation, in order.

| Case | Does | Asserts |
|---|---|---|
| `a name of up to 32 letters, digits, hyphens and underscores in lower case is taken` | leaves named `a`, `a-b_c9`, `привет`, `地図`, `नमस्ते`, `สวัสดี`, 32 times `a`, and 32 times `𠮷` | the tree holds them all, in order |
| `any other name is reported, and never changed` | leaves named as the refused list of [§5.5](#55-names), with ` a` | one violation for each, with the name as written in its path |
| `a name is held to the same at every level` | a group `A` holds a group `B`, which holds a leaf `C` | violations of `A`, `A B` and `A B C` |
| `a description of up to 100 characters is taken, without the spaces around it` | a leaf and a group whose descriptions are 100 characters with spaces and line breaks around them | both nodes have the 100 characters alone |
| `an empty, a blank and a longer description are reported` | a leaf with an empty one, a leaf with spaces, a tab and a line break, a group with 101 characters | violations of the three |
| `each command or group past the hundredth is reported, whichever plugin declared it` | `APP` contributes 99 leaves, then `MUSIC` three groups `x`, `y`, `z`; then 100 leaves alone | violations of `y` and `z`; the 100 are taken |
| `a group with more than 25 commands and groups is reported` | a group `a` holds 24 leaves, a group `b` of 26 leaves and a group `c` of 25; then a group of 25 | violations of `a` and `a b`; the group of 25 is taken |
| `a command with more than 8000 characters in it is reported` | a group `a` of 25 leaves named `10` to `34` with the description `d`, each with a text option `t` with one choice, its name and its value 100 characters, and a whole-number option `w` with one choice, its name 100 characters and its value 123456789, each option's description `d`. The group's description fills up to 8,000 and then to 8,001 characters: `rest = 1 + 25 * (3 + 202 + 111)` is what stands beside it | taken at 8,000; one violation, of `a`, at 8,001 |

#### `DiscordOptionRulesTest` (15 cases, s2)

`component/bottools/command/definition/DiscordOptionRulesTest.kt`. KDoc: "Component tests - what Discord asks of the
options of a command: how many and in which order, their names and descriptions, their bounds, and their choices." Its
helpers hold that options are taken, or that they give a number of problems, which is one unless the table says
otherwise. `MOST` is 2^53 − 1.

| Case | Does and asserts |
|---|---|
| `a command takes up to 25 options` | 25 text options are taken; 26 give one problem |
| `each required option after one that is not is reported` | `first`, `a`, `b` required, then one optional, one with a default and one with the invoker are taken; each of those three, standing between `first` and `a`, `b`, gives two problems |
| `the name of an option is held to what the name of a command is` | `a`, `a-b_c9`, `地図` and 32 times `a` are taken; an empty name, 33 times `a`, `City`, `a b`, ` a` and `½` give one each |
| `a description of up to 100 characters is taken, without the spaces around it` | 100 characters between spaces are taken; an empty one, a blank one and 101 characters give one each |
| `a length is within 0 to 6000, ends above 0 and holds something` | `0..1`, `1..1`, `0..6000` and `6000..6000` are taken; `-1..5`, `0..0`, `1..6001` and `3..1` give one each |
| `a range of whole numbers is within what Discord takes, and holds something` | of `Long`: `-MOST..MOST` and `MOST..MOST` are taken; `-MOST - 1..0`, `0..MOST + 1` and `5..1` give one each. Of `Int`: the whole `Int` range is taken and `5..1` gives one |
| `a range of numbers is finite, within what Discord takes, and holds something` | `-MOST..MOST` and `0.5..0.5` are taken; `-MOST..MOST + 1`, `0.0..Infinity`, `0.0..NaN` and `2.0..0.5` give one each |
| `a channel can be of the kinds that a server has` | every kind with `isGuild` together is taken; each other kind beside `TEXT` gives one |
| `an option takes up to 25 choices` | 25 are taken; 26 give one |
| `the name of a choice of up to 100 characters is taken, without the spaces around it` | 100 characters between spaces are taken; an empty name, a blank one and 101 characters give one each |
| `two choices of one name are reported, in any ASCII case and without the spaces around it` | `Red`, `Red` give one; `Red`, `Blue`, ` Red `, `rED` give two; `Ä` and `ä` are taken |
| `two choices of one value are taken` | `Red` and `Crimson` with one value |
| `the text of a choice is measured as it is written` | a space and 100 characters are taken; a space and 100 characters together give one; an empty text gives two, since its option refuses it too |
| `the value of a choice that a parser reads is not measured, since Discord gets the name` | a `textOption`: the choice `None` with an empty text as its value is taken; a name of 101 characters gives one |
| `a choice outside the bounds of its option is reported` | one each: a text of 3 with `length = 1..2`; 10 with the range `1..9`; `MOST + 1` with no range; `NaN` with no range. Yes and no choices of a `textOption` are taken |

#### `CommandProjectionTest` (7 cases, s3)

`component/bottools/command/registration/CommandProjectionTest.kt`. KDoc: "Component tests - the projection of a tree to
JDA's data: who sees a command and where it can be used, which stand on the command at the top and follow from every
leaf under it." Where a case tells of one command, it declares its block inside a group `top`. Permissions are compared
by `permissionsRaw`.

| Case | Does | Asserts |
|---|---|---|
| `a command is shown to those who may run the least strict command under it` | three trees: leaves needing Administrator and Manager with an open one a group down; one needing Administrator with one needing Manager a group down; both needing Administrator | none, Manage Server and Administrator |
| `the level of a group counts for every command under it` | a group with `Access.Manager` holds a leaf that states no access | Manage Server |
| `a lock changes nothing of who a command is shown to` | `Access.Everyone.locked()`, then `Access.Manager.locked()` | none, then Manage Server |
| `a command stands in servers alone when each command under it runs there alone or needs a level` | a server-only leaf, one needing Manager and one needing Administrator a group down | `GUILD` alone |
| `one command that everyone may run anywhere opens the whole command to direct messages` | a server-only leaf, one needing Administrator and an open one a group down | `GUILD` and `BOT_DM` |
| `every command is installed in servers alone` | a leaf, and a group with a server-only leaf | each has `GUILD_INSTALL` alone |
| `the commands stand in the order of the tree, and each call gives data of its own` | a leaf `b`, then a group `a`; an empty tree | the names are `b`, `a`; two calls give different objects; the empty tree gives an empty list |

#### One case more in four landed classes (s1)

| Class, under `component/bottools/command/` | Case | Holds |
|---|---|---|
| `option/ChoiceTest.kt` | `the spaces around a name are left out, and a value stays as it is` | a name between a tab, spaces and a line break is trimmed, the value ` 1h ` is not; the choice equals one made with the trimmed name; a name of a space and a no-break space is empty. The class KDoc becomes "its name, its equality, its hash and its text" |
| `option/OptionKeyTest.kt` | `the spaces around a description are left out, and a name stays as it is` | a `userOption` named ` a ` with a padded description, and each key made from it by `optional`, `default` and `orInvoker`, keeps the name and has the trimmed description |
| `option/OptionBindingTest.kt` | `a typed name finds its choice, whatever spaces stand around either` | with the choices ` Red ` and `Blue`, `Red`, `red` and ` RED ` give the value of the first; `green` gives `NotAChoice`, which lists `Red` and `Blue` |
| `definition/CommandTreeTest.kt` | `the spaces around a description are left out of the tree` | a group, a leaf and a `FunctionCommand` with padded descriptions have them trimmed. The class KDoc becomes "lists, the path table, descriptions, equality and texts" |

#### `DefinitionRulesTest` (s2)

The case at `:85`, `names that differ in case are two names`, becomes
`names that differ in case are two names, and the one in upper case is refused as such`. It declares the leaves `a` and
`A` and asserts that the one violation is of `A`: `The name has to be in lower case`.

#### `DefinitionStylesTest` (s4)

- The helper becomes `assertSameInBoth`, used by its seven cases (`:47`, `:53`, `:70`, `:85`, `:104`, `:173`, `:191`).
  It compares what is shown, as before, and then what each style registers: `treeOf(block).toCommandData().sent()`.
- New: `the comparison sees every part of a registration`. A plain leaf `a` gives another registration than a leaf `b`,
  than `a` with another description, with `Access.Manager`, with an option, and as a server-only leaf; and a group with
  the leaves `b`, `c` gives another than one with `c`, `b`.
- The class KDoc becomes: "Component tests - the two styles of definition. Each test of a feature writes it with the
  builder and as a class, and the nodes of both show the same and are registered alike. A feature that both styles can
  state has its test here. Two more tests, written with the builder alone, hold the comparison itself."

### 8.4 Deterministic set

#### `DiscordTextsDeterministicTest` (14 cases, s2)

`deterministic/bottools/command/definition/DiscordTextsDeterministicTest.kt`. KDoc: "Deterministic tests - the exact
message of everything in a definition that Discord would refuse, and their order." Each case asserts the whole list of
messages, as [§5.4](#54-the-rules) words them.

| Case | What it holds |
|---|---|
| `at one command, what Discord asks is reported after what the command model asks` | a leaf `A` with an empty description and no handler: no handler, then the case of the name, then the description of length 0 |
| `a name is reported for its length, its characters and its case, in this order` | 32 times `A` and `!`: the three messages of a name, with length 33 |
| `a blank description is reported as empty, with the bounds` | a description of one space: length 0 |
| `an emoji is one character of a length` | 101 emoji of one code point each: length 101 |
| `a command too many is reported with its number and how many can stand there` | 101 leaves: number 101 |
| `a crowded group is reported with how many it holds and can hold` | a group of 26 leaves |
| `a command that is too long is reported with its length and the bound` | two text options `a` and `b` with the description `d`, each with 25 choices whose names and values are 100 characters: 10009 |
| `a command with too many options is reported with how many it has and can have` | 26 options |
| `a required option that stands too late is named and told where it has to stand` | an optional `a`, then a required `b` |
| `the problems of an option name it, in this order, before those of the next` | a whole-number option `A` with an empty description, the range `5..1` and 26 choices, then a text option `B`: the case of the name, the description, the range, the 26 choices, then for each of them that its value would be refused, and last the case of `B` |
| `the length of an option is reported with the bounds` | `3..1` and `0..6001` |
| `the range of an option is reported with the bounds` | a whole-number range up to 2^53, a number range `0.0..Infinity`, and `0.0..NaN` |
| `the kinds of channel that no server has are named` | `GROUP`, `TEXT` and `PRIVATE` declared: `GROUP, PRIVATE` |
| `the problems of a choice give its number, in this order, and never its value` | a text option with `length = 1..9` and the choices `Red`, ` RED` with a value of 101 characters, and a blank name: choice 2 is that of choice 1, its value is 101 long and would be refused; the name of choice 3 has length 0 |

#### `RegistrationJsonDeterministicTest` (3 cases, s3)

`deterministic/bottools/command/registration/RegistrationJsonDeterministicTest.kt`. KDoc: "Deterministic tests - what
Discord is sent to register a tree, against the expected JSON in the test resources, each file written by hand from
Discord's documentation." It goes on to say that both sides pass through JDA, so the order of keys and of commands does
not count, and that of options, of choices and of the commands in a group does.

One private helper serves the three cases. It reads `/registration/<file>` from the class's resources, failing if it is
absent, and reads it with `Commands.fromList`. It then applies the guards of
[§5.11](#511-the-expected-files-and-the-comparison): each command of the file states the three keys; every key, followed
down through objects and arrays, is in what JDA writes for the command it read; and the file's number of commands is the
number of keys of `sent()`. Last, it compares `sent()` of the file with `sent()` of the tree's data. The descriptions in
the files and the tests are free and short, and the two state the same ones.

| Case | File | What the file holds |
|---|---|---|
| `options of every kind, with bounds and with choices` | `options.json` | `options`: one option of each of the ten factories, required, then one that is optional, one with a default and one with the invoker as a default. `bounds`: a length of 2 to 30, one of 0 to 30 that states `max_length` alone, a range of −5 to 10, one of 0.5 to 2.0, and a channel of two kinds (`[0, 5]`). `choices`: a text, a parsed option whose values are the choices' names, a whole number with `Two` before `One` in a range of 1 to 9 that is not stated, and a number with 0.5 and 2.0 in a range that is not stated |
| `the commands and groups of a group, in the order they were declared in` | `groups.json` | `movie`: the subcommand `search` with a required and an optional option, then the group `list` with `show` and `add`, then the subcommand `credits` |
| `the contexts and the default permission of each access` | `access.json` | `everyone`: `[0, 1]` and `null`; `server`, server-only: `[0]` and `null`; `manager`: `[0]` and `"32"`; `administrator`: `[0]` and `"8"` |

### 8.5 Integration set

`integration/bottools/command/definition/DiscordRulesJdaIntegrationTest.kt` (s3, 2 cases), against the JDA on the
classpath. KDoc: "Integration tests - Discord's rules against the JDA on the classpath." It goes on to say that JDA
throws at the first thing it refuses, so whatever the rules take has to pass it.

| Case | What it holds |
|---|---|
| `JDA takes every character that the rules take in a name` | each code point, as a string of its own, for which `nameProblems` is empty is given to `Commands.slash`, which keeps it as the name. More than 100,000 are taken. It runs about a second |
| `JDA takes a definition that stands at every limit` | 100 commands: a leaf with a name of 32 and a description of 100 characters and 25 options of the same lengths; a group of 24 leaves and a group of 25; a leaf with the lengths `0..1`, `0..6000` and `6000..6000`, the widest ranges and every kind of channel a server has; a leaf with 25 text choices whose names and values are 100 characters, and whole-number choices of 2^53 − 1 and its negative; and 96 plain leaves. The names of the data are those of the tree's commands |

### 8.6 Sets this change does not use, and the count

- **Nonfunctional:** nothing here runs at the same time as something else, or for long.
- **End-to-end and user acceptance:** nothing registers a tree yet.

`bottools-core` gains 56 cases and seven classes: gating 2, component 35, deterministic 17, integration 2. Its `test`
task then runs 1076 tests in 153 classes: gating 84, component 754, deterministic 175, integration 28, nonfunctional 35.
It runs 1024 after s1, 1061 after s2, 1075 after s3 and 1076 after s4. `bottools-data-sqlite` keeps its 40 tests in 3
classes.

### 8.7 What to run (R-1025)

| Run | Why |
|---|---|
| `./gradlew :bottools-core:check` | the tests, `apiCheck` against the unchanged dump, detekt with type resolution, Dokka with its warnings as failures |
| `./gradlew :bottools-core:gatingTest :bottools-core:componentTest :bottools-core:deterministicTest :bottools-core:integrationTest` | each new class has a result file under its own set's `bottools-core/build/test-results/<task>/`, which catches a class in the wrong package. Gradle shortens a long file name in the middle, as it does that of `RegistrationJsonDeterministicTest`, so a file is found by the end of its name |
| `./gradlew :bottools-data-sqlite:check` | its `CommandClassesLinkageTest` builds a tree through the stricter freeze |
| `./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar dokkaGeneratePublicationHtml verifyDocsAggregate` | the new package folds into the umbrella's jars, and every link of the aggregated reference resolves |

**Not run, and why.** The one test of `bottools-stats` checks a serializer and meets nothing of this change. The other
modules have no test. Nothing in `build-logic` changes.

**Not automated.**

- That Discord itself takes a registration, which [#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7)
  shows first.
- How the documents read.

---

## 9. Risks and edge cases

- **The freeze is stricter than before.** A definition that built yesterday can fail today, with every reason. Nothing
  is published and no built module defines a command.
- **A text of zero-width characters alone** (U+200B) passes, because `trim()` does not take them for whitespace. Discord
  may show it as empty or refuse it.
- **A choice beyond Discord's numbers, in an option whose own range is beyond them too,** is reported only once the
  range is right, since the option itself takes it until then. The range is reported in the first pass.
- **The text of a choice keeps its spaces.** A person who types it without them finds the choice by its name and not by
  its text (`command/option/OptionBinding.kt:39` compares the text as declared).
- **A message about an empty name** has nothing where the name would stand, as those of the landed rules do. The length
  of 0 says what is wrong, and the violation's plugin and path say where.
- **A mixed command opens to direct messages with its server-only leaves in it.** The dispatcher
  ([#120](https://github.com/SpartanLaboratories/KotlinBottools/issues/120)) refuses those there.
- **A later JDA can refuse more than this one.** The integration tests show it when the version moves.
- **Performance:** one more pass over the definition when a bot starts, linear in its size, and nothing when a command
  runs.
- **Compatibility:** no public signature and no stored or wire format changes; no other repository is affected.

---

## 10. Version control

- **Branch:** `feat/issue-113-command-registration`, cut from `main`. No commit sequence is proposed here.
- **What lands together as one coherent unit each:**
  - `feat(core)`: s1 to s3, the main files, the tests, the expected files and `CONTRIBUTING.md`.
  - `test(core)`: s4.
  - `docs`: `README.md` and `CHANGELOG.md`, with this plan and the other documents.
- **The route:** the unit lands on the default branch by itself, as the phase design's
  [§13.5](../architecture.md#135-the-route) has it, and leaves it with no breaking intermediate state.
- **Not carried into this unit of change:** generated board files, which are never edited by hand:
  `docs/plans/board.js`, `docs/plans/board.json`, `docs/plans/index.html`, and every `dashboard.html`, `plan.js` and
  `plan.json`.
- **Trailers:** each commit message ends with the attribution trailer in force when it is made.

---

## 11. Interfaces with sibling units

**Consumed,** all landed, as built: what [§2.1](#21-baseline) lists, from
[#110](https://github.com/SpartanLaboratories/KotlinBottools/issues/110) `command-options`,
[#111](https://github.com/SpartanLaboratories/KotlinBottools/issues/111) `command-definition` and
[#112](https://github.com/SpartanLaboratories/KotlinBottools/issues/112) `command-classes`.

**Provided publicly:** nothing new. `Choice.name`, `OptionKey.description` and `CommandNode.description` have no spaces
around them.

**Provided to the module alone:**

| Signature | Package, under `com.spartanlabs.bottools` |
|---|---|
| `CommandTree.toCommandData(): List<CommandData>` | `command.registration` |
| `DISCORD_RULES: List<DefinitionRule>`, `DISCORD_OPTION_RULES: List<DefinitionRule>` | `command.definition` |
| `nameProblems(subject: String, name: String): List<String>` | `command.definition` |
| `descriptionProblem(subject: String, description: String): String?` | `command.definition` |
| `lengthProblem(subject: String, text: String, lengths: IntRange): String?` | `command.definition` |
| `String.characters: Int` | `command.definition` |
| `DISCORD_NUMBERS: ClosedRange<Double>`, `DISCORD_WHOLE_NUMBERS: LongRange` | `command.option` |

**Provided to the module's tests:** `List<CommandData>.sent(): Map<Pair<Command.Type, String>, String>`,
`faultsWith(vararg options: OptionKey<*>): List<CommandViolation>` and
`CommandScope.leafWith(vararg options: OptionKey<*>): Unit`.

What each unit takes:

- **[#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7), the bot runtime.** Its registrar calls
  `toCommandData()` and sends the list. It decides when a registration can be skipped because nothing changed, and what
  a registration in one server does with contexts and installation types, which Discord has for global commands alone.
  An exception of JDA from `toCommandData()` is a mistake in the rules.
- **[#114](https://github.com/SpartanLaboratories/KotlinBottools/issues/114) `command-access`:** nothing. The projection
  reads `AccessLevel`, as that unit's decision does.
- **[#115](https://github.com/SpartanLaboratories/KotlinBottools/issues/115) `command-checks`:** a rule of its own
  beside these; its settings are not registered; it adds its cases to `DefinitionStylesTest`.
- **[#116](https://github.com/SpartanLaboratories/KotlinBottools/issues/116) `typed-paths`:** projects an alias marked
  for the slash form as a command of its own, holds its name to `nameProblems`, counts it in `commandsPastTheLimit` and
  `longCommands`, and adds to the expected files.
- **[#117](https://github.com/SpartanLaboratories/KotlinBottools/issues/117) `typed-parser`:** a typed word finds a
  choice by its name without the spaces around either.
- **[#120](https://github.com/SpartanLaboratories/KotlinBottools/issues/120) `command-dispatcher`:** refuses a
  server-only leaf, and one that needs a level, in a direct message. The contexts of a mixed command let such an
  invocation through.
- **[#121](https://github.com/SpartanLaboratories/KotlinBottools/issues/121) `jda-adapters`:** the names in a slash
  event are those of the tree, as they were registered. A picked choice comes back as the value that was registered for
  it: the text of `textOf`, or the number.
- **[#123](https://github.com/SpartanLaboratories/KotlinBottools/issues/123) `command-help`:** reads descriptions
  without the spaces around them, and adds the help page to `DefinitionStylesTest`.
- **[#124](https://github.com/SpartanLaboratories/KotlinBottools/issues/124) `setting-commands` and
  [#125](https://github.com/SpartanLaboratories/KotlinBottools/issues/125) `personal-setting-commands`:** a group named
  after a variable carries its name in lower case, so it keeps the rules of a name; #124 adds one to the expected files.
- **[#126](https://github.com/SpartanLaboratories/KotlinBottools/issues/126) `command-suggestions`:** adds the rule on
  choices beside a source to `DISCORD_OPTION_RULES`, the flag to an option's data, and both to the expected files.
- **[#127](https://github.com/SpartanLaboratories/KotlinBottools/issues/127) `context-menus`:** adds nodes of its own
  kind. The exhaustive `when`s of `DiscordRules.kt` and `CommandProjection.kt` do not compile until they say what such a
  node is. A menu entry has another pattern for its name, no description and a limit of 15 for each kind, so
  `faultyNames`, `faultyDescriptions` and `commandsPastTheLimit` narrow to slash commands, and its data joins the list
  of `toCommandData()`. `CommandProjection.kt` has ten functions, so only one more fits under detekt's limit.

  A menu entry can have the name of a slash command, or of an entry in the other menu, because a name is unique for its
  type alone. Two landed places tell the commands at the top apart by their path and not by their type. Both compile as
  they are, and they have to change together:
  - `repeatedNames` groups siblings by path alone (`command/definition/DefinitionRules.kt:59`), so it would refuse such
    a pair. It has to compare names within one type.
  - `CommandTree.nodes`, the path table, keys nodes by path alone (`command/definition/CommandTree.kt:27`), so it would
    hold only the later node of the pair. It has to leave the entries out, which have no typed form, or to have the
    type in its key.

  With the first alone changed, the later node would take the place of the earlier one in the table, and no violation
  would say so.
- **[#118](https://github.com/SpartanLaboratories/KotlinBottools/issues/118),
  [#119](https://github.com/SpartanLaboratories/KotlinBottools/issues/119),
  [#122](https://github.com/SpartanLaboratories/KotlinBottools/issues/122) and
  [#128](https://github.com/SpartanLaboratories/KotlinBottools/issues/128) to
  [#130](https://github.com/SpartanLaboratories/KotlinBottools/issues/130):** nothing.
- **The shared files,** `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md`, are changed by one unit after the other; this
  one follows #112. The ABI dump is not touched.

---

## 12. Sequencing and follow-ups

The stages run in the order of [§5.14](#514-stages). [`consequences.md`](consequences.md) is written with this plan and
brought up to date once the change is built. The as-built record is written with the work, and with it the dated notes
of [§7](#7-documentation-impact).

[#116](https://github.com/SpartanLaboratories/KotlinBottools/issues/116),
[#126](https://github.com/SpartanLaboratories/KotlinBottools/issues/126) and
[#127](https://github.com/SpartanLaboratories/KotlinBottools/issues/127) wait for this unit, and
[#7](https://github.com/SpartanLaboratories/KotlinBottools/issues/7) with them.

Left for later, beside what [§4](#4-non-goals) names with its owner:

- **The first registration with Discord itself,** by #7, shows whether the assumptions of [§3](#3-assumptions) about
  Discord hold.
