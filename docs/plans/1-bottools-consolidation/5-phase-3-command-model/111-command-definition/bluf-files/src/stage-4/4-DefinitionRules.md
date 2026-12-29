# DefinitionRules.kt (stage 4)

## What

The command model's own rules, each a function from the expanded definition to the faults it finds, and the pass that runs them all.

## Why

Without them a faulty definition would fail later and worse: a second command of a name would hide the first, or an empty group would be offered to people. As separate functions in one list, each rule can be tested alone and later work can add its own.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DefinitionRules.kt`
- **Integration:** run by `freeze`. It reads `ExpandedDefinition` (stage 3) and the options' internal settings, and makes `CommandViolation`s.
- **Impact:** internal. No ABI lines. Changes no existing code.

## How

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
import kotlin.time.Duration.Companion.seconds
//endregion

/** A rule of a definition: a pure function from the definition laid out to everything in it that breaks the rule. */
internal typealias DefinitionRule = (ExpandedDefinition) -> List<Fault>

/**
 * One thing that breaks a rule.
 *
 * @property place where it stands.
 * @property message what is wrong, in English. It never holds the default of an option.
 */
internal class Fault(val place: DefinitionPlace, val message: String)

/** The rules every definition keeps. At one place, faults are reported in this order. */
internal val MODEL_RULES: List<DefinitionRule> = listOf(
    ::repeatedNames,
    ::cutScopes,
    ::emptyGroups,
    ::repeatedOptions,
    ::greedyOptions,
    ::refusedDefaults,
    ::handlers,
    ::deadlines,
)

// Discord waits 3 seconds for an acknowledgement. This leaves a margin under them.
private val LONGEST_DEADLINE: Duration = 2.5.seconds

/**
 * Applies every rule and gathers what they find.
 *
 * @param definition the definition laid out.
 * @param rules the rules to apply. Each faults only places of [definition].
 * @return a violation for each fault, in the order of the definition, and at one place in the order of [rules]. It is
 *   empty for a definition that keeps every rule.
 */
internal fun violationsOf(definition: ExpandedDefinition, rules: List<DefinitionRule>): List<CommandViolation> {
    val order = definition.places.withIndex().associate { (index, place) -> place to index }
    // The sort is stable, so the faults at one place keep the order of the rules.
    return rules.flatMap { it(definition) }
        .sortedBy { order.getValue(it.place) }
        .map { CommandViolation(it.place.path, it.place.plugin, it.message) }
}

private fun repeatedNames(definition: ExpandedDefinition): List<Fault> =
    (listOf(definition.commands) + definition.groups.map { it.scope.nodes }).flatMap { siblings ->
        siblings.groupBy { it.path }.values.flatMap { same ->
            same.drop(1).map { Fault(it, "The name is already declared here, by the plugin ${same.first().plugin}") }
        }
    }

private fun cutScopes(definition: ExpandedDefinition): List<Fault> =
    definition.contributions.mapNotNull { place -> place.scope.cut?.let { Fault(place, it) } } +
        definition.groups.mapNotNull { place -> place.scope.cut?.let { Fault(place, it) } }

private fun emptyGroups(definition: ExpandedDefinition): List<Fault> = definition.groups
    .filter { it.scope.nodes.isEmpty() && it.scope.cut == null }
    .map { Fault(it, "The group holds no command") }

private fun repeatedOptions(definition: ExpandedDefinition): List<Fault> = definition.leaves.flatMap { leaf ->
    val names = mutableSetOf<String>()
    // add gives false for a name already seen, so what is kept is each later option of a name.
    leaf.options.filterNot { names.add(it.name) }
        .map { Fault(leaf, "The option ${it.name} is declared more than once") }
}

private fun greedyOptions(definition: ExpandedDefinition): List<Fault> = definition.leaves.flatMap { leaf ->
    leaf.options.dropLast(1).filter { it.spec.values.isGreedy }
        .map { Fault(leaf, "The option ${it.name} takes the rest of the text, so it has to be the last option") }
}

private fun refusedDefaults(definition: ExpandedDefinition): List<Fault> = definition.leaves.flatMap { leaf ->
    leaf.options.filterNot { it.spec.holdsDefault }
        .map { Fault(leaf, "The option ${it.name} has a default that it would refuse itself") }
}

private fun handlers(definition: ExpandedDefinition): List<Fault> = definition.leaves.mapNotNull { leaf ->
    when (leaf.functions.size) {
        0 -> Fault(leaf, "The command has no handler")
        1 -> null
        else -> Fault(leaf, "The command has more than one handler")
    }
}

private fun deadlines(definition: ExpandedDefinition): List<Fault> = definition.leaves.mapNotNull { leaf ->
    val after = (leaf.acknowledgement as? Acknowledgement.Automatic)?.after ?: return@mapNotNull null
    if (after > Duration.ZERO && after <= LONGEST_DEADLINE) {
        null
    } else {
        Fault(
            leaf,
            "The deadline of its acknowledgement is $after: it has to be more than 0s and at most $LONGEST_DEADLINE",
        )
    }
}
```

- The rules refuse: a repeated name, a scope that was cut, an empty group, a repeated option name, a greedy option (one that takes the rest of the typed text) that is not last, a default its option would refuse, no or several handlers, and an acknowledgement deadline not above zero or over 2.5 seconds.
- A cut scope is one whose content was left out, here a group at the third level. It is not also reported as empty.
- `repeatedNames` groups siblings by path, and reports every one after the first, naming the first one's plugin.
- `names.add` is `false` for a name seen before, so `filterNot` keeps exactly the later options, in declared order.
- `violationsOf` orders the faults by their place in the definition. `sortedBy` is stable, so faults at one place keep the order of the rules.
- No message holds a default's value.
