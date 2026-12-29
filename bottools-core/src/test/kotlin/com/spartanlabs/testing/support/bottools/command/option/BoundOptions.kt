package com.spartanlabs.testing.support.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.ArgumentError
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.command.option.RawValue
import com.spartanlabs.bottools.command.option.bind
import com.spartanlabs.bottools.id.UserId
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.Message
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertIs
//endregion

/** The person every value is bound for. */
internal val INVOKER: UserId = UserId(42)

/** A file as JDA holds it, with no connection behind it. */
internal val PICTURE: Message.Attachment = Message.Attachment(
    1L, "https://cdn.example/a.png", "https://media.example/a.png", "a.png", "image/png", null, 10, 0, 0, 0, false,
    null, 0.0, null, null,
)

/** The option's value for a typed text. */
internal fun <T : Any> OptionKey<T>.typed(text: String): Result<T> = bind(RawValue.Text(text), INVOKER)

/** The option's value for what Discord sent. */
internal fun <T : Any> OptionKey<T>.sent(raw: RawValue): Result<T> = bind(raw, INVOKER)

/** The option's value when nothing was given. */
internal fun <T : Any> OptionKey<T>.notGiven(): Result<T> = bind(null, INVOKER)

/** The failure the result holds, which has to be an [E]. */
internal inline fun <reified E : ArgumentError> Result<*>.failedWith(): E = assertIs<E>(exceptionOrNull())
