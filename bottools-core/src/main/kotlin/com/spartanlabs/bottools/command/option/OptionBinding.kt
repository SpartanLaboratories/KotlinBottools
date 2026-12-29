package com.spartanlabs.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.text.CodecSupport
//endregion

/**
 * The option's value for what was given.
 *
 * @param T the type of the option's value.
 * @receiver the option.
 * @param raw what was given, or `null` when nothing was.
 * @param invoker who invoked the command.
 * @return the value, or an [ArgumentError].
 */
internal fun <T : Any> OptionKey<T>.bind(raw: RawValue?, invoker: UserId): Result<T> = when {
    raw == null -> spec.fallback.value(invoker).orFailure { ArgumentError.Missing(this) }
    spec.choices.isEmpty() -> spec.values.read(raw, this)
    else -> chosen(raw)?.value.orFailure { ArgumentError.NotAChoice(this, spec.choices.map { it.name }) }
}

private inline fun <T : Any> T?.orFailure(failure: () -> ArgumentError): Result<T> =
    if (this != null) Result.success(this) else Result.failure(failure())

/** The choice [raw] stands for: by its spelling, or by the value it reads as. */
private fun <T : Any> OptionKey<T>.chosen(raw: RawValue): Choice<T>? =
    (raw as? RawValue.Text)?.let { spec.spelled(it.text) }
        ?: spec.values.read(raw, this).getOrNull()?.let { value -> spec.choices.firstOrNull { it.value == value } }

/** The choice [text] spells: what Discord sends for one, or a name or a value as a person types it. */
private fun <T : Any> OptionSpec<T>.spelled(text: String): Choice<T>? {
    val word = CodecSupport.asciiLowercase(text.trim())
    // The exact text of a choice is tried first, then a name, then a choice's text. The last two are compared in any
    // ASCII case, without the spaces around what was typed. The first choice that matches wins.
    return choices.firstOrNull { values.textOf(it) == text }
        ?: choices.firstOrNull { CodecSupport.asciiLowercase(it.name) == word }
        ?: choices.firstOrNull { choice -> values.textOf(choice)?.let { CodecSupport.asciiLowercase(it) } == word }
}
