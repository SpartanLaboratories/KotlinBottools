# The keys of a logging event's fields

## 1. Question

What should the keys of an event's fields be called, so that a record can be searched by them in any log store?

An answer must meet these requirements:

- a key is lower-case segments joined by dots, each `[a-z][a-z0-9]*(_[a-z0-9]+)*`, at most 64 characters in all;
- no default key equals, lies under or lies above a field that an encoder or a store uses for the record itself, where the two together make a field
  unsearchable or a record refused;
- no default key contradicts the meaning Elastic Common Schema (ECS) or OpenTelemetry (OTel) gives the same key;
- the key of a duration shows its unit;
- keys read naturally in a line of text;
- what a caller's own key must avoid can be stated in the API's documentation.

Read on 2026-12-23. Versions: logstash-logback-encoder 9.0, Spring Boot 4.2.1, Elasticsearch 9.6.0, OpenSearch 3.10.1, ECS 9.6.0,
OTel semantic conventions 1.46.0, Loki 3.7.11. Vendor web pages show no version.

## 2. Bottom line

- **`message.id` cannot be a default key.** Spring Boot's ECS log format throws and writes no record. Elasticsearch and OpenSearch refuse the
  document under their default mapping. OTel also registers `message.id` already, as a deprecated integer of remote procedure calls.
- **Use `guild.id`, `user.id`, `channel.id`, `role.id`, `message_id`, `plugin.id` and `job.id`.** The other six meet no encoder's or store's field,
  and `user.id` has the same meaning in ECS and OTel. The runner-up for the message is `discord.message.id`.
- **A duration is `<key>_ms`, and the library adds the suffix.** `duration("elapsed", took)` writes `elapsed_ms`. A bare `duration` means
  nanoseconds in Datadog, and so does ECS's `event.duration`.
- **A caller's key can lose a record too, not only a field.** `error.kind` beside a logged exception makes Spring Boot's ECS format throw. The
  documentation needs a short list of first segments to avoid.
- **A dot is not preserved everywhere.** Loki stores `guild.id` as `guild_id`, so no two keys may differ only by `.` and `_`.

## 3. Findings

### F1. A scalar `message` and a `message.id` cannot share an Elasticsearch or OpenSearch object

*Established: vendor documentation and source.*

