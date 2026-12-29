# BotToolsDsl.kt (stage 1)

## What

A marker annotation with no logic. It tells the Kotlin compiler which types belong to the command builder, so nested blocks cannot call each other's functions by accident.

## Why

In a Kotlin builder, an inner block can normally call everything its outer blocks offer. In `group(…) { leaf("a", …) { leaf("b", …) { } } }`, a leaf has no `leaf` function of its own, so `b` would silently attach to the group around `a`. With the marker that is a compile error. An outer block is then reached only by naming it, as in `this@group.leaf(…)`.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/BotToolsDsl.kt`
- **Integration:** stands beside the two opt-in annotations. The contexts carry it from stage 2; the scopes, the settings and the tree builder from stage 3. `CommandPart` deliberately does not.
- **Impact:** public, Stable Core (full semantic-versioning guarantee). Three lines of the ABI dump. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.annotation

/**
 * Marks the scopes a command definition is written in and the contexts its handlers receive.
 *
 * Inside a block, only the members of the innermost marked receiver are reached without a label. So a handler does not
 * reach the scope around it by accident, and a call that belongs to an outer block has to name that block, as in
 * `this@group`.
 *
 * A function that takes steps of a handler keeps the handler's own context type as the receiver of those steps. With a
 * wider type, a step in a server-only command could not read the server.
 */
@DslMarker
@Target(AnnotationTarget.CLASS)
@Retention(AnnotationRetention.BINARY)
@MustBeDocumented
public annotation class BotToolsDsl
```

- `@DslMarker` turns the annotation into the builder marker: of the receivers that carry it, only the innermost can be called without a label.
- `@Target(CLASS)` allows it on classes and interfaces only.
- `BINARY` retention writes it into the class files, where a test reads it. It is not visible to reflection at run time.
- `@MustBeDocumented` shows it in the API reference on every type that carries it.
