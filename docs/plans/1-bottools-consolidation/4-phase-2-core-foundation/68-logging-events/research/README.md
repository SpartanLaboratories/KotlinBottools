# Logging events: research

This file holds the questions this unit's plan rests on that need evidence from outside this repository, and the earlier
findings that already answer the others. Each new question is answered by its own findings file in this folder. The
verification of the claims those findings rest on, and the summary of what they establish, follow below.

**What is already established and not asked again.** The following findings are current: the versions they name are the
ones this build pins or will pin (Kotlin 2.5.0-RC at language and API version 2.5, kotlin-logging 8.0.7, slf4j-api 2.0.19,
logback 1.6.7, the binary-compatibility validator 0.18.2), and nothing newer contradicts them. They are cited instead of
researched again.

| What the plan needs | Answered by |
|---|---|
| An event reaches the backend through kotlin-logging's event builder: a payload becomes one slf4j key-value per entry, in the map's order, and the builder's block runs only when the level is on | [`../../research/logging-events.md`](../../research/logging-events.md) F1 |
| A logger is named from the lambda it is created with, cut at the first `Kt$` or `$` | [`../../research/logging-events.md`](../../research/logging-events.md) F2 |
| The event's name travels as the key-value `event.name`; which layouts print it, and how the JSON encoders write key-values | [`../../research/logging-events.md`](../../research/logging-events.md) F3, F4 |
| A module's list of events is one object that extends a catalogue class | [`../../research/logging-events.md`](../../research/logging-events.md) F5 |
| Tests capture records with logback's `ListAppender`, with logback on the test compile classpath only | [`../../research/logging-events.md`](../../research/logging-events.md) F6; [`logging-backend-check.md`](../../../3-phase-1-build-skeleton/research/logging-backend-check.md) |
| Only `String`, `Long`, `Int`, `Boolean` and `Double` values are emitted, never `null`; an id is written as text | [`../../research/logging-events.md`](../../research/logging-events.md) F7 |
| A block with a receiver fills a builder, and a required value is a parameter, not a property set in the block | [`idiomatic-kotlin-api-shape.md`](../../../research/idiomatic-kotlin-api-shape.md) F1, C9, C16 |
| The build's ABI dump leaves out a declaration that carries a non-public marker, by the annotations in its class file | [`documentation-abi-and-publishing-gates.md`](../../../3-phase-1-build-skeleton/research/documentation-abi-and-publishing-gates.md) |

---

## The questions

### 1. What should the keys of an event's fields be called, so that a record can be searched by them in any log store?

Every event's record carries its name under `event.name` and a few typed fields: the ids of a guild, a user, a channel, a
role or a message, a plugin's or a job's name, counts, flags, durations and texts. Each id has a default key, which a call
can replace, and every other key is given by the call. A record reaches people and tools by several routes: logback's text
layouts, logback's own `JsonEncoder`, which nests key-values, and logstash-logback-encoder, which writes them as top-level
fields beside the record's own (`message`, `level`, `logger_name` and the rest); and behind those, stores such as
Elasticsearch, OpenSearch, Grafana Loki, Datadog, Amazon CloudWatch and Google Cloud Logging, or an OpenTelemetry collector.
Some of them read a dot in a key as nesting, so two keys can exclude each other: a store that holds `message` as a text
cannot also hold `message.id` below it.

- **Options worth comparing.**
  - For the ids: the plain form `guild.id`, `user.id`, `channel.id`, `role.id`, `message.id`, `plugin.id`, `job.id`; the
    Discord ids under a common prefix (`discord.guild.id`, `discord.message.id`); underscores in place of the dot
    (`guild_id`, `message_id`); or the plain form with another key only where the plain one collides.
  - For a duration in whole milliseconds: the unit as a suffix of the last segment (`elapsed_ms`), as a segment of its own
    (`elapsed.ms`), or spelled out (`elapsed_millis`, `elapsed_milliseconds`); the suffix added by the library, or written
    by the caller.
