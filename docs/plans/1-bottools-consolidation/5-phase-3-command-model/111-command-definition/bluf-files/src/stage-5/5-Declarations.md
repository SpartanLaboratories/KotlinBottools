# Declarations.kt (stage 5)

## What

A scope can now also record a mounted part, beside the nodes it declares.

## Why

`add` must only record, like every declaration, and the part has to keep its place among the nodes around it. One list of both does that.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Declarations.kt`
- **Integration:** adds `MountedPart` and `ScopeRecord.add`; the expansion (this stage) runs what was recorded.
- **Impact:** internal. No ABI lines. Changes the stage 3 file: the list's type widens from node declarations to all declarations.

## How

```kotlin
internal sealed interface Declaration

internal class MountedPart(val part: CommandPart) : Declaration

internal sealed interface NodeDeclaration : Declaration {
    val name: String
    val description: String
    val settings: NodeSettingsRecord
}

// In ScopeRecord:
private val declared = mutableListOf<Declaration>()

val declarations: List<Declaration> get() = declared

override fun add(vararg parts: CommandPart) {
    seal.checkOpen()
    parts.mapTo(declared, ::MountedPart)
}
```

- `Declaration` is the new common root of a node declaration and a mounted part.
- `NodeDeclaration` now extends it.
- `add` asks the seal first, then wraps each part without running it.
