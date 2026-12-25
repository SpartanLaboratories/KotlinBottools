/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 72,
  "slug": "72-configuration",
  "folder": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/72-configuration",
  "kind": "issue",
  "title": "Configuration",
  "issueTitle": "Phase 2 · 9 — Configuration reader, Secret and BotConfig",
  "function": "The earlier bot reads its token from a `key.txt` file and checks nothing before it logs in. This run adds the `com.spartanlabs.bottools.config` package to `bottools-core`. `BotConfig.load` reads a bot's start-up configuration from the environment and an optional properties file, under a prefix the application chooses, and returns every problem in one `Result`. `Secret` holds the token and never prints it. The reader beneath is public and Experimental, so an application reads its own keys in the same pass. A mistyped key is logged as a warning, through the first two events of core's own catalogue. The bot runtime (#7) starts from `BotConfig`. Unit 9 of #4, the last of the phase, with the version kept at `1.0.0-SNAPSHOT`.",
  "status": "planned",
  "sized": "2026-12-25T16:39:04Z",
  "parent": {
    "issue": 4,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": null,
  "baseline": {
    "ref": "main",
    "sha": "29de98e2d7ac7ab9bfe9e753ead0417dcbd087ef",
    "date": "2026-12-25"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "bot-runtime",
      "name": "Bot runtime",
      "slot": 2,
      "top": "Bot runtime",
      "status": "planned",
      "board": null
    },
    {
      "slug": "logging-events",
      "name": "Logging events",
      "slot": 12,
      "top": "Logging events",
      "status": "built",
      "board": "docs/dashboards/logging-events/index.html"
    }
  ],
  "wip": {
    "step": "halted",
    "since": "2026-12-25T17:06:14Z",
    "updated": "2026-12-25T17:06:14Z",
    "detail": "Planning waits on three answers before research and the plan.",
    "steps": [
      "sizing",
      "interview",
      "research",
      "plan",
      "branch",
      "implementation",
      "qa",
      "remediation",
      "document",
      "landing",
      "merge",
      "landed"
    ],
    "current": [],
    "questions": [],
    "research": null,
    "interview": [
      {
        "text": "May a secret key carry a default, so that an application can declare a secret that may be absent?",
        "options": [
          "Yes, with the application's own type (recommended)",
          "Yes, and the library also ships the type",
          "No, a secret is always required"
        ],
        "answer": null,
        "asked": "2026-12-25T17:06:14Z"
      },
      {
        "text": "Which durations do the four timeouts accept?",
        "options": [
          "One wide range for all four, 1 ms to 1 day (recommended)",
          "A tight range for each",
          "Any finite duration above zero"
        ],
        "answer": null,
        "asked": "2026-12-25T17:06:14Z"
      },
      {
        "text": "Does this change add a dated note to the phase design's section 7.9, recording what the unit settles beyond its text?",
        "options": [
          "Yes, with this change (recommended)",
          "No"
        ],
        "answer": null,
        "asked": "2026-12-25T17:06:14Z"
      }
    ],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [],
    "event": {
      "name": "halted",
      "at": "2026-12-25T17:06:14Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-25T16:39:04Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-25T16:39:04Z",
          "ended": "2026-12-25T17:06:14Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-25T16:39:04Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "May a secret key carry a default, so that an application can declare a secret that may be absent?",
              "options": [
                "Yes, with the application's own type (recommended)",
                "Yes, and the library also ships the type",
                "No, a secret is always required"
              ],
              "answer": null,
              "asked": "2026-12-25T17:06:14Z"
            },
            {
              "text": "Which durations do the four timeouts accept?",
              "options": [
                "One wide range for all four, 1 ms to 1 day (recommended)",
                "A tight range for each",
                "Any finite duration above zero"
              ],
              "answer": null,
              "asked": "2026-12-25T17:06:14Z"
            },
            {
              "text": "Does this change add a dated note to the phase design's section 7.9, recording what the unit settles beyond its text?",
              "options": [
                "Yes, with this change (recommended)",
                "No"
              ],
              "answer": null,
              "asked": "2026-12-25T17:06:14Z"
            }
          ],
          "held": true
        }
      ]
    },
    "next": null,
    "qa": [],
    "qaMax": 3,
    "waitingOn": "three answers about what the configuration unit settles",
    "resume": "interview",
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null,
    "waits": [
      {
        "step": "interview",
        "since": "2026-12-25T17:06:14Z",
        "ended": null,
        "by": "halted"
      }
    ]
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified, in #4's run",
      "date": "2026-12-06",
      "ref": "../research/README.md",
      "note": "written on this board at sized from #4's research summary, its findings on the configuration reader and architecture §2.1, with this unit's row in §13.1, and from the code at the baseline, which holds the parsers of #67 and the logging events of #68"
    },
    {
      "column": "considered",
      "label": "Architecture signed off, in #4's run",
      "date": "2026-12-06",
      "ref": "../architecture.md",
      "note": "the options #4's architecture weighed for this unit: §7.9 and §7.10, with its changes to the parent design (§11.1) and its alternatives (§12), and the findings behind them; this unit's own plan adds to them at plan acceptance"
    }
  ],
  "trail": [
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (three answers about what the configuration unit settles)"
    }
  ],
  "rows": [
    {
      "id": "secret",
      "group": "Code",
      "name": "`Secret`, the value that never prints itself",
      "system": "bot-runtime",
      "where": "`bottools-core`: `com.spartanlabs.bottools.config`",
      "gap": {
        "kind": "missing",
        "summary": "No type marks a value as secret. A token is a plain `String`, so a template, an exception's text or a log field can carry it, and nothing in the code stops that.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:75` — the earlier bot hands the token on as a plain text",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventFields.kt:217` — an event's text field takes any string and cannot tell a secret",
          "`../architecture.md:1220` — a secret that reaches a log or a message is a risk of the whole phase"
        ],
        "source": "../research/configuration-reader.md F11",
        "link": "../research/configuration-reader.md#f11-secret-prior-art"
      },
      "options": [
        {
          "id": "final-class-expose",
          "name": "A final class over a `String`, with a constant `toString` and its value read only through `expose()`",
          "verdict": "accepted",
          "why": "The one way to the value is a named call that a review can search for. Equality goes through `MessageDigest.isEqual` and `hashCode` is constant, so no part of the value reaches a log or a hash table.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        },
        {
          "id": "char-array",
          "name": "A `CharArray` that can be wiped",
          "verdict": "declined",
          "why": "JDA takes the token as a `String` and the environment hands out `String`s, so the array would be a second copy beside one that cannot be wiped.",
          "source": "../research/configuration-reader.md F11",
          "link": "../research/configuration-reader.md#f11-secret-prior-art"
        },
        {
          "id": "data-class-secret",
          "name": "A `data class` with a masked `toString`",
          "verdict": "declined",
          "why": "Its generated `component1`, `copy` and `hashCode`, and its public property, all give the value away.",
          "source": "../research/configuration-reader.md F11",
          "link": "../research/configuration-reader.md#f11-secret-prior-art"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "config-failure",
      "group": "Code",
      "name": "`ConfigFailure` and `ConfigProblem`, every problem at once",
      "system": "bot-runtime",
      "where": "`bottools-core`: `com.spartanlabs.bottools.config`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing reports what is wrong with a bot's configuration. The earlier bot prints the error of a missing key file and goes on to build JDA with no token. A reader that stops at its first problem would make an operator fix one line per start.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:69` — a key file that cannot be read is printed, and start-up goes on",
          "`../architecture.md:68` — `BotConfig.load` returns every configuration problem in one `Result`, the phase's second acceptance criterion",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/BotToolsException.kt:23` — the base each expected failure extends, with no kind for configuration"
        ],
        "source": "../research/configuration-reader.md F3",
        "link": "../research/configuration-reader.md#f3-accumulation-in-comparable-libraries-is-a-list-of-problems-assembled-by-a-first-pass-that-never-throws-on-the-first"
      },
      "options": [
        {
          "id": "one-failure-with-every-problem",
          "name": "One `ConfigFailure` holding every `ConfigProblem`, in schema order and then check order",
          "verdict": "accepted",
          "why": "An operator sees the application's problems and the library's in one list. Each problem names its key and variables as text, so no Experimental type reaches the signature of `load`.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        },
        {
          "id": "first-problem-only",
          "name": "A failure for the first problem found",
          "verdict": "declined",
          "why": "Each start would show one mistake, and the acceptance criterion asks for all of them.",
          "source": "../research/configuration-reader.md F3",
          "link": "../research/configuration-reader.md#f3-accumulation-in-comparable-libraries-is-a-list-of-problems-assembled-by-a-first-pass-that-never-throws-on-the-first"
        },
        {
          "id": "echo-the-value",
          "name": "The rejected value repeated in the problem",
          "verdict": "declined",
          "why": "A secret's text could reach a message. A parser says what was expected and never repeats its input.",
          "source": "../research/configuration-reader.md §5",
          "link": "../research/configuration-reader.md#5-pitfalls--regrets"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "declared-keys",
      "group": "Code",
      "name": "The reader: declared keys, one pass",
      "system": "bot-runtime",
      "where": "`bottools-core`: `com.spartanlabs.bottools.config`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing declares which keys a bot reads. Without the declared set, no code can tell a mistyped key from a real one, find two keys that share one variable, or know which values are secret. An application also has no way to add its own keys to the library's.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:66` — the earlier bot takes three values by their line number in the file",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextParser.kt:31` — a parser reads a text into a typed value, and no key holds one",
          "`../architecture.md:41` — a public reader gives one list of problems for an application's keys and the library's"
        ],
        "source": "../research/configuration-reader.md F1",
        "link": "../research/configuration-reader.md#f1-declared-names-are-the-unit-that-mature-configuration-libraries-validate-a-name-lookup-api-alone-is-what-they-leave-behind"
      },
      "options": [
        {
          "id": "declared-keys-one-pass",
          "name": "Typed `ConfigKey`s gathered in a `ConfigSchema` and read in one pass, with checks across keys",
          "verdict": "accepted",
          "why": "The declared set is known before any value is read, which is what finds unknown keys, collisions and secrets. The reader stays Experimental until an application has built against it.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        },
        {
          "id": "reading-session",
          "name": "A reading session, where each read may depend on the last",
          "verdict": "declined",
          "why": "A session cannot know the declared set before it reads, so it finds neither unknown keys nor collisions. A check that names the keys it needs covers dependent rules.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "binding",
          "name": "Binding onto a constructor",
          "verdict": "declined",
          "why": "It needs reflection or a compiler plugin, and the library ships neither.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "own-parser-set",
          "name": "A set of parsers for configuration alone",
          "verdict": "declined",
          "why": "Configuration and settings would spell one value type in two ways. A key holds the `TextParser` that settings already use.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "optional-key",
          "name": "An optional kind of key, read as `T?`",
          "verdict": "declined",
          "why": "A key whose absence means something has a default that says so, such as `ShardTotal.Recommended`.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "names-and-sources",
      "group": "Code",
      "name": "Where a value comes from, and under which name",
      "system": "bot-runtime",
      "where": "`bottools-core`: `com.spartanlabs.bottools.config`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing in the library reads the environment, a properties file or a mounted secret file, and no rule says which one wins. No rule maps a key to the name an operator writes in each place.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:65` — `key.txt` in the working directory is the only source",
          "`../architecture.md:46` — the environment wins over the properties file, and the token is never read from the file",
          "`../research/configuration-reader.md:299` — how `Properties` changes a file's text: its encoding, trailing spaces and backslashes"
        ],
        "source": "../research/configuration-reader.md F4",
        "link": "../research/configuration-reader.md#f4-name-mapping-runs-from-the-declared-key-to-the-source-forms-never-the-other-way"
      },
      "options": [
        {
          "id": "forward-names-environment-first",
          "name": "One forward rule from a key to its names under a prefix; the environment first, then the file, then the default",
          "verdict": "accepted",
          "why": "An operator can work out each name from the key. A secret is read from its variable or its `_FILE` form only, and setting both is a problem that names both.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        },
        {
          "id": "relaxed-binding",
          "name": "Relaxed binding and camelCase keys",
          "verdict": "declined",
          "why": "Turning camelCase into words loses acronyms, and a second spelling doubles the names that can collide.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "reverse-mapping",
          "name": "A mapping from a variable's name back to its key",
          "verdict": "declined",
          "why": "A variable's name cannot be mapped back exactly, and a declared set never needs it.",
          "source": "../research/configuration-reader.md F4",
          "link": "../research/configuration-reader.md#f4-name-mapping-runs-from-the-declared-key-to-the-source-forms-never-the-other-way"
        },
        {
          "id": "file-form-wins",
          "name": "The `_FILE` form winning silently when both are set",
          "verdict": "declined",
          "why": "An operator needs to hear about an old plain value left beside a mounted secret.",
          "source": "../research/configuration-reader.md §6.8",
          "link": "../research/configuration-reader.md#68-considerations-trade-offs-between-options"
        },
        {
          "id": "blank-is-a-value",
          "name": "A blank value read as a value",
          "verdict": "declined",
          "why": "A variable that a deployment leaves empty would hide the file and the default. Blank means not set.",
          "source": "../research/configuration-reader.md §6.8",
          "link": "../research/configuration-reader.md#68-considerations-trade-offs-between-options"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "unknown-keys",
      "group": "Code",
      "name": "Unknown keys under the prefix",
      "system": "bot-runtime",
      "where": "`bottools-core`: `com.spartanlabs.bottools.config`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing would tell an operator of a mistyped key. A reader that looks up only the names it knows leaves the typo without a trace: the bot starts with the default, and the operator believes that the setting was taken.",
        "evidence": [
          "`../research/configuration-reader.md:141` — the configuration libraries compared here treat an unknown name in different ways",
          "`../architecture.md:818` — which names under the prefix count as unknown"
        ],
        "source": "../research/configuration-reader.md F5",
        "link": "../research/configuration-reader.md#f5-unknown-key-detection-works-under-a-prefix-and-the-comparable-libraries-default-to-different-severities"
      },
      "options": [
        {
          "id": "warn-never-return",
          "name": "One warning for each unknown name, with the nearest declared name as a hint and never a value",
          "verdict": "accepted",
          "why": "The operator learns of the typo and the bot still starts. A schema can reserve a namespace that another tool owns.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        },
        {
          "id": "unknown-is-a-problem",
          "name": "An unknown key returned as a problem",
          "verdict": "declined",
          "why": "A leftover or foreign variable would stop the bot. The phase logs unknown keys and does not return them.",
          "source": "../architecture.md §1.1",
          "link": "../architecture.md#11-what-the-unit-must-achieve"
        },
        {
          "id": "environment-exempt",
          "name": "The environment left out of the search",
          "verdict": "declined",
          "why": "A reader that owns its prefix can tell a stray variable from a foreign one, so it need not skip the source operators use most.",
          "source": "../research/configuration-reader.md F5",
          "link": "../research/configuration-reader.md#f5-unknown-key-detection-works-under-a-prefix-and-the-comparable-libraries-default-to-different-severities"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "bot-config",
      "group": "Code",
      "name": "`BotConfig`, its builder and `load`",
      "system": "bot-runtime",
      "where": "`bottools-core`: `com.spartanlabs.bottools.config`",
      "gap": {
        "kind": "missing",
        "summary": "The library has no type for what a bot needs at start-up. The bot runtime (#7) has nothing to take the token, the sharding, the timeouts or the switches from, and no place checks them before a login.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:75` — the earlier bot builds JDA with every intent and no configuration",
          "`../architecture.md:824` — the shape of `BotConfig` and its builder",
          "`../architecture.md:1200` — the bot runtime needs `BotConfig`"
        ],
        "source": "../architecture.md §7.9",
        "link": "../architecture.md#79-configuration"
      },
      "options": [
        {
          "id": "final-class-and-builder",
          "name": "A final class with a private constructor and a `Builder`; `build()` and `load` run the same rules",
          "signature": "BotConfig.load(prefix, environment, properties): Result<BotConfig>",
          "verdict": "accepted",
          "why": "Construction in code and loading share one validation, and a feature release adds a field without breaking a caller.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        },
        {
          "id": "data-class-config",
          "name": "A `data class`, or a constructor of defaults",
          "verdict": "declined",
          "why": "`copy` and `componentN` change with every field, and there would be two ways to build and one validation to keep in step.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "introduced-at",
          "name": "A constructor of defaults marked `@IntroducedAt`",
          "verdict": "declined",
          "why": "It leaves two paths to one validation, and what it writes into the ABI dump was never checked.",
          "source": "../research/configuration-reader.md §6.7",
          "link": "../research/configuration-reader.md#67-botconfig"
        },
        {
          "id": "fixed-prefix",
          "name": "A `load` that takes the environment and the file alone",
          "verdict": "declined",
          "why": "An application reads its keys under a prefix of its own, so the prefix is the first parameter.",
          "source": "../architecture.md §11.1",
          "link": "../architecture.md#111-the-parent-architecture"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "fields-and-rules",
      "group": "Code",
      "name": "The twelve fields, their keys and the start-up rules",
      "system": "bot-runtime",
      "where": "`bottools-core`: `com.spartanlabs.bottools.config`",
      "gap": {
        "kind": "missing",
        "summary": "No key, default or rule exists for the values a bot starts with. Operators will write these keys, so they are fixed for good at the first release. A shard range outside its total, or a timeout of `Infinity`, would be found only when the bot runs.",
        "evidence": [
          "`../consequences.md:49` — the twelve keys and the names they map to are fixed before any release",
          "`../architecture.md:852` — the start-up validations",
          "`../research/configuration-reader.md:188` — Kotlin's duration grammar accepts `Infinity`"
        ],
        "source": "../architecture.md §7.9",
        "link": "../architecture.md#79-configuration"
      },
      "options": [
        {
          "id": "sealed-values-and-names",
          "name": "Sealed values where an absence means something, finite positive durations, and privileged intents held as names",
          "verdict": "accepted",
          "why": "The runtime handles every case of `ShardTotal`, `ShardSelection` and `CommandRegistration`. The intent names are JDA's own, so no table maps them and no JDA type is in the signature.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        },
        {
          "id": "intent-enum",
          "name": "An enum of the privileged intents",
          "verdict": "declined",
          "why": "It is a second list to keep equal to JDA's.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "jda-intent-type",
          "name": "JDA's `GatewayIntent` in `BotConfig`",
          "verdict": "declined",
          "why": "It puts a JDA type in a signature that is free of JDA.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "core-events",
      "group": "Code",
      "name": "`CoreEvents`, with `config.loaded` and `config.unknown_key`",
      "system": "logging-events",
      "where": "`bottools-core`: `com.spartanlabs.bottools.logging`",
      "gap": {
        "kind": "missing",
        "summary": "Core logs no event of its own. The catalogue type and the emitter have landed, and no catalogue lists core's names. An operator cannot see which keys were read, or from where.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventCatalogue.kt:31` — the type a catalogue extends, with no catalogue in the module's main sources",
          "`README.md:57` — the library logs no event of its own yet",
          "`../architecture.md:900` — the first two names come with this unit"
        ],
        "source": "../architecture.md §7.10",
        "link": "../architecture.md#710-logging-events"
      },
      "options": [
        {
          "id": "two-names-now",
          "name": "A catalogue holding the two names this unit logs; `config.loaded` gives each key and its source, never a value",
          "verdict": "accepted",
          "why": "Each name arrives with the code that logs it, so its fields are settled beside that code.",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events"
        },
        {
          "id": "every-name-now",
          "name": "Every event name of the parent design, declared now",
          "verdict": "declined",
          "why": "The operator's table would list events that nothing logs. The runtime's names come with the runtime (#7).",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "configuration-tests",
      "group": "Tests",
      "name": "The configuration tests and the canary",
      "system": "bot-runtime",
      "where": "`bottools-core` tests",
      "gap": {
        "kind": "missing",
        "summary": "No test covers configuration, since none exists. Nothing shows that a secret stays out of every log record. The capture helper of the logging events is ready for that test.",
        "evidence": [
          "`bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/logging/CaptureEvents.kt:23` — the helper that returns every record a block logs",
          "`../architecture.md:917` — what the canary test asserts",
          "`../architecture.md:1182` — acceptance criterion 2 is met in this unit"
        ],
        "source": "../architecture.md §7.10",
        "link": "../architecture.md#710-logging-events"
      },
      "options": [
        {
          "id": "inputs-as-values-and-canary",
          "name": "The reader tested over plain maps, and a canary: a configuration with a sentinel secret, and no captured record that carries it",
          "verdict": "accepted",
          "why": "The environment, the file and the secret files are inputs, so a test needs none of them. The canary looks in every key, value, message and exception text.",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events"
        },
        {
          "id": "recording-provider",
          "name": "A second slf4j provider that records",
          "verdict": "declined",
          "why": "slf4j binds one provider, and its choice between two is in effect random.",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "events-table",
      "group": "Documents",
      "name": "The operator's table of events",
      "system": "logging-events",
      "where": "`docs/`",
      "gap": {
        "kind": "missing",
        "summary": "No document tells an operator which events the library logs, at which level and with which fields. A table kept by hand would drift from the code.",
        "evidence": [
          "`../architecture.md:912` — the operator's catalogue is a table in `docs/`, kept equal to the code",
          "`../68-logging-events/consequences.md:218` — the table and its drift test were left to this unit"
        ],
        "source": "../architecture.md §7.10",
        "link": "../architecture.md#710-logging-events"
      },
      "options": [
        {
          "id": "table-with-drift-test",
          "name": "A table in `docs/`, with a test that fails when it differs from `CoreEvents`",
          "verdict": "accepted",
          "why": "The operator reads one page, and the build notices the first difference.",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "readme-changelog",
      "group": "Documents",
      "name": "The README and the changelog",
      "system": "bot-runtime",
      "where": "`README.md` · `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "Neither document says how a bot is configured. The README's list of what `bottools-core` holds has no configuration, and its line that the library logs no event of its own becomes false with this change.",
        "evidence": [
          "`README.md:20` — what `bottools-core` holds today",
          "`README.md:57` — the line that this change makes false",
          "`../architecture.md:1189` — every unit updates both files for what it adds"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "documents-with-the-change",
          "name": "Both documents updated with this change",
          "verdict": "accepted",
          "why": "Every unit records what it adds in the README and the changelog.",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "abi-dump-and-version",
      "group": "Release",
      "name": "The ABI dump and the version",
      "system": "bot-runtime",
      "where": "`bottools-core/api/bottools-core.api`",
      "gap": {
        "kind": "missing",
        "summary": "The dump of the module's public API holds no `config` package. `Secret`, `BotConfig` and the failure are Stable Core, so the build's check fails until the dump is regenerated.",
        "evidence": [
          "`bottools-core/api/bottools-core.api:10` — the dump goes from the markers to the `failure` package, with no `config` package in the file",
          "`../architecture.md:1057` — `BotConfig`, its builder and `load` are Stable Core",
          "`../architecture.md:1060` — the reader is Experimental, and the dump leaves Experimental declarations out"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "dump-regenerated",
          "name": "The dump regenerated with this change, the version kept at `1.0.0-SNAPSHOT`",
          "verdict": "accepted",
          "why": "The new Stable Core declarations are recorded where a review sees them. No module's version changes in this phase.",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "runtime-use",
      "group": "Left for later",
      "name": "What the bot runtime does with the configuration",
      "system": "bot-runtime",
      "where": "the bot runtime",
      "gap": {
        "kind": "missing",
        "summary": "No code starts a bot from a `BotConfig`, maps its intent names to JDA, or falls back to mention mode when message content is not allowed. This unit gives the runtime its input and builds none of these.",
        "evidence": [
          "`../architecture.md:855` — the missing intent is a start-up warning of the runtime, never a configuration problem",
          "`../architecture.md:1025` — `BotConfig` and `Secret` take over from `key.txt` when the runtime replaces the earlier `Bot`"
        ],
        "source": "../architecture.md §7.9",
        "link": "../architecture.md#79-configuration"
      },
      "options": [
        {
          "id": "left-to-the-runtime",
          "name": "The intent mapping, the fall back and the end of `key.txt` left to the bot runtime (#7)",
          "verdict": "accepted",
          "why": "They depend on what the bot registers and on JDA, and `BotConfig` knows neither.",
          "source": "../architecture.md §7.9",
          "link": "../architecture.md#79-configuration"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    }
  ],
  "impact": null,
  "tests": null,
  "roadmap": {
    "issue": 4,
    "title": "Phase 2 — Core foundation: ids, failures, settings, storage ports and configuration",
    "asOf": "2026-12-25",
    "items": [
      {
        "issue": 64,
        "title": "Phase 2 · 1 — Failure base, Result helpers, suspendCatching and the inheritance marker",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 65,
        "title": "Phase 2 · 2 — Unpublished test fixtures in the build conventions",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 66,
        "title": "Phase 2 · 3 — Ids and validated names",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 67,
        "title": "Phase 2 · 4 — The text parsing vocabulary: TextParser, TextCodec and the supplied codecs",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 68,
        "title": "Phase 2 · 5 — Named logging events and their emitter",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 69,
        "title": "Phase 2 · 6 — Storage failure kinds, the keyed stores, InMemoryStorage and the contract suite",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 70,
        "title": "Phase 2 · 7 — Setting<T> and typed access to guild settings",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 71,
        "title": "Phase 2 · 8 — Subscriptions, atomic erasure and the completed contract suite",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 72,
        "title": "Phase 2 · 9 — Configuration reader, Secret and BotConfig",
        "state": "OPEN"
      }
    ]
  },
  "followUps": [],
  "documents": [],
  "notes": {},
  "issueBoards": {
    "1": "../../dashboard.html",
    "64": "../64-failure-foundations/dashboard.html",
    "65": "../65-test-fixtures-packaging/dashboard.html",
    "66": "../66-ids-and-names/dashboard.html",
    "67": "../67-text-codecs/dashboard.html",
    "68": "../68-logging-events/dashboard.html",
    "69": "../69-storage-keyed-stores/dashboard.html",
    "70": "../70-typed-settings/dashboard.html",
    "71": "../71-storage-subscriptions-and-erasure/dashboard.html"
  },
  "links": {
    "workBoard": "../../../index.html",
    "repoBoard": "../../../../dashboards/index.html",
    "boards": {
      "logging-events": "../../../../dashboards/logging-events/index.html"
    }
  }
}
);