- **Requirements an answer must meet.**
  - A key is lower-case segments joined by dots, each segment starting with a letter and holding letters, digits and
    single underscores between them, at most 64 characters in all.
  - No default key equals, lies under, or lies above a field that an encoder or a store uses for the record itself, where
    the two together make a field unsearchable or a record refused. The answer names each such field and says what each
    store does when the two meet.
  - No default key contradicts the meaning a published convention gives the same key (Elastic Common Schema,
    OpenTelemetry's semantic conventions).
  - The key of a duration shows its unit.
  - The keys read naturally in a line of text.
  - What a key given by the caller must avoid is stated in a form the API's documentation can carry.
- **Evidence that would settle it.** The Elasticsearch and OpenSearch documentation on dots in field names, on object and
  text mappings of one path, and on turning the expansion off; the Elastic Common Schema definitions of `message`,
  `user.id`, `event.duration` and any field one of the ids would meet; OpenTelemetry's rules on attribute names, namespaces
  and units; the default field names of logstash-logback-encoder at its current version, and what other encoders do with a
  dotted key; the reserved names of Loki, Datadog, CloudWatch and Google Cloud Logging; how libraries for Discord bots that
  log structured fields name these ids; how widely used projects name a duration in milliseconds.
- **Findings file:** [`field-keys.md`](field-keys.md).

### 2. How is a text from outside made safe to log, and how long may it be?

A text field can carry a value written outside the program: a reason a member typed, an error from a remote server, a
configuration name an operator mistyped. logback's text layouts print a key-value's text as it stands: a line break in it
starts a new line in the log, where the rest of the text can pass for another record, and a `"` closes the quotes the layout
sets round the value. Stores and log shippers cut, split or refuse values and lines beyond their limits. An event is never
refused, so a longer text is cut, and a character that cannot stand is replaced. The limit has a default, which a call can
change for one field, and counts Unicode code points, as this library's text codec does. The event's message is constant
text written by the caller.

- **Options worth comparing.**
  - The default limit: 256, 512, 1024 or 2048 code points.
  - The mark of a cut: an ellipsis, a word such as `[truncated]`, or a mark that says how much is missing; counted inside the
    limit or added to it.
  - The characters replaced: line breaks alone; every control character; those and the Unicode line and paragraph
    separators; those and the bidirectional formatting characters; the double quote and the backslash as well.
  - The replacement: a backslash escape (`\n`, `\r`, `\t`, `\u001b`), a space, the Unicode replacement character, or the
    Unicode control pictures.
  - The place: in the library, for every backend alike, or left to the backend's encoder.
- **Requirements an answer must meet.**
  - No text can start a new line in a text log, or send a control sequence to a terminal that shows it.
  - The answer says whether a text can still pass for another key-value on its own line, what closing that costs, and
    whether established guidance asks for it.
  - What was replaced can be recognised, and ordinary text of any script, emoji, spaces and punctuation stay as they are.
  - The result is bounded whatever the input is, a cut never splits a surrogate pair or an escape, and the order of the two
    steps (replacing and cutting) is settled.
  - The result stays readable where a JSON encoder escapes it once more.
  - At the default limit a value stays searchable in the common stores, and a record with several such fields stays within
    the line limits of the common shippers.
  - The treatment is a pure function with no new dependency.
- **Evidence that would settle it.** OWASP's Logging Cheat Sheet and CWE-117; what logback 1.6.7's `%kvp`, its default
  layout and its `JsonEncoder` do with such characters; Log4j 2's `%encode` and OWASP's converter for logback; how Go's
  `log/slog` text handler, structlog, logfmt writers and Rust's `tracing-subscriber` (with its advisory on ANSI escapes)
  treat them; Unicode's list of the characters that break a line or reorder text; the limits of Elasticsearch
  (`ignore_above`, dynamic mapping, Lucene's term length), Loki, Datadog, CloudWatch, Google Cloud Logging and Splunk, the
  line limits of Docker's and containerd's log drivers, and OpenTelemetry's attribute length limit; the lengths Discord
  allows for the texts a bot is likely to log.
- **Findings file:** [`text-values.md`](text-values.md).

---

## Verification results

The load-bearing claims of both findings files are re-read at their sources once the findings are written.

---

## Summary

Written once the claims are verified.
