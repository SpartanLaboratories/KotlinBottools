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

Every load-bearing claim of [`field-keys.md`](field-keys.md#7-load-bearing-claims) and
[`text-values.md`](text-values.md#7-load-bearing-claims) was read again at its source, at the version it names. All
forty-one hold. None fails and none is unclear.

| Claims of `field-keys.md` | What they establish | Result |
|---|---|---|
| 1–4 | Spring Boot 4.2.1's ECS format writes `message` as a string and then nests the key-values by their dots into the same JSON object, so a key `message.id` asks for a second member named `message`; the JSON writer throws, and the appender writes no record | hold |
| 5–7 | Elasticsearch 9.6.0 and OpenSearch 3.10.1 refuse a document that holds a value at `message` and another at `message.id`; `ignore_malformed` does not help | hold |
| 8 | logstash-logback-encoder 9.0 writes the record's text as `message` and each key-value under its own key beside it | holds |
| 9–11 | OpenTelemetry 1.46.0 registers `message.id` as a deprecated integer; it and ECS 9.6.0 give `user.id` one meaning, "Unique identifier of the user" | hold |
| 12, 13 | ECS's `event.duration` and Datadog's `duration` are in nanoseconds | hold |
| 14, 15 | Datadog reads `msg`, `log`, `level`, `status`, `severity`, `date`, `host` and others as the record's own, and asks for keys shorter than 50 characters | hold |
| 16, 17 | Loki 3.7.11 turns the dot in a name into an underscore; the version of the translator it pins is the one quoted | hold |
| 18 | Google Cloud Logging takes `message` as the record's text and keeps the other fields | holds |
| 19 | OpenTelemetry keeps the underscore for where a dot makes no sense or changes the meaning | holds |
| 20 | Spring Boot's GELF format drops a key named `id` | holds |

| Claims of `text-values.md` | What they establish | Result |
|---|---|---|
| 1, 2, 7 | logback 1.6.7's text layouts print a value between quotes as it stands, double quotes by default, and an exception's message as it stands | hold |
| 3–6 | The JSON encoders escape the characters below U+0020, the double quote and the backslash, and nothing else that matters here; logback loses an unpaired surrogate up to 1.6.7 and escapes it from 1.6.8 on | hold |
| 8–10 | OWASP and CWE-117 ask for neutralised line breaks and delimiters, an encoding that suits the output, and a bounded size | hold |
| 11–14 | Which characters break a line, which 65 are control characters, how far a bidirectional control reaches, and the nine that reorder text most | hold |
| 15, 16 | Elasticsearch indexes a string for exact matching up to 256 characters under plain dynamic mapping, and up to 1024 in its `logs-*-*` data streams | hold |
| 17–19 | Docker and containerd split a line at 16 KiB, Splunk cuts it at 10,000 bytes, each by default | hold |
| 20, 21 | A Discord audit-log reason holds up to 512 characters; JDA counts code points | hold |

**Conditions the sources add.**

- Spring Boot loses the record at its defaults. With `logging.structured.json.context.prefix` set, the keys move under the
  prefix and no longer meet `message`. The record is missing from the appender that uses the format only, and the
  application's call does not fail. The format writes `error` only with an exception, `service` only where a name is set,
  and `tags` only with markers.
- Elasticsearch's columnar index modes flatten dotted names whatever the mapping says. They are not the default of its
  `logs-*-*` templates.
- OpenSearch's quoted wording belongs to an index that already maps `message`. In a new index another check refuses the
  first document.
- Just above claim 19's sentence, OpenTelemetry advises against `{object}_{property}` where the object could have other
  properties. A message could.
- logback prints an exception's own `toString()` where that differs from its class and message, as raw as the message.
- The 1024 applies to the strings no earlier template of those data streams catches. A `*.name` key, `event.name` included,
  is caught by one that sets no limit.
- Discord's page does not say whether the 512 are counted before or after encoding. The Rust advisory of claim 14 is about
  source code, not logs.
- The pages of Datadog, Google Cloud, CWE and two Unicode annexes were read through a fetch that summarises; the quoted
  words came back as quoted.

**What was run**, with kotlin-logging 8.0.7, slf4j-api 2.0.19, logback 1.6.7 and Kotlin 2.5.0-RC:

- The treatment of a text described in the summary gives the listed output for 30 of the 32 worked examples of
  [`text-values.md`](text-values.md#worked-examples). The other two, 6 and 7, show a doubled backslash, which this
  treatment leaves as it is. Over 200,000 generated texts, most of them cut, the result never exceeded its limit, never held
  a character that is replaced, never ended inside a replacement or a surrogate pair, and did not change when treated again.
- A record written through logback's default layout, a `%kvp` pattern and its `JsonEncoder` shows what the source says. A
  value `x" event.name="config.loaded` reads as a further key-value on the two text forms, after the genuine one, and stays
  one string in JSON. A line break in an exception's message starts a new line. A key `message.id` beside the record's text
  does no harm on these three: the loss needs a format or a store that nests.
- The rule on keys described in the summary was compared with a model of nesting over 300,000 generated records. The two
  agreed on every one.

Spring Boot's formatter, Elasticsearch and OpenSearch were not run. What they do is read from their source and
documentation.

---

## Summary

### The keys

- **The ids** are `guild.id`, `user.id`, `channel.id`, `role.id`, `message_id`, `plugin.id` and `job.id`. No encoder or
  store examined uses one of them for the record itself, and the one with a published meaning, `user.id`, has it here too
  ([findings §6](field-keys.md#6-recommendation-for-this-repository)).
- **`message.id` cannot be a default key.** The common JSON formats write the record's text as `message`. Whatever reads a
  dot as nesting would have to hold a text and an object at that one place: Elasticsearch and OpenSearch refuse the whole
  document, and Spring Boot's ECS format writes no record at all. `message_id` meets none of this. It reads as easily, and
  it is what Loki stores for a dotted key anyway. Its price is that one key of seven has no dot, which its documentation
  explains in a sentence. The default can be replaced in a call, as every id's can.
- **A record can hold a key only where nothing else stands.** The same clash arises inside a record from other keys:
  `message.length`, `event` beside `event.name`, `user` beside `user.id`. One rule covers them all: a key is wrong when it
  equals another key of the record, or when one of the two is the start of the other up to a dot, with the record's own
  `message` and `event.name` counted as taken. That is exactly the condition under which a nesting store can hold the
  record. The emitter applies it beside its other checks on a key: the field that comes second is left out, the event is
  still logged, and a warning reports it.
- **What the rule cannot see belongs in the documentation**: first segments that one format or another uses for the record
  (`log`, `error`, `process`, `service`, `tags`, `ecs`), bare names that Datadog reads as the record's own (`msg`, `level`,
  `status`, `date`, `host`), two keys that differ only by `.` and `_`, one key with two types in two events, and a key
  longer than 50 characters. The findings give the wording. `error.kind` beside a logged exception is the likeliest of
  these to lose a record; `failure.kind` is safe.
- **A duration** is a whole number of milliseconds under a key that ends in `_ms`. The library adds the suffix to the name
  the call gives, so `duration("elapsed", took)` writes `elapsed_ms`, and leaves a name that already ends in it as it is.
  The grammar and the limit of 64 characters apply to the finished key. A bare `duration` would read as nanoseconds in
  Datadog.

### The texts

One pure function treats every text field and, without a limit, the event's message
([findings §6](text-values.md#6-recommendation-for-this-repository)).

- **Replaced:** a line feed, a carriage return and a tab become `\n`, `\r` and `\t`. Every other control character, the
  line and paragraph separators U+2028 and U+2029, the nine bidirectional embeddings, overrides and isolates (U+202A to
  U+202E, U+2066 to U+2069) and an unpaired surrogate become `\u` and four lower-case hexadecimal digits. With that no text
  starts a new line, sends a control sequence to a terminal, or overrides the direction of the rest of its line.
- **Kept:** everything else, the backslash and the double quote included, so a path, an emoji and a text of any script stay
  as they were written.
- **The limit** is 512 code points by default, counted on the finished text. It holds a whole audit-log reason and every
  Discord name, keeps a value searchable in Elasticsearch's log data streams, and leaves room for several such fields in a
  16 KiB line.
- **The cut** ends the text with a backslash and an ellipsis (`\…`), which count toward the limit. A limit below 2 counts
  as 2, the length of that mark, so no limit can make an event fail.
- **The order** is one pass over the code points: each is taken as itself or as its replacement, whole or not at all, until
  the next does not fit. Work stops there, whatever the length of the text.
- **Outside its reach:** an exception given as the cause is printed by the backend as it is, its message included. The
  documentation says so, and so does it say that on a text layout a `"` in a value can make the rest look like further
  key-values. The genuine `event.name` is always the first pair of the record, and a JSON encoder keeps such a value one string.

### Where the sources disagree

- **The backslash.** The findings recommend doubling it, so that a typed `\n` and a replaced line break can be told apart.
  Practice is split along a line that decides it. What doubles it owns its line format, such as Go's `slog` or a JSON
  encoder, and the reader's parser undoes the doubling. What only neutralises characters in front of an encoder leaves it
  alone, as Log4j's `CRLF` mode and OWASP's logback converters do. This function is of the second kind: nothing downstream
  would undo a doubled backslash, and every Windows path would stay changed in the store for good. The ambiguity it leaves
  has no effect on safety, so the backslash stays as it is.
- **The underscore in `message_id`.** OpenTelemetry's advice points to a dotted name under a prefix of one's own instead,
  `discord.message.id`, and two bots that export to it prefix every Discord id that way. The prefix is the better choice
  where these records share an index with another application whose `user.id` means its own users. Without that, it
  lengthens every line and gives up the published meaning of `user.id`.
- **How long a value stays searchable.** Elasticsearch's plain dynamic mapping stops exact matching at 256 characters, its
  log data streams at 1024. 512 is over the first: a longer value is still found by full-text search there.

### What does not fit

- **`msg.id`**, since Datadog reads `msg` as the record's text; **`messaging.message.id`**, a name of OpenTelemetry's
  messaging spans; **underscores in every id**, which only the message needs.
- **`elapsed.ms`**, which makes `elapsed` a place that can hold no value of its own; a duration with **no unit in its key**.
- **A limit of 256**, which cuts the longest audit-log reason in half; **1024 or 2048**, which spend the line's room on a few fields.
- **Cutting before replacing**, which bounds nothing, since one character can become six; **cutting the replaced text
  afterwards**, or with `String.take`, which can split a replacement or a surrogate pair.
- **Leaving it to the backend.** The text layouts escape nothing, and the JSON encoders leave some control characters and
  separators as they are.
- **Escaping the double quote**, which covers one of the three forms logback's layouts can take and puts a backslash before
  every quote in every store; **replacing every format character**, which breaks emoji and several scripts.
- **Moving the text fields behind the others**, so that genuine pairs come before any imitation. `event.name` is first
  already, and the fields would no longer appear in the order the call gives them.
