# Expansion.kt (stage 5)

## What

The expansion now runs mounted parts and puts what they declare where they stood, with a limit on how deep parts can nest.

## Why

A part is only a function until someone calls it. And a part that adds itself would otherwise recurse until the stack overflows, at start-up, with no useful message.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Expansion.kt`
- **Integration:** calls `CommandPart.declare` with a fresh `ScopeRecord` and `Seal` (stage 3).
- **Impact:** internal. No ABI lines. Replaces one function of the stage 3 file and adds three, with two constants.

## How

```kotlin
private fun expanded(scope: ScopeRecord, plugin: PluginId, within: NodeFacts?): ExpandedScope {
    val flattened = scope.declarations.map { it.nodes(nesting = 0) }
    val nodes = flattened.filterNotNull().flatten().map { expanded(it, plugin, within) }
    return ExpandedScope(nodes, cut = if (null in flattened) NESTED_TOO_DEEP else null)
}

// null where parts nest too deep. That drops the whole outermost part, so a part without an end stops at once.
private fun Declaration.nodes(nesting: Int): List<NodeDeclaration>? = when (this) {
    is NodeDeclaration -> listOf(this)
    is MountedPart -> if (nesting == NESTED_PARTS) null else part.declared().allNodes(nesting + 1)
}

private fun List<Declaration>.allNodes(nesting: Int): List<NodeDeclaration>? =
    flatMap { it.nodes(nesting) ?: return null }

private fun CommandPart.declared(): List<Declaration> {
    val seal = Seal()
    val scope = ScopeRecord(seal)
    try {
        scope.declare()
    } finally {
        seal.close()
    }
    return scope.declarations
}

private const val NESTED_PARTS = 16
private const val NESTED_TOO_DEEP = "A part is mounted in itself, or parts are nested more than $NESTED_PARTS deep"
```

- A scope is flattened first: each part is replaced by what it declared, then each node is expanded.
- `nodes` returns `null` past 16 parts mounted directly in one another. The outermost part is then dropped as a whole and the scope is marked, which a rule reports.
- `allNodes` returns at the first such `null`, so a part that adds itself twice still stops after one chain.
- `declared` gives each run its own seal and closes it in `finally`, so a part that keeps its scope and writes later gets an exception.
- What `declare` throws is not caught and comes out of `build()`.
