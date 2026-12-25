package com.spartanlabs.bottools.setting

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.storage.DataSetName
import com.spartanlabs.bottools.storage.StorageException
import com.spartanlabs.bottools.text.CodecSupport
import com.spartanlabs.bottools.text.TextCodec
//endregion

/**
 * One setting of a guild: its key, the codec of its value and an optional default.
 *
 * It holds no value of a guild, no description and no rule about who may change it. A guild's value is read and changed
 * through a [GuildSettingStore][com.spartanlabs.bottools.storage.GuildSettingStore]: [read] and [write] take and give
 * it in the setting's type, [readFormatted] and [writeParsed] as a person's text.
 *
 * **Declare it once and share it,** as a `val` with an initializer in the module that owns the setting, never as a
 * property with a getter, which would make another setting at each read:
 *
 * ```kotlin
 * public val DefaultRole: Setting<RoleId> = Setting(SettingKey("reactionroles.default_role"), TextCodecs.roleId)
 * ```
 *
 * Equality is identity, so two settings of one key and one codec are not equal.
 *
 * A default is an immutable value: every read of an unset setting returns the same instance. It is checked when the
 * setting is made.
 *
 * A codec that is narrowed in a later release makes a value stored before it
 * [Corrupt][StorageException.Corrupt] until the value is written again or cleared.
 *
 * A setting is immutable, and as thread-safe as its codec.
 *
 * @param T the type of the setting's value.
 */
public class Setting<T : Any> {

    /** Which setting of a guild it is: the key its text is stored under. */
    public val key: SettingKey

    /** How a value of the setting is stored, typed and shown. */
    public val codec: TextCodec<T>

    private val default: T?

    /** Whether the setting was made with a default. `false`, `0` and an empty list are defaults like any other. */
    public val hasDefault: Boolean get() = default != null

    /**
     * Makes a setting without a default, so that reading it for a guild that has not set it is a miss.
     *
     * @param key the key the setting's text is stored under.
     * @param codec how a value is stored, typed and shown.
     */
    public constructor(key: SettingKey, codec: TextCodec<T>) {
        this.key = key
        this.codec = codec
        this.default = null
    }

    /**
     * Makes a setting with a default, which a guild that has not set it reads.
     *
     * @param key the key the setting's text is stored under.
     * @param codec how a value is stored, typed and shown.
     * @param default an immutable value that [codec] can hold and read back.
     * @throws IllegalArgumentException if [codec] cannot hold [default] or cannot read it back; the message never holds
     *   [default].
     */
    public constructor(key: SettingKey, codec: TextCodec<T>, default: T) {
        codec.encodeChecked(default)
        this.key = key
        this.codec = codec
        this.default = default
    }

    /**
     * The setting's default, the same instance at every call. It reads no store.
     *
     * @return `Result.success` of the default, or `Result.failure` of a [StorageException.NotFound] of
     *   [DataSetName.GuildSettings] when the setting has none.
     */
    public fun defaultValue(): Result<T> =
        if (default == null) {
            Result.failure(StorageException.NotFound(DataSetName.GuildSettings))
        } else {
            Result.success(default)
        }

    /**
     * The setting by its key. The default is left out, because it can be a text that does not belong in a log.
     *
     * @return `Setting(<key>)`.
     */
    override fun toString(): String = "Setting($key)"
}

/**
 * The stored form of [value], given only when the codec's own [decode][TextCodec.decode] reads it back.
 *
 * @param T the type of the value the codec holds.
 * @receiver the codec that writes the value and has to read it back.
 * @param value the value to write.
 * @return the stored text of [value].
 * @throws IllegalArgumentException if [encode][TextCodec.encode] refuses [value] or [decode][TextCodec.decode] does not
 *   read the text; the message never holds [value].
 */
internal fun <T : Any> TextCodec<T>.encodeChecked(value: T): String {
    val text = encode(value)
    require(decode(text).isSuccess) { CodecSupport.refusal(expects) }
    return text
}
