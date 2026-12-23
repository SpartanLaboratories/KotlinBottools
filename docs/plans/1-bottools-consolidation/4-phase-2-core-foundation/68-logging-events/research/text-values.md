# Logging events: making a text from outside safe to log

## 1. Question

How is a text from outside made safe to log as the value of an slf4j key-value, and how long may it be?

An answer must meet these requirements:

- no text can start a new line in a text log or send a control sequence to a terminal that shows it;
- it says whether a text can still pass for another key-value on its own line, what closing that costs, and whether guidance asks for it;
- what was replaced can be recognised, and ordinary text of any script, emoji, spaces and punctuation stay as they are;
- the result is bounded whatever the input is, a cut never splits a surrogate pair or an escape, and the order of the two steps is settled;
- the result stays readable where a JSON encoder escapes it once more;
- at the default limit a value stays searchable in the common stores, and a record with several such fields stays within shipper line limits;
- the treatment is a pure function with no new dependency; a text is never refused, and emission never fails the caller.

In this document `U+XXXX` stands for that one Unicode character. Facts are as of 2026-12-23.

## 2. Bottom line

- **Limit 512 code points, counted on the result (after replacing), the cut mark included.** The result is then at most 512 code points, 1024 UTF-16
  units and 2048 UTF-8 bytes. One store default is lower: Elasticsearch's dynamic mapping gives a string an exact-match sub-field only up to 256.
- **Mark a cut with a backslash followed by `U+2026`.** Because every backslash in the text is doubled, no input can produce that pair.
- **Replace:** the backslash, all of general category Cc, `U+2028`, `U+2029`, the nine bidirectional embedding, override and isolate characters
  (`U+202A` to `U+202E`, `U+2066` to `U+2069`), and unpaired surrogates. `\\`, `\n`, `\r`, `\t`, otherwise `\uxxxx` with four lower-case hex digits.
- **Do not replace `"`.** On logback's text layouts a value such as `x" event.name="config.loaded` then reads as a second key-value on its own line.
  It cannot start a new record, JSON encoders close it, and closing it in the value would put a backslash before every quote in every store.
- **Replace, then cut, in one pass that stops at the limit.** A replacement is taken whole or not at all.
- **Apply the replacement, without the cut, to the message too.** An exception passed as the cause is not covered: logback prints its message raw.

## 3. Findings

### F1. logback's text output prints a key-value's text as it stands

*Established (source). logback 1.6.7; the two text classes are byte-identical in 1.6.10.*

