# Logging events

The named events BotTools logs. A record carries the event's name under the key `event.name`, a constant message and the
event's fields as slf4j key-values; the [README](../README.md#logging) says how to print them. Events and fields are
Experimental: they may change incompatibly in a feature release until they graduate.

## Events

| Event | Level | Logged | Fields |
|---|---|---|---|
| `config.loaded` | INFO | once per read of the configuration, with problems or without | `config.prefix`, `config.from_environment`, `config.from_secret_file`, `config.from_file`, `config.from_default`, `config.problems` |
| `config.unknown_key` | WARN | once per name under the prefix that no declared key accounts for, before `config.loaded` | `config.unknown_name`, `config.nearest_name` |

## Fields

| Field | Holds |
|---|---|
| `config.prefix` | the prefix of the read |
| `config.from_environment` | the keys whose value came from an environment variable; left out when there is none |
| `config.from_secret_file` | the keys whose value came from the file a `_FILE` variable names; left out when there is none |
| `config.from_file` | the keys whose value came from the properties file; left out when there is none |
| `config.from_default` | the keys that have their default; left out when there is none |
| `config.problems` | how many problems the read returned; `0` when it succeeded |
| `config.unknown_name` | the name as it was found: an environment variable, or a name in the properties file |
| `config.nearest_name` | the declared name within two edits of it or, for a secret in the properties file, the variable to set; left out when there is neither |
