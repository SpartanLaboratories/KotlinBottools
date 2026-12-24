/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 68,
  "slug": "68-logging-events",
  "folder": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events",
  "kind": "issue",
  "title": "Logging events",
  "issueTitle": "Phase 2 · 5 — Named logging events and their emitter",
  "function": "`bottools-core` logs nothing yet: it declares no logging library, no type names an event, and no test can capture a log record. This run adds the `com.spartanlabs.bottools.logging` package: `EventName`, in the grammar the other names share; `EventCatalogue`, which each module extends once to list its events; `EventLog`, an emitter that keeps kotlin-logging and slf4j out of every signature; and `EventFields`, typed fields that take ids, counts, flags, durations and bounded text, and never a secret or a person's name. An event's name travels as its first key-value, `event.name`, so an operator can query for it. kotlin-logging and slf4j-api join core as `implementation` dependencies, and logback joins the tests' compile classpath so that a helper can capture events. All of it is Experimental. Core's own first events come with the configuration unit (#72). Unit 5 of #4, with the version kept at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-23T13:10:14Z",
  "parent": {
    "issue": 4,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-68-logging-events",
  "baseline": {
    "ref": "main",
    "sha": "a782cccedd6f705478107669cdbcb36bf5babee9",
    "date": "2026-12-22"
  },
  "asBuilt": {
    "sha": "685a367e103163bb9b69908a9f488fcdf9249663",
    "merge": "685a367e103163bb9b69908a9f488fcdf9249663",
    "pr": 80,
    "date": "2026-12-23",
    "at": "2026-12-23T21:20:10Z",
    "commits": [
      {
        "sha": "5a1a740",
        "at": "2026-12-23T16:53:18Z",
        "step": "research"
      },
      {
        "sha": "4698989",
        "at": "2026-12-23T17:09:55Z",
        "step": "research"
      },
      {
        "sha": "ebfb193",
        "at": "2026-12-23T17:24:03Z",
        "step": "research"
      },
      {
        "sha": "4f9ca47",
        "at": "2026-12-23T17:29:27Z",
        "step": "research"
      }
    ],
    "footprint": {
      "computed": {
        "base": "a782ccc",
        "merge": "685a367",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 65,
        "add": 42485,
        "del": 8387,
        "byKind": {
          "code": {
            "files": 5,
            "add": 623,
            "del": 0
          },
          "tests": {
            "files": 19,
            "add": 1624,
            "del": 17
          },
          "build": {
            "files": 3,
            "add": 7,
            "del": 1
          },
          "documents": {
            "files": 11,
            "add": 2728,
            "del": 3
          },
          "boards": {
            "files": 27,
            "add": 37503,
            "del": 8366
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 35,
          "add": 40176,
          "del": 8366,
          "kinds": {
            "documents": 2673,
            "boards": 45869
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 23,
              "add": 34011,
              "del": 8238,
              "kinds": {
                "documents": 2673,
                "boards": 39576
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-bottools-consolidation/",
                  "files": 20,
                  "add": 33000,
                  "del": 8091,
                  "kinds": {
                    "documents": 2673,
                    "boards": 38418
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/",
                      "files": 17,
                      "add": 32385,
                      "del": 8079,
                      "kinds": {
                        "documents": 2673,
                        "boards": 37791
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 12,
              "add": 6165,
              "del": 128,
              "kinds": {
                "boards": 6293
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/logging-events/",
                  "files": 4,
                  "add": 5325,
                  "del": 0,
                  "kinds": {
                    "boards": 5325
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/ids-and-names/",
                  "files": 3,
                  "add": 280,
                  "del": 41,
                  "kinds": {
                    "boards": 321
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/text-codecs/",
                  "files": 1,
                  "add": 247,
                  "del": 13,
                  "kinds": {
                    "boards": 260
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "bottools-core/",
          "files": 23,
          "add": 2230,
          "del": 12,
          "kinds": {
            "code": 623,
            "tests": 1617,
            "build": 2
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "bottools-core/src/",
              "files": 22,
              "add": 2228,
              "del": 12,
              "kinds": {
                "code": 623,
                "tests": 1617
              },
              "system": null,
              "systems": 1,
              "children": [
                {
                  "path": "bottools-core/src/test/",
                  "files": 17,
                  "add": 1605,
                  "del": 12,
                  "kinds": {
                    "tests": 1617
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-core/src/test/kotlin/",
                      "files": 17,
                      "add": 1605,
                      "del": 12,
                      "kinds": {
                        "tests": 1617
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "bottools-core/src/main/",
                  "files": 5,
                  "add": 623,
                  "del": 0,
                  "kinds": {
                    "code": 623
                  },
                  "system": "logging-events",
                  "children": [
                    {
                      "path": "bottools-core/src/main/kotlin/",
                      "files": 5,
                      "add": 623,
                      "del": 0,
                      "kinds": {
                        "code": 623
                      },
                      "system": "logging-events"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 3,
          "add": 20,
          "del": 6,
          "kinds": {
            "tests": 24,
            "build": 2
          },
          "system": "build-and-ci-skeleton",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 3,
              "add": 20,
              "del": 6,
              "kinds": {
                "tests": 24,
                "build": 2
              },
              "system": "build-and-ci-skeleton",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 2,
                  "add": 19,
                  "del": 5,
                  "kinds": {
                    "tests": 24
                  },
                  "system": "build-and-ci-skeleton",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 2,
                      "add": 19,
                      "del": 5,
                      "kinds": {
                        "tests": 24
                      },
                      "system": "build-and-ci-skeleton"
                    }
                  ]
                },
                {
                  "path": "build-logic/src/main/",
                  "files": 1,
                  "add": 1,
                  "del": 1,
                  "kinds": {
                    "build": 2
                  },
                  "system": "build-and-ci-skeleton",
                  "children": [
                    {
                      "path": "build-logic/src/main/kotlin/",
                      "files": 1,
                      "add": 1,
                      "del": 1,
                      "kinds": {
                        "build": 2
                      },
                      "system": "build-and-ci-skeleton"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "gradle/",
          "files": 1,
          "add": 4,
          "del": 0,
          "kinds": {
            "build": 4
          },
          "system": "build-and-ci-skeleton"
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/dashboard.html",
          "add": 9471,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/dashboard.html",
          "add": 2832,
          "del": 2317,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.js",
          "add": 2832,
          "del": 2317,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.json",
          "add": 2832,
          "del": 2317,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/logging-events/index.html",
          "add": 3847,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/plan.js",
          "add": 3819,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/plan.json",
          "add": 3816,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/dashboard.html",
          "add": 1370,
          "del": 376,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/plan.js",
          "add": 1370,
          "del": 376,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/plan.json",
          "add": 1370,
          "del": 376,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/logging-events/content.json",
          "add": 1389,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/plan.md",
          "add": 1240,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/research/text-values.md",
          "add": 408,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventLogTest.kt",
          "add": 398,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 337,
          "del": 49,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 337,
          "del": 49,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 337,
          "del": 49,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 293,
          "del": 56,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/research/field-keys.md",
          "add": 323,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/ids-and-names/index.html",
          "add": 265,
          "del": 28,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/text-codecs/index.html",
          "add": 247,
          "del": 13,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventFields.kt",
          "add": 255,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "logging-events"
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/research/README.md",
          "add": 250,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/consequences.md",
          "add": 224,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/final-implementation.md",
          "add": 215,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/dashboard.html",
          "add": 205,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.js",
          "add": 205,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.json",
          "add": 205,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/logging/EventLogNonFunctionalTest.kt",
          "add": 201,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventFieldsTest.kt",
          "add": 187,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/logging/LogTextDeterministicTest.kt",
          "add": 177,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventLog.kt",
          "add": 176,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "logging-events"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/logging/EventFieldKeysDeterministicTest.kt",
          "add": 152,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/LoggingSurfaceTest.kt",
          "add": 134,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/logging/EventLogGatingTest.kt",
          "add": 113,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/logging/EventLogOutputIntegrationTest.kt",
          "add": 106,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/logging-events/workspace.dsl",
          "add": 78,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventCatalogueTest.kt",
          "add": 76,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventName.kt",
          "add": 74,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "logging-events"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/LogText.kt",
          "add": 67,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "logging-events"
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventCatalogue.kt",
          "add": 51,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "logging-events"
        },
        {
          "path": "README.md",
          "add": 44,
          "del": 2,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/logging/CaptureEvents.kt",
          "add": 45,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 10,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/KotlinLibraryConventionIntegrationTest.kt",
          "add": 10,
          "del": 4,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "docs/dashboards/ids-and-names/state.json",
          "add": 7,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/ids-and-names/workspace.dsl",
          "add": 8,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/state.json",
          "add": 6,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/logging-events/state.json",
          "add": 11,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/id/NameKind.kt",
          "add": 7,
          "del": 3,
          "bin": false,
          "kind": "tests",
          "system": null
        }
      ],
      "rest": {
        "files": 15,
        "add": 53,
        "del": 16
      }
    }
  },
  "systems": [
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
    "step": "landed",
    "since": "2026-12-23T21:42:06Z",
    "updated": "2026-12-23T21:42:06Z",
    "detail": "Landed in PR #80.",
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
    "interview": [],
    "plan": null,
    "stages": [
      {
        "id": "s1",
        "name": "Logging libraries",
        "state": "done",
        "rows": [
          "logging-libraries",
          "event-capture"
        ],
        "brief": "The module can log, and its tests can use the logging backend",
        "kind": "work",
        "steps": [
          {
            "id": "pins",
            "name": "change the two build tests",
            "state": "done",
            "finished": "2026-12-23T18:16:50Z"
          },
          {
            "id": "libraries",
            "name": "add the libraries and move logback",
            "state": "done",
            "finished": "2026-12-23T18:19:07Z"
          }
        ],
        "started": "2026-12-23T18:14:02Z",
        "finished": "2026-12-23T18:19:14Z",
        "report": "bottools-core declares kotlin-logging 8.0.7 and slf4j-api 2.0.19 as implementation dependencies, and every module's tests can name logback's types. The two build tests failed before the build change and pass after it, and the core module's check for a logging backend still passes."
      },
      {
        "id": "s2",
        "name": "Event names",
        "state": "done",
        "rows": [
          "event-name",
          "event-catalogue",
          "event-name-key"
        ],
        "brief": "A module names its events and lists them",
        "kind": "work",
        "steps": [
          {
            "id": "name",
            "name": "EventName and its row in the name table",
            "state": "done",
            "finished": "2026-12-23T18:19:49Z"
          },
          {
            "id": "catalogue",
            "name": "EventCatalogue and its test",
            "state": "done",
            "finished": "2026-12-23T18:20:32Z"
          }
        ],
        "started": "2026-12-23T18:19:14Z",
        "finished": "2026-12-23T18:20:40Z",
        "report": "EventName and EventCatalogue are built, both Experimental. The names' own tests now cover EventName through a seventh row of their shared table, and the catalogue's four cases pass. The API dump is unchanged."
      },
      {
        "id": "s3",
        "name": "Safe text",
        "state": "done",
        "rows": [
          "event-fields"
        ],
        "brief": "A text from outside is logged as one safe line",
        "kind": "work",
        "steps": [
          {
            "id": "treatment",
            "name": "logText",
            "state": "done",
            "finished": "2026-12-23T18:20:58Z"
          },
          {
            "id": "examples",
            "name": "its examples and invariants",
            "state": "done",
            "finished": "2026-12-23T18:21:49Z"
          }
        ],
        "started": "2026-12-23T18:20:40Z",
        "finished": "2026-12-23T18:21:50Z",
        "report": "The treatment of a text is built: one line, no character that drives a terminal or reorders text, and a cut that splits nothing. The 32 worked examples give their listed text, and 200,000 generated texts keep the invariants."
      },
      {
        "id": "s4",
        "name": "Typed fields",
        "state": "done",
        "rows": [
          "event-fields",
          "event-name-key"
        ],
        "brief": "An event takes typed fields under checked keys",
        "kind": "work",
        "steps": [
          {
            "id": "fields",
            "name": "EventFields",
            "state": "done",
            "finished": "2026-12-23T18:22:16Z"
          },
          {
            "id": "keys",
            "name": "its component and key tests",
            "state": "done",
            "finished": "2026-12-23T18:23:14Z"
          }
        ],
        "started": "2026-12-23T18:21:50Z",
        "finished": "2026-12-23T18:23:15Z",
        "report": "EventFields is built: ids, counts, flags, durations and bounded texts under checked keys. A field with a wrong key is left out and its position and reason are kept. Its nine cases pass: six on what each function records, three on the key rule."
      },
      {
        "id": "s5",
        "name": "Emitter",
        "state": "done",
        "rows": [
          "event-log",
          "event-name-key",
          "event-capture",
          "emitted-record-tests",
          "logging-libraries",
          "abi-dump-and-version"
        ],
        "brief": "A named event is logged and never fails its caller",
        "kind": "work",
        "steps": [
          {
            "id": "capture",
            "name": "the capture helper",
            "state": "done",
            "finished": "2026-12-23T18:23:38Z"
          },
          {
            "id": "emitter",
            "name": "EventLog",
            "state": "done",
            "finished": "2026-12-23T18:24:05Z"
          },
          {
            "id": "cases",
            "name": "the component, surface and gating tests",
            "state": "done",
            "finished": "2026-12-23T18:25:29Z"
          }
        ],
        "started": "2026-12-23T18:23:15Z",
        "finished": "2026-12-23T18:25:30Z",
        "report": "EventLog and the capture helper are built. A named event is logged with its fields, a level that is off runs nothing, and a wrong key, a block that throws or a failing backend is reported while the call returns. The surface test finds no logging library in any signature, and the API dump is unchanged."
      },
      {
        "id": "s6",
        "name": "Output and load",
        "state": "done",
        "rows": [
          "emitted-record-tests",
          "event-log",
          "event-fields"
        ],
        "brief": "Records hold up in the backend's layouts and under load",
        "kind": "work",
        "steps": [
          {
            "id": "output",
            "name": "the layout test",
            "state": "done",
            "finished": "2026-12-23T18:26:19Z"
          },
          {
            "id": "load",
            "name": "the nonfunctional test",
            "state": "done",
            "finished": "2026-12-23T18:26:36Z"
          }
        ],
        "started": "2026-12-23T18:25:30Z",
        "finished": "2026-12-23T18:26:37Z",
        "report": "A record keeps its fields on one line in logback's default layout, in a pattern with %kvp and in its JSON encoder, and a pattern without %kvp prints none. 40,000 events from eight threads each keep their own fields, no hostile text breaks its line, and a text of a million code points costs no more than one just past the limit."
      },
      {
        "id": "s7",
        "name": "Documents",
        "state": "done",
        "rows": [
          "readme-changelog"
        ],
        "brief": "The repository's documents describe the events",
        "kind": "work",
        "started": "2026-12-23T18:26:37Z",
        "finished": "2026-12-23T18:27:00Z",
        "report": "The README lists the named events and has a Logging section that says how an operator sees an event's fields; its Kotlin example compiles. The changelog has its entry, and the contributing guide has the module's new row and the rule on events and plain log lines."
      },
      {
        "id": "s8",
        "name": "Proof",
        "state": "done",
        "rows": [
          "abi-dump-and-version"
        ],
        "brief": "The module and the build pass with the change",
        "kind": "check",
        "steps": [
          {
            "id": "core",
            "name": "check bottools-core",
            "state": "done",
            "finished": "2026-12-23T18:28:09Z"
          },
          {
            "id": "build",
            "name": "run the two build tests",
            "state": "done",
            "finished": "2026-12-23T18:29:24Z"
          },
          {
            "id": "dependants",
            "name": "compile the other test sources",
            "state": "done",
            "finished": "2026-12-23T18:29:52Z"
          }
        ],
        "started": "2026-12-23T18:27:00Z",
        "finished": "2026-12-23T18:30:05Z",
        "report": "Every check passes. bottools-core's check ran 302 tests in 62 classes with none failed or skipped, and its API dump is unchanged at 261 lines. The two build tests pass, the test sources of the SQLite and statistics modules compile, and the umbrella's jars and the root API reference hold the logging package.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 3,
      "route": "on-the-spot",
      "steps": [
        {
          "id": "fixes",
          "name": "Fixes for Quality Review 3's findings",
          "state": "done",
          "finished": "2026-12-23T19:53:45Z",
          "report": "Two gating cases are added; no production code changed. The bottools-core tests are now 311 and pass. One earlier run failed once in the case on a text of a million code points, with an InternalError thrown inside the JDK's string concatenation; it has not come back in 25 further runs of its class, and its cause is not known."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-23T21:42:06Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-23T13:10:14Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-23T13:10:14Z",
          "ended": "2026-12-23T13:37:43Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-23T13:10:14Z"
          },
          "detail": "Re-validating the phase design's logging events (architecture section 7.10) against the code as it stands, then planning them in detail.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-23T13:10:14Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "current",
                "started": "2026-12-23T13:10:14Z"
              },
              {
                "id": "write",
                "state": "todo"
              },
              {
                "id": "check",
                "state": "todo"
              },
              {
                "id": "consequences",
                "state": "todo"
              },
              {
                "id": "report",
                "state": "todo"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "How does a call give an event its fields?",
              "options": [
                "A block that fills the fields",
                "A value built before the call",
                "Both"
              ],
              "answer": "A block fills the event's fields.",
              "asked": "2026-12-23T13:37:43Z",
              "answered": "2026-12-23T16:49:39Z"
            },
            {
              "text": "Who names the key of an id field?",
              "options": [
                "A default key the caller can replace",
                "The caller writes every key",
                "Fixed keys with no replacement"
              ],
              "answer": "An id field has a default key, which a call can replace.",
              "asked": "2026-12-23T13:37:43Z",
              "answered": "2026-12-23T16:49:39Z"
            },
            {
              "text": "Which of the six validated names get a field of their own?",
              "options": [
                "All six",
                "PluginId and JobId only",
                "None now"
              ],
              "answer": "`PluginId` and `JobId` only.",
              "asked": "2026-12-23T13:37:43Z",
              "answered": "2026-12-23T16:49:39Z"
            },
            {
              "text": "How long can a text field be, and who sets the limit?",
              "options": [
                "One library limit",
                "A library default the caller can change for one field",
                "The caller states the limit every time"
              ],
              "answer": "A library default, which a call can change for one field.",
              "asked": "2026-12-23T13:37:43Z",
              "answered": "2026-12-23T16:49:39Z"
            },
            {
              "text": "How is a duration written?",
              "options": [
                "Whole milliseconds as a number, with the unit in the key",
                "ISO-8601 text",
                "Kotlin's readable text"
              ],
              "answer": "Whole milliseconds as a number, with the unit in the key.",
              "asked": "2026-12-23T13:37:43Z",
              "answered": "2026-12-23T16:49:39Z"
            },
            {
              "text": "Where is the correction on the ABI dump recorded, now that a unit of Experimental declarations leaves the dump unchanged?",
              "options": [
                "A dated note in the phase design's section 13.1",
                "The same note in the phase's consequences as well",
                "No note, only this unit's plan"
              ],
              "answer": "A dated note in the phase design's section 13.1.",
              "asked": "2026-12-23T13:37:43Z",
              "answered": "2026-12-23T16:49:39Z"
            }
          ]
        },
        {
          "since": "2026-12-23T16:49:39Z",
          "ended": "2026-12-23T16:51:30Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "resumed",
            "at": "2026-12-23T16:49:39Z"
          },
          "detail": "All six points are answered: a block fills an event's fields; an id field has a default key the caller can replace; PluginId and JobId get fields of their own; a text field has a default limit the caller can change; a duration is whole milliseconds with the unit in the key; a dated note in the phase design's section 13.1 records that a unit of Experimental declarations leaves the ABI dump unchanged.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-23T13:10:14Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "current",
                "started": "2026-12-23T13:10:14Z"
              },
              {
                "id": "write",
                "state": "todo"
              },
              {
                "id": "check",
                "state": "todo"
              },
              {
                "id": "consequences",
                "state": "todo"
              },
              {
                "id": "report",
                "state": "todo"
              }
            ]
          }
        },
        {
          "since": "2026-12-23T17:29:33Z",
          "ended": "2026-12-23T18:12:34Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-23T18:11:19Z"
          },
          "detail": "The consequences record an unchanged ABI dump, two new runtime dependencies of bottools-core, logback on every module's test compile classpath, twelve known gaps and six follow-ups, each follow-up with its owner.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-23T13:10:14Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-23T13:10:14Z",
                "finished": "2026-12-23T17:43:48Z",
                "report": "The phase design's logging events hold against the code as it stands: their scope, their seams and their Experimental tier are unchanged, event names reuse the names' validator, and the API dump does not grow, because the build leaves Experimental declarations out of it."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-23T17:43:48Z",
                "finished": "2026-12-23T18:01:15Z",
                "report": "The plan is drafted: five source files with their full code, two logging libraries and one build convention change, tests in five sets, and the texts of the README, the changelog and CONTRIBUTING."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-23T18:01:15Z",
                "finished": "2026-12-23T18:06:47Z",
                "report": "The plan covers the whole scope inside bottools-core and the build convention; its listed code was compiled and run against its own test tables with no difference, and its stage notes, run list, README text and risk statements were corrected.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-23T18:06:47Z",
                "finished": "2026-12-23T18:11:19Z",
                "report": "The consequences record an unchanged ABI dump, two new runtime dependencies of bottools-core, logback on every module's test compile classpath, twelve known gaps and six follow-ups, each follow-up with its owner."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-23T18:11:19Z",
                "finished": "2026-12-23T18:12:34Z",
                "report": "The plan is complete with no open decision: it adds the logging package to bottools-core in seven stages and leaves the ABI dump unchanged."
              }
            ]
          }
        }
      ],
      "research": [
        {
          "since": "2026-12-23T16:51:30Z",
          "ended": "2026-12-23T17:24:32Z",
          "endedBy": "halted",
          "to": "research",
          "event": {
            "name": "verification-started",
            "at": "2026-12-23T17:08:35Z"
          },
          "detail": "The findings on the field keys and on the text values are written; the statements about outside systems they rest on are being checked against their sources.",
          "research": {
            "phase": "verification",
            "drafted": 0,
            "since": {
              "planning": "2026-12-23T16:51:30Z",
              "research": "2026-12-23T16:52:36Z",
              "verification": "2026-12-23T17:08:35Z"
            }
          },
          "questions": [
            {
              "question": "field-keys",
              "rows": [
                "event-fields",
                "event-name-key"
              ],
              "findings": "research/field-keys.md",
              "state": "verifying",
              "started": "2026-12-23T16:52:36Z",
              "returned": "2026-12-23T17:03:33Z"
            },
            {
              "question": "text-values",
              "rows": [
                "event-fields"
              ],
              "findings": "research/text-values.md",
              "state": "verifying",
              "started": "2026-12-23T16:52:36Z",
              "returned": "2026-12-23T17:03:33Z"
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "Which default key does a message's id get, now that message.id is found to clash with a log record's own message?",
              "options": [
                "message_id, the other four unchanged",
                "discord.message.id, the other four unchanged",
                "discord. before all five"
              ],
              "answer": "`message_id`, the other four unchanged.",
              "asked": "2026-12-23T17:24:32Z",
              "answered": "2026-12-23T17:28:27Z"
            },
            {
              "text": "Does the emitter refuse a key that cannot stand beside the record's other keys?",
              "options": [
                "Yes, by one added rule",
                "No, the documentation only advises against such keys"
              ],
              "answer": "Yes, by one added rule: the field that comes second is left out with a warning, and the event is still logged.",
              "asked": "2026-12-23T17:24:32Z",
              "answered": "2026-12-23T17:28:27Z"
            }
          ]
        },
        {
          "since": "2026-12-23T17:28:27Z",
          "ended": "2026-12-23T17:29:33Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-23T17:28:27Z"
          },
          "detail": "Both points are answered: a message's id has the default key message_id, with guild.id, user.id, channel.id and role.id unchanged; and the emitter leaves out, with a warning, a field whose key cannot stand beside the record's other keys.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-23T16:51:30Z",
              "research": "2026-12-23T16:52:36Z",
              "verification": "2026-12-23T17:08:35Z",
              "complete": "2026-12-23T17:29:33Z"
            }
          },
          "questions": [
            {
              "question": "field-keys",
              "rows": [
                "event-fields",
                "event-name-key"
              ],
              "findings": "research/field-keys.md",
              "state": "complete",
              "started": "2026-12-23T16:52:36Z",
              "returned": "2026-12-23T17:03:33Z"
            },
            {
              "question": "text-values",
              "rows": [
                "event-fields"
              ],
              "findings": "research/text-values.md",
              "state": "complete",
              "started": "2026-12-23T16:52:36Z",
              "returned": "2026-12-23T17:03:33Z"
            }
          ]
        }
      ],
      "branch": [
        {
          "since": "2026-12-23T18:12:34Z",
          "ended": "2026-12-23T18:14:02Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-23T18:12:34Z"
          },
          "detail": "The plan is complete with no open decision: it adds the logging package to bottools-core in seven stages and leaves the ABI dump unchanged.",
          "branch": "feat/issue-68-logging-events"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-23T18:14:02Z",
          "ended": "2026-12-23T18:31:18Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-23T18:30:05Z",
            "note": "s8 reported done; Quality Review next"
          },
          "detail": "Every check passes. bottools-core's check ran 302 tests in 62 classes with none failed or skipped, and its API dump is unchanged at 261 lines. The two build tests pass, the test sources of the SQLite and statistics modules compile, and the umbrella's jars and the root API reference hold the logging package.",
          "stages": [
            {
              "id": "s1",
              "name": "Logging libraries",
              "state": "done",
              "rows": [
                "logging-libraries",
                "event-capture"
              ],
              "brief": "The module can log, and its tests can use the logging backend",
              "kind": "work",
              "steps": [
                {
                  "id": "pins",
                  "name": "change the two build tests",
                  "state": "done",
                  "finished": "2026-12-23T18:16:50Z"
                },
                {
                  "id": "libraries",
                  "name": "add the libraries and move logback",
                  "state": "done",
                  "finished": "2026-12-23T18:19:07Z"
                }
              ],
              "started": "2026-12-23T18:14:02Z",
              "finished": "2026-12-23T18:19:14Z",
              "report": "bottools-core declares kotlin-logging 8.0.7 and slf4j-api 2.0.19 as implementation dependencies, and every module's tests can name logback's types. The two build tests failed before the build change and pass after it, and the core module's check for a logging backend still passes."
            },
            {
              "id": "s2",
              "name": "Event names",
              "state": "done",
              "rows": [
                "event-name",
                "event-catalogue",
                "event-name-key"
              ],
              "brief": "A module names its events and lists them",
              "kind": "work",
              "steps": [
                {
                  "id": "name",
                  "name": "EventName and its row in the name table",
                  "state": "done",
                  "finished": "2026-12-23T18:19:49Z"
                },
                {
                  "id": "catalogue",
                  "name": "EventCatalogue and its test",
                  "state": "done",
                  "finished": "2026-12-23T18:20:32Z"
                }
              ],
              "started": "2026-12-23T18:19:14Z",
              "finished": "2026-12-23T18:20:40Z",
              "report": "EventName and EventCatalogue are built, both Experimental. The names' own tests now cover EventName through a seventh row of their shared table, and the catalogue's four cases pass. The API dump is unchanged."
            },
            {
              "id": "s3",
              "name": "Safe text",
              "state": "done",
              "rows": [
                "event-fields"
              ],
              "brief": "A text from outside is logged as one safe line",
              "kind": "work",
              "steps": [
                {
                  "id": "treatment",
                  "name": "logText",
                  "state": "done",
                  "finished": "2026-12-23T18:20:58Z"
                },
                {
                  "id": "examples",
                  "name": "its examples and invariants",
                  "state": "done",
                  "finished": "2026-12-23T18:21:49Z"
                }
              ],
              "started": "2026-12-23T18:20:40Z",
              "finished": "2026-12-23T18:21:50Z",
              "report": "The treatment of a text is built: one line, no character that drives a terminal or reorders text, and a cut that splits nothing. The 32 worked examples give their listed text, and 200,000 generated texts keep the invariants."
            },
            {
              "id": "s4",
              "name": "Typed fields",
              "state": "done",
              "rows": [
                "event-fields",
                "event-name-key"
              ],
              "brief": "An event takes typed fields under checked keys",
              "kind": "work",
              "steps": [
                {
                  "id": "fields",
                  "name": "EventFields",
                  "state": "done",
                  "finished": "2026-12-23T18:22:16Z"
                },
                {
                  "id": "keys",
                  "name": "its component and key tests",
                  "state": "done",
                  "finished": "2026-12-23T18:23:14Z"
                }
              ],
              "started": "2026-12-23T18:21:50Z",
              "finished": "2026-12-23T18:23:15Z",
              "report": "EventFields is built: ids, counts, flags, durations and bounded texts under checked keys. A field with a wrong key is left out and its position and reason are kept. Its nine cases pass: six on what each function records, three on the key rule."
            },
            {
              "id": "s5",
              "name": "Emitter",
              "state": "done",
              "rows": [
                "event-log",
                "event-name-key",
                "event-capture",
                "emitted-record-tests",
                "logging-libraries",
                "abi-dump-and-version"
              ],
              "brief": "A named event is logged and never fails its caller",
              "kind": "work",
              "steps": [
                {
                  "id": "capture",
                  "name": "the capture helper",
                  "state": "done",
                  "finished": "2026-12-23T18:23:38Z"
                },
                {
                  "id": "emitter",
                  "name": "EventLog",
                  "state": "done",
                  "finished": "2026-12-23T18:24:05Z"
                },
                {
                  "id": "cases",
                  "name": "the component, surface and gating tests",
                  "state": "done",
                  "finished": "2026-12-23T18:25:29Z"
                }
              ],
              "started": "2026-12-23T18:23:15Z",
              "finished": "2026-12-23T18:25:30Z",
              "report": "EventLog and the capture helper are built. A named event is logged with its fields, a level that is off runs nothing, and a wrong key, a block that throws or a failing backend is reported while the call returns. The surface test finds no logging library in any signature, and the API dump is unchanged."
            },
            {
              "id": "s6",
              "name": "Output and load",
              "state": "done",
              "rows": [
                "emitted-record-tests",
                "event-log",
                "event-fields"
              ],
              "brief": "Records hold up in the backend's layouts and under load",
              "kind": "work",
              "steps": [
                {
                  "id": "output",
                  "name": "the layout test",
                  "state": "done",
                  "finished": "2026-12-23T18:26:19Z"
                },
                {
                  "id": "load",
                  "name": "the nonfunctional test",
                  "state": "done",
                  "finished": "2026-12-23T18:26:36Z"
                }
              ],
              "started": "2026-12-23T18:25:30Z",
              "finished": "2026-12-23T18:26:37Z",
              "report": "A record keeps its fields on one line in logback's default layout, in a pattern with %kvp and in its JSON encoder, and a pattern without %kvp prints none. 40,000 events from eight threads each keep their own fields, no hostile text breaks its line, and a text of a million code points costs no more than one just past the limit."
            },
            {
              "id": "s7",
              "name": "Documents",
              "state": "done",
              "rows": [
                "readme-changelog"
              ],
              "brief": "The repository's documents describe the events",
              "kind": "work",
              "started": "2026-12-23T18:26:37Z",
              "finished": "2026-12-23T18:27:00Z",
              "report": "The README lists the named events and has a Logging section that says how an operator sees an event's fields; its Kotlin example compiles. The changelog has its entry, and the contributing guide has the module's new row and the rule on events and plain log lines."
            },
            {
              "id": "s8",
              "name": "Proof",
              "state": "done",
              "rows": [
                "abi-dump-and-version"
              ],
              "brief": "The module and the build pass with the change",
              "kind": "check",
              "steps": [
                {
                  "id": "core",
                  "name": "check bottools-core",
                  "state": "done",
                  "finished": "2026-12-23T18:28:09Z"
                },
                {
                  "id": "build",
                  "name": "run the two build tests",
                  "state": "done",
                  "finished": "2026-12-23T18:29:24Z"
                },
                {
                  "id": "dependants",
                  "name": "compile the other test sources",
                  "state": "done",
                  "finished": "2026-12-23T18:29:52Z"
                }
              ],
              "started": "2026-12-23T18:27:00Z",
              "finished": "2026-12-23T18:30:05Z",
              "report": "Every check passes. bottools-core's check ran 302 tests in 62 classes with none failed or skipped, and its API dump is unchanged at 261 lines. The two build tests pass, the test sources of the SQLite and statistics modules compile, and the umbrella's jars and the root API reference hold the logging package.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-23T18:31:18Z",
          "ended": "2026-12-23T18:38:40Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-23T18:31:18Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-23",
              "at": "2026-12-23T18:38:40Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 4
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/ca070e8d/tests/index.html",
              "note": "The code matches the plan, with no finding. The test results this review read are those of the build's closing check, on the same sources, and none failed. Asked for: four gaps in the tests closed. `debug`, `info`, `warn` and `error` are not each tested with a message, a cause and a field; no test covers failures that come together in one event; some of the characters `logText` replaces are never given to it; and the gating set covers only the plain case. The findings touch the emitter and the typed fields."
            }
          ]
        },
        {
          "since": "2026-12-23T18:40:34Z",
          "ended": "2026-12-23T18:47:29Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-23T18:40:34Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-23",
              "at": "2026-12-23T18:47:29Z",
              "findings": {
                "test": 3,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 2
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/949b5d33/tests/index.html",
              "note": "The code has no finding, and the four test gaps of Quality Review 1 are closed. All tests ran in this review and passed. Asked for: three small gaps in the tests closed. No test shows that a message longer than a text field's limit is logged whole; none shows that a level check that fails is reported; and the two characters beside the surrogate range are never given to `logText`. The first two touch the emitter, the third the typed fields."
            }
          ]
        },
        {
          "since": "2026-12-23T18:48:54Z",
          "ended": "2026-12-23T18:55:41Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-23T18:48:54Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-23",
              "at": "2026-12-23T18:55:41Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/dda89436/tests/index.html",
              "note": "The code has no finding, and the three test gaps of Quality Review 2 are closed. All tests ran in this review and passed. One finding is left: the gating set reaches only part of the logging package, through the two cases of `EventLogGatingTest`, and the component set covers the rest. It touches the emitter, the typed fields and the catalogue."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-23T18:38:40Z",
          "ended": "2026-12-23T18:40:34Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-23T18:40:10Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "Five test cases are added and one is made stronger; all pass and no production code changed. The bottools-core check passes with 307 tests.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-23T18:40:10Z",
                "report": "Five test cases are added and one is made stronger; all pass and no production code changed. The bottools-core check passes with 307 tests."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-23T18:40:10Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-23",
              "at": "2026-12-23T18:38:40Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 4
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/ca070e8d/tests/index.html",
              "note": "The code matches the plan, with no finding. The test results this review read are those of the build's closing check, on the same sources, and none failed. Asked for: four gaps in the tests closed. `debug`, `info`, `warn` and `error` are not each tested with a message, a cause and a field; no test covers failures that come together in one event; some of the characters `logText` replaces are never given to it; and the gating set covers only the plain case. The findings touch the emitter and the typed fields."
            }
          ]
        },
        {
          "since": "2026-12-23T18:47:29Z",
          "ended": "2026-12-23T18:48:54Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-23T18:48:54Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "Two test cases are added and one is extended; all pass and no production code changed. The bottools-core tests are now 309, all passing.",
          "remediation": {
            "pass": 2,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "finished": "2026-12-23T18:48:54Z",
                "report": "Two test cases are added and one is extended; all pass and no production code changed. The bottools-core tests are now 309, all passing."
              },
              {
                "id": "review",
                "name": "Quality Review 3",
                "state": "current",
                "started": "2026-12-23T18:48:54Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-23",
              "at": "2026-12-23T18:47:29Z",
              "findings": {
                "test": 3,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 2
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/949b5d33/tests/index.html",
              "note": "The code has no finding, and the four test gaps of Quality Review 1 are closed. All tests ran in this review and passed. Asked for: three small gaps in the tests closed. No test shows that a message longer than a text field's limit is logged whole; none shows that a level check that fails is reported; and the two characters beside the surrogate range are never given to `logText`. The first two touch the emitter, the third the typed fields."
            }
          ]
        },
        {
          "since": "2026-12-23T19:45:16Z",
          "ended": "2026-12-23T19:56:09Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-23T19:53:45Z",
            "note": "1 of 1 stage done"
          },
          "detail": "Two gating cases are added; no production code changed. The bottools-core tests are now 311 and pass. One earlier run failed once in the case on a text of a million code points, with an InternalError thrown inside the JDK's string concatenation; it has not come back in 25 further runs of its class, and its cause is not known.",
          "remediation": {
            "pass": 3,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 3's findings",
                "state": "done",
                "finished": "2026-12-23T19:53:45Z",
                "report": "Two gating cases are added; no production code changed. The bottools-core tests are now 311 and pass. One earlier run failed once in the case on a text of a million code points, with an InternalError thrown inside the JDK's string concatenation; it has not come back in 25 further runs of its class, and its cause is not known."
              }
            ]
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-23",
              "at": "2026-12-23T18:55:41Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/dda89436/tests/index.html",
              "note": "The code has no finding, and the three test gaps of Quality Review 2 are closed. All tests ran in this review and passed. One finding is left: the gating set reaches only part of the logging package, through the two cases of `EventLogGatingTest`, and the component set covers the rest. It touches the emitter, the typed fields and the catalogue.",
              "route": "on-the-spot"
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-23T19:56:09Z",
          "ended": "2026-12-23T20:12:30Z",
          "endedBy": "run-restarted",
          "to": "document",
          "event": {
            "name": "document",
            "at": "2026-12-23T20:11:25Z",
            "note": "1 of 7 stages done"
          },
          "detail": "Document: 1 of 7 stages done; Reconcile documentation current.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-23T19:56:09Z",
                "finished": "2026-12-23T20:11:25Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "current",
                "started": "2026-12-23T20:11:25Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "todo"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "todo"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "todo"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "todo"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "todo"
              }
            ]
          },
          "outage": "The computer restarted while the documentation was being reconciled."
        },
        {
          "since": "2026-12-23T20:27:12Z",
          "ended": "2026-12-23T21:09:59Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-23T21:08:29Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-23T19:56:09Z",
                "finished": "2026-12-23T20:11:25Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-23T20:11:25Z",
                "finished": "2026-12-23T20:40:18Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-23T20:40:18Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-23T20:40:18Z",
                "finished": "2026-12-23T20:57:49Z",
                "report": "final-implementation.md now holds four deviations, and consequences.md the known gaps and the outcome of each assumption."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-23T20:57:49Z",
                "report": "final-implementation.md now holds four deviations, and consequences.md the known gaps and the outcome of each assumption."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-23T20:57:49Z",
                "finished": "2026-12-23T21:05:57Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-23T21:05:57Z",
                "finished": "2026-12-23T21:08:29Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-23T21:09:59Z",
          "ended": "2026-12-23T21:10:43Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-23T21:09:59Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-23T21:10:43Z",
          "ended": "2026-12-23T21:42:06Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-23T21:20:53Z"
          },
          "detail": "Landed in PR #80."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-23",
        "at": "2026-12-23T18:38:40Z",
        "findings": {
          "test": 4,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 4
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/ca070e8d/tests/index.html",
        "note": "The code matches the plan, with no finding. The test results this review read are those of the build's closing check, on the same sources, and none failed. Asked for: four gaps in the tests closed. `debug`, `info`, `warn` and `error` are not each tested with a message, a cause and a field; no test covers failures that come together in one event; some of the characters `logText` replaces are never given to it; and the gating set covers only the plain case. The findings touch the emitter and the typed fields."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-23",
        "at": "2026-12-23T18:47:29Z",
        "findings": {
          "test": 3,
          "code": 0
        },
        "severity": {
          "minor": 1,
          "other": 2
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/949b5d33/tests/index.html",
        "note": "The code has no finding, and the four test gaps of Quality Review 1 are closed. All tests ran in this review and passed. Asked for: three small gaps in the tests closed. No test shows that a message longer than a text field's limit is logged whole; none shows that a level check that fails is reported; and the two characters beside the surrogate range are never given to `logText`. The first two touch the emitter, the third the typed fields."
      },
      {
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-23",
        "at": "2026-12-23T18:55:41Z",
        "findings": {
          "test": 1,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 1
        },
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/dda89436/tests/index.html",
        "note": "The code has no finding, and the three test gaps of Quality Review 2 are closed. All tests ran in this review and passed. One finding is left: the gating set reaches only part of the logging package, through the two cases of `EventLogGatingTest`, and the component set covers the rest. It touches the emitter, the typed fields and the catalogue.",
        "route": "on-the-spot"
      }
    ],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null,
    "asked": [
      {
        "step": "plan",
        "text": "How does a call give an event its fields?",
        "options": [
          "A block that fills the fields",
          "A value built before the call",
          "Both"
        ],
        "answer": "A block fills the event's fields.",
        "asked": "2026-12-23T13:37:43Z",
        "answered": "2026-12-23T16:49:39Z"
      },
      {
        "step": "plan",
        "text": "Who names the key of an id field?",
        "options": [
          "A default key the caller can replace",
          "The caller writes every key",
          "Fixed keys with no replacement"
        ],
        "answer": "An id field has a default key, which a call can replace.",
        "asked": "2026-12-23T13:37:43Z",
        "answered": "2026-12-23T16:49:39Z"
      },
      {
        "step": "plan",
        "text": "Which of the six validated names get a field of their own?",
        "options": [
          "All six",
          "PluginId and JobId only",
          "None now"
        ],
        "answer": "`PluginId` and `JobId` only.",
        "asked": "2026-12-23T13:37:43Z",
        "answered": "2026-12-23T16:49:39Z"
      },
      {
        "step": "plan",
        "text": "How long can a text field be, and who sets the limit?",
        "options": [
          "One library limit",
          "A library default the caller can change for one field",
          "The caller states the limit every time"
        ],
        "answer": "A library default, which a call can change for one field.",
        "asked": "2026-12-23T13:37:43Z",
        "answered": "2026-12-23T16:49:39Z"
      },
      {
        "step": "plan",
        "text": "How is a duration written?",
        "options": [
          "Whole milliseconds as a number, with the unit in the key",
          "ISO-8601 text",
          "Kotlin's readable text"
        ],
        "answer": "Whole milliseconds as a number, with the unit in the key.",
        "asked": "2026-12-23T13:37:43Z",
        "answered": "2026-12-23T16:49:39Z"
      },
      {
        "step": "plan",
        "text": "Where is the correction on the ABI dump recorded, now that a unit of Experimental declarations leaves the dump unchanged?",
        "options": [
          "A dated note in the phase design's section 13.1",
          "The same note in the phase's consequences as well",
          "No note, only this unit's plan"
        ],
        "answer": "A dated note in the phase design's section 13.1.",
        "asked": "2026-12-23T13:37:43Z",
        "answered": "2026-12-23T16:49:39Z"
      },
      {
        "step": "research",
        "text": "Which default key does a message's id get, now that message.id is found to clash with a log record's own message?",
        "options": [
          "message_id, the other four unchanged",
          "discord.message.id, the other four unchanged",
          "discord. before all five"
        ],
        "answer": "`message_id`, the other four unchanged.",
        "asked": "2026-12-23T17:24:32Z",
        "answered": "2026-12-23T17:28:27Z"
      },
      {
        "step": "research",
        "text": "Does the emitter refuse a key that cannot stand beside the record's other keys?",
        "options": [
          "Yes, by one added rule",
          "No, the documentation only advises against such keys"
        ],
        "answer": "Yes, by one added rule: the field that comes second is left out with a warning, and the event is still logged.",
        "asked": "2026-12-23T17:24:32Z",
        "answered": "2026-12-23T17:28:27Z"
      },
      {
        "step": "remediation",
        "text": "The gating set touches only part of the logging package; the component set covers the rest. Add two more gating cases, or keep the two there are?",
        "options": [
          "Add the two gating cases, run the tests, then go on to the documents",
          "Keep the gating set as it is and go on to the documents"
        ],
        "answer": null,
        "asked": "2026-12-23T18:55:41Z",
        "answered": "2026-12-23T19:45:16Z"
      }
    ],
    "waits": [
      {
        "step": "plan",
        "since": "2026-12-23T13:37:43Z",
        "ended": "2026-12-23T16:49:39Z",
        "by": "halted"
      },
      {
        "step": "research",
        "since": "2026-12-23T17:24:32Z",
        "ended": "2026-12-23T17:28:27Z",
        "by": "halted"
      },
      {
        "step": "remediation",
        "since": "2026-12-23T18:55:41Z",
        "ended": "2026-12-23T19:45:16Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-23T19:56:09Z",
          "finished": "2026-12-23T20:11:25Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-23T20:11:25Z",
          "finished": "2026-12-23T20:40:18Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-23T20:40:18Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-23T20:40:18Z",
          "finished": "2026-12-23T20:57:49Z",
          "report": "final-implementation.md now holds four deviations, and consequences.md the known gaps and the outcome of each assumption."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-23T20:57:49Z",
          "report": "final-implementation.md now holds four deviations, and consequences.md the known gaps and the outcome of each assumption."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-23T20:57:49Z",
          "finished": "2026-12-23T21:05:57Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-23T21:05:57Z",
          "finished": "2026-12-23T21:08:29Z"
        }
      ]
    },
    "outages": [
      {
        "step": "document",
        "since": "2026-12-23T20:12:30Z",
        "ended": "2026-12-23T20:27:12Z",
        "reason": "The computer restarted while the documentation was being reconciled."
      }
    ]
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-23",
      "ref": "research/README.md",
      "note": "two questions, on the keys of an event's fields and on making a text from outside safe to log, each with its findings file; all 41 load-bearing claims re-read at their sources and holding, and the text treatment, the rule on clashing keys and logback's output run on the build's versions; every other input cited from #4's findings"
    },
    {
      "column": "gap",
      "label": "Research verified, in #4's run",
      "date": "2026-12-06",
      "ref": "../research/README.md",
      "note": "written on this board at sized from #4's research summary (logging events; identifiers and names; the libraries each part brings), its findings on logging events and on the binary surface, and architecture §2.1, with this unit's row in §13.1"
    },
    {
      "column": "considered",
      "label": "Architecture signed off, in #4's run",
      "date": "2026-12-06",
      "ref": "../architecture.md",
      "note": "the options #4's architecture weighed for this unit: §7.10, its libraries (§5.4), non-goals (§4), stability tiers (§10) and alternatives (§12), with the findings behind them; this unit's own plan adds to them at plan acceptance"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-23",
      "ref": "plan.md",
      "note": "seven stages of work, from the logging libraries to the documents, and a last one that proves the module and the build, with the consequences; the plan adds the options it weighed on a block for the fields, a failure that never reaches the caller, the default keys, clashing keys, the treatment and the length of a text, a uniqueness check across catalogues and a cross-module test, and leaves the ABI dump unchanged"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-23",
      "ref": "PR #80",
      "note": "merged as 685a367"
    }
  ],
  "trail": [
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (Answers to five questions on the shape of an event's fields, and a decision on a proposed note to the phase design about the ABI dump.)"
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Research started: `field-keys`, `text-values`"
    },
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Research returned: `text-values`",
      "ref": "research/text-values.md"
    },
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Research returned: `field-keys`",
      "ref": "research/field-keys.md"
    },
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Verification started: 2 findings"
    },
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Halted at research: waiting on you (Answers to two questions the research raised about the keys of an event's fields.)"
    },
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Resumed at research"
    },
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Research verified; the plan next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The phase design's logging events hold against the code as it stands: their scope, their seams and their Experimental tier are unchanged, event names reuse the names' validator, and the API dump does not grow, because the build leaves Experimental declarations out of it."
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted: five source files with their full code, two logging libraries and one build convention change, tests in five sets, and the texts of the README, the changelog and CONTRIBUTING."
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan covers the whole scope inside bottools-core and the build convention; its listed code was compiled and run against its own test tables with no difference, and its stage notes, run list, README text and risk statements were corrected."
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences record an unchanged ABI dump, two new runtime dependencies of bottools-core, logback on every module's test compile classpath, twelve known gaps and six follow-ups, each follow-up with its owner."
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Branch `feat/issue-68-logging-events` cut; implementation starts at s1"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "s1 done; s2 current: Event names"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "s2 done; s3 current: Safe text"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "s3 done; s4 current: Typed fields"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "s4 done; s5 current: Emitter"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "s5 done; s6 current: Output and load"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "s6 done; s7 current: Documents"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "s7 done; s8 current: Proof"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Implementation done (8 stages); Quality Review next"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 1: changes requested, 4 findings (4 other; 4 test)"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Correction: 1 stage done; Quality Review 2 current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 2: changes requested, 3 findings (1 minor, 2 other; 3 test)"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; Quality Review 3 current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 3: changes requested, 1 finding (1 other; 1 test)"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Halted at Correction: waiting on you (A decision on whether the gating set gets more cases for the logging package.)"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Resumed at the Correction of Quality Review 3"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Correction of Quality Review 3: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Landed in PR #80, merge 685a367",
      "ref": "PR #80"
    }
  ],
  "rows": [
    {
      "id": "event-name",
      "group": "Code",
      "name": "`EventName`, the type of an event's name",
      "system": "logging-events",
      "where": "`bottools-core`: `com.spartanlabs.bottools.logging`",
      "gap": {
        "kind": "missing",
        "summary": "No type stands for the name of a logging event. The six names that landed share one grammar and one internal validator, and the validator was built to serve the event names too, but nothing calls it for them.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/NameSyntax.kt:21` — the names' one validator, internal to the module, with the bound of 64 characters at line 27",
          "`../66-ids-and-names/plan.md:167` — `EventName` was left to this unit, which calls that validator"
        ],
        "source": "../architecture.md §7.3",
        "link": "../architecture.md#73-ids-and-names"
      },
      "options": [
        {
          "id": "names-grammar-value-class",
          "name": "`EventName`, a value class in the grammar and shape of the other names",
          "verdict": "accepted",
          "why": "One grammar keeps one validator and one message: the constructor serves literals and throws, and `parse` reads data into a `Result`.",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events",
          "signature": "public value class EventName(public val value: String) : Comparable<EventName>"
        },
        {
          "id": "narrower-pattern",
          "name": "A narrower pattern of its own: two or three segments without underscores",
          "verdict": "declined",
          "why": "It would be a second grammar beside the names'. The finding that proposed it wrote the type to follow the shared one.",
          "source": "../research/README.md, Identifiers and names",
          "link": "../research/README.md#identifiers-and-names"
        },
        {
          "id": "enum-per-module",
          "name": "An enum of event names per module",
          "verdict": "declined",
          "why": "It needs an interface to be open to another module, and each added entry is a source-compatibility trap.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "const-strings",
          "name": "`const val` strings",
          "verdict": "declined",
          "why": "Nothing validates them and nothing lists them, so a typing slip is a new event.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "sealed-hierarchy",
          "name": "A sealed hierarchy of events",
          "verdict": "declined",
          "why": "A sealed type cannot be extended by another module.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`EventName` is a value class with the shape and grammar of the other names, at most 64 characters, checked by the names' own validator.",
            "ref": "plan.md#62-eventnamekt",
            "excerpt": {
              "ref": "plan.md#62-eventnamekt",
              "heading": "6.2 `EventName.kt`",
              "paragraph": "",
              "hash": "c2ac72c5f0ff"
            }
          },
          {
            "text": "Its constructor throws for a literal outside the grammar, and `EventName.parse` returns a `Result` for data.",
            "ref": "plan.md#57-error-handling-signature-by-signature",
            "excerpt": {
              "ref": "plan.md#57-error-handling-signature-by-signature",
              "heading": "5.7 Error handling, signature by signature",
              "paragraph": "A programmer's mistake in building a name or a catalogue throws. Data enters through `parse`, which returns a `Result`. Emission departs from the `Result` rule: `debug`, `info`, `warn` and `error` return `Unit`, catch every `Exception`, a programmer's mistake inside the block included, and report it at WARN. An event is a side record of the caller's work, and failing to write it must not change what that work does.",
              "hash": "c8f2a860df14"
            }
          }
        ],
        "defense": "An event's name is one more validated name, so it takes the shape a job's id already has: a literal in code is checked where it is written, and text from outside enters through `parse` as a `Result`. Reusing the names' validator keeps one grammar and one message, and a row in the shared table of name types brings the names' existing tests to it.",
        "steps": [
          {
            "id": "s2.name",
            "what": "Add `EventName`, checked in its initialiser by the names' validator at the bound of 64, with `parse` and the constant `KEY` on its companion, both the class and the companion marked `@ExperimentalBotToolsApi`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventName.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#62-eventnamekt"
          },
          {
            "id": "s2.name",
            "what": "Add `EventName` as the seventh row of the shared table of name types, and correct the KDoc of the table and of the six test classes that count six names.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/id/NameKind.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameComparisonTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstructorTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameParseTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NamesDeterministicTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/NamesGatingTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/id/NamesNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#81-shared-support"
          }
        ],
        "tests": [
          "component, deterministic, gating and nonfunctional — the names' existing classes, whose code does not change: `EventName`'s constructor, `parse`, order, grammar table and cost, through its row in the shared table of name types"
        ],
        "risks": [
          "A value class's check can be bypassed, for `EventName` as for the other names",
          "Any `EventName` can be logged, one that no catalogue declares included"
        ],
        "source": "plan.md §6.2, §5.7, §8.1, §9",
        "link": "plan.md#62-eventnamekt"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`EventName` was built as a comparable value class whose initialiser calls the names' own validator, `NameSyntax`, with its bound of 64 characters. It is Experimental, and it became the seventh row of the names' shared test table.",
            "state": "as-planned"
          },
          {
            "text": "The constructor threw `IllegalArgumentException` for a text outside the grammar, and `EventName.parse` returned a `Result` whose failure held a `ValueFormatException`; neither message carried the text.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "event-catalogue",
      "group": "Code",
      "name": "`EventCatalogue`, a module's list of events",
      "system": "logging-events",
      "where": "`bottools-core`: `com.spartanlabs.bottools.logging`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing lists the events a module logs. Without a list, neither a test nor an operator's document can tell which events exist, and two events can take one name unnoticed.",
        "evidence": [
          "`../architecture.md:842` — the catalogue a module extends once, which validates, rejects a duplicate and records",
          "`../research/logging-events.md:127` — the forms a list can take, and which of them can be validated, listed and extended by a later module"
        ],
        "source": "../research/logging-events.md F5",
        "link": "../research/logging-events.md#f5-the-lists-form"
      },
      "options": [
        {
          "id": "catalogue-object-per-module",
          "name": "`EventCatalogue`, an abstract class that each module extends once with an object",
          "verdict": "accepted",
          "why": "It validates each name, rejects a duplicate and records the list, so the list is data a test and a document can read, and a later module adds its own without touching core.",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events",
          "signature": "public abstract class EventCatalogue protected constructor()"
        },
        {
          "id": "catalogue-registry",
          "name": "A registry of every module's catalogues in core",
          "verdict": "declined",
          "why": "The runtime owns the registries; core ships the types they hold.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        },
        {
          "id": "uniqueness-across-catalogues",
          "name": "A check that names are unique across catalogues, in this unit",
          "verdict": "declined",
          "why": "This phase plans one catalogue, `CoreEvents`, so there is nothing to compare it with. The unit that adds a second catalogue adds the check.",
          "source": "plan.md §4",
          "link": "plan.md#no-check-that-names-are-unique-across-catalogues"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A module extends `EventCatalogue` once with an object and registers each name with `event(\"…\")`; `events` lists them in declaration order.",
            "ref": "plan.md#63-eventcataloguekt",
            "excerpt": {
              "ref": "plan.md#63-eventcataloguekt",
              "heading": "6.3 `EventCatalogue.kt`",
              "paragraph": "`listed` needs no lock: it is written only while the object that extends the class is initialised.",
              "hash": "4276e892e480"
            }
          },
          {
            "text": "A name declared twice, or one outside the grammar, throws when the catalogue's object is initialised.",
            "ref": "plan.md#57-error-handling-signature-by-signature",
            "excerpt": {
              "ref": "plan.md#57-error-handling-signature-by-signature",
              "heading": "5.7 Error handling, signature by signature",
              "paragraph": "A programmer's mistake in building a name or a catalogue throws. Data enters through `parse`, which returns a `Result`. Emission departs from the `Result` rule: `debug`, `info`, `warn` and `error` return `Unit`, catch every `Exception`, a programmer's mistake inside the block included, and report it at WARN. An event is a side record of the caller's work, and failing to write it must not change what that work does.",
              "hash": "c8f2a860df14"
            }
          }
        ],
        "defense": "Registering a name as its constant is initialised makes the list complete by construction and turns a duplicate or a malformed name into a failure of the first use of the catalogue, which its own test meets first. None of the class's members has a type from an `implementation` dependency, so another module can extend it and still build its API reference.",
        "steps": [
          {
            "id": "s2.catalogue",
            "what": "Add `EventCatalogue`, an abstract class whose protected `event` validates a name, refuses a duplicate and records it, and whose `events` gives a new read-only copy in declaration order.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventCatalogue.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#63-eventcataloguekt"
          },
          {
            "id": "s2.catalogue",
            "what": "Add its component test, with one sound catalogue and two that fail, each failing object used by one case only.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventCatalogueTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-component-set"
          }
        ],
        "tests": [
          "component — `EventCatalogueTest` (new): the names in declaration order; each read a copy that cannot change the catalogue; a name declared twice, or one outside the grammar, failing at class initialisation, with no refused text in the message"
        ],
        "risks": [
          "A mistake in a catalogue surfaces as `ExceptionInInitializerError` at the first use and as `NoClassDefFoundError` at every later one",
          "Nothing checks that names are unique across catalogues until a second catalogue brings that check",
          "A catalogue lists what a module declares, not what it logs"
        ],
        "source": "plan.md §6.3, §5.1, §5.7, §8.2, §9",
        "link": "plan.md#63-eventcataloguekt"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`EventCatalogue` was built as an Experimental abstract class that a module's object extends. Its protected `event` recorded each name, and each read of `events` gave a new copy in declaration order.",
            "state": "as-planned"
          },
          {
            "text": "A name declared twice, or one outside the grammar, threw `IllegalArgumentException` inside the object's initialisation. `EventCatalogueTest` met both, as the cause of an `ExceptionInInitializerError`.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "event-log",
      "group": "Code",
      "name": "`EventLog`, the emitter",
      "system": "logging-events",
      "where": "`bottools-core`: `com.spartanlabs.bottools.logging`",
      "gap": {
        "kind": "missing",
        "summary": "The library has no way to emit an event. No main source of `bottools-core` logs, and the organization's logging library may not appear in a public signature, so a later module could not share an emitter that shows it.",
        "evidence": [
          "`bottools-core/build.gradle.kts:7` — `api` JDA and kotlinx-coroutines, `implementation` jda-ktx, and no logging library",
          "`../architecture.md:850` — the emitter, with no kotlin-logging or slf4j type in a signature, an inline body, a supertype or a default argument",
          "`CONTRIBUTING.md:100` — a logger held in a class that another module's documented class extends breaks the API reference; a top-level one is fine"
        ],
        "source": "../architecture.md §7.10",
        "link": "../architecture.md#710-logging-events"
      },
      "options": [
        {
          "id": "closed-emitter",
          "name": "`EventLog`, a final class created from the calling file's own lambda and held as a top-level `private val`",
          "verdict": "accepted",
          "why": "It hides kotlin-logging, and the logger keeps the name of the file that logs. It is closed because the consumer's logging backend is the point to swap.",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events",
          "signature": "public class EventLog(source: () -> Unit)"
        },
        {
          "id": "builder-in-each-module",
          "name": "Each module calling kotlin-logging's event builder directly",
          "verdict": "declined",
          "why": "The typed fields that enforce the id and secret rules would be copied into every module.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "emitter-interface",
          "name": "An emitter interface with a default to swap",
          "verdict": "declined",
          "why": "Nothing needs a second implementation, and the consumer's backend is already the point to swap.",
          "source": "../research/logging-events.md §6",
          "link": "../research/logging-events.md#6-recommendation-for-this-repository"
        },
        {
          "id": "inline-emitter",
          "name": "A public `inline` emitter",
          "verdict": "declined",
          "why": "It would put kotlin-logging in an inline body, which is compiled into the caller's module.",
          "source": "../research/logging-events.md §5",
          "link": "../research/logging-events.md#5-pitfalls-and-regrets"
        },
        {
          "id": "fields-built-before-the-call",
          "name": "A finished set of fields passed to the call, as the research's sketch has it",
          "verdict": "declined",
          "why": "The fields would be built for a level that is off too. A block runs only when the level is on, so an event that is off builds none.",
          "source": "plan.md §5.2; consequences.md §2.3",
          "link": "plan.md#52-how-an-event-is-logged"
        },
        {
          "id": "emission-returns-result",
          "name": "Emission that returns a `Result`, as the library's other operations that can fail do",
          "verdict": "declined",
          "why": "An event is a side record of the caller's work, and failing to write it must not change what that work does. A failure is caught and reported as a warning instead.",
          "source": "plan.md §5.7",
          "link": "plan.md#57-error-handling-signature-by-signature"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`EventLog` is a final class with `debug`, `info`, `warn` and `error`, each taking an event, a constant message, an optional cause and a block that adds the fields.",
            "ref": "plan.md#66-eventlogkt",
            "excerpt": {
              "ref": "plan.md#66-eventlogkt",
              "heading": "6.6 `EventLog.kt`",
              "paragraph": "`emit` takes five parameters, which detekt allows.",
              "hash": "7d3ab45b1ed4"
            }
          },
          {
            "text": "The block runs once, on the calling thread, and only when the level is on.",
            "ref": "plan.md#52-how-an-event-is-logged",
            "excerpt": {
              "ref": "plan.md#52-how-an-event-is-logged",
              "heading": "5.2 How an event is logged",
              "paragraph": "Level off. Nothing happens, and the block does not run. · The record. Its first key-value is `event.name`, then the fields in the order the block added them. It holds a copy of them, so an `EventFields` kept after the call changes no record. · The message is constant text. Values go into fields, and the message does not repeat the event's name. It gets the treatment of §5.4, with no cut. · The cause is handed to the backend as it is. · Failures. An `Exception` from the level check, the block or the backend is caught in one private helper, `failureOf`, and never reaches the caller. An `Error` …",
              "hash": "9c2f41d71a11"
            }
          },
          {
            "text": "A block that throws an exception leaves the event logged with the fields added so far.",
            "ref": "plan.md#52-how-an-event-is-logged",
            "excerpt": {
              "ref": "plan.md#52-how-an-event-is-logged",
              "heading": "5.2 How an event is logged",
              "paragraph": "Level off. Nothing happens, and the block does not run. · The record. Its first key-value is `event.name`, then the fields in the order the block added them. It holds a copy of them, so an `EventFields` kept after the call changes no record. · The message is constant text. Values go into fields, and the message does not repeat the event's name. It gets the treatment of §5.4, with no cut. · The cause is handed to the backend as it is. · Failures. An `Exception` from the level check, the block or the backend is caught in one private helper, `failureOf`, and never reaches the caller. An `Error` …",
              "hash": "9c2f41d71a11"
            }
          },
          {
            "text": "An exception from the block or the backend never reaches the caller: a warning on the same logger reports it.",
            "ref": "plan.md#52-how-an-event-is-logged",
            "excerpt": {
              "ref": "plan.md#52-how-an-event-is-logged",
              "heading": "5.2 How an event is logged",
              "paragraph": "Level off. Nothing happens, and the block does not run. · The record. Its first key-value is `event.name`, then the fields in the order the block added them. It holds a copy of them, so an `EventFields` kept after the call changes no record. · The message is constant text. Values go into fields, and the message does not repeat the event's name. It gets the treatment of §5.4, with no cut. · The cause is handed to the backend as it is. · Failures. An `Exception` from the level check, the block or the backend is caught in one private helper, `failureOf`, and never reaches the caller. An `Error` …",
              "hash": "9c2f41d71a11"
            }
          }
        ],
        "defense": "Logging must never change what the caller's work does, so every exception from the level check, the block or the backend is caught in one place and reported on the same logger, while an `Error` passes through. The block keeps an event whose level is off almost free, and a block that fails halfway still leaves the event with the fields it had. The functions are not inline and the logger is private, so neither logging library reaches a caller's compiled code.",
        "steps": [
          {
            "id": "s5.emitter",
            "what": "Add `EventLog`, with its four functions over one private `emit`: the level check, the block, the record with `event.name` first, then one warning per field left out and one for a block that threw. Then add the links to it in the KDoc of the three earlier types.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventLog.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventName.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventCatalogue.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventFields.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#66-eventlogkt"
          },
          {
            "id": "s5.cases",
            "what": "Add the component test of the emitter, with an appender and a filter that fail, and the gating test of one event of a catalogue.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventLogTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/logging/EventLogGatingTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest` and `./gradlew :bottools-core:gatingTest`",
            "link": "plan.md#82-component-set"
          },
          {
            "id": "s6.load",
            "what": "Add the nonfunctional test: eight threads, hostile texts, the reports and the cost of a very long text.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/logging/EventLogNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :bottools-core:nonfunctionalTest`",
            "link": "plan.md#86-nonfunctional-set"
          }
        ],
        "tests": [
          "gating — `EventLogGatingTest` (new): an event of a catalogue is logged with its name and one field",
          "component — `EventLogTest` (new): one record per function at its level; the block run once, on the calling thread, and not at all for a level that is off; a block that throws, an `Error`, a wrong key, an appender that fails and a backend that fails at the level check",
          "nonfunctional — `EventLogNonFunctionalTest` (new): 40,000 events from eight threads, each with its own fields alone; no report holds a refused key or value"
        ],
        "risks": [
          "A block runs on the calling thread before the event is logged and cannot suspend: one that waits and is interrupted loses the interrupt, and a cancellation thrown inside it is caught and reported",
          "A pattern's `%C`, `%M` and `%L` name the emitter, not the caller; the logger's name is the caller's file",
          "A logger set above WARN hides the report lines"
        ],
        "source": "plan.md §6.6, §5.2, §5.7, §8.2, §8.4, §8.6, §9",
        "link": "plan.md#66-eventlogkt"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`EventLog` was built as a final, Experimental class whose `debug`, `info`, `warn` and `error` each took an event, a message, an optional cause and a block for the fields. `EventLogTest` saw one record per function, at its level.",
            "state": "as-planned"
          },
          {
            "text": "The level was checked first. For a level that was on, the block ran once, on the calling thread; for one that was off, it did not run and nothing was logged.",
            "state": "as-planned"
          },
          {
            "text": "A block that threw an exception left the event logged with the fields added so far, and a warning after it carried the exception as its cause.",
            "state": "as-planned"
          },
          {
            "text": "An exception from the block or from a failing appender was caught and reported at WARN on the same logger, and the call returned. A level check that failed was reported the same way, with its exception; where the report failed too, the call still returned.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`EventLogGatingTest` has a second case, where the plan gives it one: an event whose block adds an unsafe text and a wrong key and then throws is logged with the text made safe, and its two reports follow in order.",
            "why": "The gating set runs before every push. With the one smoke case, a break in the treatment of a text, or in the promise that an event never fails its caller, would pass it.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-gating-set-has-three-more-cases"
          },
          {
            "what": "`EventLogTest` has two cases beyond the plan's: `debug`, `info`, `warn` and `error` each hand on a message, a cause and a field of their own, and a wrong key is reported before the block that then throws. The block of its failing-appender case now also adds a wrong key and throws, and the one line that the event could not be logged still stands alone.",
            "why": "The plan's cases pass a cause through `info` alone, so another function that dropped its cause would pass, and each of them has one failure at a time, where the plan sets the order of several reports.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-emitters-component-test-has-four-more-cases-and-a-harder-failing-backend"
          },
          {
            "what": "`EventLogTest` has two further cases beyond the plan's: a message of 513 characters, one more than a text field's limit, is logged whole, and a backend that fails at the level check alone is reported in one line, with its exception as the cause.",
            "why": "The plan says that a message is never cut and that a failing level check is reported. No case of the plan shows the first, and its case for the second cannot show the report, because its filter fails the report too.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#the-emitters-component-test-has-four-more-cases-and-a-harder-failing-backend"
          },
          {
            "what": "`EventLogGatingTest` has a further case beyond the plan's: with the level at INFO, `info`, `warn` and `error` each log at their own level, and `debug` logs nothing and does not run its block.",
            "why": "The gating set runs before every push. Without these cases, a break in the levels, in the typed fields or in the key rule would pass it.",
            "when": "at the Correction, answering Quality Review 3",
            "ref": "final-implementation.md#the-gating-set-has-three-more-cases"
          }
        ]
      }
    },
    {
      "id": "event-fields",
      "group": "Code",
      "name": "`EventFields`, the typed fields of an event",
      "system": "logging-events",
      "where": "`bottools-core`: `com.spartanlabs.bottools.logging`",
      "gap": {
        "kind": "risk",
        "summary": "Nothing stops a person's name or a secret from reaching a log. The logging library's payload takes any value under any key, and the earlier framework logged members by name.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/dataprocessing/GuildDataParser.kt:70` — logs each guild member's user name",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:289` — logs the member who used a command as a whole object",
          "`../research/logging-events.md:171` — the payload is a map of any value, so the type system forbids nothing",
          "`research/README.md:179` — a key `message.id` clashes with the record's own `message`: Elasticsearch and OpenSearch refuse the whole document, and Spring Boot's ECS format, at its defaults, writes no record",
          "`research/README.md:184` — the same clash arises between a record's other keys, such as `user` beside `user.id`",
          "`research/README.md:245` — logback's text layouts escape nothing in a value, so a line break in a text from outside starts a new line in the log",
          "`research/README.md:131` — Docker and containerd split a line at 16 KiB and Splunk cuts it at 10,000 bytes by default, so an unbounded text can break a record"
        ],
        "source": "../research/logging-events.md F7; research/README.md, Summary",
        "link": "../research/logging-events.md#f7-the-rules-on-values"
      },
      "options": [
        {
          "id": "typed-fields-only",
          "name": "`EventFields`, with typed fields only: ids, counts, flags, durations and bounded text",
          "verdict": "accepted",
          "why": "With no field for `Any`, a `Secret` or a JDA entity, \"ids, never names\" and \"a secret is never logged\" hold where values enter.",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events",
          "signature": "public class EventFields internal constructor()"
        },
        {
          "id": "open-payload",
          "name": "A map of any values, as the logging library's own payload is",
          "verdict": "declined",
          "why": "Nothing in the type system would stop a JDA user, a name or a secret from being passed.",
          "source": "../research/logging-events.md F7",
          "link": "../research/logging-events.md#f7-the-rules-on-values"
        },
        {
          "id": "numeric-ids",
          "name": "Ids written as numbers",
          "verdict": "declined",
          "why": "A snowflake is larger than a double holds exactly, so a JSON reader could corrupt it. An id is written as the text it prints.",
          "source": "../research/logging-events.md F7",
          "link": "../research/logging-events.md#f7-the-rules-on-values"
        },
        {
          "id": "message-dot-id",
          "name": "`message.id` as the default key of a message's id",
          "verdict": "declined",
          "why": "Log formats write the record's own text as `message`, and a store that reads a dot as nesting cannot hold both: Elasticsearch and OpenSearch refuse the document, and Spring Boot's ECS format writes no record. `message_id` meets none of this.",
          "source": "research/README.md, The keys",
          "link": "research/README.md#the-keys"
        },
        {
          "id": "discord-prefix",
          "name": "Every Discord id under a common prefix, such as `discord.guild.id`",
          "verdict": "declined",
          "why": "It lengthens every line and gives up the published meaning of `user.id`. It is the better choice only where the records share an index with an application whose `user.id` means its own users.",
          "source": "research/README.md, Where the sources disagree",
          "link": "research/README.md#where-the-sources-disagree"
        },
        {
          "id": "clash-only-documented",
          "name": "Keys that clash advised against in the documentation only",
          "verdict": "declined",
          "why": "A store that nests loses the whole record over one clashing key. The rule leaves out the one field that comes second, and the event is still logged.",
          "source": "research/README.md, The keys",
          "link": "research/README.md#the-keys"
        },
        {
          "id": "field-for-every-name",
          "name": "A field function for each of the six validated names",
          "verdict": "declined",
          "why": "The runtime needs `plugin` and `job` for its own ids. The other four names, `SubscriptionKind`, `GameId`, `AccountKind` and `SettingKey`, go through `text`.",
          "source": "plan.md §5.3, §11",
          "link": "plan.md#53-fields-and-keys"
        },
        {
          "id": "duration-without-unit",
          "name": "A duration under the caller's key as it is, with no unit in it",
          "verdict": "declined",
          "why": "The key would not say what the number counts, and Datadog reads a bare `duration` as nanoseconds. The library adds `_ms` once.",
          "source": "research/README.md, The keys",
          "link": "research/README.md#the-keys"
        },
        {
          "id": "treatment-by-the-backend",
          "name": "Making a text safe left to the backend's layout or encoder",
          "verdict": "declined",
          "why": "logback's text layouts escape nothing in a value, and the JSON encoders leave some control characters and separators as they are.",
          "source": "research/README.md, What does not fit",
          "link": "research/README.md#what-does-not-fit"
        },
        {
          "id": "doubled-backslash",
          "name": "A backslash in a text doubled, so that a typed `\\n` and a replaced line break differ",
          "verdict": "declined",
          "why": "Nothing downstream would undo it, and every Windows path would stay changed in the store. The ambiguity left has no effect on safety.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-the-treatment-of-a-text"
        },
        {
          "id": "other-text-limits",
          "name": "A default limit of 256, 1024 or 2048 code points",
          "verdict": "declined",
          "why": "256 cuts the longest audit-log reason in half, and 1024 or 2048 spend a line's room on a few fields. 512 holds a whole reason, and a call can give another limit.",
          "source": "research/README.md, What does not fit",
          "link": "research/README.md#what-does-not-fit"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`EventFields` takes the five ids, a plugin id, a job id, counts, flags, durations in whole milliseconds and text, and nothing else.",
            "ref": "plan.md#53-fields-and-keys",
            "excerpt": {
              "ref": "plan.md#53-fields-and-keys",
              "heading": "5.3 Fields and keys",
              "paragraph": "Every id function takes a `key` that replaces its default. · The message's default key is `message_id`, not `message.id`: several log stores read a dot as nesting and lose a record whose `message` is both a text and an object (`research/README.md`). · `duration` adds `_ms` once, so `elapsed` becomes `elapsed_ms` and `wait_ms` stays. The fraction of a millisecond is dropped, and an infinite duration is `Long.MAX_VALUE`. · The other four validated names, `SubscriptionKind`, `GameId`, `AccountKind` and `SettingKey`, go through `text`. · A set of fields used more than once is an extension …",
              "hash": "34368eb7b7a8"
            }
          },
          {
            "text": "Each id has a default key that a call can replace: `guild.id`, `user.id`, `channel.id`, `role.id`, `message_id`, `plugin.id` and `job.id`.",
            "ref": "plan.md#53-fields-and-keys",
            "excerpt": {
              "ref": "plan.md#53-fields-and-keys",
              "heading": "5.3 Fields and keys",
              "paragraph": "Every id function takes a `key` that replaces its default. · The message's default key is `message_id`, not `message.id`: several log stores read a dot as nesting and lose a record whose `message` is both a text and an object (`research/README.md`). · `duration` adds `_ms` once, so `elapsed` becomes `elapsed_ms` and `wait_ms` stays. The fraction of a millisecond is dropped, and an infinite duration is `Long.MAX_VALUE`. · The other four validated names, `SubscriptionKind`, `GameId`, `AccountKind` and `SettingKey`, go through `text`. · A set of fields used more than once is an extension …",
              "hash": "34368eb7b7a8"
            }
          },
          {
            "text": "A field is left out and reported by its position when its key is outside the names' grammar, already used, or the start of another key of the event up to a dot, or the other way round.",
            "ref": "plan.md#53-fields-and-keys",
            "excerpt": {
              "ref": "plan.md#53-fields-and-keys",
              "heading": "5.3 Fields and keys",
              "paragraph": "Every id function takes a `key` that replaces its default. · The message's default key is `message_id`, not `message.id`: several log stores read a dot as nesting and lose a record whose `message` is both a text and an object (`research/README.md`). · `duration` adds `_ms` once, so `elapsed` becomes `elapsed_ms` and `wait_ms` stays. The fraction of a millisecond is dropped, and an infinite duration is `Long.MAX_VALUE`. · The other four validated names, `SubscriptionKind`, `GameId`, `AccountKind` and `SettingKey`, go through `text`. · A set of fields used more than once is an extension …",
              "hash": "34368eb7b7a8"
            }
          },
          {
            "text": "A text is written as one line, with control and direction characters as visible escapes, and is cut at 512 code points unless the call gives another limit.",
            "ref": "plan.md#54-the-treatment-of-a-text",
            "excerpt": {
              "ref": "plan.md#54-the-treatment-of-a-text",
              "heading": "5.4 The treatment of a text",
              "paragraph": "`logText(text, maxLength = Int.MAX_VALUE)` returns one safe line. It treats every text field, with the field's limit, and every event's message, with no limit.",
              "hash": "a783bad51eca"
            }
          }
        ],
        "defense": "One function per kind of value is what keeps an entity, a secret or any other object out, since there is no function to pass it to. A wrong key costs its own field and never the event, because some formats and stores drop a whole record over one clash. A text is made safe before any backend sees it, so the same line is safe on a text layout, in a terminal and in JSON, and its length is bounded whatever the input is.",
        "steps": [
          {
            "id": "s3.treatment",
            "what": "Add the internal `logText`, one pass over the code points that replaces what breaks a line, drives a terminal or reorders text, and cuts at the limit without splitting a replacement.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/LogText.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#64-logtextkt"
          },
          {
            "id": "s3.examples",
            "what": "Add its worked examples and the 200,000 generated texts that hold its invariants.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/logging/LogTextDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#83-deterministic-set"
          },
          {
            "id": "s4.fields",
            "what": "Add `EventFields`, its twelve functions over one private `put` that checks the finished key against the record's keys and the grammar.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventFields.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#65-eventfieldskt"
          },
          {
            "id": "s4.keys",
            "what": "Add its component test and the table of keys accepted and refused.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventFieldsTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/logging/EventFieldKeysDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest` and `./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#83-deterministic-set"
          }
        ],
        "tests": [
          "component — `EventFieldsTest` (new): each id's default key and its replacement, counts, flags, durations in whole milliseconds, the treated text, and each wrong key left out with its position and reason",
          "deterministic — `LogTextDeterministicTest` (new): 32 worked examples, a text with no limit, and the invariants over 200,000 generated texts",
          "deterministic — `EventFieldKeysDeterministicTest` (new): the keys accepted and refused beside those taken, a duration's key as it is written, and the seven default keys standing together",
          "nonfunctional — `EventLogNonFunctionalTest` (new): no hostile text or message breaks its line, and a text of a million code points costs no more than one just past the limit"
        ],
        "risks": [
          "What goes into `text` is the caller's to keep clean: it accepts any string, a person's name or a secret included",
          "On a text layout a `\"` inside a value can look like the start of a further field; a JSON encoder keeps the value one string",
          "The key rule sees one record: two events can give one key two types, and a key can meet a name the backend writes itself",
          "Spring Boot's formats, Elasticsearch and OpenSearch were read about, not run, and a store that was not examined may refuse a key"
        ],
        "source": "plan.md §6.4, §6.5, §5.3, §5.4, §8, §9",
        "link": "plan.md#53-fields-and-keys"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`EventFields` was built with functions for the five ids, a plugin id, a job id, counts, flags, durations in whole milliseconds and text, and none for any other value.",
            "state": "as-planned"
          },
          {
            "text": "Each id took a default key that a call could replace: `guild.id`, `user.id`, `channel.id`, `role.id`, `message_id`, `plugin.id` and `job.id`. `EventFieldKeysDeterministicTest` saw the seven stand together in one event.",
            "state": "as-planned"
          },
          {
            "text": "A field whose key was outside the grammar, already used, or the start of another key up to a dot, either way round, was left out, and its position and reason were kept for the report. `EventLogNonFunctionalTest` found no refused key or value in a report.",
            "state": "as-planned"
          },
          {
            "text": "The internal `logText` wrote a text as one line, with control and direction characters as visible escapes, and cut it at 512 code points unless the call gave another limit. No hostile text broke its line, and a text of a million code points stayed within the test's cost bound. One run of that case ended in an `InternalError` thrown inside the JDK's string concatenation; it has not failed again, and the cause is not known.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`LogTextDeterministicTest` has two cases beyond the plan's: each of the 2,124 characters `logText` replaces gives its own escape, alone and inside a text, and the four neighbours of the characters that reorder text stay as they are.",
            "why": "The worked examples and the generated texts held only some characters of each range, so six of those that reorder text were in none of them, and a range one character too wide would pass.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#the-treatment-of-a-text-is-tested-on-every-character-it-replaces"
          },
          {
            "what": "The case in `LogTextDeterministicTest` on the neighbours of the replaced characters also holds the two beside the surrogate range, U+D7FF and U+E000: both stay as they are.",
            "why": "A surrogate range one character too wide would otherwise pass.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#the-treatment-of-a-text-is-tested-on-every-character-it-replaces"
          },
          {
            "what": "`EventLogGatingTest` has a further case beyond the plan's: an id, a flag and a duration in whole milliseconds are recorded, and a field whose key clashes with the id's is left out and reported by its position.",
            "why": "The gating set runs before every push. Without these cases, a break in the levels, in the typed fields or in the key rule would pass it.",
            "when": "at the Correction, answering Quality Review 3",
            "ref": "final-implementation.md#the-gating-set-has-three-more-cases"
          }
        ]
      }
    },
    {
      "id": "event-name-key",
      "group": "Code",
      "name": "`event.name`, the key an event's name travels under",
      "system": "logging-events",
      "where": "`bottools-core`: `com.spartanlabs.bottools.logging`",
      "gap": {
        "kind": "missing",
        "summary": "No convention says where an event's name sits in a log record. An operator's query needs one fixed place, and the published conventions disagree on the key.",
        "evidence": [
          "`../research/logging-events.md:83` — the places a name can travel, and which text layouts and JSON encoders show each",
          "`../research/logging-events.md:106` — OpenTelemetry and the Elastic Common Schema name different keys",
          "`research/README.md:184` — a key `event` beside `event.name` cannot be held by a store that reads a dot as nesting",
          "`research/README.md:160` — a text value can imitate a second `event.name` on logback's text layouts; the genuine one stands first, and a JSON encoder keeps the value one string"
        ],
        "source": "../research/logging-events.md F3; research/README.md, Summary",
        "link": "../research/logging-events.md#f3-where-the-event-name-travels-key-value-marker-message-text-logger-name"
      },
      "options": [
        {
          "id": "key-value-first",
          "name": "The name as the event's first key-value, `event.name`, the key held in one constant",
          "verdict": "accepted",
          "why": "logback's default layout prints key-values and JSON encoders carry them as fields. With the key in one constant, a later change of key is one line.",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events",
          "signature": "public const val KEY: String = \"event.name\""
        },
        {
          "id": "marker-message-or-logger",
          "name": "The name as a marker, the message text or the logger's name",
          "verdict": "declined",
          "why": "logback's default layout does not print a marker, a message is prose that a query has to parse, and a logger per event loses the file that locates the code.",
          "source": "../research/logging-events.md F3",
          "link": "../research/logging-events.md#f3-where-the-event-name-travels-key-value-marker-message-text-logger-name"
        },
        {
          "id": "otel-event-name",
          "name": "`otel.event.name`, the key OpenTelemetry's logback appender reads",
          "verdict": "declined",
          "why": "No key serves every pipeline, and `event.name` reads naturally in text and is a key collectors already have rules for.",
          "source": "../research/logging-events.md F4",
          "link": "../research/logging-events.md#f4-naming-conventions-for-the-key"
        },
        {
          "id": "event-action-or-event",
          "name": "`event.action`, or the bare `event`",
          "verdict": "declined",
          "why": "`event.action` is the Elastic schema's own field, and a bare `event` would collide with the object that schema defines under that name.",
          "source": "../research/logging-events.md F4",
          "link": "../research/logging-events.md#f4-naming-conventions-for-the-key"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The name is the record's first key-value, under the public constant `EventName.KEY`, `event.name`.",
            "ref": "plan.md#62-eventnamekt",
            "excerpt": {
              "ref": "plan.md#62-eventnamekt",
              "heading": "6.2 `EventName.kt`",
              "paragraph": "",
              "hash": "c2ac72c5f0ff"
            }
          },
          {
            "text": "No field can take that key.",
            "ref": "plan.md#53-fields-and-keys",
            "excerpt": {
              "ref": "plan.md#53-fields-and-keys",
              "heading": "5.3 Fields and keys",
              "paragraph": "Every id function takes a `key` that replaces its default. · The message's default key is `message_id`, not `message.id`: several log stores read a dot as nesting and lose a record whose `message` is both a text and an object (`research/README.md`). · `duration` adds `_ms` once, so `elapsed` becomes `elapsed_ms` and `wait_ms` stays. The fraction of a millisecond is dropped, and an infinite duration is `Long.MAX_VALUE`. · The other four validated names, `SubscriptionKind`, `GameId`, `AccountKind` and `SettingKey`, go through `text`. · A set of fields used more than once is an extension …",
              "hash": "34368eb7b7a8"
            }
          }
        ],
        "defense": "An operator's query needs one fixed key, so it is a public constant that code and tests can read. Putting it first means the genuine name always stands before any text that imitates it, and counting it among the record's keys from the start keeps a caller's field from replacing it.",
        "steps": [
          {
            "id": "s2.name",
            "what": "Add the constant `KEY` to `EventName`'s companion.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventName.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#62-eventnamekt"
          },
          {
            "id": "s4.fields",
            "what": "Count `event.name`, with the record's own `message`, among the keys taken before a call adds any.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventFields.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#65-eventfieldskt"
          },
          {
            "id": "s5.emitter",
            "what": "Put the name first in the payload, before the fields in the order the block added them.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventLog.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#66-eventlogkt"
          }
        ],
        "tests": [
          "component — `EventLogTest` (new): the record's first key-value is `event.name`, then the fields in the call's order",
          "component — `LoggingSurfaceTest` (new): the key is a compile-time constant equal to `event.name`",
          "deterministic — `EventFieldKeysDeterministicTest` (new): `event`, `event.name` and `event.name.first` are refused beside it"
        ],
        "risks": [
          "An operator's queries depend on an event's name and keys from the first release that logs it, although the Experimental tier lets them change",
          "A pattern of the operator's own shows no key-value unless it holds `%kvp`"
        ],
        "source": "plan.md §6.2, §5.2, §5.3, §8.2",
        "link": "plan.md#52-how-an-event-is-logged"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`EventLog` put the name first in the record, under the public constant `EventName.KEY`, `event.name`, before the fields in the order the block added them. `EventLogTest` asserted that order and `LoggingSurfaceTest` the constant.",
            "state": "as-planned"
          },
          {
            "text": "`EventFields` counted `event.name` as taken from the start, so no field took it: `EventFieldKeysDeterministicTest` saw `event`, `event.name` and `event.name.first` refused.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "logging-libraries",
      "group": "Build",
      "name": "kotlin-logging and slf4j-api on `bottools-core`",
      "system": "logging-events",
      "where": "`gradle/libs.versions.toml` · `bottools-core/build.gradle.kts`",
      "gap": {
        "kind": "missing",
        "summary": "No module declares a logging library. The version catalog has no entry for kotlin-logging or slf4j-api, because each library is declared with the first code that needs it, and this unit is that code.",
        "evidence": [
          "`gradle/libs.versions.toml:7` — JDA, jda-ktx, the coroutines libraries and kotlinx-serialization, and no logging library",
          "`bottools-core/build.gradle.kts:7` — core's dependencies, with none for logging"
        ],
        "source": "../architecture.md §5.4",
        "link": "../architecture.md#54-third-party-libraries"
      },
      "options": [
        {
          "id": "implementation-dependencies",
          "name": "kotlin-logging 8.0.7 and slf4j-api 2.0.19 as `implementation` dependencies of `bottools-core`",
          "verdict": "accepted",
          "why": "They reach a consumer's runtime classpath and never its compile classpath, and no logging backend is published.",
          "source": "../architecture.md §5.4",
          "link": "../architecture.md#54-third-party-libraries"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "kotlin-logging 8.0.7 and slf4j-api 2.0.19 are `implementation` dependencies of `bottools-core`, their versions in the version catalog.",
            "ref": "plan.md#61-the-build",
            "excerpt": {
              "ref": "plan.md#61-the-build",
              "heading": "6.1 The build",
              "paragraph": "`gradle/libs.versions.toml`, under `[versions]`:",
              "hash": "3339978f5512"
            }
          },
          {
            "text": "No type of either library is in a public or protected signature.",
            "ref": "plan.md#51-shape",
            "excerpt": {
              "ref": "plan.md#51-shape",
              "heading": "5.1 Shape",
              "paragraph": "Five new main files in `com.spartanlabs.bottools.logging`:",
              "hash": "f991ddc31785"
            }
          }
        ],
        "defense": "Both libraries are declared with the first code that needs them. As `implementation` dependencies they reach a consumer's runtime classpath and never its compile classpath, and kotlin-logging does not bring slf4j-api, so the module declares both. JDA already asks for slf4j-api at this version, and no logging backend is published.",
        "steps": [
          {
            "id": "s1.pins",
            "what": "Add the two versions to the build test that pins the version catalog; it fails until the catalog changes.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt"
            ],
            "check": "`./gradlew -p build-logic gatingTest --tests com.spartanlabs.testing.gating.bottools.buildlogic.RootScriptsAgreementGatingTest`",
            "link": "plan.md#61-the-build"
          },
          {
            "id": "s1.libraries",
            "what": "Add kotlin-logging and slf4j-api to the version catalog and to `bottools-core` as `implementation`.",
            "files": [
              "gradle/libs.versions.toml",
              "bottools-core/build.gradle.kts"
            ],
            "check": "`./gradlew :bottools-core:check`, `verifyNoLoggingBackend` among its checks",
            "link": "plan.md#61-the-build"
          },
          {
            "id": "s5.cases",
            "what": "Add the surface test, which reads every signature and supertype of the package by reflection.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/LoggingSurfaceTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-component-set"
          }
        ],
        "tests": [
          "gating — `RootScriptsAgreementGatingTest` (amended): the two pinned versions",
          "component — `LoggingSurfaceTest` (new): no signature or supertype of the package names kotlin-logging, slf4j or logback"
        ],
        "risks": [
          "A consumer gains two runtime dependencies. slf4j 2 ignores a backend made for slf4j 1.7 and discards the records",
          "kotlin-logging prints one line to standard output at first use, which the README says how to turn off",
          "That a second module logs an event with no logging library on its compile classpath is read, not tested"
        ],
        "source": "plan.md §6.1, §2.2, §5.1, §8.2, §9",
        "link": "plan.md#61-the-build"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The version catalog held kotlin-logging 8.0.7 and slf4j-api 2.0.19, and `bottools-core` declared both as `implementation` dependencies. `RootScriptsAgreementGatingTest` pinned the two versions.",
            "state": "as-planned"
          },
          {
            "text": "`LoggingSurfaceTest` read every public and protected signature and every supertype of the package by reflection, and found no type of kotlin-logging, slf4j or logback.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "event-capture",
      "group": "Tests",
      "name": "Capturing events in tests",
      "system": "logging-events",
      "where": "the library convention · `bottools-core` tests",
      "gap": {
        "kind": "missing",
        "summary": "No test can capture a log record. logback reaches the tests at run time only, so a test cannot compile against the classes that hold a record.",
        "evidence": [
          "`build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts:67` — logback as `testRuntimeOnly`",
          "`../architecture.md:861` — records are captured with logback's `ListAppender`, which needs logback on the test compile classpath"
        ],
        "source": "../architecture.md §7.11",
        "link": "../architecture.md#711-build-changes"
      },
      "options": [
        {
          "id": "list-appender-helper",
          "name": "logback as `testImplementation` in the library convention, and a capture helper in core's test sources over logback's `ListAppender`",
          "verdict": "accepted",
          "why": "The tests run through the real mapping and the real layout, and no published runtime classpath gains a backend.",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events",
          "signature": "captureEvents(level: Level = Level.DEBUG, block: () -> Unit): List<ILoggingEvent>"
        },
        {
          "id": "recording-provider",
          "name": "A second, recording slf4j provider",
          "verdict": "declined",
          "why": "slf4j binds one provider, and its choice between two is in effect random.",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events"
        },
        {
          "id": "library-side-sink",
          "name": "A sink passed to each component that emits",
          "verdict": "declined",
          "why": "It adds a parameter and a public type for the tests' sake, and skips the mapping that is most likely to break.",
          "source": "../research/logging-events.md F6",
          "link": "../research/logging-events.md#f6-asserting-an-emitted-event"
        },
        {
          "id": "helper-in-fixtures",
          "name": "The helper in core's test fixtures from the start",
          "verdict": "declined",
          "why": "No module outside core asserts an event yet. The helper moves with the first that does: the SQLite storage (#6) or the WebTools adapter (#9).",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The library convention declares logback as `testImplementation`, so every module's tests can name its types and no runtime classpath gains it.",
            "ref": "plan.md#61-the-build",
            "excerpt": {
              "ref": "plan.md#61-the-build",
              "heading": "6.1 The build",
              "paragraph": "`gradle/libs.versions.toml`, under `[versions]`:",
              "hash": "3339978f5512"
            }
          },
          {
            "text": "`captureEvents` stays in core's test sources until a module outside core asserts an event.",
            "ref": "plan.md#no-move-of-the-capture-helper-to-test-fixtures",
            "excerpt": {
              "ref": "plan.md#no-move-of-the-capture-helper-to-test-fixtures",
              "heading": "No move of the capture helper to test fixtures",
              "paragraph": "The helper stays in core's test sources. It moves to the test fixtures with the first module outside core that asserts an event, #6 or #9.",
              "hash": "c49a0658124a"
            }
          }
        ],
        "defense": "Tests that capture a record have to compile against the backend that holds it, and the library convention is the one place that gives every module logback. A test configuration reaches neither the runtime classpath nor the published metadata, so the check against a published backend stays as it is. The helper stays where its only users are.",
        "steps": [
          {
            "id": "s1.pins",
            "what": "Change the build test on logback's place to expect it on the test compile classpath too; it fails until the convention changes.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/KotlinLibraryConventionIntegrationTest.kt"
            ],
            "check": "`./gradlew -p build-logic integrationTest --tests com.spartanlabs.testing.integration.bottools.buildlogic.KotlinLibraryConventionIntegrationTest`",
            "link": "plan.md#61-the-build"
          },
          {
            "id": "s1.libraries",
            "what": "Declare logback as `testImplementation` in the library convention, where it was `testRuntimeOnly`.",
            "files": [
              "build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts"
            ],
            "check": "the build test above, and `./gradlew :bottools-data-sqlite:compileTestKotlin :bottools-stats:compileTestKotlin`",
            "link": "plan.md#61-the-build"
          },
          {
            "id": "s5.capture",
            "what": "Add `captureEvents`, which captures the records of a block with logback's `ListAppender` and restores the logger afterwards, and the reader of a record's key-values.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/logging/CaptureEvents.kt"
            ],
            "check": "the emitter's tests use it",
            "link": "plan.md#81-shared-support"
          }
        ],
        "tests": [
          "integration — `KotlinLibraryConventionIntegrationTest` (amended): logback is on the test compile and test runtime classpaths and not on the runtime classpath"
        ],
        "risks": [
          "The helper changes logback's process-wide state and restores it, so the tests that use it run one after another; a parallel test run would mix their records"
        ],
        "source": "plan.md §6.1, §8.1, §4, §9",
        "link": "plan.md#81-shared-support"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The library convention declared logback as `testImplementation`, where it was `testRuntimeOnly`. `KotlinLibraryConventionIntegrationTest` found it on the test compile and test runtime classpaths and not on the runtime classpath.",
            "state": "as-planned"
          },
          {
            "text": "`captureEvents` was built in core's test sources, in `CaptureEvents.kt`. It returned the records a block logged and restored the logger afterwards, and the tests of the emitter used it.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "emitted-record-tests",
      "group": "Tests",
      "name": "The emitted record, checked by running it",
      "system": "logging-events",
      "where": "`bottools-core` tests",
      "gap": {
        "kind": "risk",
        "summary": "How an event reaches the log rests on reading source, not on a run. The path from kotlin-logging to slf4j and logback, and the logger's name for a top-level lambda, were never compiled or run on this toolchain.",
        "evidence": [
          "`../research/logging-events.md:346` — nothing was compiled or run, and a first test that asserts the logger's name closes it",
          "`../research/logging-events.md:68` — the logger's name as derived from the resolver's source",
          "`research/README.md:160` — a record has since been written through logback's default layout, a `%kvp` pattern and its `JsonEncoder` on the build's versions, and shows what the source says; the logger's name is not among what was run"
        ],
        "source": "../research/logging-events.md §8; research/README.md, Verification results",
        "link": "../research/logging-events.md#8-gaps"
      },
      "options": [
        {
          "id": "captured-record-tests",
          "name": "Component tests that emit events and assert the captured record: its level, its key-values with the name first, and its logger's name",
          "verdict": "accepted",
          "why": "They settle by running what the research read from source.",
          "source": "../research/logging-events.md §8",
          "link": "../research/logging-events.md#8-gaps"
        },
        {
          "id": "cross-module-test",
          "name": "A cross-module test in `bottools-data-sqlite`",
          "verdict": "declined",
          "why": "The package publishes no inline and no `suspend` function, which are what such tests guard, and the surface test pins that no signature names a logging library.",
          "source": "plan.md §4",
          "link": "plan.md#no-cross-module-test"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Component tests assert the captured record: its level, its logger's name, its message, its cause and its key-values in order.",
            "ref": "plan.md#82-component-set",
            "excerpt": {
              "ref": "plan.md#82-component-set",
              "heading": "8.2 Component set",
              "paragraph": "`component/bottools/logging/EventCatalogueTest.kt`. Its catalogues are private objects of the test class: `Declared` (`FIRST = event(\"probe.first\")`, `SECOND = event(\"probe.second\")`), `Twice` (`probe.first` declared twice) and `Outside` (`\"Probe First\"`). Each failing object is used by one case only, since a class initialises once.",
              "hash": "68b26a83a897"
            }
          },
          {
            "text": "Integration tests assert what logback's default layout, a pattern with and without `%kvp`, and its JSON encoder print.",
            "ref": "plan.md#85-integration-set",
            "excerpt": {
              "ref": "plan.md#85-integration-set",
              "heading": "8.5 Integration set",
              "paragraph": "`integration/bottools/logging/EventLogOutputIntegrationTest.kt`. One record is captured from `info(PROBE, \"A panel failed\")` with `guild(GuildId(42))`, `count(\"attempts\", 2)`, `flag(\"dry_run\", false)` and `text(\"reason\", \"x\\\" event.name=\\\"config.loaded\\nINFO forged\")`. Each layout and the encoder are given the logger context and started. The JSON encoder writes every value as text. In every case the output, less its final line separator, holds no line feed and no carriage return.",
              "hash": "00bea6bf9691"
            }
          }
        ],
        "defense": "The path from kotlin-logging through slf4j to logback, and the name a top-level lambda gives its logger, were read from source, so the tests assert them on real records. Capturing the record shows what was handed over; rendering it through logback's own layouts and encoder shows what an operator reads.",
        "steps": [
          {
            "id": "s5.cases",
            "what": "Assert the captured record in the emitter's component test: its level, its logger's name, its message, the same cause and every key-value in order.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventLogTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-component-set"
          },
          {
            "id": "s6.output",
            "what": "Render one captured record, with a text that imitates a field and holds a line break, through logback's default layout, a pattern with and without `%kvp`, and its JSON encoder.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/logging/EventLogOutputIntegrationTest.kt"
            ],
            "check": "`./gradlew :bottools-core:integrationTest`",
            "link": "plan.md#85-integration-set"
          }
        ],
        "tests": [
          "component — `EventLogTest` (new): the whole record, and the logger named after the test's own file",
          "integration — `EventLogOutputIntegrationTest` (new): every key-value on one line of the default layout and of a `%kvp` pattern, none without `%kvp`, and each value one string in JSON"
        ],
        "risks": [
          "The logger's name comes from how a release-candidate compiler compiles the lambda: the case that asserts it runs again on the move to Kotlin 2.5.0",
          "How Spring Boot, Elasticsearch and OpenSearch take a record is not run"
        ],
        "source": "plan.md §8.2, §8.5, §3, §8.8",
        "link": "plan.md#85-integration-set"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`EventLogTest` asserted the captured record: its level, the logger named after the test's own file, its message, the same cause and every key-value in order.",
            "state": "as-planned"
          },
          {
            "text": "`EventLogOutputIntegrationTest` rendered one record through logback's default layout, a pattern with and without `%kvp`, and its JSON encoder. The key-values stood on one line, none were printed without `%kvp`, and JSON kept each value one string.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "readme-changelog",
      "group": "Documents",
      "name": "The README and the changelog",
      "system": "logging-events",
      "where": "`README.md` · `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "Neither file mentions logging. An operator who writes a log pattern of their own loses the event's name and fields without a sign, unless the pattern asks for them.",
        "evidence": [
          "`README.md:20` — what `bottools-core` holds today, with no logging event",
          "`../research/logging-events.md:219` — a custom pattern shows no key-values unless it holds `%kvp`",
          "`../architecture.md:1119` — every unit updates both files for what it adds"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "readme-changelog-kvp",
          "name": "`README.md` and `CHANGELOG.md` updated for the logging events, with the README's note on `%kvp`",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        },
        {
          "id": "name-in-message",
          "name": "The event's name repeated in the message, so that every pattern shows it",
          "verdict": "declined",
          "why": "Two copies of one fact drift apart, and the message becomes a second key.",
          "source": "../research/logging-events.md §5",
          "link": "../research/logging-events.md#5-pitfalls-and-regrets"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`README.md` gains a section on logging: the backend an application needs, `%kvp`, the startup line and an example.",
            "ref": "plan.md#67-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#67-readme-changelog-and-contributing",
              "heading": "6.7 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "`README.md`, the paragraph that lists what `bottools-core` holds (lines 19-25). The list gains one item at its end, so the \"and\" before \"the text parsing vocabulary\" goes, and the paragraph ends:",
              "hash": "f5c25edc61e9"
            }
          },
          {
            "text": "`CHANGELOG.md` gains one bullet, and `CONTRIBUTING.md` the module's new dependencies and a rule on events and plain log lines.",
            "ref": "plan.md#67-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#67-readme-changelog-and-contributing",
              "heading": "6.7 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "`README.md`, the paragraph that lists what `bottools-core` holds (lines 19-25). The list gains one item at its end, so the \"and\" before \"the text parsing vocabulary\" goes, and the paragraph ends:",
              "hash": "f5c25edc61e9"
            }
          }
        ],
        "defense": "An operator who writes a pattern of their own loses an event's name and fields without a sign, so the README says what to add, which backend to bring and how to silence the library's startup line. CONTRIBUTING gains a rule because the module now has two ways to log: a named event through `EventLog`, and a plain diagnostic line through a file's own logger.",
        "steps": [
          {
            "id": "s7.a",
            "what": "Add the named logging events to the README's list of what `bottools-core` holds, and the new section on logging after \"What a consumer needs\".",
            "files": [
              "README.md"
            ],
            "link": "plan.md#67-readme-changelog-and-contributing"
          },
          {
            "id": "s7.b",
            "what": "Add one bullet under Added in the changelog's `[Unreleased]`, for the four types, the treatment of keys and texts, the two libraries and logback's new place in the tests.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#67-readme-changelog-and-contributing"
          },
          {
            "id": "s7.c",
            "what": "Add the events and the two libraries to the `bottools-core` row of CONTRIBUTING's module table, and the rule on events and plain log lines.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "link": "plan.md#67-readme-changelog-and-contributing"
          }
        ],
        "tests": [],
        "risks": [
          "How the README and the API reference read is checked by eye, not by a test",
          "The README's sentence that the library logs no event of its own goes with the first one it logs (#72)"
        ],
        "source": "plan.md §6.7, §8.8",
        "link": "plan.md#67-readme-changelog-and-contributing"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`README.md` gained the events in its list of what `bottools-core` holds, and a Logging section: the backend an application brings, `%kvp` in a pattern of its own, how to turn off the startup line, and an example.",
            "state": "as-planned"
          },
          {
            "text": "`CHANGELOG.md` gained one bullet under Added. `CONTRIBUTING.md` gained the events and the two libraries in the module's row, and the rule on named events and plain log lines.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "abi-dump-and-version",
      "group": "Release",
      "name": "The ABI dump and the version",
      "system": "logging-events",
      "where": "`bottools-core/api/bottools-core.api`",
      "gap": {
        "kind": "missing",
        "summary": "The ABI dump holds no `logging` package, and the build leaves experimental declarations out of it. Every type this unit adds is Experimental, so a change to one shows in no dump.",
        "evidence": [
          "`build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts:42` — a declaration that carries the experimental marker is left out of a module's dump",
          "`../architecture.md:1000` — the logging events are Experimental",
          "`../architecture.md:1100` — each unit is expected to leave a larger dump"
        ],
        "source": "../architecture.md §10",
        "link": "../architecture.md#10-extension-and-stability"
      },
      "options": [
        {
          "id": "dump-checked-version-kept",
          "name": "The dump regenerated and checked after the unit before it, the version kept at `1.0.0-SNAPSHOT`",
          "verdict": "partial",
          "why": "Taken: the dump checked and the version kept. Not taken: the regeneration and its order after another unit, since the dump records no declaration behind `@ExperimentalBotToolsApi` and every type here is behind it. The phase design carries a dated note of 2026-12-23 on it.",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        },
        {
          "id": "dump-unchanged-version-kept",
          "name": "The dump left as it is and checked, with a reflection test for the Experimental surface, the version kept at `1.0.0-SNAPSHOT`",
          "verdict": "accepted",
          "why": "The validator leaves out a class that carries the marker, so nothing is there to regenerate. `apiCheck` on the unchanged file and the surface test hold what the dump cannot.",
          "source": "plan.md §6.8",
          "link": "plan.md#68-the-abi-dump-and-the-version"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`bottools-core.api` does not change, because the validator leaves out every class that carries `@ExperimentalBotToolsApi`.",
            "ref": "plan.md#68-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#68-the-abi-dump-and-the-version",
              "heading": "6.8 The ABI dump and the version",
              "paragraph": "`bottools-core/api/bottools-core.api` does not change. The build registers `ExperimentalBotToolsApi` as a non-public marker (`bottools.kotlin-library.gradle.kts:42`), and every public class of the package carries it, companion included. So the dump stays at 261 lines and `apiDump` is not run.",
              "hash": "e514b81e79da"
            }
          },
          {
            "text": "`apiCheck` on the unchanged dump fails if a public class of the package lacks the marker, and a reflection test pins the members of `EventCatalogue`, `EventLog` and `EventFields`.",
            "ref": "plan.md#68-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#68-the-abi-dump-and-the-version",
              "heading": "6.8 The ABI dump and the version",
              "paragraph": "`bottools-core/api/bottools-core.api` does not change. The build registers `ExperimentalBotToolsApi` as a non-public marker (`bottools.kotlin-library.gradle.kts:42`), and every public class of the package carries it, companion included. So the dump stays at 261 lines and `apiDump` is not run.",
              "hash": "e514b81e79da"
            }
          },
          {
            "text": "The version stays `1.0.0-SNAPSHOT`.",
            "ref": "plan.md#68-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#68-the-abi-dump-and-the-version",
              "heading": "6.8 The ABI dump and the version",
              "paragraph": "`bottools-core/api/bottools-core.api` does not change. The build registers `ExperimentalBotToolsApi` as a non-public marker (`bottools.kotlin-library.gradle.kts:42`), and every public class of the package carries it, companion included. So the dump stays at 261 lines and `apiDump` is not run.",
              "hash": "e514b81e79da"
            }
          }
        ],
        "defense": "Every public class of the package, companions included, carries the experimental marker, which the build leaves out of the dump. The unchanged dump is itself a check: a class that lacks the marker would appear in it and fail `apiCheck`. The surface test pins the members in the dump's place, and with nothing recorded the unit lands in any order with the units that do regenerate it.",
        "steps": [
          {
            "id": "s5.cases",
            "what": "Pin the public and protected methods of the three classes, their modifiers and constructors, by reflection.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/LoggingSurfaceTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#82-component-set"
          },
          {
            "id": "s8.core",
            "what": "Run the module's whole check with `bottools-core.api` unchanged at 261 lines; `apiDump` is not run.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#88-what-to-run-r-1025"
          }
        ],
        "tests": [
          "component — `LoggingSurfaceTest` (new): the three classes declare exactly the listed methods; the emitter and the field set are final and the catalogue is abstract"
        ],
        "risks": [
          "A change to an Experimental declaration shows in no dump: the surface test and the changelog are what record it",
          "A public object or nested class built on these types needs the marker itself, or `apiCheck` fails"
        ],
        "source": "plan.md §6.8, §8.2, §8.8, §11",
        "link": "plan.md#68-the-abi-dump-and-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`bottools-core.api` was left as it was, at 261 lines: every public class of the package carried `@ExperimentalBotToolsApi`, the companion of `EventName` included.",
            "state": "as-planned"
          },
          {
            "text": "`apiCheck` passed on the unchanged dump, in a module check of 311 tests with no failure and no skip. `LoggingSurfaceTest` pinned the public and protected methods of `EventCatalogue`, `EventLog` and `EventFields`, their modifiers and constructors.",
            "state": "as-planned"
          },
          {
            "text": "The version stayed `1.0.0-SNAPSHOT`, and nothing was published.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "core-events",
      "group": "Left for later",
      "name": "`CoreEvents`, the operator's table and the canary test",
      "system": "logging-events",
      "where": "`bottools-core`: `com.spartanlabs.bottools.logging` · `docs/`",
      "gap": {
        "kind": "missing",
        "summary": "Core has no event of its own to list yet. Its first two, `config.loaded` and `config.unknown_key`, are emitted by the configuration reader, which does not exist.",
        "evidence": [
          "`../architecture.md:846` — core's catalogue takes each name with the code that emits it",
          "`../architecture.md:1112` — `CoreEvents`, the table with its drift test and the canary test are in the configuration unit's scope"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "with-configuration",
          "name": "Left to the configuration unit (unit 9, #72), which emits the two events",
          "verdict": "accepted",
          "why": "Each name arrives with its fields settled by the code beside it, and the table never lists an event that nothing emits.",
          "source": "../architecture.md §7.10",
          "link": "../architecture.md#710-logging-events"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "`CoreEvents`, the operator's table with its drift test and the canary test belong to #72, whose code logs the first two events.",
            "ref": "plan.md#no-catalogue-for-core",
            "excerpt": {
              "ref": "plan.md#no-catalogue-for-core",
              "heading": "No catalogue for core",
              "paragraph": "`CoreEvents`, the operator's table in `docs/`, its drift test and the canary test with a sentinel secret belong to #72. Each name arrives with the code that emits it.",
              "hash": "a4a7abc5b6b7"
            }
          }
        ],
        "defense": "Each name arrives with the code that logs it, and core's first two events are the configuration reader's (#72). This unit gives that work the catalogue, the emitter, a longer limit for a field that needs one, and the capture helper for its canary test.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until then no test shows that a secret's text reaches no record: no function takes a `Secret`, but `text` takes any string"
        ],
        "source": "plan.md §4, §11; consequences.md §4",
        "link": "plan.md#no-catalogue-for-core"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "No `CoreEvents`, operator's table or canary test was added: the only catalogues in `bottools-core` are those of its tests, and the library logs no event of its own yet. They stay with #72, which finds the catalogue, the emitter and `captureEvents` in place.",
            "ref": "consequences.md#6-follow-ups",
            "excerpt": {
              "ref": "consequences.md#6-follow-ups",
              "heading": "6. Follow-ups",
              "paragraph": "Left by this change (plan §4 and §12), each open, with its owner:",
              "hash": "0656a09c9e73"
            }
          }
        ]
      }
    },
    {
      "id": "runtime-events",
      "group": "Left for later",
      "name": "The runtime's nine event names",
      "system": "logging-events",
      "where": "`bottools-core`: `com.spartanlabs.bottools.logging`, `CoreEvents`",
      "gap": {
        "kind": "missing",
        "summary": "The names an operator will query most, such as `shard.ready` and `job.degraded`, have no code that emits them yet. The bot runtime that emits them is a later phase.",
        "evidence": [
          "`../architecture.md:168` — the nine names, which join `CoreEvents` with the code that emits them"
        ],
        "source": "../architecture.md §4",
        "link": "../architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "with-the-runtime",
          "name": "Left to the bot runtime (#7), with the rule for when a job's failure is a warning",
          "verdict": "accepted",
          "why": "The level follows from the job's stored count of failures, which the runtime owns.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The runtime's names belong to #7, each arriving with the code that logs it.",
            "ref": "plan.md#no-runtime-event-names",
            "excerpt": {
              "ref": "plan.md#no-runtime-event-names",
              "heading": "No runtime event names",
              "paragraph": "The runtime's names, such as `plugin.installed` and `bot.ready`, belong to #7.",
              "hash": "e89ed7b17288"
            }
          }
        ],
        "defense": "The runtime (#7) logs these events, so their names join `CoreEvents` with its code. This unit gives it `plugin` and `job` for its own ids, and the key `failure.kind` for a failure's kind.",
        "steps": [],
        "tests": [],
        "risks": [],
        "source": "plan.md §4, §11",
        "link": "plan.md#no-runtime-event-names"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "No runtime event name was added. They stay with #7; `EventFields` already takes the `plugin` and `job` ids the runtime's events carry.",
            "ref": "consequences.md#6-follow-ups",
            "excerpt": {
              "ref": "consequences.md#6-follow-ups",
              "heading": "6. Follow-ups",
              "paragraph": "Left by this change (plan §4 and §12), each open, with its owner:",
              "hash": "0656a09c9e73"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "`bottools-core` gains the package `com.spartanlabs.bottools.logging`, all of it Experimental: `EventName`, `EventCatalogue`, `EventLog` and `EventFields`. Its runtime dependencies gain kotlin-logging and slf4j-api, neither on a consumer's compile classpath, and the ABI dump does not change. In the build, every Kotlin module's tests can name logback's types. Nothing is published and the version stays at `1.0.0-SNAPSHOT`.",
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "unreleased": true,
      "note": "`bottools-core` has never been released: the logging events reach consumers with its first release, and nothing is published by this change"
    },
    "none": null,
    "downstream": [
      {
        "who": "`bottools-core`",
        "kind": "artifact",
        "system": "logging-events",
        "effect": "additive",
        "summary": "Its public API gains the package `logging`, four types behind the opt-in `@ExperimentalBotToolsApi`, which the ABI dump leaves out. Its runtime dependencies gain kotlin-logging 8.0.7 and slf4j-api 2.0.19, the second at the version JDA already asks for; no logging backend is published.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The operator of an application that logs events",
        "kind": "operator",
        "system": "logging-events",
        "effect": "additive",
        "summary": "An event carries its name under `event.name` and its data as key-values. A backend made for slf4j 2 shows them; without one the events are discarded and nothing fails. kotlin-logging prints one line to standard output at first use, which a system property or an environment variable turns off.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The umbrella `bottools` and the project site",
        "kind": "artifact",
        "system": "logging-events",
        "effect": "additive",
        "summary": "The umbrella's sources and javadoc jars, which re-export core, gain the `logging` package, and the aggregated reference on the project site gains its page at the next deployment.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The library convention and the other modules' tests",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "`bottools.kotlin-library` puts logback on the test compile classpath, so every Kotlin module's tests can name its types; no runtime classpath and no published metadata moves. The version catalog gains two libraries, and two build tests change with it.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The CI workflows",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The build job runs the new tests, 200,000 generated texts and eight threads of events among them, and checks the unchanged dump; the build-logic job runs the two changed build tests, and the Dokka job renders the `logging` package page. The timing case on a text of a million code points is to be watched there: it ended once in an `InternalError` of the JDK, whose cause is not established.",
        "link": "consequences.md#22-github"
      },
      {
        "who": "The configuration reader (#72)",
        "kind": "system",
        "system": "logging-events",
        "effect": "additive",
        "summary": "It gets the catalogue that `CoreEvents` extends, the emitter for its two events, a limit it can raise for a long field, and `captureEvents` for the canary test.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The later phases that log events (#5, #6, #7, #9)",
        "kind": "system",
        "system": "logging-events",
        "effect": "additive",
        "summary": "The command model and the runtime add their names to `CoreEvents` with the code that logs them; the SQLite storage and the WebTools adapter may declare catalogues of their own, and need no logging library to log an event.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      }
    ],
    "adaptation": [
      {
        "who": "Code that logs a named event",
        "need": "required",
        "system": "logging-events",
        "summary": "Opt in to `@ExperimentalBotToolsApi`, declare the names in the module's own `EventCatalogue`, and mark a public catalogue with the annotation itself. Keep a person's name and a secret out of `text`, which accepts any string.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The configuration reader (#72)",
        "need": "required",
        "system": "logging-events",
        "summary": "Mark `CoreEvents` with the experimental annotation, give a longer `maxLength` to a field that can pass 512 characters, show with the canary test that no secret's text reaches a record, and take out the README's sentence that the library logs no event of its own.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The unit that adds a second catalogue (#6 or #9)",
        "need": "required",
        "system": "logging-events",
        "summary": "Add the test that names are unique across catalogues, and move the capture helper to core's test fixtures once a module outside core asserts an event.",
        "link": "consequences.md#6-follow-ups"
      },
      {
        "who": "An application with a log pattern of its own",
        "need": "optional",
        "system": "logging-events",
        "summary": "Add `%kvp` to the pattern to see an event's name and fields.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Consumers of `bottools-core` that log no event",
        "need": "none",
        "system": "logging-events",
        "summary": "Nothing to change: the additions are new API behind an opt-in, and the two libraries arrive on the runtime classpath alone.",
        "link": "consequences.md#1-published-artifacts"
      }
    ],
    "api": [
      {
        "surface": "`EventName`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "logging-events",
        "summary": "A final value class in the names' grammar, at most 64 characters, `Comparable` by its text. The constructor throws `IllegalArgumentException` for a literal outside the grammar; `EventName.parse(text)` returns a `Result`, and `EventName.KEY` is `event.name`.",
        "link": "plan.md#62-eventnamekt"
      },
      {
        "surface": "`EventCatalogue`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "experimental",
        "system": "logging-events",
        "summary": "An abstract class a module extends once with an object. The protected `event(name)` registers a name and throws for a duplicate or a malformed one; `events` lists the names in declaration order.",
        "link": "plan.md#63-eventcataloguekt"
      },
      {
        "surface": "`EventLog`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "logging-events",
        "summary": "A final class created from the calling file's own empty lambda, with `debug`, `info`, `warn` and `error`. Each takes an event, a constant message, an optional cause and a block that adds the fields, and lets no `Exception` reach its caller; an `Error` passes through.",
        "link": "plan.md#66-eventlogkt"
      },
      {
        "surface": "`EventFields`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "logging-events",
        "summary": "The receiver of that block, which only the emitter creates: `guild`, `user`, `channel`, `role`, `message`, `plugin` and `job`, each with a default key, and `count`, `flag`, `duration` and `text`. A field under a wrong key is left out and reported as a warning. A text is one line; the direction marks U+200E, U+200F and U+061C stay in it.",
        "link": "plan.md#53-fields-and-keys"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "dump": {
      "computed": {
        "base": "a782ccc",
        "merge": "685a367",
        "from": "git"
      },
      "dumps": [
        {
          "path": "bottools-core/api/bottools-core.api",
          "module": "bottools-core",
          "changed": false,
          "before": {
            "lines": 261,
            "classes": 27,
            "members": 180
          },
          "after": {
            "lines": 261,
            "classes": 27,
            "members": 180
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "bottools-data-sqlite/api/bottools-data-sqlite.api",
          "module": "bottools-data-sqlite",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "bottools-http/api/bottools-http.api",
          "module": "bottools-http",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "bottools-plugins/api/bottools-plugins.api",
          "module": "bottools-plugins",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "bottools-stats/api/bottools-stats.api",
          "module": "bottools-stats",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "bottools/api/bottools.api",
          "module": "bottools",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        }
      ]
    },
    "changes": [
      {
        "what": "The API documentation and the changelog promise that no `Exception` reaches the caller of a logging call. An `Error` passes through, and one thrown by the block leaves the event unlogged.",
        "why": "The plan's changelog text said that logging an event never fails the caller, while its own design lets an `Error` through. The code is the plan's; its documentation states what it does.",
        "when": "#68 landing",
        "entry": "api.2",
        "system": "logging-events",
        "ref": "final-implementation.md#the-documentation-comments-and-the-changelog-say-more-than-the-plans-text"
      },
      {
        "what": "The direction marks U+200E, U+200F and U+061C stay in a text, so in a viewer that applies the bidirectional algorithm a text can still move the punctuation beside it. The embeddings, overrides and isolates are replaced, as planned.",
        "why": "The plan's goal was that a text cannot reorder the rest of its line. An ordinary Arabic or Hebrew letter has the same effect, so replacing the marks would protect from nothing more and would damage such text.",
        "when": "#68 landing",
        "entry": "api.3",
        "system": "logging-events",
        "ref": "consequences.md#5-known-gaps"
      },
      {
        "what": "The timing case on a text of a million code points is to be watched in the build job: it ended once in an `InternalError` thrown inside the JDK's string concatenation, and passed in 31 runs of its class on the same code.",
        "why": "The cause is not established. In an application such an error would reach the caller, as every `Error` does.",
        "when": "#68 landing",
        "entry": "downstream.4",
        "ref": "final-implementation.md#33-what-the-heavier-cases-cost"
      }
    ]
  },
  "tests": {
    "updated": "2026-12-23T19:53:45Z",
    "added": [
      {
        "class": "EventCatalogueTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventCatalogueTest.kt",
        "tests": 4,
        "rows": [
          "event-catalogue"
        ],
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T18:55:41Z"
        }
      },
      {
        "class": "LogTextDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/logging/LogTextDeterministicTest.kt",
        "tests": 5,
        "rows": [
          "event-fields"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T18:55:41Z"
        }
      },
      {
        "class": "EventFieldsTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventFieldsTest.kt",
        "tests": 6,
        "rows": [
          "event-fields"
        ],
        "stage": "s4",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T18:55:41Z"
        }
      },
      {
        "class": "EventFieldKeysDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/logging/EventFieldKeysDeterministicTest.kt",
        "tests": 3,
        "rows": [
          "event-fields",
          "event-name-key"
        ],
        "stage": "s4",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T18:55:41Z"
        }
      },
      {
        "class": "EventLogTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventLogTest.kt",
        "tests": 15,
        "rows": [
          "event-log",
          "event-name-key",
          "event-capture",
          "emitted-record-tests"
        ],
        "stage": "s5",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T18:55:41Z"
        }
      },
      {
        "class": "LoggingSurfaceTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/LoggingSurfaceTest.kt",
        "tests": 4,
        "rows": [
          "event-log",
          "event-fields",
          "event-catalogue",
          "event-name-key",
          "logging-libraries",
          "abi-dump-and-version"
        ],
        "stage": "s5",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T18:55:41Z"
        }
      },
      {
        "class": "EventLogGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/logging/EventLogGatingTest.kt",
        "tests": 4,
        "rows": [
          "event-log",
          "event-fields"
        ],
        "stage": "s5",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T18:55:41Z"
        }
      },
      {
        "class": "EventLogOutputIntegrationTest",
        "module": "bottools-core",
        "testSet": "integration",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/logging/EventLogOutputIntegrationTest.kt",
        "tests": 4,
        "rows": [
          "emitted-record-tests"
        ],
        "stage": "s6",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T18:55:41Z"
        }
      },
      {
        "class": "EventLogNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/logging/EventLogNonFunctionalTest.kt",
        "tests": 4,
        "rows": [
          "emitted-record-tests",
          "event-log",
          "event-fields"
        ],
        "stage": "s6",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T18:55:41Z"
        }
      }
    ],
    "amended": [
      {
        "class": "RootScriptsAgreementGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt",
        "tests": 17,
        "rows": [
          "logging-libraries"
        ],
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 17,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T18:55:41Z"
        }
      },
      {
        "class": "KotlinLibraryConventionIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/KotlinLibraryConventionIntegrationTest.kt",
        "tests": 9,
        "rows": [
          "event-capture"
        ],
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T18:55:41Z"
        }
      },
      {
        "class": "NameComparisonTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameComparisonTest.kt",
        "tests": 5,
        "rows": [
          "event-name"
        ],
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T18:55:41Z"
        }
      },
      {
        "class": "NameConstructorTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstructorTest.kt",
        "tests": 5,
        "rows": [
          "event-name"
        ],
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T18:55:41Z"
        }
      },
      {
        "class": "NameParseTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameParseTest.kt",
        "tests": 7,
        "rows": [
          "event-name"
        ],
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T18:55:41Z"
        }
      },
      {
        "class": "NamesDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NamesDeterministicTest.kt",
        "tests": 3,
        "rows": [
          "event-name"
        ],
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T18:55:41Z"
        }
      },
      {
        "class": "NamesGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/NamesGatingTest.kt",
        "tests": 1,
        "rows": [
          "event-name"
        ],
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T18:55:41Z"
        }
      },
      {
        "class": "NamesNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/id/NamesNonFunctionalTest.kt",
        "tests": 4,
        "rows": [
          "event-name"
        ],
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T18:55:41Z"
        }
      }
    ],
    "relevant": [],
    "other": {
      "byModule": {
        "bottools-data-sqlite": {
          "integration": {
            "classes": 2
          }
        },
        "bottools-stats": {
          "integration": {
            "classes": 1
          }
        }
      }
    }
  },
  "roadmap": {
    "issue": 4,
    "title": "Phase 2 — Core foundation: ids, failures, settings, storage ports and configuration",
    "asOf": "2026-12-22",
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
        "state": "OPEN"
      },
      {
        "issue": 69,
        "title": "Phase 2 · 6 — Storage failure kinds, the keyed stores, InMemoryStorage and the contract suite",
        "state": "OPEN"
      },
      {
        "issue": 70,
        "title": "Phase 2 · 7 — Setting<T> and typed access to guild settings",
        "state": "OPEN"
      },
      {
        "issue": 71,
        "title": "Phase 2 · 8 — Subscriptions, atomic erasure and the completed contract suite",
        "state": "OPEN"
      },
      {
        "issue": 72,
        "title": "Phase 2 · 9 — Configuration reader, Secret and BotConfig",
        "state": "OPEN"
      }
    ]
  },
  "followUps": [
    {
      "issue": 72,
      "note": "`CoreEvents` with its first two names, the operator's table with its drift test, and the canary test"
    },
    {
      "issue": 7,
      "note": "the runtime's names join `CoreEvents` with the code that logs them"
    },
    {
      "issue": 6,
      "note": "the test that names are unique across catalogues comes with the second catalogue, and the capture helper moves to core's test fixtures with the first module outside core that asserts an event: this one or #9"
    },
    {
      "name": "The move to Kotlin 2.5.0",
      "note": "runs the case that asserts the logger's name again, since the name comes from how the compiler compiles `EventLog {}`"
    },
    {
      "name": "The graduation of the events from Experimental",
      "note": "once a consumer has built against them; it adds the package to the ABI dump"
    }
  ],
  "documents": [],
  "notes": {
    "corrections": [
      {
        "what": "The research's start was recorded at 2026-12-23 17:03:26 UTC: The clock read 16:52:36 as the research was being started; the report of it arrived only after both questions had come back, so its arrival time was recorded instead. It is recorded at 16:52:36 UTC; the time of the question field-keys moves with it.",
        "when": "2026-12-23",
        "retime": {
          "event": "research-started",
          "from": "2026-12-23T17:03:26Z",
          "to": "2026-12-23T16:52:36Z",
          "question": "field-keys"
        }
      },
      {
        "what": "The research's start was recorded at 2026-12-23 17:03:26 UTC: The clock read 16:52:36 as the research was being started; the report of it arrived only after both questions had come back, so its arrival time was recorded for the question text-values and for the start of the research as a whole. It is recorded at 16:52:36 UTC; the questions' times move with it.",
        "when": "2026-12-23",
        "retime": {
          "event": "research-started",
          "from": "2026-12-23T17:03:26Z",
          "to": "2026-12-23T16:52:36Z"
        }
      },
      {
        "what": "The Considered column of \"The ABI dump and the version\" had, from #4's architecture, the dump regenerated with this unit as the accepted option. That rested on every unit growing the dump, which does not hold for declarations behind `@ExperimentalBotToolsApi`. The option now reads as partly adopted (the check and the kept version taken, the regeneration not), and the plan's own option, the dump left unchanged, is the accepted one.",
        "when": "2026-12-23",
        "ref": "plan.md#68-the-abi-dump-and-the-version"
      }
    ]
  },
  "issueBoards": {
    "1": "../../dashboard.html",
    "64": "../64-failure-foundations/dashboard.html",
    "65": "../65-test-fixtures-packaging/dashboard.html",
    "66": "../66-ids-and-names/dashboard.html",
    "67": "../67-text-codecs/dashboard.html",
    "69": "../69-storage-keyed-stores/dashboard.html"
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
