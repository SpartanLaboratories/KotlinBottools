# InvocationLocation.kt (stage 1)

## What

Where a command was invoked: a server's channel (`Guild`, Discord's API word for a server) or a direct message.

## Why

A handler nearly always needs the channel, and sometimes the server. With one sealed type, `location.channel` always works, and the server exists only on `Guild`, so there is no nullable server to check: `(location as? InvocationLocation.Guild)?.guild`.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/InvocationLocation.kt`
- **Integration:** the type of `CommandContext.location` (stage 2), narrowed to `Guild` by `GuildCommandContext`. It uses `ChannelId` and `GuildId`.
- **Impact:** public, Stable Core. 21 lines of the ABI dump. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

/**
 * Where a command was invoked: in a channel of a server ([Guild]) or in a direct message ([DirectMessage]).
 */
public sealed interface InvocationLocation {

    /** The channel the command was invoked in. */
    public val channel: ChannelId

    /**
     * A channel of a server.
     *
     * @property guild the server.
     * @property channel the channel, in that server.
     */
    public class Guild(public val guild: GuildId, override val channel: ChannelId) : InvocationLocation {

        /**
         * Compares by [guild] and [channel]. It never equals a [DirectMessage].
         *
         * @param other the value to compare with.
         * @return `true` if [other] is a [Guild] of the same server and channel.
         */
        override fun equals(other: Any?): Boolean = other is Guild && guild == other.guild && channel == other.channel

        /**
         * A hash that agrees with [equals].
         *
         * @return the hash of [guild] and [channel].
         */
        override fun hashCode(): Int = Objects.hash(guild, channel)

        /**
         * The place, for a log or a test.
         *
         * @return `Guild(guild=<guild>, channel=<channel>)`.
         */
        override fun toString(): String = "Guild(guild=$guild, channel=$channel)"
    }

    /**
     * A direct message.
     *
     * @property channel the channel of the direct message.
     */
    public class DirectMessage(override val channel: ChannelId) : InvocationLocation {

        /**
         * Compares by [channel]. It never equals a [Guild], not even one of the same channel.
         *
         * @param other the value to compare with.
         * @return `true` if [other] is a [DirectMessage] of the same channel.
         */
        override fun equals(other: Any?): Boolean = other is DirectMessage && channel == other.channel

        /**
         * A hash that agrees with [equals].
         *
         * @return the hash of [channel].
         */
        override fun hashCode(): Int = channel.hashCode()

        /**
         * The place, for a log or a test.
         *
         * @return `DirectMessage(channel=<channel>)`.
         */
        override fun toString(): String = "DirectMessage(channel=$channel)"
    }
}
```

- `channel` is declared on the root, because both kinds have one.
- The two classes are plain classes with their own `equals`, `hashCode` and `toString`, not `data class`es, so a property can be added later without breaking callers.
- A direct message never equals a server's channel, even with the same channel id: each `equals` asks for its own class.