- Elasticsearch expands dots into objects, and "A document holding a value for both `metrics.time.max` and `metrics.time` gets rejected"
  ([subobjects](https://github.com/elastic/elasticsearch/blob/v9.6.0/docs/reference/elasticsearch/mapping-reference/subobjects.md), 9.6.0).
  The same rule applies to `message` and `message.id`. The type of `message` (`text`, `keyword`, `match_only_text`) does not change it.
- The document is refused, not the field dropped. `ignore_malformed` does not help: it cannot ignore a JSON object sent to a field of another type
  ([ignore_malformed](https://github.com/elastic/elasticsearch/blob/v9.6.0/docs/reference/elasticsearch/mapping-reference/ignore-malformed.md)).
  Elasticsearch's built-in `logs-*-*` template sets `ignore_malformed: true` and leaves `subobjects` at its default
  ([logs@settings](https://github.com/elastic/elasticsearch/blob/v9.6.0/x-pack/plugin/core/template-resources/src/main/resources/logs@settings.json),
  [logs@mappings](https://github.com/elastic/elasticsearch/blob/v9.6.0/x-pack/plugin/core/template-resources/src/main/resources/logs@mappings.json)).
- On new `logs-*-*` data streams from 9.2 a refused document goes to the failure store, so the write succeeds but the record is not in the log index
  ([failure store](https://www.elastic.co/docs/manage-data/data-store/data-streams/failure-store), summarising fetch).
- `subobjects: false` keeps `message` and `message.id` side by side. An operator has to set it when the index is made; it cannot be changed on an
  existing mapping. A `flattened` field does not help: it accepts only an object, so the string `message` would be refused
  ([`FlattenedFieldParser.parse`](https://github.com/elastic/elasticsearch/blob/v9.6.0/server/src/main/java/org/elasticsearch/index/mapper/flattened/FlattenedFieldParser.java)).
- Elasticsearch's OTel log indices keep attributes under `attributes` as a `passthrough` object, apart from the body
  ([logs-otel@mappings](https://github.com/elastic/elasticsearch/blob/v9.6.0/x-pack/plugin/otel-data/src/main/resources/component-templates/logs-otel@mappings.yaml)).
  Inference: the conflict does not arise on that route.
- OpenSearch refuses the same pair: "Existing mapping for [{}] must be of type object but found [{}]"
  ([`DocumentParser`](https://github.com/opensearch-project/OpenSearch/blob/3.10.1/server/src/main/java/org/opensearch/index/mapper/DocumentParser.java)).
  `disable_objects: true` (present in 3.5.0 and later source) stores dotted names flat and cannot be changed after the index is made
  ([disable_objects](https://github.com/opensearch-project/documentation-website/blob/main/_mappings/mapping-parameters/disable-objects.md)).

### F2. Spring Boot's ECS format loses the whole record

*Established from source; one open upstream issue reports the same failure for another pair of sources. Not run. Spring Boot 4.2.1; the same calls
are in 3.5.0.*

- [`ElasticCommonSchemaStructuredLogFormatter`](https://github.com/spring-projects/spring-boot/blob/v4.2.1/core/spring-boot/src/main/java/org/springframework/boot/logging/logback/ElasticCommonSchemaStructuredLogFormatter.java)
  writes `message` as a string, then adds MDC entries and slf4j key-values **nested by their dots**
  ([`ContextPairs.Pairs.nested`](https://github.com/spring-projects/spring-boot/blob/v4.2.1/core/spring-boot/src/main/java/org/springframework/boot/logging/structured/ContextPairs.java)).
- A key `message.id` therefore makes a second member named `message`, and the JSON writer asserts "The name 'message' has already been written".
  [Issue 45217](https://github.com/spring-projects/spring-boot/issues/45217), still open, says such an exception prevents the message from being
  logged at all.
- The same formatter writes `log`, `process`, `service`, `message`, `error` (when there is an exception), `tags` and `ecs`. A key under any of them
  fails in the same way. Two keys where one starts the other (`poll` and `poll.id`) fail too: "Duplicate nested pairs added under '…'".
- Spring Boot's `logstash` format writes pairs flat and has no such conflict.

### F3. What each encoder and store does with the other keys

*Established for the encoders (source). Store behaviour is from each vendor's documentation; none was run.*

| Encoder or store | Its own names | `message.id` | The six other keys |
|---|---|---|---|
| logback `%kvp` text | none | printed as written | printed as written |
| logback `JsonEncoder` | pairs sit under `kvpList` | no conflict | no conflict |
| logstash-logback-encoder 9.0 | `@timestamp`, `@version`, `message`, `logger_name`, `thread_name`, `level`, `level_value`, `stack_trace`, `tags` | written flat beside `message`; the store decides (F1) | no conflict |
| Spring Boot ECS format | `@timestamp`, `log`, `process`, `service`, `message`, `error`, `tags`, `ecs` | record lost (F2) | no conflict |
| [Spring Boot GELF format](https://github.com/spring-projects/spring-boot/blob/v4.2.1/core/spring-boot/src/main/java/org/springframework/boot/logging/logback/GraylogExtendedLogFormatStructuredLogFormatter.java) | adds `_` to each key; drops `id` with a warning | no conflict | no conflict |
| Elasticsearch, OpenSearch | the encoder's names | document refused (F1) | no conflict |
| Loki | stream labels | stored `message_id` | stored with `_`; `job_id` is distinct from a `job` label |
| Datadog | `host`, `source`, `status`, `service`, `trace_id`, `message` and remapped aliases | not documented (Gaps) | no reserved name |
| CloudWatch Logs Insights | `@…` system fields | no reserved name | no reserved name |
| Google Cloud Logging | `severity`, `message`, `time`, `timestamp`, `httpRequest`, `logging.googleapis.com/…` | stays in `jsonPayload` | stays in `jsonPayload` |

`user`, `event`, `job`, `role`, `channel`, `plugin` and `guild`: no encoder above writes a string field of any of these names. ECS defines `user` and
`event` as objects and has no `guild`, `channel`, `role`, `job` or `plugin` field set
([ecs_flat.yml](https://github.com/elastic/ecs/blob/v9.6.0/generated/ecs/ecs_flat.yml)).

Searching differs per store:

- **Loki** normalises every structured-metadata name, by any ingestion route, so dots become underscores
  ([distributor](https://github.com/grafana/loki/blob/v3.7.11/pkg/distributor/distributor.go),
  [`LabelNamer.Build`](https://github.com/prometheus/otlptranslator/blob/v1.0.0/label_namer.go)). Its `json` parser does the same to nested and
  dotted names. A query says `guild_id`.
- **Google Cloud Logging** needs a dotted name quoted: `jsonPayload."guild.id"`
  ([query language](https://docs.cloud.google.com/logging/docs/view/logging-query-language)).
- **CloudWatch Logs Insights** reads nested JSON with dot notation. A name with characters other than letters, digits, `@` and `.` is put in
  backticks ([special characters](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-Guidelines.html)).
- **Datadog** asks that each attribute key be shorter than 50 characters
  ([log collection](https://docs.datadoghq.com/logs/log_collection/)). The grammar here allows 64.

### F4. Published meanings

*Established: ECS and OTel definition files.*

- **`user.id`** agrees in both: a string, "Unique identifier of the user."
  ([ECS](https://github.com/elastic/ecs/blob/v9.6.0/schemas/user.yml),
  [OTel](https://github.com/open-telemetry/semantic-conventions/blob/v1.46.0/model/user/registry.yaml)). A Discord user id fits. ECS names a second
  user in the same event `user.target.id`.
- **`message.id`** is registered by OTel as `type: int`, deprecated and obsoleted, in the RPC registry
  ([registry-deprecated](https://github.com/open-telemetry/semantic-conventions/blob/v1.46.0/model/rpc/deprecated/registry-deprecated.yaml)).
  A Discord snowflake written as text contradicts the type. ECS's `message` is a leaf (`match_only_text`), so ECS allows nothing below it.
- **`messaging.message.id`** is OTel's string id for a message of a messaging system, at stability Development
  ([messaging registry](https://github.com/open-telemetry/semantic-conventions/blob/v1.46.0/model/messaging/registry.yaml)). It belongs to the
  messaging spans' conventions.
- **`message_id`**, `guild.id`, `channel.id`, `role.id`, `plugin.id` and `job.id` have no definition as top-level fields in either.
- **`event.duration`** is ECS's field in nanoseconds. A key `elapsed_ms` does not meet it.

### F5. OTel's naming rules

*Established: the specification's own text, [naming.md](https://github.com/open-telemetry/semantic-conventions/blob/v1.46.0/docs/general/naming.md),
1.46.0.*

- **A name that is also a namespace.** OTel's policy package checks that "an attribute name is not used as a namespace for other attributes", and
  that keys do not collide once `.` becomes `_`
  ([naming_conventions](https://github.com/open-telemetry/opentelemetry-weaver-packages/blob/2e7e817c916170854a6ff3239bc2aa60b70b5dc2/policies/check/naming_conventions/README.md),
  stability Development).
- **Underscores** separate the words of one component. `{object}_{property}` is advised against "if this object could have other properties";
  an underscore is for where a dot "does not make sense". `message_id` is that case, since `message` is taken.
- **Own names.** An application is advised to prefix its own attributes with its name, and not to build new names under an existing OTel namespace.
  `user.id` is not a new name; it is the registered attribute with its own meaning.
- **Units.** The metric rule is not to put a unit in a name when metadata carries it. A log key-value carries no unit metadata, so the name must.

### F6. How a duration in milliseconds is named

*Common practice.*

- `_ms` or `Ms`: AWS Lambda's telemetry writes `durationMs`
  ([schema](https://docs.aws.amazon.com/lambda/latest/dg/telemetry-schema-reference.html)); Honeycomb's span field is `duration_ms`
  ([dataset fields](https://docs.honeycomb.io/send-data/standardize/honeycomb-dataset-fields)).
- `_millis`: Elasticsearch's slow log writes `elasticsearch.slowlog.took_millis`
  ([`SearchSlowLog`](https://github.com/elastic/elasticsearch/blob/v9.6.0/server/src/main/java/org/elasticsearch/index/SearchSlowLog.java)).
- Approximate GitHub code-search counts for the word together with `log`: `duration_ms` 3.2 million, `durationMs` 2.8 million, `elapsed_ms`
  0.9 million, `duration_millis` 60 thousand, `duration_milliseconds` 28 thousand. They show the order of magnitude only.
- No unit in the name: Go's `slog` JSON handler writes a `Duration` as a bare count of nanoseconds
  ([`json_handler.go`](https://github.com/golang/go/blob/go1.25.0/src/log/slog/json_handler.go)). A reader has to know the library to read it.
- A library adding the unit itself: Micrometer's Prometheus naming appends `_seconds` to a timer's name unless it already ends so
  ([`PrometheusNamingConvention`](https://github.com/micrometer-metrics/micrometer/blob/v1.18.1/implementations/micrometer-registry-prometheus/src/main/java/io/micrometer/prometheusmetrics/PrometheusNamingConvention.java)).

`_ms` suits the grammar, which has no capitals. `elapsed.ms` would make `elapsed` a namespace, against F5's first rule.

## 4. How comparable projects do it

*Common practice, from a small sample.*

| Project | Keys | Note |
|---|---|---|
| twilight 0.18.0 (Rust) | `guild_id`, `channel_id`, `message_id` as `tracing` fields | e.g. `tracing::trace!(%guild_id, "removing guild from map")` in [`twilight-standby`](https://github.com/twilight-rs/twilight/tree/twilight-0.18.0/twilight-standby/src) |
| serenity 0.12.5 (Rust) | mostly none: ids are written into the message text | [`shard_manager.rs`](https://github.com/serenity-rs/serenity/blob/v0.12.5/src/gateway/bridge/shard_manager.rs) |
| JDA 6.8.0 (Java) | MDC `jda.shard`, `jda.shard.id`, `jda.shard.total` | [`JDAImpl`](https://github.com/discord-jda/JDA/blob/v6.8.0/src/main/java/net/dv8tion/jda/internal/JDAImpl.java); prefixed with the library's name |
| seedcord (TypeScript) | `discord.user.id`, `discord.guild.id` | [`names.ts`](https://github.com/seedcord/seedcord/blob/00b0cf2dd2e075eeca5933254a9ca01483561c6f/plugins/otel/src/plugin/names.ts) |
| BallsDex (Python bot) | `discord.user.id`, `discord.guild.id`, `discord.channel.id` | [`bot.py`](https://github.com/Ballsdex-Team/BallsDex-DiscordBot/blob/822c649736f9164d5dd5bebc9a4d7a4e6f254c60/ballsdex/core/bot.py) |
| Kord 0.18.1 (Kotlin) | no structured fields in the REST request handler read; text lines | [`KtorRequestHandler`](https://github.com/kordlib/kord/blob/0.18.1/rest/src/commonMain/kotlin/request/KtorRequestHandler.kt) |

No Discord library read here has a convention for structured id fields that others follow. Rust libraries use `snake_case` field names; bots that
export to OTel prefix `discord.`.

## 5. Pitfalls and regrets

- **One key above another on one record.** JDA's `jda.shard` and `jda.shard.id` are such a pair. Inference from F1 and F2, not run: with JDA's MDC
  entries on a record, Spring Boot's ECS format throws, and an Elasticsearch index with default mapping refuses the flat form.
- **One key above another across records.** A shared index fixes a field as a value or as an object at first sight; later records of the other shape
  are refused (F1).
- **One key, two types.** A count written as a number by one event and as text by another conflicts in a shared index in the same way.
- **`error.kind`, `log.…`, `process.…`, `service.…`.** They look like ECS names and fail under Spring Boot's ECS format (F2).
- **`status`, `level`, `severity`.** Datadog takes any of these as the record's severity. `status = "failed"` changes what the record is filed as
  ([preprocessing](https://docs.datadoghq.com/logs/log_configuration/pipelines/#preprocessing)). `msg` and `log` are taken as the message, and
  `date`, `timestamp`, `host`, `hostname` and `service` are taken as the record's own too.
- **OTel's logback appender** turns slf4j key-values into attributes only when `captureKeyValuePairAttributes` is set
  ([`OpenTelemetryAppender`](https://github.com/open-telemetry/opentelemetry-java-instrumentation/blob/v2.34.0/instrumentation/logback/logback-appender-1.0/library/src/main/java/io/opentelemetry/instrumentation/logback/appender/v1_0/OpenTelemetryAppender.java)).
  Without it the ids are not searchable on that route.
- **journald.** `MESSAGE_ID` is a journal field with another meaning
  ([systemd.journal-fields](https://github.com/systemd/systemd/blob/v258/man/systemd.journal-fields.xml)). An appender that upper-cases keys into
  journal fields would meet it. No such appender was checked.

## 6. Recommendation for this repository

### Default keys

| Field | Key |
|---|---|
| guild | `guild.id` |
| user | `user.id` |
| channel | `channel.id` |
| role | `role.id` |
| message | **`message_id`** |
| plugin | `plugin.id` |
| job | `job.id` |

**Why `message_id`.** It meets no encoder's or store's field, has no published meaning to contradict, reads as naturally as the others, and is what
Loki stores for `message.id` anyway. Its cost is that one key of seven breaks the dot pattern, so the KDoc says why in one line.

**Runner-up: `discord.message.id`.** It keeps the dots and follows OTel's advice to prefix own names, but sits oddly beside six unprefixed keys.
Prefixing all the Discord ids (`discord.guild.id` and so on) is the consistent form of it, as the OTel-exporting bots do. It is the better choice if
these records are expected to share an index with another application's users. It gives up `user.id`'s ECS and OTel meaning and lengthens every line.

**Rejected.** `message.id` (F1, F2, F4). `msg.id`: Datadog reads `msg` as the message. `messaging.message.id`: long, unstable, and it claims a
convention for messaging spans. Underscores for every id: nothing but the message needs it.

### Durations

The caller gives the base name and the library adds `_ms`:

```kotlin
duration("elapsed", took)        // elapsed_ms = took.inWholeMilliseconds, a Long
duration("retry.after", delay)   // retry.after_ms
```

- A key that already ends in `_ms` is left as it is, so no record shows `_ms_ms`.
- The grammar and the 64-character limit apply to the finished key.
- `inWholeMilliseconds` drops the fraction; the KDoc says so.

### Keys the library names itself

Check them against the list below in a deterministic test. In particular write `failure.kind` where `error.kind` would otherwise appear.

### Wording for the API documentation

> Name a key for what it holds, under a first segment of your own: `poll.votes`, `poll.option.id`.
>
> - Do not start a key with `message`, `log`, `error`, `process`, `service`, `event`, `tags` or `ecs`. Log formats use these for the record itself,
>   and a record that carries both can be refused or lost.
> - Do not name a key `msg`, `level`, `severity`, `status`, `time`, `timestamp`, `date`, `host`, `hostname`, `source`, `trace_id`, `span_id`,
>   `logger_name`, `thread_name`, `level_value`, `stack_trace`, `id` or `duration`. A log format or store reads these as its own.
> - Do not let one key be the start of another, as `poll` is of `poll.id`.
> - Do not tell two keys apart only by `.` and `_`. Some stores keep both as `_`.
> - Give a key one type and one meaning in every event.
> - Leave the unit of a duration to `duration`, which adds `_ms`. Put any other unit in the key, as in `export.size_bytes`.
> - Keep a key under 50 characters.

This is guidance for the KDoc. Refusing a caller's key at run time is a separate matter, since an event is not meant to fail.

A second id of one kind on a record needs its own key. For a second user, `user.target.id` is ECS's name.

## 7. Load-bearing claims

1. **Spring Boot's ECS format writes `message`, then the key-values nested.** Quote: `members.add("message", ILoggingEvent::getFormattedMessage);`
   followed by `members.add().usingPairs(contextPairs.nested((pairs) -> {` with `pairs.add(ILoggingEvent::getKeyValuePairs, keyValuePairExtractor);`.
   [Source](https://github.com/spring-projects/spring-boot/blob/v4.2.1/core/spring-boot/src/main/java/org/springframework/boot/logging/logback/ElasticCommonSchemaStructuredLogFormatter.java);
   It also writes `log`, `process`, `error` and `ecs` itself, for example `members.add("log").usingMembers` and
   `throwableMembers.add("error")`. v4.2.1.
2. **Nesting splits a key at its dots.** Quote: `Object current = destination.computeIfAbsent(part.toString(), (key) -> new LinkedHashMap<>());` and
   `"Duplicate nested pairs added under '%s'"`.
   [Source](https://github.com/spring-projects/spring-boot/blob/v4.2.1/core/spring-boot/src/main/java/org/springframework/boot/logging/structured/ContextPairs.java);
   v4.2.1.
3. **A member name written twice throws.** Quote: `"The name '" + processedName + "' has already been written"`.
   [Source](https://github.com/spring-projects/spring-boot/blob/v4.2.1/core/spring-boot/src/main/java/org/springframework/boot/json/JsonValueWriter.java);
   v4.2.1.
4. **The record is then not logged.** Quote: "currently an MDC name that has already been used will throw an IllegalStateException _and_ prevent that
   message from being logged at all." [Issue 45217](https://github.com/spring-projects/spring-boot/issues/45217); open on 2026-12-23.
5. **Elasticsearch refuses a value and an object at one path.** Quote: "A document holding a value for both `metrics.time.max` and `metrics.time`
   gets rejected given that `time` would need to be a leaf field to hold a value as well as an object to hold the `max` sub-field."
   [Source](https://github.com/elastic/elasticsearch/blob/v9.6.0/docs/reference/elasticsearch/mapping-reference/subobjects.md); 9.6.0.
6. **`ignore_malformed` does not rescue it.** Quote: "You also can't use `ignore_malformed` to ignore JSON objects submitted to fields of the
   wrong data type." The page's apostrophe is typographic.
   [Source](https://github.com/elastic/elasticsearch/blob/v9.6.0/docs/reference/elasticsearch/mapping-reference/ignore-malformed.md); 9.6.0.
7. **OpenSearch refuses it.** Quote: `"Could not dynamically add mapping for field [{}].
   Existing mapping for [{}] must be of type object but found [{}]."` (one string in the source).
   [Source](https://github.com/opensearch-project/OpenSearch/blob/3.10.1/server/src/main/java/org/opensearch/index/mapper/DocumentParser.java); 3.10.1.
8. **logstash-logback-encoder's message field is `message`, and pairs keep their keys.** Quotes:
   `public static final String FIELD_MESSAGE = "message";` and `generator.writePOJOProperty(key, keyValuePair.value);`.
   [MessageJsonProvider](https://github.com/logfellow/logstash-logback-encoder/blob/logstash-logback-encoder-9.0/src/main/java/net/logstash/logback/composite/loggingevent/MessageJsonProvider.java),
   [KeyValuePairsJsonProvider](https://github.com/logfellow/logstash-logback-encoder/blob/logstash-logback-encoder-9.0/src/main/java/net/logstash/logback/composite/loggingevent/KeyValuePairsJsonProvider.java);
   9.0.
9. **OTel registers `message.id` as a deprecated integer.** Quote: `- id: message.id` / `type: int` /
   `brief: "Deprecated, no replacement at this time."`
   [Source](https://github.com/open-telemetry/semantic-conventions/blob/v1.46.0/model/rpc/deprecated/registry-deprecated.yaml); 1.46.0.
10. **ECS `user.id`.** Quote: "Unique identifier of the user." (type `keyword`).
    [Source](https://github.com/elastic/ecs/blob/v9.6.0/schemas/user.yml); 9.6.0.
11. **OTel `user.id`.** Quote: `- id: user.id` / `type: string` / "Unique identifier of the user."
    [Source](https://github.com/open-telemetry/semantic-conventions/blob/v1.46.0/model/user/registry.yaml); 1.46.0.
12. **ECS `event.duration` is nanoseconds.** Quote: "Duration of the event in nanoseconds."
    [Source](https://github.com/elastic/ecs/blob/v9.6.0/schemas/event.yml); 9.6.0.
13. **Datadog's `duration` is nanoseconds.** Quote: "A duration of any kind in **nanoseconds**: HTTP response time, database query time, latency, and
    so on." [Standard attributes](https://docs.datadoghq.com/standard-attributes.md?product=log+management); read 2026-12-23.
14. **Datadog takes several names as the record's own.** Quote: "if a JSON formatted log file includes one of the following attributes, Datadog
    interprets its value as the log's official message", listing `message`, `msg`, `log`; the status list is `status`, `severity`, `level`,
    `syslog.severity`. The date list includes `timestamp` and `date`, the host list `host` and `hostname`, the service list `service`. The
    [reserved attributes](https://docs.datadoghq.com/logs/log_configuration/attributes_naming_convention/#reserved-attributes) also hold `source`
    and `trace_id`. [Preprocessing](https://docs.datadoghq.com/logs/log_configuration/pipelines/#preprocessing); read 2026-12-23.
15. **Datadog's key length.** Quote: "Each of those attribute's keys should be less than 50 characters, nested in less than 20 successive levels"
    [Log collection](https://docs.datadoghq.com/logs/log_collection/); read 2026-12-23.
16. **Loki normalises structured-metadata names.** Quote: `labelNamer := otlptranslator.LabelNamer{}` and `normalized, err = labelNamer.Build(lbl.Name)`.
    [Source](https://github.com/grafana/loki/blob/v3.7.11/pkg/distributor/distributor.go); 3.7.11.
17. **That normaliser turns a dot into an underscore.** Quote: `namer.Build("http.method")     // "http_method"`.
    [Source](https://github.com/prometheus/otlptranslator/blob/v1.0.0/label_namer.go); v1.0.0, the version Loki 3.7.11 pins.
18. **Google Cloud Logging takes `message` and keeps the rest.** Quotes: "message: Sets the main log message displayed in the Logs Explorer." and
    "Any remaining fields in the JSON record stay in the LogEntry.jsonPayload field."
    [Structured logging](https://docs.cloud.google.com/logging/docs/structured-logging); read 2026-12-23.
19. **OTel on underscores.** Quote: "Use underscore only when using dot (namespacing) does not make sense or changes the semantic meaning of the name."
    [naming.md](https://github.com/open-telemetry/semantic-conventions/blob/v1.46.0/docs/general/naming.md); 1.46.0.
20. **GELF drops `id`.** Quote: `ADDITIONAL_FIELD_ILLEGAL_KEYS = Set.of("id", "_id");`
    [Source](https://github.com/spring-projects/spring-boot/blob/v4.2.1/core/spring-boot/src/main/java/org/springframework/boot/logging/logback/GraylogExtendedLogFormatStructuredLogFormatter.java);
    v4.2.1.

## 8. Gaps

- **Nothing was run.** No encoder was executed and no store was sent a record. F2 and the exact Elasticsearch error for `message.id` are read from
  source. A test that encodes one event with Spring Boot's ECS formatter would confirm F2.
- **Datadog and dotted keys.** The pages read do not say whether an attribute literally named `message.id` is treated as nested under `message`.
  A search result saying Datadog reads dots as nesting was not checked at its source.
- **CloudWatch and underscores.** The page's wording puts any character but letters, digits, `@` and `.` in backticks, which covers `_`. Whether a
  query fails without them was not tested. It also does not say what happens to a literal dotted name beside a string of its first segment.
- **OpenSearch with `index.mapping.ignore_malformed`.** Its documentation says a `keyword` field may skip an object rather than refuse the document.
  Whether that reaches this dotted-name path was not established. The documentation was read from the default branch at `bf10d6a9`.
- **Not read:** discord.js, discordgo, Splunk, Graylog's handling of dots, Elastic's `ecs-logging-java` logback encoder.
- **Sample size:** the Discord naming picture rests on a handful of projects and code search, not a survey.
