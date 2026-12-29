# SettingsRecords.kt (stage 3)

## What

The implementation of the two settings types: it keeps what one node stated.

## Why

The values are needed later, when the tree is made, and "not stated" has to stay different from a stated default, so that a child can inherit its group's visibility.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/SettingsRecords.kt`
- **Integration:** implements `NodeSettings` and `LeafSettings`; used by the declarations and read by the expansion (this stage).
- **Impact:** internal. No ABI lines. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.command.Visibility
import com.spartanlabs.bottools.command.access.Access
//endregion

/**
 * What a node stated about itself.
 *
 * @param seal refuses each statement once it is closed.
 */
@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal open class NodeSettingsRecord(private val seal: Seal) : NodeSettings {

    /** The last help stated, or `null` where none was. */
    var help: String? = null
        private set

    /** The last visibility stated, or `null` where none was. */
    var visibility: Visibility? = null
        private set

    /** Every access stated, combined, or [Access.Everyone] where none was. */
    var access: Access = Access.Everyone
        private set

    override fun help(text: String) = write { help = text }

    override fun visibility(visibility: Visibility) = write { this.visibility = visibility }

    override fun access(access: Access) = write { this.access = this.access.combinedWith(access) }

    /**
     * Makes a statement, unless the definition takes nothing more.
     *
     * @param change records the statement.
     * @throws IllegalStateException if the seal is closed.
     */
    protected fun write(change: () -> Unit) {
        seal.checkOpen()
        change()
    }
}

/**
 * What a command with a handler stated about itself.
 *
 * @param seal refuses each statement once it is closed.
 */
@OptIn(ExperimentalForInheritanceBotToolsApi::class)
internal class LeafSettingsRecord(seal: Seal) : NodeSettingsRecord(seal), LeafSettings {

    /** The last mode stated, or `null` where none was. */
    var acknowledgement: Acknowledgement? = null
        private set

    override fun acknowledgement(mode: Acknowledgement) = write { acknowledgement = mode }
}
```

- `help` and `visibility` start as `null`, meaning nothing was said; `acknowledgement` too.
- `access` starts as `Everyone` and combines with each statement, so a second one can only tighten it.
- `private set` lets others read and only the calls write.
- `write` asks the seal before every change.
- `@OptIn` is needed because the class implements gated interfaces.