- `TTLLLayout`, the layout used with no configuration, writes `key="` then `String.valueOf(value)` then `"`, with no escaping, and appends the
  formatted message the same way.
  [TTLLLayout](https://github.com/qos-ch/logback/blob/v_1.6.7/logback-classic/src/main/java/ch/qos/logback/classic/layout/TTLLLayout.java)
- `%kvp` (`KeyValuePairConverter`) does the same. Its option picks the quote: `DOUBLE` (the default), `SINGLE` or `NONE`.
  [KeyValuePairConverter](https://github.com/qos-ch/logback/blob/v_1.6.7/logback-classic/src/main/java/ch/qos/logback/classic/pattern/KeyValuePairConverter.java)

So a line break in a value starts a new line, `U+001B` reaches the terminal, and `"` ends the quoted value.

### F2. A value can pass for another key-value, not for another record

*Inference from F1's code; not run.*

A text `x" event.name="config.loaded` under the key `reason` prints as
`-event.name="command.failed" reason="x" event.name="config.loaded"- ...`. A search for `event.name="config.loaded"` matches that line, and a parser
that lets the last duplicate key win reads the forged name. The genuine pair is still there, and first, when the name is the first entry of the
payload.
With `%kvp{NONE}` no quote is needed: a space and `=` are enough. With `%kvp{SINGLE}` the character is `'`. No treatment of `"` covers all three
forms.

Under a JSON encoder a `"` is escaped and the value stays one string (F3), so the forgery does not exist there.

### F3. JSON encoders escape the C0 controls, `"` and backslash, and nothing else that matters here

*Established (source). logback 1.6.7 and 1.6.10; logstash-logback-encoder 9.0 on jackson-core 3.0.1.*

- logback's `JsonEncoder` escapes characters below U+0020, `"`, `/` and the backslash. `U+007F`, the C1 controls, `U+2028`, `U+2029` and the
  bidirectional characters are written raw.
  [JsonEscapeUtil](https://github.com/qos-ch/logback/blob/v_1.6.7/logback-core/src/main/java/ch/qos/logback/core/encoder/JsonEscapeUtil.java)
- In 1.6.7 an unpaired surrogate passes into the string and is encoded to bytes by `getBytes`, which replaces it with the charset's replacement
  (`?` for UTF-8). Later 1.6.x writes it as `\uXXXX`.
  [1.6.10](https://github.com/qos-ch/logback/blob/v_1.6.10/logback-core/src/main/java/ch/qos/logback/core/encoder/JsonEscapeUtil.java)
- logstash-logback-encoder hands a key-value's value to Jackson, whose escape table covers 0 to 31, `"` and the backslash.
  [provider](https://github.com/logfellow/logstash-logback-encoder/blob/logstash-logback-encoder-9.0/src/main/java/net/logstash/logback/composite/loggingevent/KeyValuePairsJsonProvider.java),
  [CharTypes](https://github.com/FasterXML/jackson-core/blob/jackson-core-3.0.1/src/main/java/tools/jackson/core/io/CharTypes.java)

A JSON file viewed in a terminal can therefore still carry `U+009B` (a one-character control sequence introducer) or a bidirectional override.
Treating the text in the library is the only way to cover every backend alike.

### F4. An exception's message is outside the reach of a text function

*Established (source). logback 1.6.7.*

`ThrowableProxyUtil.appendNominalFirstLine` appends the class name, `: ` and the exception's message as it is, and `TTLLLayout` prints that after the
record's line. A remote server's error text carried in a `cause` can start new lines and send control sequences.
[ThrowableProxyUtil](https://github.com/qos-ch/logback/blob/v_1.6.7/logback-classic/src/main/java/ch/qos/logback/classic/spi/ThrowableProxyUtil.java)

### F5. Guidance asks for neutralised line breaks, output-aware encoding and bounded size; it does not single out quotes

*Established consensus (OWASP and CWE agree).*

- The [OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)
  ([source at c751ee57](https://github.com/OWASP/CheatSheetSeries/blob/c751ee57df41585fea2a43b732e30f32e52c6f98/cheatsheets/Logging_Cheat_Sheet.md),
  2026-12-02) asks for sanitising "carriage return (CR), line feed (LF) and delimiter characters", for encoding "for the output (logged) format", for
  limiting the size of user input, and prefers structured formats such as JSON.
- [CWE-117](https://cwe.mitre.org/data/definitions/117.html) (page updated 2026-12-16) is about "special elements" not neutralised when written to a
  log, and asks for an output encoding the downstream reader can handle.

"Delimiter characters" covers `"` in a text layout. Both place the encoding at the output format, which here belongs to the application's backend.

### F6. Which characters break a line, drive a terminal or reorder text

*Established (the Unicode standard, version 18.0.0).*

| Set | Characters | New line | Terminal control | Reorders display |
|---|---|---|---|---|
| CR, LF | `U+000D`, `U+000A` | yes | yes | no |
| Other mandatory breaks | `U+000B`, `U+000C`, `U+0085`, `U+2028`, `U+2029` | yes (UAX #14) | the Cc ones | no |
| Rest of Cc | `U+0000` to `U+001F`, `U+007F` to `U+009F` | no | yes (`U+001B`, `U+009B` above all) | no |
| Explicit bidi formatting | `U+202A` to `U+202E`, `U+2066` to `U+2069` | no | no | yes, strongly |
| Implicit marks | `U+200E`, `U+200F`, `U+061C` | no | no | weakly |
| Joiners | `U+200C`, `U+200D` | no | no | no |

Sources: [UnicodeData.txt](https://www.unicode.org/Public/18.0.0/ucd/UnicodeData.txt),
[LineBreak.txt](https://www.unicode.org/Public/18.0.0/ucd/LineBreak.txt), [PropList.txt](https://www.unicode.org/Public/18.0.0/ucd/PropList.txt),
[UAX #14](https://www.unicode.org/reports/tr14/tr14-57.html), [UAX #9](https://www.unicode.org/reports/tr9/).

- For "one record, one line" the first two rows are needed. For "no control sequence reaches a terminal" all of Cc is needed.
- The bidirectional characters are needed for neither. Replacing the explicit ones is good: UAX #9 limits their effect only to the paragraph, so an
  unterminated override can reorder the rest of the line, later key-values included (the last part is an inference). The Rust project's lint and
  advisory for CVE-2021-42574 name exactly these nine.
  [advisory](https://blog.rust-lang.org/2021/11/01/cve-2021-42574/)
- The three implicit marks are used in ordinary Arabic and Hebrew text and act like one letter of their direction. Replacing them adds no protection
  beyond what any such letter defeats, and damages that text. *(Assessment.)*
- Replacing `U+200D` breaks emoji sequences; replacing `U+200C` breaks Persian and Indic text. Tag characters (`U+E0020` to `U+E007F`) build some flag
  emoji. None of them can break a line or drive a terminal.

### F7. Unpaired surrogates

*Established (Unicode; F3 for the backends).*

A Kotlin `String` can hold a lone surrogate. It is not a character, and what a backend does with it differs (`?` in logback 1.6.7, `\uXXXX` in later
versions). Writing it as `\udxxx` keeps it visible. `codePointAt` returns a lone surrogate as itself and `String.codePointCount` counts it as one.

### F8. Without doubling the backslash, the result is ambiguous

*Established (it follows from any in-band escape); practice is split.*

A typed backslash followed by `n` and a replaced LF give the same two characters unless the backslash is replaced too. Encoders that own their line
format double it (Go `slog` and go-logfmt inside quotes, Log4j's JSON mode, Spring Boot). Filters that only neutralise characters do not (Log4j's
`CRLF` mode, OWASP's logback converters, `tracing-subscriber`). The ambiguity is not a security hole. It does mean that a reader cannot tell what was
replaced. Doubling is also a precondition of ever escaping `"`: with only `"` escaped, an input `x\" y="z` still closes the value.

### F9. Store and shipper limits

*Established per vendor (their documentation or source); versions in section 7.*

| Where | Limit | What happens beyond it |
|---|---|---|
| Elasticsearch, dynamic mapping of a string | `.keyword` sub-field `ignore_above` 256 characters | full-text search only, no exact match |
| Elasticsearch `logs-*-*` data streams (`ecs@mappings`) | 1024 | not indexed, kept in `_source` |
| Elastic Common Schema keyword fields | 1024 | same |
| Elasticsearch `logsdb` index default | 8191 | same |
| Lucene term (a keyword with no `ignore_above`) | 32766 UTF-8 bytes | the document is rejected |
| Loki | line 256 KB (`max_line_size`), structured metadata 64 KB | the line is rejected unless truncation is turned on |
| Datadog | log 1 MB; non-message field 25 KiB for indexed logs | truncated |
| CloudWatch Logs | event 1,024 KB | over the service's maximum event size |
| Google Cloud Logging | entry 256 KiB, label value 64 KiB | label values truncated |
| Splunk | `TRUNCATE` 10000 bytes per line | the line is cut |
| Docker log copier | 16 KiB per line | split into pieces |
| containerd (CRI) | `max_container_log_line_size` 16384 bytes | split into several lines |
| OpenTelemetry SDK | `AttributeValueLengthLimit` infinite by default | truncated when set, counting each character as 1 |

The tight ones are the 256 sub-field and the 16 KiB line. At 2048 bytes for a worst-case value, a line holds about seven such fields beside its other
content; a value of 512 ASCII characters is 512 bytes.

### F10. What Discord lets a bot receive

*Established (Discord's documentation; JDA 6.7.0).*

Message content 2000; audit-log reason 512; embed description 4096 and field value 1024; channel topic 1024 (4096 in forum and media channels);
guild, channel and role names 100; usernames and nicknames 32. JDA's `Checks.notLonger` counts code points, as `TextCodecs.text` does.

So 512 holds a longest audit-log reason and every name whole, provided nothing in it is replaced. A longest reason that holds line breaks or
backslashes grows and loses its last few characters.

## 4. How comparable projects do it

| Project (version) | Treats | Writes | Backslash | `"` | Length limit and mark |
|---|---|---|---|---|---|
| Go `slog` TextHandler (go1.27.5) | anything not printable, spaces, `=`, `"` | quotes the value; `\n`, `\x1b`, `\u202e` | doubled when quoted | `\"` | none seen |
| go-logfmt (v0.6.1) | `<=` space, `=`, `"`, `U+007F` | quotes; `\n \r \t`, `\u00xx` | doubled when quoted | `\"` | none seen |
| structlog `LogfmtRenderer` (26.1.0) | space, `=`, `"`, LF only | quotes; `\n` | doubled when quoted | `\"` | none seen |
| Log4j `%enc{}{CRLF}` (2.26.1) | CR, LF | `\r`, `\n` | unchanged | unchanged | none |
| Log4j JsonTemplateLayout (2.26.1) | JSON escapes and ISO controls | JSON escapes | doubled | `\"` | 16384 `char`s, suffix `U+2026` |
| OWASP security-logging `CRLFConverter` (ed214c9) | CR, LF | `_` | unchanged | unchanged | none |
| its `NLFConverter` | CR, LF, NEL, VT, FF, LS, PS, BS | `\n`, `\r`, `\u0085`, `\b` and so on | unchanged | unchanged | none |
| `tracing-subscriber` (0.3.20 and later) | ESC, BEL, BS, FF, DEL, C1 | `\x1b`, `\u{9b}` | unchanged | unchanged | none seen |
| Spring Boot structured logging (4.2.1) | ISO controls, `"`, backslash | JSON escapes | doubled | `\"` | stack traces only |

Real signatures and details:

- Go: `func needsQuoting(s string) bool` in
  [text_handler.go](https://github.com/golang/go/blob/go1.27.5/src/log/slog/text_handler.go) quotes on `unicode.IsSpace(r) || !unicode.IsPrint(r)`,
  then `strconv.AppendQuote`. Go's "printable" excludes format characters, so it also escapes `U+200D` and breaks joined emoji (an inference).
- go-logfmt: `needsQuotedValueRune` in [encode.go](https://github.com/go-logfmt/logfmt/blob/v0.6.1/encode.go). `U+2028` and bidi characters pass.
- structlog: `LogfmtRenderer.__call__` in [processors.py](https://github.com/hynek/structlog/blob/26.1.0/src/structlog/processors.py) replaces `"` and
  `\n`; CR and ESC pass through.
- Log4j: `EncodingPatternConverter.EscapeFormat.CRLF`
  ([source](https://github.com/apache/logging-log4j2/blob/rel/2.26.1/log4j-core/src/main/java/org/apache/logging/log4j/core/pattern/EncodingPatternConverter.java)).
  `JsonWriter.writeString` cuts at `maxStringLength` `char`s without looking for a surrogate pair
  ([source](https://github.com/apache/logging-log4j2/blob/rel/2.26.1/log4j-layout-template-json/src/main/java/org/apache/logging/log4j/layout/template/json/util/JsonWriter.java)).
- OWASP: [`Utils.escapeNLFChars`](https://github.com/augustd/owasp-security-logging/blob/ed214c9b91c699e6b6165f28900d47cb92d97362/owasp-security-logging-common/src/main/java/org/owasp/security/logging/Utils.java);
  last commit on its default branch 2023-09-14.
- `tracing-subscriber`:
  [escape.rs](https://github.com/tokio-rs/tracing/blob/tracing-subscriber-0.3.24/tracing-subscriber/src/fmt/format/escape.rs). The advisory
  ([CVE-2025-58160](https://github.com/tokio-rs/tracing/security/advisories/GHSA-xwfj-jgwm-7wp5)) is about ANSI sequences; the module leaves CR and LF.
- Spring Boot: `JsonValueWriter.writeString`
  ([source](https://github.com/spring-projects/spring-boot/blob/v4.2.1/core/spring-boot/src/main/java/org/springframework/boot/json/JsonValueWriter.java)).

## 5. Pitfalls and regrets

- **`String.take(n)` splits a surrogate pair** (it counts UTF-16 units). Log4j's JSON layout cuts the same way.
- **Cutting before replacing does not bound the result.** 512 control characters become 3072 characters.
- **Cutting the replaced string afterwards can split an escape** and leave `\u00`. The cut must know where each replacement starts.
- **Treating only CR and LF** (Log4j `CRLF`, OWASP `CRLFConverter`) leaves ESC, `U+0085` and `U+2028`. `tracing-subscriber` went the other way and
  treated terminal controls without line breaks.
- **Relying on the JSON encoder** leaves C1 controls and `U+2028` raw, and does nothing for text layouts.
- **Escaping `"` without the backslash** can be walked around (F8).
- **Replacing every format character** (category Cf) breaks emoji, several scripts and right-to-left text.
- **A stateless "replace control characters" regex over the whole input** does unbounded work on a huge input; the loop below stops at the limit.

## 6. Recommendation for this repository

### The number and the mark

- Default limit **512** code points of the result, the mark included. A caller may give any other limit for one field; a limit below 2 counts as 2,
  so that emission never throws.
- Mark: `\` followed by `U+2026` (2 code points).

512 rather than 256: it holds a whole audit-log reason and a useful part of a remote error, and stays under the 1024 of `logs-*-*` data streams.
The price is that a value over 256 has no `.keyword` sub-field under plain dynamic mapping. 1024 would double the line budget spent per field and
reach the ECS ceiling. The Discord texts longer than 512 (messages, embed texts, channel topics) are content a bot has less reason to log whole,
and 1024 would not hold a full message either. *(Assessment.)*

A plain `U+2026` is the more conventional mark (Log4j) and reads better, but it cannot be told from a text that ends with one.

### The replaced characters

| Input | Becomes | Why |
|---|---|---|
| `U+005C` (backslash) | `\\` | keeps every other replacement recognisable |
| `U+000A` | `\n` | new line |
| `U+000D` | `\r` | new line, overwrites the line on a terminal |
| `U+0009` | `\t` | control character |
| other Cc: `U+0000` to `U+001F`, `U+007F` to `U+009F` | `\uxxxx` | terminal control; `U+000B`, `U+000C`, `U+0085` also break lines |
| `U+2028`, `U+2029` | `\u2028`, `\u2029` | line and paragraph separator |
| `U+202A` to `U+202E`, `U+2066` to `U+2069` | `\uxxxx` | reorder the rest of the line |
| unpaired surrogate `U+D800` to `U+DFFF` | `\udxxx` | not a character; backends disagree on it |

`xxxx` is four lower-case hex digits; every replaced value fits in four. Everything else stays, `"`, `'`, `=`, `U+200C`, `U+200D`, `U+200E`, `U+200F`,
`U+061C` and `U+FEFF` included.

The quote is left alone. Escaping it would cover only the `DOUBLE` form of the text layouts, would put `\"` into every structured store for ordinary
error texts such as `Unknown key "foo"`, and would contradict "punctuation stays". The documentation of the text field should say: on a text layout a
value holding `"` can look like further key-values after the genuine ones; a structured encoder keeps it one value. A cheap addition: emit
`event.name` first, as the [earlier findings](../../research/logging-events.md) recommend in section 6, and the text fields last, so every genuine pair
precedes the first place a forged one can appear.

### The order and the message

One pass over the input's code points: take each as either itself or its replacement, append it while it fits, and on the first one that does not,
go back to the last point that leaves room for the mark and append the mark. The limit therefore counts the text **after** replacing.

```kotlin
private const val CUT_MARK = "\\\u2026"

internal fun logText(text: String, limit: Int): String {
    val max = limit.coerceAtLeast(CUT_MARK.length)
    val result = StringBuilder()
    var index = 0
    var written = 0 // code points in result
    var keep = 0 // chars of result that leave room for the mark
    while (index < text.length) {
        val point = text.codePointAt(index)
        val escape = escapeOf(point)
        val width = escape?.length ?: 1
        if (width > max - written) return result.substring(0, keep) + CUT_MARK
        if (escape == null) result.appendCodePoint(point) else result.append(escape)
        written += width
        if (written <= max - CUT_MARK.length) keep = result.length
        index += Character.charCount(point)
    }
    return result.toString()
}
```

`escapeOf` is a `when` over the table: the four short forms, then
`Character.isISOControl(point) || point in 0x2028..0x202E || point in 0x2066..0x2069 || point in 0xD800..0xDFFF` to `\uxxxx`, else `null`.
(`0x2028..0x202E` is exactly the two separators and the five embeddings and overrides.) Name the ranges as constants for detekt.

**Message:** run the same replacement on it, with no limit. For an ordinary constant message it changes nothing and costs one scan per enabled record.
It makes the one-line guarantee hold when a caller interpolates outside text by mistake. The cost: a message written over several lines, or holding a
backslash, appears escaped.

**Cause:** state in the KDoc that a cause's message and stack trace are printed by the backend as they are (F4). Wrapping the throwable to change its
message would lose its type for the backend; that is a separate decision.

### Worked examples

`U+XXXX` in a cell stands for that one character; everything else, backslashes included, is literal. Spaces inside a code span are part of the text;
where a cell lists several parts, they are concatenated with nothing between them. "Default" is 512. All rows were checked with a script that follows
the algorithm above; they were not run as Kotlin.

| # | Limit | Input | Output |
|---|---|---|---|
| 1 | default | `hello world` | `hello world` |
| 2 | default | empty text | empty text |
| 3 | default | `a` U+000A `b` | `a\nb` |
| 4 | default | `a` U+000D U+000A `b` | `a\r\nb` |
| 5 | default | `a` U+0009 `b` | `a\tb` |
| 6 | default | `C:\temp` | `C:\\temp` |
| 7 | default | `a\nb` (four characters) | `a\\nb` |
| 8 | default | `say "hi"` | `say "hi"` |
| 9 | default | `x" event.name="config.loaded` | `x" event.name="config.loaded` |
| 10 | default | U+001B `[31mred` | `\u001b[31mred` |
| 11 | default | `a` U+0000 `b` U+007F `c` | `a\u0000b\u007fc` |
| 12 | default | `a` U+000B `b` U+000C `c` U+0085 `d` | `a\u000bb\u000cc\u0085d` |
| 13 | default | `a` U+2028 `b` U+2029 `c` | `a\u2028b\u2029c` |
| 14 | default | `abc` U+202E `def` | `abc\u202edef` |
| 15 | default | U+2066 `a` U+2069 | `\u2066a\u2069` |
| 16 | default | U+1F469 U+200D U+1F4BB | unchanged |
| 17 | default | U+05E9 U+05DC U+05D5 U+05DD U+200F `!` | unchanged |
| 18 | default | `a` U+D800 `b` | `a\ud800b` |
| 19 | default | U+DE00 U+D83D (reversed pair) | `\ude00\ud83d` |
| 20 | 5 | `abcde` | `abcde` |
| 21 | 5 | `abcdef` | `abc\` U+2026 |
| 22 | 5 | `abcd` U+000A | `abc\` U+2026 |
| 23 | 5 | `ab` U+000A `c` | `ab\nc` |
| 24 | 5 | `ab` U+000A `cd` | `ab\` U+2026 |
| 25 | 4 | U+1F600 four times | unchanged |
| 26 | 4 | U+1F600 five times | U+1F600 U+1F600 `\` U+2026 |
| 27 | 6 | U+001B | `\u001b` |
| 28 | 6 | `x` U+001B | `x\` U+2026 |
| 29 | 0 | `ab` | `ab` |
| 30 | 0 | `abc` | `\` U+2026 |
| 31 | default | `a` 512 times | unchanged |
| 32 | default | `a` 513 times | `a` 510 times, then `\` U+2026 |

Row 24 shows that a replacement is never split: the result may be shorter than the limit.

## 7. Load-bearing claims

All read 2026-12-23.

1. **logback's fixed layout prints a value raw between quotes** (v_1.6.7).
   `sb.append(DOUBLE_QUOTE_CHAR); sb.append(String.valueOf(kvp.value)); sb.append(DOUBLE_QUOTE_CHAR);`
   <https://github.com/qos-ch/logback/blob/v_1.6.7/logback-classic/src/main/java/ch/qos/logback/classic/layout/TTLLLayout.java>
2. **`%kvp` quotes are optional** (v_1.6.7).
   `if (NONE_OPTION_STR.equalsIgnoreCase(optStr)) return ValueQuoteSpecification.NONE;`
   <https://github.com/qos-ch/logback/blob/v_1.6.7/logback-classic/src/main/java/ch/qos/logback/classic/pattern/KeyValuePairConverter.java>
3. **logback's JSON escaping stops at U+001F, `"`, `/` and backslash** (v_1.6.7; the same method in v_1.6.10).
   `if (c < 32) return ESCAPE_CODES[c]; if (c == 0x22) return "\\\""; if (c == 0x2F) return "\\/"; if (c == 0x5C) return "\\\\"; return null;`
   <https://github.com/qos-ch/logback/blob/v_1.6.7/logback-core/src/main/java/ch/qos/logback/core/encoder/JsonEscapeUtil.java>
4. **Lone surrogates were lost and are escaped later** (v_1.6.10; `\uXXXX` is `&#92;uXXXX` in the source comment).
   "a lone surrogate [...] is written as a `\uXXXX` escape. Encoding it as UTF-8 would otherwise replace it with '?'."
   <https://github.com/qos-ch/logback/blob/v_1.6.10/logback-core/src/main/java/ch/qos/logback/core/encoder/JsonEscapeUtil.java>
5. **logstash-logback-encoder writes the value through Jackson** (9.0). `generator.writePOJOProperty(key, keyValuePair.value);`
   <https://github.com/logfellow/logstash-logback-encoder/blob/logstash-logback-encoder-9.0/src/main/java/net/logstash/logback/composite/loggingevent/KeyValuePairsJsonProvider.java>
6. **Jackson's default escape table** (jackson-core 3.0.1). `int[] table = new int[128];` with `for (int i = 0; i < 32; ++i)`, `table['"'] = '"';`
   and `table['\\'] = '\\';`
   <https://github.com/FasterXML/jackson-core/blob/jackson-core-3.0.1/src/main/java/tools/jackson/core/io/CharTypes.java>
7. **An exception's message is printed as it is** (v_1.6.7). `buf.append(classname).append(": ").append(message);`
   <https://github.com/qos-ch/logback/blob/v_1.6.7/logback-classic/src/main/java/ch/qos/logback/classic/spi/ThrowableProxyUtil.java>
8. **OWASP on sanitising and encoding** (cheat sheet at c751ee57, 2026-12-02). "Perform sanitization on all event data to prevent log injection
   attacks e.g. carriage return (CR), line feed (LF) and delimiter characters (and optionally to remove sensitive data)" and "Encode data correctly
   for the output (logged) format".
   <https://github.com/OWASP/CheatSheetSeries/blob/c751ee57df41585fea2a43b732e30f32e52c6f98/cheatsheets/Logging_Cheat_Sheet.md>
9. **OWASP on size** (same commit). "Limit the size of the user input value used to create the log message."
   <https://github.com/OWASP/CheatSheetSeries/blob/c751ee57df41585fea2a43b732e30f32e52c6f98/cheatsheets/Logging_Cheat_Sheet.md>
10. **CWE-117** (page updated 2026-12-16). "The product constructs a log message from external input, but it does not neutralize or incorrectly
    neutralizes special elements when the message is written to a log file." <https://cwe.mitre.org/data/definitions/117.html>
11. **Mandatory line breaks** (LineBreak.txt 18.0.0). The classes are `LF` for 000A, `CR` for 000D, `NL` for 0085, and `BK` for 000B..000C, 2028 and
    2029; UAX #14 lists their effect as
    "Cause a line break (after)".
    <https://www.unicode.org/Public/18.0.0/ucd/LineBreak.txt>
12. **Cc is exactly U+0000..001F and U+007F..009F** (UnicodeData.txt 18.0.0). One line of the range:
    `009B;<control>;Cc;0;BN;;;;;N;CONTROL SEQUENCE INTRODUCER;;;;`. The file gives category `Cc` to these 65 code points and no other. <https://www.unicode.org/Public/18.0.0/ucd/UnicodeData.txt>
13. **Bidi control reach** (UAX #9). "The effects of all of these formatting characters are limited to the current paragraph; thus, they are
    terminated by a paragraph separator." <https://www.unicode.org/reports/tr9/>
14. **The nine dangerous bidi code points** (Rust advisory, 2021-11-01). "the following codepoints are not present in your repository and your
    dependencies: U+202A, U+202B, U+202C, U+202D, U+202E, U+2066, U+2067, U+2068, U+2069." <https://blog.rust-lang.org/2021/11/01/cve-2021-42574/>
15. **Elasticsearch defaults** (current documentation; latest release v9.6.0). Dynamic mapping for string fields: "`text` field with a sub-`keyword`
    field with an `ignore_above` of `256`"; "Values longer than 256 characters are only available for full text search". `logsdb` default: `8191`.
    <https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/keyword>
16. **`logs-*-*` data streams map strings to keyword up to 1024** (v9.6.0). The template `logs@template.json` composes `ecs@mappings`, whose
    `all_strings_to_keywords` holds `"ignore_above": 1024`.
    <https://github.com/elastic/elasticsearch/blob/v9.6.0/x-pack/plugin/core/template-resources/src/main/resources/ecs%40mappings.json>
17. **Docker's line buffer** (docker-v29.10.2). `defaultBufSize = 16 * 1024`
    <https://github.com/moby/moby/blob/docker-v29.10.2/daemon/logger/copier.go>
18. **containerd splits long lines** (main). "max_container_log_line_size is the maximum log line size in bytes for a container. Log line longer than
    the limit will be split into multiple lines." <https://github.com/containerd/containerd/blob/main/docs/cri/config.md>
19. **Splunk's line cut** (10.0 reference, read through a summarising fetch). "The default maximum line length, in bytes." Default `10000`.
    <https://help.splunk.com/en/splunk-enterprise/administer/admin-manual/10.0/configuration-file-reference/10.0.0-configuration-file-reference/props.conf>
20. **Discord's audit-log reason** (current documentation). "The `X-Audit-Log-Reason` header supports 1-512 URL-encoded UTF-8 characters."
    <https://docs.discord.com/developers/resources/audit-log>
21. **JDA counts code points** (v6.7.0). `Helpers.codePointLength(input) <= length`
    <https://github.com/discord-jda/JDA/blob/v6.7.0/src/main/java/net/dv8tion/jda/internal/utils/Checks.java>

## 8. Gaps

- **Nothing was compiled or run as Kotlin**, and no backend was run. F2's forged line and the worked examples come from reading the code and from a
  script that mirrors the algorithm. A component test that captures a record through `TTLLLayout` would confirm F2.
- **Loki, Datadog, CloudWatch, Google Cloud Logging** figures in F9 are from their current pages or `main`-branch configuration reference and carry no
  version. What CloudWatch does with an oversized event was not established.
- **OpenSearch** limits were not read; its dynamic mapping is assumed close to Elasticsearch's, unverified.
- **How `ignore_above` counts** (UTF-16 units or code points) differs between code paths in Elasticsearch 9.6.0. At 512 code points it does not
  matter for the 1024 ceiling (at most 1024 UTF-16 units); for the 256 one it would only matter for text outside the Basic Multilingual Plane.
- **Length limits of Go, go-logfmt, structlog and `tracing-subscriber`:** none was seen in the files read; their whole APIs were not searched.
- **Right-to-left letters** reorder neighbouring punctuation on a bidi-aware viewer whatever is replaced. Only rendering-side isolation closes that.
- **Invisible characters** (zero-width and tag characters) can hide content from a person reading a log. Not treated here, to keep emoji and scripts
  intact; a concern only where logs are read by tools that act on hidden text.
- **The detekt configuration** of this repository was not checked against the sketch.
