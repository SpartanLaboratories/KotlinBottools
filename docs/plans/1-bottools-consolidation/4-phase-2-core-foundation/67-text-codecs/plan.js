/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 67,
  "slug": "67-text-codecs",
  "folder": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs",
  "kind": "issue",
  "title": "Text codecs",
  "issueTitle": "Phase 2 · 4 — The text parsing vocabulary: TextParser, TextCodec and the supplied codecs",
  "function": "Nothing in `bottools-core` turns text into a typed value: the module holds the stability markers, the failure model, the ids and the names, and a parse failure, `ValueFormatException`, that only the names return. This run adds the `com.spartanlabs.bottools.text` package: `TextParser`, a parse-only `fun interface`, so a lambda is a parser; `TextCodec`, which adds a strict stored form beside the lenient form a person types; and `TextCodecs`, which supplies one codec per value type: text, whole numbers, booleans, durations, the five ids, enums and lists. Configuration keys will take a parser and settings a codec, so both read the same spellings. The two interfaces are Supported Extensions and `TextCodecs` is Stable Core. Round-trip tests cover every supplied codec, and a test in a second module covers a lambda parser. Unit 4 of #4, with the version kept at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-22T18:41:21Z",
  "parent": {
    "issue": 4,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-67-text-codecs",
  "baseline": {
    "ref": "main",
    "sha": "3a97b4a2a8de988f454c49c4bd7a98a143038309",
    "date": "2026-12-22"
  },
  "asBuilt": {
    "sha": "a782cccedd6f705478107669cdbcb36bf5babee9",
    "merge": "a782cccedd6f705478107669cdbcb36bf5babee9",
    "pr": 78,
    "date": "2026-12-22",
    "at": "2026-12-22T22:07:41Z",
    "footprint": {
      "computed": {
        "base": "3a97b4a",
        "merge": "a782ccc",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 75,
        "add": 42560,
        "del": 4291,
        "byKind": {
          "code": {
            "files": 11,
            "add": 941,
            "del": 0
          },
          "tests": {
            "files": 30,
            "add": 2947,
            "del": 0
          },
          "dump": {
            "files": 1,
            "add": 34,
            "del": 0
          },
          "documents": {
            "files": 8,
            "add": 1860,
            "del": 3
          },
          "boards": {
            "files": 25,
            "add": 36778,
            "del": 4288
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 30,
          "add": 38626,
          "del": 4288,
          "kinds": {
            "documents": 1848,
            "boards": 41066
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 20,
              "add": 35934,
              "del": 4183,
              "kinds": {
                "documents": 1848,
                "boards": 38269
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-bottools-consolidation/",
                  "files": 17,
                  "add": 35076,
                  "del": 4003,
                  "kinds": {
                    "documents": 1848,
                    "boards": 37231
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/",
                      "files": 14,
                      "add": 34577,
                      "del": 3976,
                      "kinds": {
                        "documents": 1848,
                        "boards": 36705
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 10,
              "add": 2692,
              "del": 105,
              "kinds": {
                "boards": 2797
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/text-codecs/",
                  "files": 3,
                  "add": 2580,
                  "del": 0,
                  "kinds": {
                    "boards": 2580
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/ids-and-names/",
                  "files": 3,
                  "add": 31,
                  "del": 30,
                  "kinds": {
                    "boards": 61
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "bottools-core/",
          "files": 41,
          "add": 3721,
          "del": 0,
          "kinds": {
            "code": 941,
            "tests": 2746,
            "dump": 34
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "bottools-core/src/",
              "files": 40,
              "add": 3687,
              "del": 0,
              "kinds": {
                "code": 941,
                "tests": 2746
              },
              "system": null,
              "systems": 1,
              "children": [
                {
                  "path": "bottools-core/src/test/",
                  "files": 29,
                  "add": 2746,
                  "del": 0,
                  "kinds": {
                    "tests": 2746
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-core/src/test/kotlin/",
                      "files": 29,
                      "add": 2746,
                      "del": 0,
                      "kinds": {
                        "tests": 2746
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "bottools-core/src/main/",
                  "files": 11,
                  "add": 941,
                  "del": 0,
                  "kinds": {
                    "code": 941
                  },
                  "system": "text-codecs",
                  "children": [
                    {
                      "path": "bottools-core/src/main/kotlin/",
                      "files": 11,
                      "add": 941,
                      "del": 0,
                      "kinds": {
                        "code": 941
                      },
                      "system": "text-codecs"
                    }
                  ]
                }
              ]
            },
            {
              "path": "bottools-core/api/",
              "files": 1,
              "add": 34,
              "del": 0,
              "kinds": {
                "dump": 34
              },
              "system": null
            }
          ]
        },
        {
          "path": "bottools-data-sqlite/",
          "files": 1,
          "add": 201,
          "del": 0,
          "kinds": {
            "tests": 201
          },
          "system": null,
          "children": [
            {
              "path": "bottools-data-sqlite/src/",
              "files": 1,
              "add": 201,
              "del": 0,
              "kinds": {
                "tests": 201
              },
              "system": null,
              "children": [
                {
                  "path": "bottools-data-sqlite/src/test/",
                  "files": 1,
                  "add": 201,
                  "del": 0,
                  "kinds": {
                    "tests": 201
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-data-sqlite/src/test/kotlin/",
                      "files": 1,
                      "add": 201,
                      "del": 0,
                      "kinds": {
                        "tests": 201
                      },
                      "system": null
                    }
                  ]
                }
              ]
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/dashboard.html",
          "add": 10425,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/plan.js",
          "add": 4773,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/plan.json",
          "add": 4770,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/dashboard.html",
          "add": 3081,
          "del": 1092,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.js",
          "add": 3065,
          "del": 1083,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/plan.json",
          "add": 3065,
          "del": 1083,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/text-codecs/index.html",
          "add": 2495,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/66-ids-and-names/plan.js",
          "add": 1185,
          "del": 241,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/66-ids-and-names/plan.json",
          "add": 1185,
          "del": 241,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/66-ids-and-names/dashboard.html",
          "add": 1180,
          "del": 236,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/plan.md",
          "add": 1192,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/final-implementation.md",
          "add": 362,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 286,
          "del": 60,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 286,
          "del": 60,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 286,
          "del": 60,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/text/CodecCase.kt",
          "add": 271,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/consequences.md",
          "add": 260,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/text/TextCodecsNonFunctionalTest.kt",
          "add": 244,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/TextParserLinkageTest.kt",
          "add": 201,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodecs.kt",
          "add": 197,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "text-codecs"
        },
        {
          "path": "docs/plans/1-bottools-consolidation/dashboard.html",
          "add": 177,
          "del": 15,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.js",
          "add": 161,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/plan.json",
          "add": 161,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsEnumerationTest.kt",
          "add": 156,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/text/TextCodecsJdaIntegrationTest.kt",
          "add": 154,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsListTest.kt",
          "add": 152,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/ListCodec.kt",
          "add": 150,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "text-codecs"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecTest.kt",
          "add": 132,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsIdsTest.kt",
          "add": 124,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 57,
          "del": 53,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsIdsDeterministicTest.kt",
          "add": 108,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsDurationTest.kt",
          "add": 105,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsListDeterministicTest.kt",
          "add": 100,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsDurationDeterministicTest.kt",
          "add": 99,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodec.kt",
          "add": 97,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "text-codecs"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsTextTest.kt",
          "add": 96,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/EnumCodec.kt",
          "add": 91,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "text-codecs"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsWholeNumberTest.kt",
          "add": 91,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/text/TextCodecsGatingTest.kt",
          "add": 90,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/text/IdCodecKind.kt",
          "add": 90,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsSurfaceTest.kt",
          "add": 84,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsEnumerationDeterministicTest.kt",
          "add": 84,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsBooleanTest.kt",
          "add": 78,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextParserTest.kt",
          "add": 76,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsWholeNumberDeterministicTest.kt",
          "add": 75,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/DurationCodec.kt",
          "add": 74,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "text-codecs"
        },
        {
          "path": "docs/dashboards/text-codecs/workspace.dsl",
          "add": 74,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/CodecSupportDeterministicTest.kt",
          "add": 73,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/CodecSupport.kt",
          "add": 72,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "text-codecs"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsTextDeterministicTest.kt",
          "add": 63,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        }
      ],
      "rest": {
        "files": 25,
        "add": 607,
        "del": 55
      }
    }
  },
  "systems": [
    {
      "slug": "text-codecs",
      "name": "Text parsing and codecs",
      "top": "Text parsing and codecs",
      "status": "built",
      "slot": 10,
      "board": "docs/dashboards/text-codecs/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-22T22:11:03Z",
    "updated": "2026-12-22T22:11:03Z",
    "detail": "Landed in PR #78.",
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
        "name": "The two interfaces",
        "state": "done",
        "rows": [
          "text-parser",
          "text-codec",
          "abi-dump-and-version"
        ],
        "brief": "Adds the parse-only interface and the codec interface with their defaults and contract, and their entries in the ABI dump.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "TextParser",
            "state": "done",
            "finished": "2026-12-22T19:57:27Z"
          },
          {
            "id": "b",
            "name": "TextCodec",
            "state": "done",
            "finished": "2026-12-22T19:57:27Z"
          },
          {
            "id": "c",
            "name": "Their component tests",
            "state": "done",
            "finished": "2026-12-22T19:58:01Z"
          },
          {
            "id": "d",
            "name": "The ABI dump",
            "state": "done",
            "finished": "2026-12-22T19:58:32Z"
          }
        ],
        "started": "2026-12-22T19:55:46Z",
        "finished": "2026-12-22T19:58:32Z",
        "report": "TextParser, a fun interface whose one member is parse, and TextCodec, with encode, decode and expects abstract and parse and format defaulting to decode of the trimmed input and to encode, are in bottools-core's text package, both marked Supported Extension. The ABI dump gains TextParser, TextCodec and TextCodec$DefaultImpls; bottools-core check passes."
      },
      {
        "id": "s2",
        "name": "The scalar codecs",
        "state": "done",
        "rows": [
          "scalar-codecs",
          "abi-dump-and-version"
        ],
        "brief": "Adds the shared helpers and the boolean, bounded text and whole-number codecs behind `TextCodecs`, with their tests.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "CodecSupport",
            "state": "done",
            "finished": "2026-12-22T19:59:24Z"
          },
          {
            "id": "b",
            "name": "BooleanCodec",
            "state": "done",
            "finished": "2026-12-22T19:59:24Z"
          },
          {
            "id": "c",
            "name": "BoundedTextCodec",
            "state": "done",
            "finished": "2026-12-22T19:59:24Z"
          },
          {
            "id": "d",
            "name": "WholeNumberCodec",
            "state": "done",
            "finished": "2026-12-22T19:59:24Z"
          },
          {
            "id": "e",
            "name": "The first members of TextCodecs",
            "state": "done",
            "finished": "2026-12-22T19:59:58Z"
          },
          {
            "id": "f",
            "name": "Component tests",
            "state": "done",
            "finished": "2026-12-22T20:00:59Z"
          },
          {
            "id": "g",
            "name": "Deterministic tables",
            "state": "done",
            "finished": "2026-12-22T20:01:51Z"
          },
          {
            "id": "h",
            "name": "The ABI dump",
            "state": "done",
            "finished": "2026-12-22T20:02:34Z"
          }
        ],
        "started": "2026-12-22T19:58:32Z",
        "finished": "2026-12-22T20:02:34Z",
        "report": "The shared helpers (the one failure builder, the refusal message, the ASCII fold, the canonical unsigned read) and the boolean, bounded text and whole-number codecs are in place, and TextCodecs supplies boolean, text, int and long. The dump gains TextCodecs with those four members; bottools-core check passes."
      },
      {
        "id": "s3",
        "name": "The id codecs",
        "state": "done",
        "rows": [
          "id-codecs",
          "abi-dump-and-version"
        ],
        "brief": "Adds the five id codecs that read the unsigned decimal and the mention and refuse zero, with their tests and the JDA check.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "IdCodec and the five properties",
            "state": "done",
            "finished": "2026-12-22T20:03:18Z"
          },
          {
            "id": "b",
            "name": "The shared table",
            "state": "done",
            "finished": "2026-12-22T20:03:39Z"
          },
          {
            "id": "c",
            "name": "Component tests",
            "state": "done",
            "finished": "2026-12-22T20:04:03Z"
          },
          {
            "id": "d",
            "name": "Deterministic tables",
            "state": "done",
            "finished": "2026-12-22T20:04:56Z"
          },
          {
            "id": "e",
            "name": "The JDA integration test",
            "state": "done",
            "finished": "2026-12-22T20:04:56Z"
          },
          {
            "id": "f",
            "name": "The ABI dump",
            "state": "done",
            "finished": "2026-12-22T20:05:47Z"
          }
        ],
        "started": "2026-12-22T20:02:34Z",
        "finished": "2026-12-22T20:05:47Z",
        "report": "The five id codecs store the unsigned decimal up to 18446744073709551615, refuse 0 before any id is built, and read the matching mention in parse: <@id> and <@!id> for a user, <@&id> for a role, <#id> for a channel, none for a guild or a message. The JDA check agrees with Message.MentionType and MiscUtil.parseSnowflake and names where the codecs are stricter. The dump gains the five getters; bottools-core check passes."
      },
      {
        "id": "s4",
        "name": "The duration codec",
        "state": "done",
        "rows": [
          "duration-codec",
          "abi-dump-and-version"
        ],
        "brief": "Adds the duration codec over a finite positive range, reading the ISO form strictly and every parseable form leniently.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "DurationCodec",
            "state": "done",
            "finished": "2026-12-22T20:06:23Z"
          },
          {
            "id": "b",
            "name": "Component tests",
            "state": "done",
            "finished": "2026-12-22T20:06:55Z"
          },
          {
            "id": "c",
            "name": "Deterministic tables",
            "state": "done",
            "finished": "2026-12-22T20:07:20Z"
          },
          {
            "id": "d",
            "name": "The ABI dump",
            "state": "done",
            "finished": "2026-12-22T20:07:39Z"
          }
        ],
        "started": "2026-12-22T20:05:47Z",
        "finished": "2026-12-22T20:07:39Z",
        "report": "TextCodecs.duration stores exactly Duration.toIsoString(), reads every form Duration.parseOrNull reads in parse, shows Duration.toString() in format, and refuses at the factory an empty range, a lower bound not above zero and an infinite upper bound. The deterministic table pins the Kotlin 2.5.0 literals; the dump gains duration; bottools-core check passes."
      },
      {
        "id": "s5",
        "name": "The enumeration codecs",
        "state": "done",
        "rows": [
          "scalar-codecs",
          "abi-dump-and-version"
        ],
        "brief": "Adds the two enum codecs, by name and by wire name, checked when built.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "EnumCodec and its two factories",
            "state": "done",
            "finished": "2026-12-22T20:08:24Z"
          },
          {
            "id": "b",
            "name": "The sample enums",
            "state": "done",
            "finished": "2026-12-22T20:08:38Z"
          },
          {
            "id": "c",
            "name": "Component tests",
            "state": "done",
            "finished": "2026-12-22T20:09:31Z"
          },
          {
            "id": "d",
            "name": "Deterministic tables",
            "state": "done",
            "finished": "2026-12-22T20:09:31Z"
          },
          {
            "id": "e",
            "name": "The ABI dump",
            "state": "done",
            "finished": "2026-12-22T20:10:03Z"
          }
        ],
        "started": "2026-12-22T20:07:39Z",
        "finished": "2026-12-22T20:10:03Z",
        "report": "The two enumeration factories store a constant's name or wire name exactly, read it in parse in any ASCII case and no Unicode fold, show the lowered name or the wire name, and check every spelling once when the codec is built: non-blank, unpadded and unique ignoring ASCII case. The dump gains both enumeration overloads; bottools-core check passes."
      },
      {
        "id": "s6",
        "name": "The list codec",
        "state": "done",
        "rows": [
          "list-codec",
          "abi-dump-and-version"
        ],
        "brief": "Adds the list codec with its escapes and its size range.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "ListCodec",
            "state": "done",
            "finished": "2026-12-22T20:11:19Z"
          },
          {
            "id": "b",
            "name": "The permissive element codec",
            "state": "done",
            "finished": "2026-12-22T20:11:29Z"
          },
          {
            "id": "c",
            "name": "Component tests",
            "state": "done",
            "finished": "2026-12-22T20:12:13Z"
          },
          {
            "id": "d",
            "name": "Deterministic tables",
            "state": "done",
            "finished": "2026-12-22T20:12:13Z"
          },
          {
            "id": "e",
            "name": "The ABI dump",
            "state": "done",
            "finished": "2026-12-22T20:13:16Z"
          }
        ],
        "started": "2026-12-22T20:10:03Z",
        "finished": "2026-12-22T20:13:16Z",
        "report": "TextCodecs.list stores the items joined by commas with \\, and \\\\ escapes, reads them in one pass that stops at the first empty item, bad escape or item beyond the size range, trims items in parse only, returns immutable lists and carries the list's phrase on every failure. The dump gains list; bottools-core check passes."
      },
      {
        "id": "s7",
        "name": "The round trip",
        "state": "done",
        "rows": [
          "round-trip-tests"
        ],
        "brief": "Pins stored, typed and shown forms of every supplied codec on one table, and the surface of the object.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "The codec table",
            "state": "done",
            "finished": "2026-12-22T20:14:56Z"
          },
          {
            "id": "b",
            "name": "The round-trip test",
            "state": "done",
            "finished": "2026-12-22T20:15:10Z"
          },
          {
            "id": "c",
            "name": "The failure test",
            "state": "done",
            "finished": "2026-12-22T20:15:25Z"
          },
          {
            "id": "d",
            "name": "The surface test",
            "state": "done",
            "finished": "2026-12-22T20:15:44Z"
          },
          {
            "id": "e",
            "name": "The phrase table",
            "state": "done",
            "finished": "2026-12-22T20:16:20Z"
          },
          {
            "id": "f",
            "name": "The gating smoke cases",
            "state": "done",
            "finished": "2026-12-22T20:16:20Z"
          }
        ],
        "started": "2026-12-22T20:13:16Z",
        "finished": "2026-12-22T20:16:34Z",
        "report": "One table, CodecCase.ALL, lists every supplied codec with its chosen values, invalid texts and unheld values. Every value round-trips through the stored, typed and shown forms; every invalid text is a fresh, stackless ValueFormatException of the codec's phrase that holds no part of the sentinel; every unheld value is refused. The surface of TextCodecs is exactly its six properties and seven factories, and the phrases are pinned literally. bottools-core check passes."
      },
      {
        "id": "s8",
        "name": "Robustness",
        "state": "done",
        "rows": [
          "round-trip-tests"
        ],
        "brief": "Pins that a hostile or oversized text fails cleanly and cheaply and that no failure carries the input.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "The nonfunctional tests",
            "state": "done",
            "finished": "2026-12-22T20:18:07Z"
          }
        ],
        "started": "2026-12-22T20:16:34Z",
        "finished": "2026-12-22T20:18:07Z",
        "report": "Every supplied codec fails cleanly on inputs of a million characters, with messages under 400 characters; no failure or refusal shows any part of a sentinel input; eight threads get the single-thread results; and an oversized text or list costs within 20 times one just past the bound, the text failing on its length and the list stopping at the fourth item. bottools-core check passes."
      },
      {
        "id": "s9",
        "name": "The cross-module check",
        "state": "done",
        "rows": [
          "cross-module-parser"
        ],
        "brief": "Adds the check that a lambda parser, a codec over a value class and a supplied id codec work across the module boundary.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "The linkage test",
            "state": "done",
            "finished": "2026-12-22T20:19:04Z"
          }
        ],
        "started": "2026-12-22T20:18:07Z",
        "finished": "2026-12-22T20:19:04Z",
        "report": "From bottools-data-sqlite, a lambda TextParser, a TextCodec over a value class declared there and the supplied guild and role id codecs all return their values through the interfaces with no second wrapping, the interface's default parse and format run for the module's own codec, and a parsed Result chains with flatMap's suspending lambda, each on Dispatchers.Default and on runTest. bottools-data-sqlite check passes, its dump unchanged."
      },
      {
        "id": "s10",
        "name": "Documents",
        "state": "done",
        "rows": [
          "readme-changelog"
        ],
        "brief": "Brings the README, the CHANGELOG and CONTRIBUTING up to date.",
        "kind": "work",
        "steps": [
          {
            "id": "a",
            "name": "README",
            "state": "done",
            "finished": "2026-12-22T20:19:32Z"
          },
          {
            "id": "b",
            "name": "CHANGELOG",
            "state": "done",
            "finished": "2026-12-22T20:19:42Z"
          },
          {
            "id": "c",
            "name": "CONTRIBUTING",
            "state": "done",
            "finished": "2026-12-22T20:19:50Z"
          }
        ],
        "started": "2026-12-22T20:19:04Z",
        "finished": "2026-12-22T20:19:50Z",
        "report": "The README's account of what bottools-core holds today ends with the text parsing vocabulary; the CHANGELOG's Unreleased Added list gains the text vocabulary entry after the ids and names; and the bottools-core row of CONTRIBUTING's module table names the text parsing vocabulary."
      },
      {
        "id": "s11",
        "name": "Verification",
        "state": "done",
        "rows": [],
        "brief": "Runs every check and test the change exercises.",
        "kind": "check",
        "steps": [
          {
            "id": "a",
            "name": "Run the commands of section 8.7",
            "state": "done",
            "finished": "2026-12-22T20:21:40Z"
          }
        ],
        "started": "2026-12-22T20:19:50Z",
        "finished": "2026-12-22T20:21:40Z",
        "report": "Every command of section 8.7 passed. The final apiDump leaves the dump as reviewed: the text package alone, TextParser, TextCodec with TextCodec$DefaultImpls, and TextCodecs with INSTANCE, six getters and seven factories, no internal class and no $default method. bottools-core check, every task rerun, passed with 255 tests in 53 classes, 0 failures; each set task holds its new classes (gating 1, component 12, deterministic 9, integration 1, nonfunctional 1). bottools-data-sqlite check passed with both linkage classes (29 and 8 tests) and its dump unchanged. The umbrella sources and javadoc jars, the docs aggregate, which holds the text package page, and the bottools-stats test compile all passed. The bottools-stats and build-logic tests were not run, as the plan says.",
        "result": "passed"
      }
    ],
    "remediation": null,
    "open": [
      {
        "text": "A list failure named the position of the item that failed, which a failure phrase that never derives from the input does not allow.",
        "raised": "plan-stage",
        "ref": "plan.md#52-what-each-codec-reads-and-writes",
        "shownOpen": "2026-12-22T19:48:08Z",
        "resolved": "2026-12-22T19:53:41Z"
      },
      {
        "text": "Whether strict reading of the stored form is part of the codec contract or a property of the supplied codecs only.",
        "raised": "plan-stage",
        "ref": "plan.md#1-requirements",
        "shownOpen": "2026-12-22T19:48:08Z",
        "resolved": "2026-12-22T19:53:41Z"
      }
    ],
    "event": {
      "name": "landed",
      "at": "2026-12-22T22:11:03Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-22T18:41:21Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-22T18:41:21Z",
          "ended": "2026-12-22T19:08:56Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-22T18:41:21Z"
          },
          "detail": "Sized; the plan starts.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-22T18:41:21Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "current",
                "started": "2026-12-22T18:41:21Z"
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
              "text": "What does encode do with a value its codec cannot hold?",
              "options": [
                "Throw IllegalArgumentException",
                "Never check; the typed write checks before storing"
              ],
              "answer": null,
              "asked": "2026-12-22T19:08:56Z",
              "answered": "2026-12-22T19:16:44Z"
            },
            {
              "text": "What are the TextCodecs factories called, and what shapes do they take?",
              "options": [
                "Properties where there is no argument, functions with required parameters otherwise",
                "Every codec a function",
                "As the first, with defaults now",
                "Other names"
              ],
              "answer": null,
              "asked": "2026-12-22T19:08:56Z",
              "answered": "2026-12-22T19:16:44Z"
            },
            {
              "text": "Is the list codec bounded, and can it hold the empty list?",
              "options": [
                "No bound; the empty list is a value",
                "A required maximum count",
                "A required range for the count",
                "No bound and no empty list"
              ],
              "answer": null,
              "asked": "2026-12-22T19:08:56Z",
              "answered": "2026-12-22T19:16:44Z"
            },
            {
              "text": "What does the text codec hold: is empty or blank text a value, and what does the maximum length count?",
              "options": [
                "Empty and blank are values",
                "Empty and blank fail",
                "A required length range",
                "Count UTF-16 units",
                "Count code points",
                "Empty and blank fail, and count code points"
              ],
              "answer": null,
              "asked": "2026-12-22T19:08:56Z",
              "answered": "2026-12-22T19:16:44Z"
            },
            {
              "text": "What does format, what a person sees, give for each supplied codec?",
              "options": [
                "The stored form everywhere",
                "A readable form where the stored form is not what a person types",
                "The readable form, with ids shown as mentions"
              ],
              "answer": null,
              "asked": "2026-12-22T19:08:56Z",
              "answered": "2026-12-22T19:16:44Z"
            }
          ]
        },
        {
          "since": "2026-12-22T19:16:44Z",
          "ended": "2026-12-22T19:54:49Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-22T19:53:41Z"
          },
          "detail": "The consequences record sets out the new text package, its reach into two modules, what the typed settings and configuration units take from it, and eight known gaps.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-22T18:41:21Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-22T18:41:21Z",
                "finished": "2026-12-22T19:19:55Z",
                "report": "The slice holds against the landed failure model and ids, and the factory names, the refusal of values a codec cannot hold, the list and text bounds and the display forms are settled."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-22T19:19:55Z",
                "finished": "2026-12-22T19:38:16Z",
                "report": "The draft plans the two interfaces, the thirteen members of the supplied codecs object, their tests in five sets and the cross-module check, in eleven stages."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-22T19:38:16Z",
                "finished": "2026-12-22T19:48:08Z",
                "report": "The check made every list failure carry the list's own phrase, made strict reading of the stored form part of the codec contract, and left no call open.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-22T19:48:08Z",
                "finished": "2026-12-22T19:53:41Z",
                "report": "The consequences record sets out the new text package, its reach into two modules, what the typed settings and configuration units take from it, and eight known gaps."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-22T19:53:41Z",
                "finished": "2026-12-22T19:54:49Z",
                "report": "The plan and its consequences are written and checked: the two interfaces, the thirteen supplied codecs and their tests, built in eleven stages."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-22T19:54:49Z",
          "ended": "2026-12-22T19:55:46Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-22T19:54:49Z"
          },
          "detail": "The plan and its consequences are written and checked: the two interfaces, the thirteen supplied codecs and their tests, built in eleven stages.",
          "branch": "feat/issue-67-text-codecs"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-22T19:55:46Z",
          "ended": "2026-12-22T20:22:28Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T20:21:40Z",
            "note": "s11 reported done; Quality Review next"
          },
          "detail": "Every command of section 8.7 passed. The final apiDump leaves the dump as reviewed: the text package alone, TextParser, TextCodec with TextCodec$DefaultImpls, and TextCodecs with INSTANCE, six getters and seven factories, no internal class and no $default method. bottools-core check, every task rerun, passed with 255 tests in 53 classes, 0 failures; each set task holds its new classes (gating 1, component 12, deterministic 9, integration 1, nonfunctional 1). bottools-data-sqlite check passed with both linkage classes (29 and 8 tests) and its dump unchanged. The umbrella sources and javadoc jars, the docs aggregate, which holds the text package page, and the bottools-stats test compile all passed. The bottools-stats and build-logic tests were not run, as the plan says.",
          "stages": [
            {
              "id": "s1",
              "name": "The two interfaces",
              "state": "done",
              "rows": [
                "text-parser",
                "text-codec",
                "abi-dump-and-version"
              ],
              "brief": "Adds the parse-only interface and the codec interface with their defaults and contract, and their entries in the ABI dump.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "TextParser",
                  "state": "done",
                  "finished": "2026-12-22T19:57:27Z"
                },
                {
                  "id": "b",
                  "name": "TextCodec",
                  "state": "done",
                  "finished": "2026-12-22T19:57:27Z"
                },
                {
                  "id": "c",
                  "name": "Their component tests",
                  "state": "done",
                  "finished": "2026-12-22T19:58:01Z"
                },
                {
                  "id": "d",
                  "name": "The ABI dump",
                  "state": "done",
                  "finished": "2026-12-22T19:58:32Z"
                }
              ],
              "started": "2026-12-22T19:55:46Z",
              "finished": "2026-12-22T19:58:32Z",
              "report": "TextParser, a fun interface whose one member is parse, and TextCodec, with encode, decode and expects abstract and parse and format defaulting to decode of the trimmed input and to encode, are in bottools-core's text package, both marked Supported Extension. The ABI dump gains TextParser, TextCodec and TextCodec$DefaultImpls; bottools-core check passes."
            },
            {
              "id": "s2",
              "name": "The scalar codecs",
              "state": "done",
              "rows": [
                "scalar-codecs",
                "abi-dump-and-version"
              ],
              "brief": "Adds the shared helpers and the boolean, bounded text and whole-number codecs behind `TextCodecs`, with their tests.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "CodecSupport",
                  "state": "done",
                  "finished": "2026-12-22T19:59:24Z"
                },
                {
                  "id": "b",
                  "name": "BooleanCodec",
                  "state": "done",
                  "finished": "2026-12-22T19:59:24Z"
                },
                {
                  "id": "c",
                  "name": "BoundedTextCodec",
                  "state": "done",
                  "finished": "2026-12-22T19:59:24Z"
                },
                {
                  "id": "d",
                  "name": "WholeNumberCodec",
                  "state": "done",
                  "finished": "2026-12-22T19:59:24Z"
                },
                {
                  "id": "e",
                  "name": "The first members of TextCodecs",
                  "state": "done",
                  "finished": "2026-12-22T19:59:58Z"
                },
                {
                  "id": "f",
                  "name": "Component tests",
                  "state": "done",
                  "finished": "2026-12-22T20:00:59Z"
                },
                {
                  "id": "g",
                  "name": "Deterministic tables",
                  "state": "done",
                  "finished": "2026-12-22T20:01:51Z"
                },
                {
                  "id": "h",
                  "name": "The ABI dump",
                  "state": "done",
                  "finished": "2026-12-22T20:02:34Z"
                }
              ],
              "started": "2026-12-22T19:58:32Z",
              "finished": "2026-12-22T20:02:34Z",
              "report": "The shared helpers (the one failure builder, the refusal message, the ASCII fold, the canonical unsigned read) and the boolean, bounded text and whole-number codecs are in place, and TextCodecs supplies boolean, text, int and long. The dump gains TextCodecs with those four members; bottools-core check passes."
            },
            {
              "id": "s3",
              "name": "The id codecs",
              "state": "done",
              "rows": [
                "id-codecs",
                "abi-dump-and-version"
              ],
              "brief": "Adds the five id codecs that read the unsigned decimal and the mention and refuse zero, with their tests and the JDA check.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "IdCodec and the five properties",
                  "state": "done",
                  "finished": "2026-12-22T20:03:18Z"
                },
                {
                  "id": "b",
                  "name": "The shared table",
                  "state": "done",
                  "finished": "2026-12-22T20:03:39Z"
                },
                {
                  "id": "c",
                  "name": "Component tests",
                  "state": "done",
                  "finished": "2026-12-22T20:04:03Z"
                },
                {
                  "id": "d",
                  "name": "Deterministic tables",
                  "state": "done",
                  "finished": "2026-12-22T20:04:56Z"
                },
                {
                  "id": "e",
                  "name": "The JDA integration test",
                  "state": "done",
                  "finished": "2026-12-22T20:04:56Z"
                },
                {
                  "id": "f",
                  "name": "The ABI dump",
                  "state": "done",
                  "finished": "2026-12-22T20:05:47Z"
                }
              ],
              "started": "2026-12-22T20:02:34Z",
              "finished": "2026-12-22T20:05:47Z",
              "report": "The five id codecs store the unsigned decimal up to 18446744073709551615, refuse 0 before any id is built, and read the matching mention in parse: <@id> and <@!id> for a user, <@&id> for a role, <#id> for a channel, none for a guild or a message. The JDA check agrees with Message.MentionType and MiscUtil.parseSnowflake and names where the codecs are stricter. The dump gains the five getters; bottools-core check passes."
            },
            {
              "id": "s4",
              "name": "The duration codec",
              "state": "done",
              "rows": [
                "duration-codec",
                "abi-dump-and-version"
              ],
              "brief": "Adds the duration codec over a finite positive range, reading the ISO form strictly and every parseable form leniently.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "DurationCodec",
                  "state": "done",
                  "finished": "2026-12-22T20:06:23Z"
                },
                {
                  "id": "b",
                  "name": "Component tests",
                  "state": "done",
                  "finished": "2026-12-22T20:06:55Z"
                },
                {
                  "id": "c",
                  "name": "Deterministic tables",
                  "state": "done",
                  "finished": "2026-12-22T20:07:20Z"
                },
                {
                  "id": "d",
                  "name": "The ABI dump",
                  "state": "done",
                  "finished": "2026-12-22T20:07:39Z"
                }
              ],
              "started": "2026-12-22T20:05:47Z",
              "finished": "2026-12-22T20:07:39Z",
              "report": "TextCodecs.duration stores exactly Duration.toIsoString(), reads every form Duration.parseOrNull reads in parse, shows Duration.toString() in format, and refuses at the factory an empty range, a lower bound not above zero and an infinite upper bound. The deterministic table pins the Kotlin 2.5.0 literals; the dump gains duration; bottools-core check passes."
            },
            {
              "id": "s5",
              "name": "The enumeration codecs",
              "state": "done",
              "rows": [
                "scalar-codecs",
                "abi-dump-and-version"
              ],
              "brief": "Adds the two enum codecs, by name and by wire name, checked when built.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "EnumCodec and its two factories",
                  "state": "done",
                  "finished": "2026-12-22T20:08:24Z"
                },
                {
                  "id": "b",
                  "name": "The sample enums",
                  "state": "done",
                  "finished": "2026-12-22T20:08:38Z"
                },
                {
                  "id": "c",
                  "name": "Component tests",
                  "state": "done",
                  "finished": "2026-12-22T20:09:31Z"
                },
                {
                  "id": "d",
                  "name": "Deterministic tables",
                  "state": "done",
                  "finished": "2026-12-22T20:09:31Z"
                },
                {
                  "id": "e",
                  "name": "The ABI dump",
                  "state": "done",
                  "finished": "2026-12-22T20:10:03Z"
                }
              ],
              "started": "2026-12-22T20:07:39Z",
              "finished": "2026-12-22T20:10:03Z",
              "report": "The two enumeration factories store a constant's name or wire name exactly, read it in parse in any ASCII case and no Unicode fold, show the lowered name or the wire name, and check every spelling once when the codec is built: non-blank, unpadded and unique ignoring ASCII case. The dump gains both enumeration overloads; bottools-core check passes."
            },
            {
              "id": "s6",
              "name": "The list codec",
              "state": "done",
              "rows": [
                "list-codec",
                "abi-dump-and-version"
              ],
              "brief": "Adds the list codec with its escapes and its size range.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "ListCodec",
                  "state": "done",
                  "finished": "2026-12-22T20:11:19Z"
                },
                {
                  "id": "b",
                  "name": "The permissive element codec",
                  "state": "done",
                  "finished": "2026-12-22T20:11:29Z"
                },
                {
                  "id": "c",
                  "name": "Component tests",
                  "state": "done",
                  "finished": "2026-12-22T20:12:13Z"
                },
                {
                  "id": "d",
                  "name": "Deterministic tables",
                  "state": "done",
                  "finished": "2026-12-22T20:12:13Z"
                },
                {
                  "id": "e",
                  "name": "The ABI dump",
                  "state": "done",
                  "finished": "2026-12-22T20:13:16Z"
                }
              ],
              "started": "2026-12-22T20:10:03Z",
              "finished": "2026-12-22T20:13:16Z",
              "report": "TextCodecs.list stores the items joined by commas with \\, and \\\\ escapes, reads them in one pass that stops at the first empty item, bad escape or item beyond the size range, trims items in parse only, returns immutable lists and carries the list's phrase on every failure. The dump gains list; bottools-core check passes."
            },
            {
              "id": "s7",
              "name": "The round trip",
              "state": "done",
              "rows": [
                "round-trip-tests"
              ],
              "brief": "Pins stored, typed and shown forms of every supplied codec on one table, and the surface of the object.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "The codec table",
                  "state": "done",
                  "finished": "2026-12-22T20:14:56Z"
                },
                {
                  "id": "b",
                  "name": "The round-trip test",
                  "state": "done",
                  "finished": "2026-12-22T20:15:10Z"
                },
                {
                  "id": "c",
                  "name": "The failure test",
                  "state": "done",
                  "finished": "2026-12-22T20:15:25Z"
                },
                {
                  "id": "d",
                  "name": "The surface test",
                  "state": "done",
                  "finished": "2026-12-22T20:15:44Z"
                },
                {
                  "id": "e",
                  "name": "The phrase table",
                  "state": "done",
                  "finished": "2026-12-22T20:16:20Z"
                },
                {
                  "id": "f",
                  "name": "The gating smoke cases",
                  "state": "done",
                  "finished": "2026-12-22T20:16:20Z"
                }
              ],
              "started": "2026-12-22T20:13:16Z",
              "finished": "2026-12-22T20:16:34Z",
              "report": "One table, CodecCase.ALL, lists every supplied codec with its chosen values, invalid texts and unheld values. Every value round-trips through the stored, typed and shown forms; every invalid text is a fresh, stackless ValueFormatException of the codec's phrase that holds no part of the sentinel; every unheld value is refused. The surface of TextCodecs is exactly its six properties and seven factories, and the phrases are pinned literally. bottools-core check passes."
            },
            {
              "id": "s8",
              "name": "Robustness",
              "state": "done",
              "rows": [
                "round-trip-tests"
              ],
              "brief": "Pins that a hostile or oversized text fails cleanly and cheaply and that no failure carries the input.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "The nonfunctional tests",
                  "state": "done",
                  "finished": "2026-12-22T20:18:07Z"
                }
              ],
              "started": "2026-12-22T20:16:34Z",
              "finished": "2026-12-22T20:18:07Z",
              "report": "Every supplied codec fails cleanly on inputs of a million characters, with messages under 400 characters; no failure or refusal shows any part of a sentinel input; eight threads get the single-thread results; and an oversized text or list costs within 20 times one just past the bound, the text failing on its length and the list stopping at the fourth item. bottools-core check passes."
            },
            {
              "id": "s9",
              "name": "The cross-module check",
              "state": "done",
              "rows": [
                "cross-module-parser"
              ],
              "brief": "Adds the check that a lambda parser, a codec over a value class and a supplied id codec work across the module boundary.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "The linkage test",
                  "state": "done",
                  "finished": "2026-12-22T20:19:04Z"
                }
              ],
              "started": "2026-12-22T20:18:07Z",
              "finished": "2026-12-22T20:19:04Z",
              "report": "From bottools-data-sqlite, a lambda TextParser, a TextCodec over a value class declared there and the supplied guild and role id codecs all return their values through the interfaces with no second wrapping, the interface's default parse and format run for the module's own codec, and a parsed Result chains with flatMap's suspending lambda, each on Dispatchers.Default and on runTest. bottools-data-sqlite check passes, its dump unchanged."
            },
            {
              "id": "s10",
              "name": "Documents",
              "state": "done",
              "rows": [
                "readme-changelog"
              ],
              "brief": "Brings the README, the CHANGELOG and CONTRIBUTING up to date.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "README",
                  "state": "done",
                  "finished": "2026-12-22T20:19:32Z"
                },
                {
                  "id": "b",
                  "name": "CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-22T20:19:42Z"
                },
                {
                  "id": "c",
                  "name": "CONTRIBUTING",
                  "state": "done",
                  "finished": "2026-12-22T20:19:50Z"
                }
              ],
              "started": "2026-12-22T20:19:04Z",
              "finished": "2026-12-22T20:19:50Z",
              "report": "The README's account of what bottools-core holds today ends with the text parsing vocabulary; the CHANGELOG's Unreleased Added list gains the text vocabulary entry after the ids and names; and the bottools-core row of CONTRIBUTING's module table names the text parsing vocabulary."
            },
            {
              "id": "s11",
              "name": "Verification",
              "state": "done",
              "rows": [],
              "brief": "Runs every check and test the change exercises.",
              "kind": "check",
              "steps": [
                {
                  "id": "a",
                  "name": "Run the commands of section 8.7",
                  "state": "done",
                  "finished": "2026-12-22T20:21:40Z"
                }
              ],
              "started": "2026-12-22T20:19:50Z",
              "finished": "2026-12-22T20:21:40Z",
              "report": "Every command of section 8.7 passed. The final apiDump leaves the dump as reviewed: the text package alone, TextParser, TextCodec with TextCodec$DefaultImpls, and TextCodecs with INSTANCE, six getters and seven factories, no internal class and no $default method. bottools-core check, every task rerun, passed with 255 tests in 53 classes, 0 failures; each set task holds its new classes (gating 1, component 12, deterministic 9, integration 1, nonfunctional 1). bottools-data-sqlite check passed with both linkage classes (29 and 8 tests) and its dump unchanged. The umbrella sources and javadoc jars, the docs aggregate, which holds the text package page, and the bottools-stats test compile all passed. The bottools-stats and build-logic tests were not run, as the plan says.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-22T20:22:28Z",
          "ended": "2026-12-22T20:29:18Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T20:22:28Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T20:29:18Z",
              "findings": {
                "test": 5,
                "code": 2
              },
              "severity": {
                "minor": 5,
                "other": 2
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/ca070e8d/tests/index.html",
              "note": "The tests this review ran passed: 293 tests, none failed or skipped. Asked for: a parser sample in the documentation corrected, because it throws where the contract says a parser never does; one assertion on a JDA mention; and four gaps in the tests closed. The findings touch the parse-only interface, the id codecs, the list codec and the round-trip tests."
            }
          ]
        },
        {
          "since": "2026-12-22T20:32:10Z",
          "ended": "2026-12-22T20:37:38Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T20:32:10Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T20:37:38Z",
              "findings": {
                "test": 6,
                "code": 0
              },
              "severity": {
                "minor": 5,
                "other": 1
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/949b5d33/tests/index.html",
              "note": "The tests this review ran passed: 295 tests, none failed or skipped, and no code defect was found. Asked for: six gaps in the tests closed. They are the gating set's refusals for the duration, enumeration and list codecs; a wire name function that throws; mentions with an empty body; a list and an enumeration checked across the module boundary; literal rows for the shared failure helpers; and the cost the list codec's documentation claims, for one huge item. The findings touch the scalar codecs, the id codecs, the list codec, the round-trip tests and the cross-module check."
            }
          ]
        },
        {
          "since": "2026-12-22T20:41:02Z",
          "ended": "2026-12-22T20:45:41Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T20:41:02Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "approved",
              "date": "2026-12-22",
              "at": "2026-12-22T20:45:41Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              },
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/dda89436/tests/index.html"
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-22T20:29:18Z",
          "ended": "2026-12-22T20:32:10Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T20:32:10Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "The parser sample now returns a failure, and the JDA, list, hostile-input, threading and gating tests are tightened. Both modules' checks pass.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-22T20:32:10Z",
                "report": "The parser sample now returns a failure, and the JDA, list, hostile-input, threading and gating tests are tightened. Both modules' checks pass."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-22T20:32:10Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T20:29:18Z",
              "findings": {
                "test": 5,
                "code": 2
              },
              "severity": {
                "minor": 5,
                "other": 2
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/ca070e8d/tests/index.html",
              "note": "The tests this review ran passed: 293 tests, none failed or skipped. Asked for: a parser sample in the documentation corrected, because it throws where the contract says a parser never does; one assertion on a JDA mention; and four gaps in the tests closed. The findings touch the parse-only interface, the id codecs, the list codec and the round-trip tests."
            }
          ]
        },
        {
          "since": "2026-12-22T20:37:38Z",
          "ended": "2026-12-22T20:41:02Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T20:41:02Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "Tests now cover the other codecs' refusals in the gating set, a throwing wire name function, empty-bodied mentions, a list and enumerations across the module boundary and the failure helpers. The list codec's documentation now bounds the items read, not the cost. Both modules' checks pass.",
          "remediation": {
            "pass": 2,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "finished": "2026-12-22T20:41:02Z",
                "report": "Tests now cover the other codecs' refusals in the gating set, a throwing wire name function, empty-bodied mentions, a list and enumerations across the module boundary and the failure helpers. The list codec's documentation now bounds the items read, not the cost. Both modules' checks pass."
              },
              {
                "id": "review",
                "name": "Quality Review 3",
                "state": "current",
                "started": "2026-12-22T20:41:02Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T20:37:38Z",
              "findings": {
                "test": 6,
                "code": 0
              },
              "severity": {
                "minor": 5,
                "other": 1
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/949b5d33/tests/index.html",
              "note": "The tests this review ran passed: 295 tests, none failed or skipped, and no code defect was found. Asked for: six gaps in the tests closed. They are the gating set's refusals for the duration, enumeration and list codecs; a wire name function that throws; mentions with an empty body; a list and an enumeration checked across the module boundary; literal rows for the shared failure helpers; and the cost the list codec's documentation claims, for one huge item. The findings touch the scalar codecs, the id codecs, the list codec, the round-trip tests and the cross-module check."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-22T20:45:41Z",
          "ended": "2026-12-22T21:57:44Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-22T21:56:02Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-22T20:45:41Z",
                "finished": "2026-12-22T21:01:11Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-22T21:01:11Z",
                "finished": "2026-12-22T21:16:24Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-22T21:16:24Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-22T21:16:24Z",
                "finished": "2026-12-22T21:41:45Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-22T21:41:45Z",
                "finished": "2026-12-22T21:54:24Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-22T21:42:22Z",
                "finished": "2026-12-22T21:52:52Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-22T21:52:52Z",
                "finished": "2026-12-22T21:56:02Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-22T21:57:44Z",
          "ended": "2026-12-22T21:58:16Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-22T21:57:44Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-22T21:58:16Z",
          "ended": "2026-12-22T22:11:03Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-22T21:58:16Z",
            "note": "merging"
          },
          "detail": "Merge: merging it."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-22",
        "at": "2026-12-22T20:29:18Z",
        "findings": {
          "test": 5,
          "code": 2
        },
        "severity": {
          "minor": 5,
          "other": 2
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/ca070e8d/tests/index.html",
        "note": "The tests this review ran passed: 293 tests, none failed or skipped. Asked for: a parser sample in the documentation corrected, because it throws where the contract says a parser never does; one assertion on a JDA mention; and four gaps in the tests closed. The findings touch the parse-only interface, the id codecs, the list codec and the round-trip tests."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-22",
        "at": "2026-12-22T20:37:38Z",
        "findings": {
          "test": 6,
          "code": 0
        },
        "severity": {
          "minor": 5,
          "other": 1
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/949b5d33/tests/index.html",
        "note": "The tests this review ran passed: 295 tests, none failed or skipped, and no code defect was found. Asked for: six gaps in the tests closed. They are the gating set's refusals for the duration, enumeration and list codecs; a wire name function that throws; mentions with an empty body; a list and an enumeration checked across the module boundary; literal rows for the shared failure helpers; and the cost the list codec's documentation claims, for one huge item. The findings touch the scalar codecs, the id codecs, the list codec, the round-trip tests and the cross-module check."
      },
      {
        "pass": 3,
        "verdict": "approved",
        "date": "2026-12-22",
        "at": "2026-12-22T20:45:41Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        },
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/dda89436/tests/index.html"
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
        "text": "What does encode do with a value its codec cannot hold?",
        "options": [
          "Throw IllegalArgumentException",
          "Never check; the typed write checks before storing"
        ],
        "answer": null,
        "asked": "2026-12-22T19:08:56Z",
        "answered": "2026-12-22T19:16:44Z"
      },
      {
        "step": "plan",
        "text": "What are the TextCodecs factories called, and what shapes do they take?",
        "options": [
          "Properties where there is no argument, functions with required parameters otherwise",
          "Every codec a function",
          "As the first, with defaults now",
          "Other names"
        ],
        "answer": null,
        "asked": "2026-12-22T19:08:56Z",
        "answered": "2026-12-22T19:16:44Z"
      },
      {
        "step": "plan",
        "text": "Is the list codec bounded, and can it hold the empty list?",
        "options": [
          "No bound; the empty list is a value",
          "A required maximum count",
          "A required range for the count",
          "No bound and no empty list"
        ],
        "answer": null,
        "asked": "2026-12-22T19:08:56Z",
        "answered": "2026-12-22T19:16:44Z"
      },
      {
        "step": "plan",
        "text": "What does the text codec hold: is empty or blank text a value, and what does the maximum length count?",
        "options": [
          "Empty and blank are values",
          "Empty and blank fail",
          "A required length range",
          "Count UTF-16 units",
          "Count code points",
          "Empty and blank fail, and count code points"
        ],
        "answer": null,
        "asked": "2026-12-22T19:08:56Z",
        "answered": "2026-12-22T19:16:44Z"
      },
      {
        "step": "plan",
        "text": "What does format, what a person sees, give for each supplied codec?",
        "options": [
          "The stored form everywhere",
          "A readable form where the stored form is not what a person types",
          "The readable form, with ids shown as mentions"
        ],
        "answer": null,
        "asked": "2026-12-22T19:08:56Z",
        "answered": "2026-12-22T19:16:44Z"
      }
    ],
    "waits": [
      {
        "step": "plan",
        "since": "2026-12-22T19:08:56Z",
        "ended": "2026-12-22T19:16:44Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-22T20:45:41Z",
          "finished": "2026-12-22T21:01:11Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-22T21:01:11Z",
          "finished": "2026-12-22T21:16:24Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-22T21:16:24Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-22T21:16:24Z",
          "finished": "2026-12-22T21:41:45Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-22T21:41:45Z",
          "finished": "2026-12-22T21:54:24Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-22T21:42:22Z",
          "finished": "2026-12-22T21:52:52Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-22T21:52:52Z",
          "finished": "2026-12-22T21:56:02Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified, in #4's run",
      "date": "2026-12-06",
      "ref": "../research/README.md",
      "note": "written on this board at sized from #4's research summary (settings, codecs and one parsing vocabulary; time), its findings on settings and names, on the configuration reader and on the toolchain, and architecture §2.1, with this unit's row in §13.1"
    },
    {
      "column": "considered",
      "label": "Architecture signed off, in #4's run",
      "date": "2026-12-06",
      "ref": "../architecture.md",
      "note": "the options #4's architecture weighed for this unit: §7.4, its stability tiers (§10) and alternatives (§12), with the findings behind them; this unit's own plan adds to them at plan acceptance"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-22",
      "ref": "plan.md",
      "note": "eleven stages, from the two interfaces to the verification, with the consequences; the plan adds the options it weighed on a `Result` from `encode`, a locale, combinators, default arguments, the case fold, factories for Java callers, JDA's wider patterns, a failure that names its item, a property-testing library and shared helpers for the cross-module checks"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-22",
      "ref": "PR #78",
      "note": "merged as a782ccc"
    }
  ],
  "trail": [
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (answers to five questions on the codecs' behaviour and names)"
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The slice holds against the landed failure model and ids, and the factory names, the refusal of values a codec cannot hold, the list and text bounds and the display forms are settled."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft plans the two interfaces, the thirteen members of the supplied codecs object, their tests in five sets and the cross-module check, in eleven stages."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The check made every list failure carry the list's own phrase, made strict reading of the stored form part of the codec contract, and left no call open."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences record sets out the new text package, its reach into two modules, what the typed settings and configuration units take from it, and eight known gaps."
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Open point resolved: A list failure named the position of the item that failed, which a failure phrase that never derives from the input does not allow.",
      "ref": "plan.md#52-what-each-codec-reads-and-writes"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Open point resolved: Whether strict reading of the stored form is part of the codec contract or a property of the supplied codecs only.",
      "ref": "plan.md#1-requirements"
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Branch `feat/issue-67-text-codecs` cut; implementation starts at s1"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s1 done; s2 current: The scalar codecs"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s2 done; s3 current: The id codecs"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s3 done; s4 current: The duration codec"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s4 done; s5 current: The enumeration codecs"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s5 done; s6 current: The list codec"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s6 done; s7 current: The round trip"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s7 done; s8 current: Robustness"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s8 done; s9 current: The cross-module check"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s9 done; s10 current: Documents"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "s10 done; s11 current: Verification"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Implementation done (11 stages); Quality Review next"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 1: changes requested, 7 findings (5 minor, 2 other; 5 test, 2 code)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction: 1 stage done; Quality Review 2 current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 2: changes requested, 6 findings (5 minor, 1 other; 6 test)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; Quality Review 3 current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 3: approved"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: README and CHANGELOG, State boards in parallel"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: README and CHANGELOG, Document commit in parallel"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Landed in PR #78, merge a782ccc",
      "ref": "PR #78"
    }
  ],
  "rows": [
    {
      "id": "text-parser",
      "group": "Code",
      "name": "`TextParser`, the parse-only seam",
      "system": "text-codecs",
      "where": "`bottools-core`: `com.spartanlabs.bottools.text`",
      "gap": {
        "kind": "missing",
        "summary": "No type stands for \"text in, typed value out\". The names parse themselves, each through its own companion, and nothing lets a configuration key take a parser or an application supply one for a type of its own.",
        "evidence": [
          "`bottools-core/api/bottools-core.api:1` — the module's public surface holds the markers, the failure base, the ids, the names and the `Result` helpers, and no parser type",
          "`../research/README.md:141` — an application adds parsers for its own types",
          "`../research/README.md:628` — the findings on configuration and on settings each defined a set of their own, which accept different spellings of a boolean"
        ],
        "source": "../research/README.md, Settings, codecs and one parsing vocabulary",
        "link": "../research/README.md#settings-codecs-and-one-parsing-vocabulary"
      },
      "options": [
        {
          "id": "parse-only-fun-interface",
          "name": "`TextParser`, a parse-only `fun interface` whose member set is final, a Supported Extension, which configuration keys take and every codec is",
          "signature": "public fun interface TextParser<out T : Any> { public fun parse(input: String): Result<T> }",
          "verdict": "accepted",
          "why": "A lambda is a parser, and one seam serves configuration and settings, so a key and a setting of one type read the same spellings.",
          "source": "../architecture.md §7.4",
          "link": "../architecture.md#74-text-parsing-and-codecs"
        },
        {
          "id": "separate-parser-sets",
          "name": "Separate parser sets for configuration (`ConfigParser`) and settings",
          "verdict": "declined",
          "why": "Two grammars for one value type, which the two would spell differently.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`TextParser<out T : Any>` is a `fun interface` in `com.spartanlabs.bottools.text` whose one member is `parse(input: String): Result<T>`, so a lambda is a parser.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "Goals.",
              "hash": "66ba5b3ba75b"
            }
          },
          {
            "text": "`TextParser` sits at the Supported Extension tier, open to implement or to write as a lambda, with a member set that stays final.",
            "ref": "plan.md#61-the-two-interfaces",
            "excerpt": {
              "ref": "plan.md#61-the-two-interfaces",
              "heading": "6.1 The two interfaces",
              "paragraph": "Stage s1. Both files are in the pattern below. Members are as the architecture gives them, with `expects` abstract.",
              "hash": "3a2ce9e50030"
            }
          },
          {
            "text": "A parser returns a failure for every text it cannot read and never throws.",
            "ref": "plan.md#56-error-handling-signature-by-signature",
            "excerpt": {
              "ref": "plan.md#56-error-handling-signature-by-signature",
              "heading": "5.6 Error handling, signature by signature",
              "paragraph": "Principles (R-29, Error handling, as the landed failure foundations apply them): an expected failure is a `Result.failure` holding a `BotToolsException`; a precondition violation by the calling code throws `IllegalArgumentException`; an `Error` is never caught. Text that arrives as data is an expected failure. A value or an argument that the calling code built wrongly is a precondition violation. One departure: `encode` and `format` are not `Result`-returning although a value can be outside a codec's domain, because the value is not data. It comes from the code that wrote it, or from a …",
              "hash": "2d2eb9f61c1e"
            }
          }
        ],
        "defense": "One seam that only reads text serves a configuration key and a setting alike, so both accept the same spellings. A final member set is what lets a lambda stand for a parser, and an application adds one for its own type without a class. Returning a `Result` keeps a bad input an expected failure the caller handles, never an exception.",
        "steps": [
          {
            "id": "s1.a",
            "what": "Add `TextParser`, a `fun interface` marked `@SupportedExtension`, whose KDoc states the contract: pure, thread-safe, never throwing and never holding the input in a failure.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextParser.kt"
            ],
            "check": "`./gradlew :bottools-core:check` (detekt, `apiCheck`, and Dokka with `failOnWarning`)",
            "link": "plan.md#61-the-two-interfaces"
          },
          {
            "id": "s1.c",
            "what": "Add `TextParserTest`, the lambda form and the shape of the interface.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextParserTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#81-component-set"
          }
        ],
        "tests": [
          "component — `TextParserTest` (new): a lambda is a parser and its `Result` comes back as the lambda made it; a parser of a subtype is assignable to one of its supertype; the interface has one abstract method, `parse`, and carries `@SupportedExtension`"
        ],
        "risks": [
          "The package, the name and the signature of `parse` are fixed for good: its JVM name is mangled because it returns a `Result`, and the dump records it",
          "A lambda that throws breaks the contract and nothing stops it: the exception propagates, and the configuration reader turns it into a problem for its key"
        ],
        "source": "plan.md §6.1, §5.6, §8.1, §9",
        "link": "plan.md#61-the-two-interfaces"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "`TextParser<out T : Any>` was added as a `fun interface` in `com.spartanlabs.bottools.text` whose one member is `parse(input: String): Result<T>`; the component test pinned that a lambda is a parser and that `parse` is the one abstract method."
          },
          {
            "state": "as-planned",
            "text": "It was marked `@SupportedExtension`, and its KDoc said the member set is final, so a lambda stays a parser."
          },
          {
            "state": "as-planned",
            "text": "Its KDoc stated the contract: `parse` never throws, and a text it cannot read is a failure of a `ValueFormatException` that never holds the input. The KDoc's sample parser kept to it, returning that failure for text that is not a number."
          }
        ],
        "changes": [
          {
            "what": "The sample in the `TextParser` KDoc returns a failure for text that is not a number, where the plan's sample, `TextParser { Result.success(it.toInt()) }`, throws on it.",
            "why": "The interface's contract is that `parse` never throws, and the plan's sample broke it. Quality Review 1 asked for the correction.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "text-codec",
      "group": "Code",
      "name": "`TextCodec`, the stored form and the typed form",
      "system": "text-codecs",
      "where": "`bottools-core`: `com.spartanlabs.bottools.text`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing separates the text that is stored from the text a person types or reads. The earlier property commands hold every value as a string and echo what was typed. With one function for both forms, any improvement to the typed or shown form would change what is stored.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:6` — a property command works on a `String?` property, whatever type the value has",
          "`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:27` — the reply to a set echoes the raw typed text",
          "`../research/settings-and-names.md:63` — the consumers need four operations: encode, decode, parse and format"
        ],
        "source": "../research/settings-and-names.md F1",
        "link": "../research/settings-and-names.md#f1-the-two-consumers-need-four-operations-and-two-of-them-are-not-the-stored-form"
      },
      "options": [
        {
          "id": "codec-over-parser",
          "name": "`TextCodec`, a library-owned interface over `TextParser`: a strict stored form (`encode`, `decode`), a lenient typed form (`parse`, `format`) that defaults to it, and `expects`, a phrase for help and errors; a Supported Extension",
          "verdict": "accepted",
          "why": "The stored form never changes for an existing value while the typed and shown forms can improve, every bad input is a `Result` failure, and new members arrive only with defaults.",
          "source": "../architecture.md §7.4",
          "link": "../architecture.md#74-text-parsing-and-codecs"
        },
        {
          "id": "kserializer-codec",
          "name": "`KSerializer` as the settings codec",
          "verdict": "declined",
          "why": "It puts kotlinx-serialization on core's API, reports bad input by exceptions and has no lenient form for a person's text. A codec backed by one can still be added later, outside core, because `TextCodec` is open.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "decoder-by-type",
          "name": "A decoder found by the target type in a registry, as Hoplite has",
          "verdict": "declined",
          "why": "It finds the decoder by reflecting on the target type; a setting names its codec directly, so there is no lookup and no `KType`.",
          "source": "../research/settings-and-names.md F2",
          "link": "../research/settings-and-names.md#f2-the-codec-a-library-owned-interface"
        },
        {
          "id": "encode-returns-result",
          "name": "`encode` and `format` returning a `Result`",
          "verdict": "declined",
          "why": "The value comes from the code that wrote it, or from a `parse` or `decode` that already proved it held, so a refusal is a programming error, as an id's constructor throws for `0`.",
          "source": "plan.md §5.6",
          "link": "plan.md#56-error-handling-signature-by-signature"
        },
        {
          "id": "locale-in-format",
          "name": "A `Locale` on `format`",
          "verdict": "declined",
          "why": "An overload with a default that delegates to `format(value)` can be added later without breaking source or binary compatibility, so leaving it out costs nothing.",
          "source": "plan.md §4",
          "link": "plan.md#no-unbounded-text-and-no-locale"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`TextCodec<T : Any>` extends `TextParser<T>` with `encode`, `decode`, `format` and the abstract phrase `expects`.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "Goals.",
              "hash": "66ba5b3ba75b"
            }
          },
          {
            "text": "`parse` defaults to `decode` of the trimmed input, and `format` defaults to `encode`.",
            "ref": "plan.md#61-the-two-interfaces",
            "excerpt": {
              "ref": "plan.md#61-the-two-interfaces",
              "heading": "6.1 The two interfaces",
              "paragraph": "Stage s1. Both files are in the pattern below. Members are as the architecture gives them, with `expects` abstract.",
              "hash": "3a2ce9e50030"
            }
          },
          {
            "text": "`encode` is canonical and `decode` reads the stored form only, so a store may rely on one stored text per value.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "`encode` and `format` may refuse a value the codec cannot hold by throwing `IllegalArgumentException`.",
            "ref": "plan.md#56-error-handling-signature-by-signature",
            "excerpt": {
              "ref": "plan.md#56-error-handling-signature-by-signature",
              "heading": "5.6 Error handling, signature by signature",
              "paragraph": "Principles (R-29, Error handling, as the landed failure foundations apply them): an expected failure is a `Result.failure` holding a `BotToolsException`; a precondition violation by the calling code throws `IllegalArgumentException`; an `Error` is never caught. Text that arrives as data is an expected failure. A value or an argument that the calling code built wrongly is a precondition violation. One departure: `encode` and `format` are not `Result`-returning although a value can be outside a codec's domain, because the value is not data. It comes from the code that wrote it, or from a …",
              "hash": "2d2eb9f61c1e"
            }
          },
          {
            "text": "A failure is a `ValueFormatException` of the codec's `expects` and never holds the input.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "Goals.",
              "hash": "66ba5b3ba75b"
            }
          },
          {
            "text": "New members of `TextCodec` arrive only with a default body.",
            "ref": "plan.md#61-the-two-interfaces",
            "excerpt": {
              "ref": "plan.md#61-the-two-interfaces",
              "heading": "6.1 The two interfaces",
              "paragraph": "Stage s1. Both files are in the pattern below. Members are as the architecture gives them, with `expects` abstract.",
              "hash": "3a2ce9e50030"
            }
          }
        ],
        "defense": "Keeping the stored form apart from the typed and shown forms lets the last two improve without touching a stored row. A strict `decode` gives one stored text per value, so a value read back is written back unchanged and a store may compare stored text. The defaults keep a small codec to three members, and a refusal in `encode` stops a value built wrongly before anything is stored.",
        "steps": [
          {
            "id": "s1.b",
            "what": "Add `TextCodec`, marked `@SupportedExtension`, with `parse` and `format` as bodies over `decode` and `encode`, and a KDoc that states the contract, the permission to refuse a value and a worked example that delegates to a supplied codec.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodec.kt"
            ],
            "check": "`./gradlew :bottools-core:check` (detekt, `apiCheck`, and Dokka with `failOnWarning`)",
            "link": "plan.md#61-the-two-interfaces"
          },
          {
            "id": "s1.c",
            "what": "Add `TextCodecTest`, the two defaults, their overrides and the shape of the interface.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#81-component-set"
          }
        ],
        "tests": [
          "component — `TextCodecTest` (new): `parse` defaults to `decode` of the trimmed input and `format` to `encode`, and a codec's own versions replace them; `encode`, `decode` and `expects` alone are abstract; a refusal in `encode` reaches the default `format`; the interface carries `@SupportedExtension`"
        ],
        "risks": [
          "Nothing enforces the contract on a codec the library does not supply: a caller that needs the guarantee checks `decode(encode(value))` itself",
          "Once a row holds text a codec wrote, that text must decode for good: a prettier text is a change of `format`, never of `encode`"
        ],
        "source": "plan.md §6.1, §5.2, §5.6, §8.1, §9",
        "link": "plan.md#61-the-two-interfaces"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`TextCodec<T : Any>` extends `TextParser<T>` with `encode`, `decode`, `format` and the phrase `expects`; `encode`, `decode` and `expects` are abstract.",
            "state": "as-planned"
          },
          {
            "text": "`parse` is `decode(input.trim())` and `format` is `encode(value)` by default, and the component test pins that a codec's own versions replace them.",
            "state": "as-planned"
          },
          {
            "text": "The KDoc makes `encode` canonical and `decode` strict, and says a store may rely on one stored text per value.",
            "state": "as-planned"
          },
          {
            "text": "The KDoc of `encode` and `format` lets an implementation refuse a value with `IllegalArgumentException`, and a refusal in `encode` reached the default `format` in the component test.",
            "state": "as-planned"
          },
          {
            "text": "The KDoc asks that a failure be a `ValueFormatException` of `expects` that never holds the text read, and the default `parse` returns the failure `decode` gives.",
            "state": "as-planned"
          },
          {
            "text": "The KDoc says that new members arrive only with defaults, and `@SupportedExtension` marks the interface.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "scalar-codecs",
      "group": "Code",
      "name": "The text, number, boolean and enum codecs",
      "system": "text-codecs",
      "where": "`bottools-core`: `com.spartanlabs.bottools.text`, `TextCodecs`",
      "gap": {
        "kind": "missing",
        "summary": "No value type has a defined grammar. The two findings already differed on which words are a boolean, and a comparable reader takes any word it does not know as `false`, so a typo silently switches a feature off.",
        "evidence": [
          "`../research/configuration-reader.md:178` — the boolean sets of comparable libraries differ, and one reads typos as `false`",
          "`../research/configuration-reader.md:444` — the configuration finding's boolean words, without `enable` or `disable`",
          "`../research/settings-and-names.md:294` — the settings finding's boolean words, with `enable` and `disable` and without `1` or `0`"
        ],
        "source": "../research/configuration-reader.md F7",
        "link": "../research/configuration-reader.md#f7-booleans-the-comparable-sets-differ-and-one-of-them-silently-reads-typos-as-false"
      },
      "options": [
        {
          "id": "one-grammar-per-type",
          "name": "One codec per value type in the `TextCodecs` object, each grammar defined once: text with a maximum length, whole numbers with a range, booleans with one set of accepted words, enums over the caller's `Enum.entries`",
          "verdict": "accepted",
          "why": "The stored form stays canonical (`true` or `false`, a plain decimal, the constant's name or a wire name), and `parse` alone is lenient. A word outside the set is a failure, never `false`.",
          "source": "../architecture.md §7.4",
          "link": "../architecture.md#74-text-parsing-and-codecs"
        },
        {
          "id": "reified-enum-factory",
          "name": "A `reified` factory for enums, over `enumEntries<T>()`",
          "verdict": "declined",
          "why": "Nothing in a codec needs the type at run time. A plain function over `Enum.entries` names the type once at the call site, and no factory is `reified` or `inline`.",
          "source": "../research/settings-and-names.md F7",
          "link": "../research/settings-and-names.md#f7-enum-codec-without-reified"
        },
        {
          "id": "unbounded-text",
          "name": "A text codec with no maximum length",
          "verdict": "declined",
          "why": "A setting's text reaches storage, so the length is always bounded.",
          "source": "../research/settings-and-names.md §6",
          "link": "../research/settings-and-names.md#6-recommendation-for-this-repository"
        },
        {
          "id": "combinators-and-public-codecs",
          "name": "Combinators (`map`, `nullable`, `oneOf`) and public codec classes",
          "verdict": "declined",
          "why": "A consumer's codec implements `TextCodec` and delegates to a supplied one, so nothing needs them yet; a combinator is an additive change when a second use appears.",
          "source": "plan.md §4",
          "link": "plan.md#no-combinators-and-no-public-codec-classes"
        },
        {
          "id": "default-arguments",
          "name": "Factories with default arguments, one `enumeration` among them",
          "verdict": "declined",
          "why": "A default argument compiles to a second, synthetic method, and a parameter added later breaks binary compatibility all the same; a new capability is a new overload or a new member.",
          "source": "plan.md §6.2",
          "link": "plan.md#62-textcodecs"
        },
        {
          "id": "unicode-case-fold",
          "name": "`String.lowercase()` as the case fold",
          "verdict": "declined",
          "why": "It folds by Unicode, so the Kelvin sign would read as `k`; a fold of `A` to `Z` alone is decided once for the boolean words and the enum spellings.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-what-each-codec-reads-and-writes"
        },
        {
          "id": "java-friendly-factories",
          "name": "`@JvmStatic`, `@JvmName` or overloads for Java callers",
          "verdict": "declined",
          "why": "The members that return a `Result` have mangled JVM names all the same, and BotTools is a Kotlin library.",
          "source": "plan.md §4",
          "link": "plan.md#no-java-friendly-factories"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`TextCodecs.text(maxLength)` holds a text with at least one non-whitespace character and at most `maxLength` code points, stored as it is.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "`TextCodecs.int(range)` and `long(range)` store the canonical decimal, and their `parse` also reads a leading `+`.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "`TextCodecs.boolean` stores `true` or `false`, and its `parse` also reads `yes`, `on`, `1`, `enable`, `enabled`, `no`, `off`, `0`, `disable` and `disabled` in any ASCII case.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "`TextCodecs.enumeration(entries)` stores the constant's name and shows it with its ASCII letters lowered.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "`TextCodecs.enumeration(entries, wireName)` stores and shows the wire name exactly as given.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "An enum codec's `parse` reads its stored spelling in any ASCII case and nothing else.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "Every factory checks its arguments when it is called and throws `IllegalArgumentException` for one it cannot use.",
            "ref": "plan.md#56-error-handling-signature-by-signature",
            "excerpt": {
              "ref": "plan.md#56-error-handling-signature-by-signature",
              "heading": "5.6 Error handling, signature by signature",
              "paragraph": "Principles (R-29, Error handling, as the landed failure foundations apply them): an expected failure is a `Result.failure` holding a `BotToolsException`; a precondition violation by the calling code throws `IllegalArgumentException`; an `Error` is never caught. Text that arrives as data is an expected failure. A value or an argument that the calling code built wrongly is a precondition violation. One departure: `encode` and `format` are not `Result`-returning although a value can be outside a codec's domain, because the value is not data. It comes from the code that wrote it, or from a …",
              "hash": "2d2eb9f61c1e"
            }
          },
          {
            "text": "Every factory takes every parameter with no default argument, and none is `reified` or `inline`.",
            "ref": "plan.md#62-textcodecs",
            "excerpt": {
              "ref": "plan.md#62-textcodecs",
              "heading": "6.2 `TextCodecs`",
              "paragraph": "Stage s2 creates the object with the scalar members; s3 to s6 add the rest.",
              "hash": "7e9362fd6a8c"
            }
          }
        ],
        "defense": "Each grammar is written once, so a setting and a configuration key cannot disagree on it. The standard library's number readers accept a `+`, leading zeros and digits of other scripts, so each codec reads leniently and then compares with its own canonical text, which rejects all of them in one place. Checking a factory's arguments when it is called moves a mistake to the line that made it, and counting a text in code points matches how JDA measures Discord's limits.",
        "steps": [
          {
            "id": "s2.a",
            "what": "Add the internal helpers: the one place a failure is built, the refusal's constant message, the ASCII case fold and the canonical unsigned read.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/CodecSupport.kt"
            ],
            "check": "`./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#63-the-shared-helpers"
          },
          {
            "id": "s2.b",
            "what": "Add the boolean, bounded text and whole-number codecs, each internal and immutable (steps b to d of the stage).",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/BooleanCodec.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/BoundedTextCodec.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/WholeNumberCodec.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#64-the-seven-codecs"
          },
          {
            "id": "s2.e",
            "what": "Add `TextCodecs` with `boolean`, `text`, `int` and `long`; each later codec stage adds its members.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodecs.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#62-textcodecs"
          },
          {
            "id": "s2.f",
            "what": "Add the component tests of the three codecs.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsBooleanTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsTextTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsWholeNumberTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#81-component-set"
          },
          {
            "id": "s2.g",
            "what": "Add the literal tables of the three codecs and of the helpers.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsBooleanDeterministicTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsTextDeterministicTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsWholeNumberDeterministicTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/CodecSupportDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#82-deterministic-set"
          },
          {
            "id": "s5.a",
            "what": "Add the enum codec, its spellings checked once when it is built, and its two factories.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/EnumCodec.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodecs.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#64-the-seven-codecs"
          },
          {
            "id": "s5.b",
            "what": "Add the two sample enums the tests share.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/text/Shade.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/text/ClashingSpellings.kt"
            ],
            "check": "the enum tests use them",
            "link": "plan.md#8-the-tests"
          },
          {
            "id": "s5.c",
            "what": "Add the enum codecs' component test and literal tables (steps c and d of the stage).",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsEnumerationTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsEnumerationDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest` and `./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#82-deterministic-set"
          }
        ],
        "tests": [
          "component — `TextCodecsBooleanTest`, `TextCodecsTextTest`, `TextCodecsWholeNumberTest`, `TextCodecsEnumerationTest` (new): the factories' argument checks, the refusals of `encode` and `format`, the strict `decode` against the wider `parse`, the code-point maximum, and `wireName` called once per entry",
          "deterministic — `TextCodecsBooleanDeterministicTest`, `TextCodecsTextDeterministicTest`, `TextCodecsWholeNumberDeterministicTest`, `TextCodecsEnumerationDeterministicTest` (new): literal input and output for each codec, near misses and digits of other scripts among them",
          "deterministic — `CodecSupportDeterministicTest` (new): the ASCII fold, the canonical unsigned read and the ASCII digit test, through the internal helpers"
        ],
        "risks": [
          "Renaming an enum constant breaks the text stored under its name: the factory that takes a wire name exists to avoid it",
          "A text of zero-width characters is not blank by Kotlin's rule and is held: a consumer that needs a visible text writes its own codec over `text`"
        ],
        "source": "plan.md §6.2 to §6.4, §5.2, §8, §9",
        "link": "plan.md#64-the-seven-codecs"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`TextCodecs.text(maxLength)`, over an internal `BoundedTextCodec`, held a text that is not blank and at most `maxLength` code points long, and stored it as it is, whitespace kept; `parse` trimmed it and `decode` did not.",
            "state": "as-planned"
          },
          {
            "text": "`int(range)` and `long(range)` shared one internal `WholeNumberCodec` and stored the canonical decimal; `parse` also read one leading `+` directly before a digit, and `decode` refused a `+`, a leading zero and `-0`.",
            "state": "as-planned"
          },
          {
            "text": "`TextCodecs.boolean` stored `true` or `false`; its `parse` also read the ten other words in any ASCII case, after trimming, and applied no Unicode case fold.",
            "state": "as-planned"
          },
          {
            "text": "`enumeration(entries)`, over an internal `EnumCodec`, stored the constant's `name` and showed it with its ASCII letters lowered, so `DarkBlue` was shown as `darkblue`.",
            "state": "as-planned"
          },
          {
            "text": "`enumeration(entries, wireName)` stored and showed the wire name exactly as given; `wireName` was called once for each entry, when the codec was built, and never again.",
            "state": "as-planned"
          },
          {
            "text": "An enum codec's `parse` read the stored spelling in any ASCII case, after trimming, with no Unicode case fold; with a wire name, the constant's own name was not read.",
            "state": "as-planned"
          },
          {
            "text": "Each factory threw `IllegalArgumentException` when it was called: `text` for a maximum below one, `int` and `long` for an empty range, and `enumeration` for no entries, for a blank or padded wire name and for two spellings equal ignoring ASCII case, a constant listed twice included.",
            "state": "as-planned"
          },
          {
            "text": "The five factories took every parameter with no default argument, and none was `reified` or `inline`; `enumeration` by name and by wire name were two overloads.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`TextCodecsEnumerationTest` has a case beyond the plan's: an exception that `wireName` throws leaves the `enumeration` factory as the same instance, whichever entry it is thrown for.",
            "why": "The KDoc and the plan's error-handling table state it, and no test held it. It closes a gap in the tests Quality Review 2 found.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#deviations"
          },
          {
            "what": "`CodecSupportDeterministicTest` also pins the literal message of a failure and of a refusal, beyond the helpers the plan lists for it.",
            "why": "Every supplied codec builds its failures and refusals through these two helpers. It closes a gap in the tests Quality Review 2 found.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "id-codecs",
      "group": "Code",
      "name": "The id codecs",
      "system": "text-codecs",
      "where": "`bottools-core`: `com.spartanlabs.bottools.text`, `TextCodecs`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing reads an id from text. The five ids landed with no `parse`, and their constructors throw for `0`, so text holding an id or a mention has no safe way in.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/GuildId.kt:14` — an id reads no text and has no `parse`",
          "`../66-ids-and-names/plan.md:160` — the id codecs were left to this unit",
          "`../research/settings-and-names.md:249` — a typed mention is a different string from the stored id"
        ],
        "source": "../research/settings-and-names.md §5",
        "link": "../research/settings-and-names.md#5-pitfalls-and-regrets"
      },
      "options": [
        {
          "id": "decimal-and-mention",
          "name": "A codec for each of the five ids: stored as the unsigned decimal, `parse` also reading the matching mention, `0` rejected",
          "verdict": "accepted",
          "why": "The stored form is what an id prints, and a `0` in text is a codec failure, never the constructor's exception.",
          "source": "../architecture.md §7.4",
          "link": "../architecture.md#74-text-parsing-and-codecs"
        },
        {
          "id": "existence-check",
          "name": "A codec that also checks that the role or channel exists",
          "verdict": "declined",
          "why": "Existence is not syntax and a codec cannot check it, so an id that no longer exists is the caller's to handle.",
          "source": "../research/settings-and-names.md §5",
          "link": "../research/settings-and-names.md#5-pitfalls-and-regrets"
        },
        {
          "id": "jda-patterns",
          "name": "Reading ids as widely as JDA's mention patterns and its snowflake reader do",
          "verdict": "declined",
          "why": "They accept `<@0>`, leading zeros, a number of any length and a `-` sign; the codecs are canonical and bounded, and the integration test names each difference.",
          "source": "plan.md §8.4, §9",
          "link": "plan.md#84-integration-set"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`TextCodecs.guildId`, `userId`, `channelId`, `roleId` and `messageId` store the id's unsigned 64-bit decimal.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "The codecs of user, channel and role ids also read the matching mention through `parse`: `<@id>` and `<@!id>`, `<#id>`, `<@&id>`.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "A guild id and a message id have no mention form.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "An id codec rejects `0` before it constructs an id, so it never throws.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "The integration set checks the id codecs against JDA's mention patterns and its snowflake reader.",
            "ref": "plan.md#84-integration-set",
            "excerpt": {
              "ref": "plan.md#84-integration-set",
              "heading": "8.4 Integration set",
              "paragraph": "In `bottools-core`: package `com.spartanlabs.testing.integration.bottools.text`, under `integration/bottools/text/`.",
              "hash": "ad85744a38bb"
            }
          }
        ],
        "defense": "One internal codec serves the five ids, which differ only in their type, their phrase and the mention they read. The stored form is what an id already prints, so nothing new is defined, and testing for `0` before an id is built keeps the constructor's exception out of the way in for text. Agreement with JDA is tested against JDA's own patterns and reader rather than assumed.",
        "steps": [
          {
            "id": "s3.a",
            "what": "Add the id codec and the five properties of `TextCodecs`, each reading only its own kind of mention.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/IdCodec.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodecs.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#64-the-seven-codecs"
          },
          {
            "id": "s3.b",
            "what": "Add the shared table `IdCodecKind`, which lists the five by name, in a support package that no test set's task selects.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/text/IdCodecKind.kt"
            ],
            "check": "the component and deterministic tests of the ids iterate it",
            "link": "plan.md#8-the-tests"
          },
          {
            "id": "s3.c",
            "what": "Add the component test of the five codecs.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsIdsTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#81-component-set"
          },
          {
            "id": "s3.d",
            "what": "Add the literal tables of decimals and mentions.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsIdsDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#82-deterministic-set"
          },
          {
            "id": "s3.e",
            "what": "Add the check against JDA's mention patterns and its snowflake reader.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/text/TextCodecsJdaIntegrationTest.kt"
            ],
            "check": "`./gradlew :bottools-core:integrationTest`",
            "link": "plan.md#84-integration-set"
          }
        ],
        "tests": [
          "component — `TextCodecsIdsTest` (new): for each of the five, the canonical decimal up to `18446744073709551615`, the matching mention and no other, and `0` a failure with no exception",
          "deterministic — `TextCodecsIdsDeterministicTest` (new): the literal decimals and mentions, ids above `Long.MAX_VALUE` included, and the malformed ones",
          "integration — `TextCodecsJdaIntegrationTest` (new): the codecs and JDA's patterns agree on which mention belongs to which kind, JDA reads back every stored decimal, and the differences meant are named"
        ],
        "risks": [
          "A codec checks syntax alone: an id whose guild, role or channel is gone still reads, and is the caller's to handle"
        ],
        "source": "plan.md §6.4, §5.2, §8.4, §4",
        "link": "plan.md#64-the-seven-codecs"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "The five properties of `TextCodecs` each stored the id's unsigned 64-bit decimal, up to `18446744073709551615`, which is the id's `toString()`; one internal `IdCodec` served all five."
          },
          {
            "state": "as-planned",
            "text": "After trimming, `parse` read `<@id>` and `<@!id>` for a user, `<#id>` for a channel and `<@&id>` for a role; a codec refused a mention of another kind, and `decode` read no mention."
          },
          {
            "state": "as-planned",
            "text": "The guild and message codecs read the decimal alone, and the tests pinned that they refuse every mention."
          },
          {
            "state": "as-planned",
            "text": "`0`, bare or inside a mention, was a `ValueFormatException` returned before the id's constructor was called."
          },
          {
            "state": "as-planned",
            "text": "`TextCodecsJdaIntegrationTest` pinned that a codec reads a mention exactly when JDA's `Message.MentionType` pattern of its kind matches it, that the id read is stored and shown as the decimal the pattern captures, and that `MiscUtil.parseSnowflake` reads every stored decimal. It named where the codecs are stricter: a mention of `0`, a leading zero, an overflow and a `-` sign."
          }
        ],
        "changes": [
          {
            "what": "`IdCodecKind`, the shared test table of the id codecs, carries a `@Suppress(\"LongParameterList\")` with a one-line reason, where the plan expected no suppression.",
            "why": "detekt's `LongParameterList` refuses the seven-parameter constructor that plan §8 gives the table. The constructor is kept as planned, and plan §3 allows a suppression that states its reason.",
            "when": "recorded at stage s3, The id codecs",
            "ref": "final-implementation.md#deviations"
          },
          {
            "what": "`TextCodecsIdsTest` has a case beyond the plan's: a mention with an empty or blank body, such as `<@>` or `<@& >`, is a failure in `parse` and in `decode` of every id codec.",
            "why": "It closes a gap in the tests Quality Review 2 found.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "duration-codec",
      "group": "Code",
      "name": "The duration codec",
      "system": "text-codecs",
      "where": "`bottools-core`: `com.spartanlabs.bottools.text`, `TextCodecs`",
      "gap": {
        "kind": "missing",
        "summary": "No codec reads a duration, and Kotlin's own parser is too wide to use alone. `Duration.parseOrNull` accepts `Infinity` and negative values, which no timeout or interval can use, and rejects text with spaces around it.",
        "evidence": [
          "`../research/result-helpers-on-the-toolchain.md:229` — `Infinity` parses, as observed on this build's toolchain",
          "`../research/result-helpers-on-the-toolchain.md:228` — `-5s` parses",
          "`../research/README.md:821` — each duration takes a finite, positive range for that reason"
        ],
        "source": "../research/result-helpers-on-the-toolchain.md F8",
        "link": "../research/result-helpers-on-the-toolchain.md#f8-durationparseornull-observed-the-documented-formats-are-established"
      },
      "options": [
        {
          "id": "iso-with-a-range",
          "name": "A codec over a finite, positive range, stored as `Duration.toIsoString()`, `parse` reading every form `Duration.parseOrNull` reads (`10s`, `1h 30m`, `PT1H30M`)",
          "verdict": "accepted",
          "why": "Kotlin's grammar is adequate as it stands, and the range is what keeps `Infinity` and negative values out.",
          "source": "../architecture.md §7.4",
          "link": "../architecture.md#74-text-parsing-and-codecs"
        },
        {
          "id": "defer-duration",
          "name": "The duration codec left for a later release",
          "verdict": "declined",
          "why": "The settings finding deferred it until the duration type was settled; it is settled, and configuration needs the codec.",
          "source": "../research/README.md, Settings, codecs and one parsing vocabulary",
          "link": "../research/README.md#settings-codecs-and-one-parsing-vocabulary"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`TextCodecs.duration(range)` stores exactly the text of `Duration.toIsoString()`.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "Its `parse` reads every form `Duration.parseOrNull` reads, such as `10s`, `1h 30m` and `PT1H30M`.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "Its `format` is `Duration.toString()`.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "Its range must be finite and above zero, so zero, negatives and infinity are never held.",
            "ref": "plan.md#56-error-handling-signature-by-signature",
            "excerpt": {
              "ref": "plan.md#56-error-handling-signature-by-signature",
              "heading": "5.6 Error handling, signature by signature",
              "paragraph": "Principles (R-29, Error handling, as the landed failure foundations apply them): an expected failure is a `Result.failure` holding a `BotToolsException`; a precondition violation by the calling code throws `IllegalArgumentException`; an `Error` is never caught. Text that arrives as data is an expected failure. A value or an argument that the calling code built wrongly is a precondition violation. One departure: `encode` and `format` are not `Result`-returning although a value can be outside a codec's domain, because the value is not data. It comes from the code that wrote it, or from a …",
              "hash": "2d2eb9f61c1e"
            }
          }
        ],
        "defense": "Kotlin's own reader and writer are exact and already cover the forms people type, so the codec adds no grammar. The required finite range above zero is the single check that keeps out zero, negatives and `Infinity`. Comparing with `toIsoString()` makes the stored form canonical, so `P1D` and `PT90S` can be typed but never stored.",
        "steps": [
          {
            "id": "s4.a",
            "what": "Add the duration codec over `kotlin.time.Duration`, and its factory.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/DurationCodec.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodecs.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#64-the-seven-codecs"
          },
          {
            "id": "s4.b",
            "what": "Add the component test.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsDurationTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#81-component-set"
          },
          {
            "id": "s4.c",
            "what": "Add the literal tables, which also pin the standard library's text.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsDurationDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#82-deterministic-set"
          }
        ],
        "tests": [
          "component — `TextCodecsDurationTest` (new): the range the factory accepts, the values `encode` and `format` refuse, `decode` reading `toIsoString()` output alone, and an overflowing text a failure rather than an exception",
          "deterministic — `TextCodecsDurationDeterministicTest` (new): the stored, typed and shown text of chosen durations, such as `PT1.500S`, `1h30m` and `1d 12h`"
        ],
        "risks": [
          "The stored text is the standard library's: a Kotlin release that changed `Duration.toIsoString()` would leave stored durations unreadable. The literal table fails on that move, and the codec then writes its own ISO form before the move lands"
        ],
        "source": "plan.md §6.4, §5.2, §3, §9",
        "link": "plan.md#64-the-seven-codecs"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`TextCodecs.duration(range)`, over an internal `DurationCodec`, stores exactly the text of `Duration.toIsoString()`, such as `PT1H30M` and `PT24H`; `decode` reads that text alone, so `P1D` and `PT90S` are typed forms only.",
            "state": "as-planned"
          },
          {
            "text": "`parse` trims the text and reads every form `Duration.parseOrNull` reads, such as `10s`, `1h 30m`, `PT1H30M` and `P1D`; an overflowing text is a failure, not an exception.",
            "state": "as-planned"
          },
          {
            "text": "`format` is `Duration.toString()`, such as `1h 30m`; `format` and `encode` refuse a duration outside the range.",
            "state": "as-planned"
          },
          {
            "text": "The factory refuses an empty range, a lower bound not above zero and an infinite upper bound, so zero, a negative and infinity are never held.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "list-codec",
      "group": "Code",
      "name": "The list codec",
      "system": "text-codecs",
      "where": "`bottools-core`: `com.spartanlabs.bottools.text`, `TextCodecs`",
      "gap": {
        "kind": "missing",
        "summary": "No codec holds more than one value in a text. A list needs one separator and one escaping rule, fixed before anything is stored, and the specification the convention comes from does not say how a backslash itself is written.",
        "evidence": [
          "`../research/configuration-reader.md:204` — the convention's escape, and what its specification leaves unsaid",
          "`../research/README.md:638` — lists split on unescaped commas, with `\\,` and `\\\\` as escapes"
        ],
        "source": "../research/configuration-reader.md F9",
        "link": "../research/configuration-reader.md#f9-lists-comma-with-a-backslash-escape"
      },
      "options": [
        {
          "id": "comma-with-escapes",
          "name": "A codec over any element codec: elements joined by `,`, with `\\,` and `\\\\` as escapes, whitespace around elements accepted by `parse`, an empty element a failure",
          "verdict": "accepted",
          "why": "The escapes make any element codec safe inside a list, text included.",
          "source": "../architecture.md §7.4",
          "link": "../architecture.md#74-text-parsing-and-codecs"
        },
        {
          "id": "defer-lists",
          "name": "The list codec left for a later release",
          "verdict": "declined",
          "why": "No setting needs one yet, but configuration does.",
          "source": "../research/README.md, Settings, codecs and one parsing vocabulary",
          "link": "../research/README.md#settings-codecs-and-one-parsing-vocabulary"
        },
        {
          "id": "failure-names-the-item",
          "name": "A failure that says which item failed",
          "verdict": "declined",
          "why": "Every codec's failure is its constant phrase, so no part of the text, and nothing derived from it, reaches a message; a person is told what a list looks like, not where it went wrong.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-what-each-codec-reads-and-writes"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`TextCodecs.list(element, size)` stores the elements' stored forms joined by `,`, with `\\,` and `\\\\` as escapes.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "The empty list is the empty text, held only when `size` includes `0`.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "An empty element in the text is a failure.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "`encode` refuses a list whose size is outside `size` or that holds an element the element codec refuses or stores as empty text.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "Goals.",
              "hash": "66ba5b3ba75b"
            }
          },
          {
            "text": "`parse` trims each element and reads it through the element's `parse`, so a list of role ids reads mentions.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "`format` joins each element's `format` with `, `, keeping the escapes.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          },
          {
            "text": "Every list failure carries the list's own `expects`, whichever item failed.",
            "ref": "plan.md#52-what-each-codec-reads-and-writes",
            "excerpt": {
              "ref": "plan.md#52-what-each-codec-reads-and-writes",
              "heading": "5.2 What each codec reads and writes",
              "paragraph": "One table, every grammar defined once. \"Stored\" is what `encode` writes and the only text `decode` reads; \"`parse` also\" is what a person may type; \"`format`\" is what a person sees. `expects` is the phrase every failure of the codec carries, with the bound written as the factory's argument gives it. A value is *held* when the codec can store it.",
              "hash": "40ea36c14285"
            }
          }
        ],
        "defense": "Two escapes are enough to put any element codec inside a list, another list included, and failing on any other `\\` leaves one spelling per value. Refusing an element stored as empty text keeps the empty list and a list of one empty element from sharing a stored form. The scan stops at the first item past the maximum, so a text of a million items costs a bounded amount.",
        "steps": [
          {
            "id": "s6.a",
            "what": "Add the list codec, its scan split from its reads, and its factory.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/ListCodec.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodecs.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#64-the-seven-codecs"
          },
          {
            "id": "s6.b",
            "what": "Add `AnyTextCodec`, a test codec that holds the empty text, so the tests have an element whose stored form can be empty.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/text/AnyTextCodec.kt"
            ],
            "check": "the list's component test uses it",
            "link": "plan.md#8-the-tests"
          },
          {
            "id": "s6.c",
            "what": "Add the component test.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsListTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#81-component-set"
          },
          {
            "id": "s6.d",
            "what": "Add the literal tables: the escapes, the separators and a nested list.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsListDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#82-deterministic-set"
          }
        ],
        "tests": [
          "component — `TextCodecsListTest` (new): the factory's check of `size`, the empty list, the lists `encode` refuses, every malformed text a failure with the list's own phrase, mentions read through `parse` alone, and an immutable result",
          "deterministic — `TextCodecsListDeterministicTest` (new): lists of numbers, texts and role ids and a nested list, with their stored, typed and shown texts"
        ],
        "risks": [
          "A list of lists whose inner list may be empty is refused when it is stored: the inner codec's `size` starts at `1`",
          "A mutable list changed by another thread while `encode` reads it is the caller's to guard"
        ],
        "source": "plan.md §6.4, §5.2, §8, §9",
        "link": "plan.md#64-the-seven-codecs"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "`TextCodecs.list(element, size)`, over an internal `ListCodec`, stored the elements' stored forms joined by `,`, with `\\,` and `\\\\` as the only escapes; any other `\\`, a trailing one included, was a failure."
          },
          {
            "state": "as-planned",
            "text": "The empty list was stored as the empty text and read back from it when `size` included `0`; otherwise `encode` refused it and `decode` failed."
          },
          {
            "state": "as-planned",
            "text": "An empty element was a failure in `decode` and in `parse`, one that was empty only after trimming included."
          },
          {
            "state": "as-planned",
            "text": "`encode` and `format` both refused a list whose size was outside `size`, an element the element codec refused, and an element stored as empty text."
          },
          {
            "state": "as-planned",
            "text": "`parse` trimmed the text and each element and read it through the element's `parse`, so a list of role ids read mentions; `decode` trimmed nothing and read no mention."
          },
          {
            "state": "as-planned",
            "text": "`format` joined each element's `format` with `, `, its commas and backslashes still escaped, and the tests read the shown text back through `parse`."
          },
          {
            "state": "as-planned",
            "text": "Every failure carried the list's own `expects`, whichever item failed, and the scan stopped at the first item past the maximum: a text of a million items failed with no element read."
          }
        ],
        "changes": [
          {
            "what": "`ListCodec` has private helpers beyond the plan's `split`, `read` and escape helper: `readAll` reads the parts in order, `endItem` ends one item of the scan, and `join` is shared by `encode` and `format`.",
            "why": "They keep each function within detekt's default limits, and `split` handles the empty text itself so the class stays within `TooManyFunctions`. The behaviour is the plan's.",
            "when": "recorded at stage s6, The list codec",
            "ref": "final-implementation.md#deviations"
          },
          {
            "what": "The documentation of `ListCodec`, and of the cost case in `TextCodecsNonFunctionalTest`, bounds the number of items read, where the plan says that a text of a million items costs a bounded amount.",
            "why": "The scan stops at the first item past the maximum, but the cost of one item grows with its length: a single long item is read in full before it is refused. The scan is the plan's.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "round-trip-tests",
      "group": "Tests",
      "name": "The round-trip tests",
      "system": "text-codecs",
      "where": "`bottools-core` tests",
      "gap": {
        "kind": "missing",
        "summary": "No test holds a codec to its contract. Once a value is stored, an `encode` whose output changes or a `decode` that does not read it back loses that value, and neither the compiler nor the ABI dump sees it.",
        "evidence": [
          "`../research/settings-and-names.md:286` — the contract belongs in the KDoc and in a generic round-trip test",
          "`../architecture.md:1077` — the round-trip tests are part of this unit"
        ],
        "source": "../architecture.md §7.4",
        "link": "../architecture.md#74-text-parsing-and-codecs"
      },
      "options": [
        {
          "id": "round-trip-every-codec",
          "name": "A round trip, `decode(encode(v)) == v`, over every supplied codec, the duration and list codecs included",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        },
        {
          "id": "property-testing-library",
          "name": "A property-testing library that generates the values",
          "verdict": "declined",
          "why": "The version catalog has none and none is added: the tests run on chosen values, which cover the bounds, text beyond the Basic Multilingual Plane, the escapes, the mentions and ids above `Long.MAX_VALUE`.",
          "source": "plan.md §4",
          "link": "plan.md#no-property-testing-library"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The round-trip tests run over one shared table of every supplied codec, on chosen values.",
            "ref": "plan.md#8-the-tests",
            "excerpt": {
              "ref": "plan.md#8-the-tests",
              "heading": "8. The tests",
              "paragraph": "Every new test sits in a named set, package and path; one class per file; class names follow the existing ones (`<Type>Test`, `<Type>GatingTest`, `<Type>DeterministicTest`, `<Type>NonFunctionalTest`). The public surface is one object, so the classes are named `TextCodecs<Codec>…`, one per codec per set, and the cross-codec classes `TextCodecsRoundTripTest`, `TextCodecsFailureTest` and `TextCodecsSurfaceTest`. Coverage by name is kept by one shared table, `CodecCase.ALL`, which lists every supplied codec and which the cross-codec tests iterate. The component classes lock down behaviour and …",
              "hash": "f7a3d9263fc9"
            }
          },
          {
            "text": "They hold `decode(encode(v)) == v`, `parse(format(v)) == v` and `parse(encode(v)) == v` for every value a person can type.",
            "ref": "plan.md#81-component-set",
            "excerpt": {
              "ref": "plan.md#81-component-set",
              "heading": "8.1 Component set",
              "paragraph": "Package root `com.spartanlabs.testing.component.bottools.text`, under `component/bottools/text/`.",
              "hash": "9bfea62b40e1"
            }
          },
          {
            "text": "They are example-based, with no property-testing library.",
            "ref": "plan.md#no-property-testing-library",
            "excerpt": {
              "ref": "plan.md#no-property-testing-library",
              "heading": "No property-testing library",
              "paragraph": "The round-trip tests are example-based. The version catalog has no property-testing library and none is added.",
              "hash": "89521f5652b2"
            }
          },
          {
            "text": "A deterministic table pins every literal input and output, the phrases included.",
            "ref": "plan.md#82-deterministic-set",
            "excerpt": {
              "ref": "plan.md#82-deterministic-set",
              "heading": "8.2 Deterministic set",
              "paragraph": "Package root `com.spartanlabs.testing.deterministic.bottools.text`. Each case is a run of `assertEquals` pairs, a literal input and its literal output, as the existing deterministic tests are written. Rows of the form `x → y` read \"`decode` or `parse` of `x` is `Result.success(y)`\", and `x → ✗` is `Result.failure(ValueFormatException(<expects>))`, compared by `expected`.",
              "hash": "9bfe4796680f"
            }
          }
        ],
        "defense": "One table names every supplied codec with values it holds, texts it rejects and values it refuses, and the tests that cross the codecs iterate it, so no codec is held to less than another. The literal tables catch what a round trip cannot: a stored form that changes in `encode` and `decode` together. Robustness is pinned apart, by comparing two costs measured in the same rounds and never a time against a fixed limit.",
        "steps": [
          {
            "id": "s7.a",
            "what": "Add `CodecCase`, the shared table of every supplied codec.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/text/CodecCase.kt"
            ],
            "check": "the round-trip, failure, gating and nonfunctional tests iterate it",
            "link": "plan.md#8-the-tests"
          },
          {
            "id": "s7.b",
            "what": "Add the round-trip, failure and surface tests (steps b to d of the stage).",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsRoundTripTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsFailureTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsSurfaceTest.kt"
            ],
            "check": "`./gradlew :bottools-core:componentTest`",
            "link": "plan.md#81-component-set"
          },
          {
            "id": "s7.e",
            "what": "Add the table of every codec's literal phrase.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsPhrasesDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:deterministicTest`",
            "link": "plan.md#82-deterministic-set"
          },
          {
            "id": "s7.f",
            "what": "Add the smoke cases a contributor runs before a commit.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/text/TextCodecsGatingTest.kt"
            ],
            "check": "`./gradlew :bottools-core:gatingTest`",
            "link": "plan.md#83-gating-set"
          },
          {
            "id": "s8.a",
            "what": "Add the robustness cases: hostile and oversized texts, eight threads and the cost of an oversized text.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/text/TextCodecsNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :bottools-core:nonfunctionalTest`",
            "link": "plan.md#85-nonfunctional-set"
          }
        ],
        "tests": [
          "component — `TextCodecsRoundTripTest` (new): over the table, the stored and shown forms of every value read back as that value, and `encode` writes the same text twice",
          "component — `TextCodecsFailureTest` (new): every invalid text fails in `decode` and `parse` with the codec's phrase and none of the input, and every value not held is refused",
          "component — `TextCodecsSurfaceTest` (new): `TextCodecs` has exactly its six properties and seven functions",
          "deterministic — `TextCodecsPhrasesDeterministicTest` (new): the literal `expects` of every codec",
          "gating — `TextCodecsGatingTest` (new): one value of each codec there and back, a lambda parser, and the refusals of a codec and of a factory",
          "nonfunctional — `TextCodecsNonFunctionalTest` (new): million-character texts fail cleanly, no failure carries a sentinel, eight threads agree with one, and an oversized text costs at most 20 times one just past the bound"
        ],
        "risks": [
          "The round trips run on chosen values: a value no table lists is not exercised",
          "The cost comparison could flake on a loaded machine: a scan would cost about three orders of magnitude more than its bound allows, and the bound is not moved to make a run pass",
          "A test class in the wrong package runs in no set's task and fails nothing: each set's task is run and its result files are checked for every new class"
        ],
        "source": "plan.md §8, §4",
        "link": "plan.md#8-the-tests"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "`CodecCase.ALL` has three more rows than the plan's table: `long` over `0..9`, and the enumeration by name and by wire name, each over two entries.",
            "why": "A row holds one codec, so the values the plan has a second codec refuse have rows of their own. The full-range `long` row and the two three-entry enumeration rows list no refused value.",
            "when": "recorded at stage s7, The round trip",
            "ref": "final-implementation.md#deviations"
          },
          {
            "what": "The empty text is not listed as invalid for the `list of ints` and `list of enums` rows, where the plan lists it for every row.",
            "why": "Their size ranges include `0`, so the empty text is the stored form of the empty list, and it decodes.",
            "when": "recorded at stage s7, The round trip",
            "ref": "final-implementation.md#deviations"
          },
          {
            "what": "Each row's invalid texts hold only a few of the plan's near misses, those that fail both `decode` and `parse`.",
            "why": "A near miss that `parse` reads, such as a leading `+`, a mention or a non-ISO duration, is not invalid in both. The full tables stay in the deterministic set.",
            "when": "recorded at stage s7, The round trip",
            "ref": "final-implementation.md#deviations"
          },
          {
            "what": "`TextCodecsGatingTest` has two cases beyond the plan's three: every supplied codec rejects its invalid texts with its phrase alone, and `parse` reads a mention, a yes-or-no word and a leading `+`.",
            "why": "With them the smoke cases gate every codec family's rejection and the forms only `parse` reads. They close a gap in the tests Quality Review 1 found.",
            "when": "at the Correction, answering Quality Review 1",
            "ref": "final-implementation.md#deviations"
          },
          {
            "what": "`TextCodecsGatingTest` has one more case, the third beyond the plan's three: every supplied codec refuses the values it cannot hold. Its factory case also refuses one unusable argument of the `long`, duration, enumeration and list factories.",
            "why": "With them the smoke cases gate the refusals of the duration, enumeration and list codecs too, beside those of the whole-number and text codecs. They close a gap in the tests Quality Review 2 found.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#deviations"
          }
        ],
        "statements": [
          {
            "state": "amended",
            "text": "The round-trip, failure, gating and robustness tests ran over one shared table, `CodecCase.ALL`, which lists every supplied codec with its chosen values, the texts it rejects and the values it refuses. It has three more rows than planned, and two list rows accept the empty text; the gating set has three cases more than planned."
          },
          {
            "state": "as-planned",
            "text": "For every value in the table, `decode(encode(v))`, `parse(format(v))` and `parse(encode(v))` each gave the value back, and `encode` wrote the same text twice."
          },
          {
            "state": "as-planned",
            "text": "The tests were example-based, on the table's chosen values, and no property-testing library was added."
          },
          {
            "state": "as-planned",
            "text": "Deterministic tables pinned each codec's literal inputs and outputs, and one table, `TextCodecsPhrasesDeterministicTest`, pinned the literal phrase of every codec."
          }
        ]
      }
    },
    {
      "id": "cross-module-parser",
      "group": "Tests",
      "name": "A lambda parser across modules",
      "system": "text-codecs",
      "where": "a second module's tests",
      "gap": {
        "kind": "missing",
        "summary": "Nothing in the build checks that a parser written in one module and called through `TextParser` in another returns its value unwrapped. The research observed that it does on both Kotlin versions, but no test repeats that when the compiler moves. The cross-module test that exists covers the `Result` helpers only.",
        "evidence": [
          "`../research/result-helpers-on-the-toolchain.md:205` — the parser seam returns its value with no second wrapping, as observed",
          "`bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt:7` — the existing cross-module test imports the `Result` helpers, and no parser exists for it to call"
        ],
        "source": "../research/result-helpers-on-the-toolchain.md F7",
        "link": "../research/result-helpers-on-the-toolchain.md#f7-the-parser-seam-returns-its-value-with-no-second-wrapping-observed"
      },
      "options": [
        {
          "id": "lambda-parser-check",
          "name": "A cross-module check of a lambda used as a `TextParser`",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        },
        {
          "id": "shared-guard-helpers",
          "name": "One shared support file for the helpers of the two cross-module guards",
          "verdict": "declined",
          "why": "The existing guard keeps its helpers private, so the new one copies them; they are extracted when a third guard needs them.",
          "source": "plan.md §6.5",
          "link": "plan.md#65-the-cross-module-check"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`TextParserLinkageTest` sits beside `ResultHelpersLinkageTest` in the integration set of `bottools-data-sqlite`.",
            "ref": "plan.md#65-the-cross-module-check",
            "excerpt": {
              "ref": "plan.md#65-the-cross-module-check",
              "heading": "6.5 The cross-module check",
              "paragraph": "Stage s9. `bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/TextParserLinkageTest.kt` (new), package `com.spartanlabs.testing.integration.bottools.linkage`, beside `ResultHelpersLinkageTest`. It declares, private to the file, `@JvmInline value class Percent(val raw: Long)`, a `PercentCodec : TextCodec<Percent>` object (its three abstract members written, `parse` and `format` left to the interface defaults), and its own private `inBothContexts` with the same body as `ResultHelpersLinkageTest`'s (a body on `Dispatchers.Default` through `runBlocking`, …",
              "hash": "7d7dce0029e9"
            }
          },
          {
            "text": "It calls a lambda `TextParser`, a `TextCodec` over a value class of that module and a supplied id codec through the interface.",
            "ref": "plan.md#65-the-cross-module-check",
            "excerpt": {
              "ref": "plan.md#65-the-cross-module-check",
              "heading": "6.5 The cross-module check",
              "paragraph": "Stage s9. `bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/TextParserLinkageTest.kt` (new), package `com.spartanlabs.testing.integration.bottools.linkage`, beside `ResultHelpersLinkageTest`. It declares, private to the file, `@JvmInline value class Percent(val raw: Long)`, a `PercentCodec : TextCodec<Percent>` object (its three abstract members written, `parse` and `format` left to the interface defaults), and its own private `inBothContexts` with the same body as `ResultHelpersLinkageTest`'s (a body on `Dispatchers.Default` through `runBlocking`, …",
              "hash": "7d7dce0029e9"
            }
          },
          {
            "text": "Each of its cases runs on `Dispatchers.Default` through `runBlocking` and again on `runTest`.",
            "ref": "plan.md#65-the-cross-module-check",
            "excerpt": {
              "ref": "plan.md#65-the-cross-module-check",
              "heading": "6.5 The cross-module check",
              "paragraph": "Stage s9. `bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/TextParserLinkageTest.kt` (new), package `com.spartanlabs.testing.integration.bottools.linkage`, beside `ResultHelpersLinkageTest`. It declares, private to the file, `@JvmInline value class Percent(val raw: Long)`, a `PercentCodec : TextCodec<Percent>` object (its three abstract members written, `parse` and `format` left to the interface defaults), and its own private `inBothContexts` with the same body as `ResultHelpersLinkageTest`'s (a body on `Dispatchers.Default` through `runBlocking`, …",
              "hash": "7d7dce0029e9"
            }
          }
        ],
        "defense": "The research saw a parser return its value unwrapped across modules on two Kotlin versions, which says nothing of the next one. A test in a second module repeats that on every compiler move, in the two coroutine contexts the existing guard uses, and fails first if the behaviour the interfaces rest on stops holding. It also runs the interface's default bodies for a codec compiled outside core.",
        "steps": [
          {
            "id": "s9.a",
            "what": "Add `TextParserLinkageTest`, with a value class and a codec of its own module and its own copy of the guard's two helpers.",
            "files": [
              "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/TextParserLinkageTest.kt"
            ],
            "check": "`./gradlew :bottools-data-sqlite:check`",
            "link": "plan.md#65-the-cross-module-check"
          }
        ],
        "tests": [
          "integration — `TextParserLinkageTest` (new, in `bottools-data-sqlite`): a lambda parser, a codec over a value class of the module and supplied id codecs, called through the interface directly, after a suspension, through a generic function and into `flatMap`"
        ],
        "risks": [
          "Were a value to come back wrapped, the interfaces' signatures would have to change: later units build on the dump that records them, so the shape is revised before that dump is committed"
        ],
        "source": "plan.md §6.5, §3, §8.4",
        "link": "plan.md#65-the-cross-module-check"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "state": "as-planned",
            "text": "`TextParserLinkageTest` was added beside `ResultHelpersLinkageTest` in the integration set of `bottools-data-sqlite`, with ten cases and no new dependency."
          },
          {
            "state": "amended",
            "text": "It called a lambda `TextParser`, a `TextCodec` over a value class of that module and the supplied id codecs through the interface: directly, after a suspension, through a generic function and into `flatMap`. Beyond the plan, it also passed that module's codec into a supplied list and an enum of that module into both supplied enumerations."
          },
          {
            "state": "as-planned",
            "text": "Each case ran on `Dispatchers.Default` through `runBlocking` and again on `runTest`."
          }
        ],
        "changes": [
          {
            "what": "`TextParserLinkageTest` has two cases beyond the plan's: a codec of its own module as the item of a supplied list, and an enum of its own module held by both supplied enumerations.",
            "why": "The supplied factories then take types compiled outside `bottools-core`, as a consumer's are. They close a gap in the tests Quality Review 2 found.",
            "when": "at the Correction, answering Quality Review 2",
            "ref": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "readme-changelog",
      "group": "Documents",
      "name": "The README and the changelog",
      "system": "text-codecs",
      "where": "`README.md` · `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "The README and the changelog describe `bottools-core` as the stability markers, the failure model, the ids and the names. Neither names a parser or a codec.",
        "evidence": [
          "`README.md:20` — what `bottools-core` holds today",
          "`../architecture.md:1089` — every unit updates both files for what it adds"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "readme-changelog-updated",
          "name": "`README.md` and `CHANGELOG.md` updated for the parser, the codec and the supplied codecs",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`README.md` says that `bottools-core` holds the text parsing vocabulary.",
            "ref": "plan.md#66-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#66-readme-changelog-and-contributing",
              "heading": "6.6 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "Stage s10; R-135 requires the README and CHANGELOG to move with the change.",
              "hash": "28bda643a096"
            }
          },
          {
            "text": "`CHANGELOG.md` gains one bullet under `[Unreleased]`, Added.",
            "ref": "plan.md#66-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#66-readme-changelog-and-contributing",
              "heading": "6.6 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "Stage s10; R-135 requires the README and CHANGELOG to move with the change.",
              "hash": "28bda643a096"
            }
          },
          {
            "text": "The `bottools-core` row of `CONTRIBUTING.md` names the text parsing vocabulary.",
            "ref": "plan.md#66-readme-changelog-and-contributing",
            "excerpt": {
              "ref": "plan.md#66-readme-changelog-and-contributing",
              "heading": "6.6 README, CHANGELOG and CONTRIBUTING",
              "paragraph": "Stage s10; R-135 requires the README and CHANGELOG to move with the change.",
              "hash": "28bda643a096"
            }
          }
        ],
        "defense": "The README, the changelog and CONTRIBUTING's module table say what `bottools-core` holds, so each moves with the change. No coding rule is added: the build enforces nothing new, and the rule that a codec never throws on a bad input is in the interface's KDoc.",
        "steps": [
          {
            "id": "s10.a",
            "what": "Add the text parsing vocabulary to the README's sentence on what `bottools-core` holds today.",
            "files": [
              "README.md"
            ],
            "link": "plan.md#66-readme-changelog-and-contributing"
          },
          {
            "id": "s10.b",
            "what": "Add one bullet under Added in the changelog's `[Unreleased]`, for the two interfaces, the supplied codecs and the refusal of a value a codec cannot hold.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#66-readme-changelog-and-contributing"
          },
          {
            "id": "s10.c",
            "what": "Add the text parsing vocabulary to the `bottools-core` row of CONTRIBUTING's module table.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "link": "plan.md#66-readme-changelog-and-contributing"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §6.6",
        "link": "plan.md#66-readme-changelog-and-contributing"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "The README's account of what `bottools-core` holds today now ends with the text parsing vocabulary: `TextParser`, `TextCodec` and the supplied codecs of `TextCodecs`, named by kind."
          },
          {
            "state": "as-planned",
            "text": "`CHANGELOG.md` gained one bullet under `[Unreleased]`, Added, after the ids and names: the two interfaces, the supplied codecs, what `decode` and `parse` each read, and `encode` refusing a value the codec cannot hold."
          },
          {
            "state": "as-planned",
            "text": "The `bottools-core` row of the module table in `CONTRIBUTING.md` now names the text parsing vocabulary."
          }
        ]
      }
    },
    {
      "id": "abi-dump-and-version",
      "group": "Release",
      "name": "The ABI dump and the version",
      "system": "text-codecs",
      "where": "`bottools-core/api/bottools-core.api`",
      "gap": {
        "kind": "missing",
        "summary": "The ABI dump holds no `text` package, and every public declaration this unit adds must reach it. Units that touch the dump land one after the other, the later one regenerating it.",
        "evidence": [
          "`bottools-core/api/bottools-core.api:208` — the dump's last id, `UserId`, with the `Result` helpers after it and no `text` package",
          "`../architecture.md:1086` — two units that touch the dump land one after the other"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "dump-grows-version-kept",
          "name": "The dump regenerated with the unit's public declarations, the version kept at `1.0.0-SNAPSHOT`",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`./gradlew :bottools-core:apiDump` regenerates the dump, which is reviewed and never edited by hand.",
            "ref": "plan.md#67-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#67-the-abi-dump-and-the-version",
              "heading": "6.7 The ABI dump and the version",
              "paragraph": "Stages s1 to s6, each before it ends. `./gradlew :bottools-core:apiDump` regenerates `bottools-core/api/bottools-core.api`; the diff is reviewed and never edited by hand. The reviewed output, not this prediction, is the record.",
              "hash": "713a72ce03a9"
            }
          },
          {
            "text": "The dump gains the `text` package and nothing else.",
            "ref": "plan.md#67-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#67-the-abi-dump-and-the-version",
              "heading": "6.7 The ABI dump and the version",
              "paragraph": "Stages s1 to s6, each before it ends. `./gradlew :bottools-core:apiDump` regenerates `bottools-core/api/bottools-core.api`; the diff is reviewed and never edited by hand. The reviewed output, not this prediction, is the record.",
              "hash": "713a72ce03a9"
            }
          },
          {
            "text": "The module version stays `1.0.0-SNAPSHOT`.",
            "ref": "plan.md#67-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#67-the-abi-dump-and-the-version",
              "heading": "6.7 The ABI dump and the version",
              "paragraph": "Stages s1 to s6, each before it ends. `./gradlew :bottools-core:apiDump` regenerates `bottools-core/api/bottools-core.api`; the diff is reviewed and never edited by hand. The reviewed output, not this prediction, is the record.",
              "hash": "713a72ce03a9"
            }
          },
          {
            "text": "Units that change the dump land one after the other, each regenerating it on top of the one before.",
            "ref": "plan.md#67-the-abi-dump-and-the-version",
            "excerpt": {
              "ref": "plan.md#67-the-abi-dump-and-the-version",
              "heading": "6.7 The ABI dump and the version",
              "paragraph": "Stages s1 to s6, each before it ends. `./gradlew :bottools-core:apiDump` regenerates `bottools-core/api/bottools-core.api`; the diff is reviewed and never edited by hand. The reviewed output, not this prediction, is the record.",
              "hash": "713a72ce03a9"
            }
          }
        ],
        "defense": "`apiCheck` runs in `check`, so each stage that adds public API regenerates the dump before it ends, and the output is reviewed rather than predicted. The review holds the additions to the `text` package, with no internal codec class and no synthetic default method. Nothing is published, so the version stays `1.0.0-SNAPSHOT`.",
        "steps": [
          {
            "id": "s1.d",
            "what": "Regenerate the dump after the two interfaces, and review their mangled `Result` members and what the compiler generates for the default bodies.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, then `git diff bottools-core/api/`",
            "link": "plan.md#67-the-abi-dump-and-the-version"
          },
          {
            "id": "s2.h",
            "what": "Regenerate the dump after the first members of `TextCodecs`, and review that no internal class appears.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, then `git diff bottools-core/api/`",
            "link": "plan.md#67-the-abi-dump-and-the-version"
          },
          {
            "id": "s3.f",
            "what": "Regenerate the dump after the five id codecs.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, then `git diff bottools-core/api/`",
            "link": "plan.md#67-the-abi-dump-and-the-version"
          },
          {
            "id": "s4.d",
            "what": "Regenerate the dump after the duration codec.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, then `git diff bottools-core/api/`",
            "link": "plan.md#67-the-abi-dump-and-the-version"
          },
          {
            "id": "s5.e",
            "what": "Regenerate the dump after the two enum factories.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, then `git diff bottools-core/api/`",
            "link": "plan.md#67-the-abi-dump-and-the-version"
          },
          {
            "id": "s6.e",
            "what": "Regenerate the dump after the list codec, and review that `TextCodecs` has its six properties and seven functions and nothing else.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, then `git diff bottools-core/api/`",
            "link": "plan.md#67-the-abi-dump-and-the-version"
          }
        ],
        "tests": [],
        "risks": [
          "The package, the three names and their members' signatures are fixed from the first release: a move or a rename breaks every codec a consumer has compiled",
          "The logging events and the keyed stores change the same dump and proceed side by side: each one that lands after another regenerates it on top"
        ],
        "source": "plan.md §6.7, §9",
        "link": "plan.md#67-the-abi-dump-and-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "The dump was regenerated in each of the six stages that added public API, the list codec's last, and `bottools-core`'s `check`, which compares it with the code, passed after each."
          },
          {
            "state": "as-planned",
            "text": "The dump gained the `text` package alone: `TextParser`, `TextCodec` with its compiler-generated `TextCodec$DefaultImpls`, and `TextCodecs` with its six properties and seven functions. No line was removed, and no internal class and no synthetic `$default` method appears."
          },
          {
            "state": "as-planned",
            "text": "The module version stayed `1.0.0-SNAPSHOT`, as `BotToolsBuild.VERSION` holds it."
          },
          {
            "state": "as-planned",
            "text": "The dump was regenerated on top of the one the ids and names (#66) landed, which the branch was cut from."
          }
        ]
      }
    },
    {
      "id": "settings-and-keys",
      "group": "Left for later",
      "name": "`Setting<T>` and `ConfigKey<T>`",
      "system": "text-codecs",
      "where": "`bottools-core`: `com.spartanlabs.bottools.setting` and `com.spartanlabs.bottools.config`",
      "gap": {
        "kind": "missing",
        "summary": "The two holders of a codec and a parser do not exist yet. A setting will hold a `TextCodec` and a configuration key a `TextParser`. Where text comes from or goes to is theirs, not this unit's.",
        "evidence": [
          "`../architecture.md:497` — `Setting<T>` holds a codec and `ConfigKey<T>` a parser",
          "`../architecture.md:500` — the reader and the typed settings access handle a parser that throws and stored text that does not decode"
        ],
        "source": "../architecture.md §7.4",
        "link": "../architecture.md#74-text-parsing-and-codecs"
      },
      "options": [
        {
          "id": "with-settings-and-configuration",
          "name": "Left to the typed settings (unit 7, #70) and the configuration reader (unit 9, #72), which depend on this unit",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "`Setting<T>` and `ConfigKey<T>` are left to the typed settings and the configuration units.",
            "ref": "plan.md#no-registry-and-no-settings",
            "excerpt": {
              "ref": "plan.md#no-registry-and-no-settings",
              "heading": "No registry and no settings",
              "paragraph": "`Setting<T>` and typed access are `typed-settings` (#70); `ConfigKey` and the reader are `configuration` (#72). This unit provides the interfaces and the codecs they hold and writes no storage call and no configuration read.",
              "hash": "c23b3e77e186"
            }
          },
          {
            "text": "This unit supplies what they hold: a `TextCodec<T>` for a setting and a `TextParser<T>` for a key.",
            "ref": "plan.md#11-interfaces-with-sibling-units",
            "excerpt": {
              "ref": "plan.md#11-interfaces-with-sibling-units",
              "heading": "11. Interfaces with sibling units",
              "paragraph": "#64 `failure-foundations` (landed). This unit consumes `ValueFormatException(expected: String)` as it is built: `bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/ValueFormatException.kt:17`, open, `expected` public, no cause, a blank `expected` refused, stackless, message `The text is not valid: expected <expected>`. Every codec failure is one, built by one internal function, with the codec's constant phrase and never the input, as that unit's consequences, §4 asks of every caller. The only edges out of `text` are `text --> failure` and `text --> id`. This unit changes nothing …",
              "hash": "f76d0f7d46c9"
            }
          }
        ],
        "defense": "A codec is a pure function of its text and knows nothing of where the text comes from, so the holders of codecs and parsers belong with storage and configuration, which own their failures. This unit fixes what they rely on: a supplied codec refuses a value it cannot hold before anything is stored, and a failure's phrase never holds the input.",
        "steps": [],
        "tests": [],
        "risks": [
          "A codec the library does not supply may not refuse a value it cannot hold: the typed settings (#70) check `decode(encode(value))` for it"
        ],
        "source": "plan.md §4, §11",
        "link": "plan.md#11-interfaces-with-sibling-units"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "Neither `Setting<T>` nor `ConfigKey<T>` was added: `bottools-core` gained no `setting` and no `config` package, and the two types stay with the typed settings (#70) and the configuration reader (#72)."
          },
          {
            "state": "as-planned",
            "text": "What they will hold is in place in `com.spartanlabs.bottools.text`: `TextCodec<T>` for a setting and `TextParser<T>` for a key, with the supplied codecs of `TextCodecs`, each of which is also a parser. The package makes no storage call and reads no configuration."
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "`bottools-core` gains the package `com.spartanlabs.bottools.text`: `TextParser`, a parse-only interface, and `TextCodec`, which adds a strict stored form, both Supported Extensions open for a consumer to implement, and `TextCodecs`, at Stable Core, which supplies a codec for booleans, bounded text, whole numbers, the five ids, durations, enums and lists. The codec classes are internal, and the ABI dump gains the `text` package's four classes, 34 lines, and loses none. No other module's API, build file or dependency changes, nothing is published and the version stays at `1.0.0-SNAPSHOT`.",
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "unreleased": true,
      "note": "`bottools-core` has never been released: the text parsing vocabulary reaches consumers with its first release, and nothing is published by this change"
    },
    "none": null,
    "downstream": [
      {
        "who": "`bottools-core`",
        "kind": "artifact",
        "system": "text-codecs",
        "effect": "additive",
        "summary": "Its public API gains the package `text`: the two interfaces, their `Result`-returning members under mangled JVM names, and the object `TextCodecs`; the ABI dump gains four classes, 34 lines, and loses none. It asks no new dependency of a consumer. Once a row holds a supplied codec's stored form, that form is fixed for good.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The umbrella `bottools` and the project site",
        "kind": "artifact",
        "system": "text-codecs",
        "effect": "additive",
        "summary": "The umbrella's sources and javadoc jars, which re-export core, gain the `text` package, and the aggregated reference on the project site gains its page at the next deployment.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The CI workflows",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The build job runs the new tests of every set, the dump check and Dokka in `bottools-core`, and the new cross-module check in `bottools-data-sqlite`; the nonfunctional class runs on every `check`. The Dokka job renders the `text` package page, and the build-logic job is unchanged.",
        "link": "consequences.md#22-github"
      },
      {
        "who": "The typed settings and the configuration reader (#70, #72)",
        "kind": "system",
        "system": "text-codecs",
        "effect": "additive",
        "summary": "`Setting<T>` holds a `TextCodec<T>` and `ConfigKey<T>` a `TextParser<T>`, so a key and a setting of one type read the same spellings. A write of a value a supplied codec cannot hold fails before anything is stored, and a failure's phrase holds no input, so a secret's text reaches no message.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The later phases that read, show or store a setting (#5, #6, #7, #13)",
        "kind": "system",
        "system": "text-codecs",
        "effect": "additive",
        "summary": "The command model builds its property commands on typed settings, and the admin plugin shows `format`, reads `parse` and quotes `expects`; the bot runtime takes the codecs through settings and configuration, and the SQLite storage keeps their text as it is given.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      }
    ],
    "adaptation": [
      {
        "who": "The typed settings (#70)",
        "need": "required",
        "system": "text-codecs",
        "summary": "Report stored text that does not `decode` as corrupt, with the codec's failure as the cause and never the stored text, and check `decode(encode(value))` for a codec the library does not supply.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The configuration reader (#72)",
        "need": "required",
        "system": "text-codecs",
        "summary": "Turn a parser that throws into a problem for its key, and decide itself what an unset or empty value means, since a list codec reads the empty text as the empty list when its `size` allows it.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "A consumer that writes a codec of its own",
        "need": "optional",
        "system": "text-codecs",
        "summary": "Implement `TextCodec`, delegating to a supplied codec where one fits, and keep its contract: pure and thread-safe, one stored text per value, a strict `decode`, and failures that say what was expected and never hold the input.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Consumers of `bottools-core`",
        "need": "none",
        "system": "text-codecs",
        "summary": "Nothing to change: the additions are new API and ask no new dependency.",
        "link": "consequences.md#1-published-artifacts"
      }
    ],
    "api": [
      {
        "surface": "`TextParser`",
        "change": "added",
        "tier": "supported-extension",
        "extendTier": "supported-extension",
        "system": "text-codecs",
        "summary": "A `fun interface` with one member, `parse(input): Result<T>`, so a lambda is a parser; its member set is final. A bad input is a failure, never an exception.",
        "link": "plan.md#61-the-two-interfaces"
      },
      {
        "surface": "`TextCodec`",
        "change": "added",
        "tier": "supported-extension",
        "extendTier": "supported-extension",
        "system": "text-codecs",
        "summary": "An interface over `TextParser` with `encode`, `decode`, `format` and the phrase `expects`; `parse` and `format` have defaults, and later members arrive only with one. `encode` and `format` may throw `IllegalArgumentException` for a value the codec cannot hold.",
        "link": "plan.md#61-the-two-interfaces"
      },
      {
        "surface": "`TextCodecs`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "text-codecs",
        "summary": "An object with six codecs as properties, `boolean` and the five ids, and seven factories: `text`, `int`, `long`, `duration`, two of `enumeration`, and `list`. Every parameter is required, and a factory throws `IllegalArgumentException` for an argument it cannot use. A list codec reads no more items than its largest size allows and one more, but it reads each item to its end, and leading whitespace is read through before a text is refused.",
        "link": "plan.md#62-textcodecs"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "changes": [
      {
        "what": "The cost of an oversized input is bounded in the number of list items read, not in the length of what is read: one long list item, or a long run of leading whitespace, is read through before the text is refused.",
        "why": "The plan said an oversized text costs a length comparison and an oversized list a bounded prefix. That holds for a text that does not open with whitespace and for a list of short items; the code is the plan's, and its documentation states the bound it gives.",
        "when": "#67 landing",
        "entry": "api.2",
        "system": "text-codecs",
        "ref": "final-implementation.md#43-the-cost-of-an-oversized-input-is-bounded-by-what-the-codecs-read"
      }
    ],
    "dump": {
      "computed": {
        "base": "3a97b4a",
        "merge": "a782ccc",
        "from": "git"
      },
      "dumps": [
        {
          "path": "bottools-core/api/bottools-core.api",
          "module": "bottools-core",
          "changed": true,
          "before": {
            "lines": 227,
            "classes": 23,
            "members": 158
          },
          "after": {
            "lines": 261,
            "classes": 27,
            "members": 180
          },
          "classes": {
            "added": [
              "TextCodec",
              "TextCodec$DefaultImpls",
              "TextCodecs",
              "TextParser"
            ],
            "removed": []
          },
          "members": {
            "added": 22,
            "removed": []
          },
          "addedKinds": {
            "interface": 2,
            "nested": 1,
            "final": 1
          },
          "seams": [
            {
              "name": "TextCodec",
              "kind": "interface",
              "members": 5,
              "implementations": [],
              "takenBy": [
                "TextCodecs.list"
              ],
              "returnedBy": [
                "TextCodecs.duration",
                "TextCodecs.enumeration",
                "TextCodecs.getBoolean",
                "TextCodecs.getChannelId",
                "TextCodecs.getGuildId",
                "TextCodecs.getMessageId",
                "TextCodecs.getRoleId",
                "TextCodecs.getUserId",
                "TextCodecs.int",
                "TextCodecs.list",
                "TextCodecs.long",
                "TextCodecs.text"
              ]
            },
            {
              "name": "TextParser",
              "kind": "interface",
              "members": 1,
              "implementations": [
                {
                  "name": "TextCodec",
                  "nested": false,
                  "isNew": true
                }
              ],
              "takenBy": [],
              "returnedBy": []
            }
          ]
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
    }
  },
  "tests": {
    "updated": "2026-12-22T20:45:41Z",
    "added": [
      {
        "class": "TextParserTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextParserTest.kt",
        "tests": 5,
        "stage": "s1",
        "rows": [
          "text-parser"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecTest.kt",
        "tests": 8,
        "stage": "s1",
        "rows": [
          "text-codec"
        ],
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsBooleanTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsBooleanTest.kt",
        "tests": 6,
        "stage": "s2",
        "rows": [
          "scalar-codecs"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsTextTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsTextTest.kt",
        "tests": 6,
        "stage": "s2",
        "rows": [
          "scalar-codecs"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsWholeNumberTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsWholeNumberTest.kt",
        "tests": 5,
        "stage": "s2",
        "rows": [
          "scalar-codecs"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "CodecSupportDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/CodecSupportDeterministicTest.kt",
        "tests": 5,
        "stage": "s2",
        "rows": [
          "scalar-codecs"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsBooleanDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsBooleanDeterministicTest.kt",
        "tests": 3,
        "stage": "s2",
        "rows": [
          "scalar-codecs"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsTextDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsTextDeterministicTest.kt",
        "tests": 3,
        "stage": "s2",
        "rows": [
          "scalar-codecs"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsWholeNumberDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsWholeNumberDeterministicTest.kt",
        "tests": 4,
        "stage": "s2",
        "rows": [
          "scalar-codecs"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsIdsTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsIdsTest.kt",
        "tests": 8,
        "stage": "s3",
        "rows": [
          "id-codecs"
        ],
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsIdsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsIdsDeterministicTest.kt",
        "tests": 6,
        "stage": "s3",
        "rows": [
          "id-codecs"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsJdaIntegrationTest",
        "module": "bottools-core",
        "testSet": "integration",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/text/TextCodecsJdaIntegrationTest.kt",
        "tests": 6,
        "stage": "s3",
        "rows": [
          "id-codecs"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsDurationTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsDurationTest.kt",
        "tests": 6,
        "stage": "s4",
        "rows": [
          "duration-codec"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsDurationDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsDurationDeterministicTest.kt",
        "tests": 4,
        "stage": "s4",
        "rows": [
          "duration-codec"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsEnumerationTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsEnumerationTest.kt",
        "tests": 11,
        "stage": "s5",
        "rows": [
          "scalar-codecs"
        ],
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsEnumerationDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsEnumerationDeterministicTest.kt",
        "tests": 3,
        "stage": "s5",
        "rows": [
          "scalar-codecs"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsListTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsListTest.kt",
        "tests": 10,
        "stage": "s6",
        "rows": [
          "list-codec"
        ],
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsListDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsListDeterministicTest.kt",
        "tests": 6,
        "stage": "s6",
        "rows": [
          "list-codec"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsRoundTripTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsRoundTripTest.kt",
        "tests": 1,
        "stage": "s7",
        "rows": [
          "round-trip-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsFailureTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsFailureTest.kt",
        "tests": 2,
        "stage": "s7",
        "rows": [
          "round-trip-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsSurfaceTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsSurfaceTest.kt",
        "tests": 4,
        "stage": "s7",
        "rows": [
          "round-trip-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsPhrasesDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsPhrasesDeterministicTest.kt",
        "tests": 1,
        "stage": "s7",
        "rows": [
          "round-trip-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/text/TextCodecsGatingTest.kt",
        "tests": 6,
        "stage": "s7",
        "rows": [
          "round-trip-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextCodecsNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/text/TextCodecsNonFunctionalTest.kt",
        "tests": 4,
        "stage": "s8",
        "rows": [
          "round-trip-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      },
      {
        "class": "TextParserLinkageTest",
        "module": "bottools-data-sqlite",
        "testSet": "integration",
        "path": "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/TextParserLinkageTest.kt",
        "tests": 10,
        "stage": "s9",
        "rows": [
          "cross-module-parser"
        ],
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        }
      }
    ],
    "amended": [],
    "relevant": [
      {
        "class": "ExperimentalForInheritanceBotToolsApiGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/annotation/ExperimentalForInheritanceBotToolsApiGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "ExperimentalBotToolsApiTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalBotToolsApiTest.kt",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "ExperimentalForInheritanceBotToolsApiTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalForInheritanceBotToolsApiTest.kt",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "SupportedExtensionTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/SupportedExtensionTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "BotToolsExceptionTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/BotToolsExceptionTest.kt",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "ValueFormatExceptionTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/ValueFormatExceptionTest.kt",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "IdsTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/IdsTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "NameComparisonTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameComparisonTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "NameConstantTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstantTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "NameConstructorTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstructorTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "NameParseTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameParseTest.kt",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "FlatMapTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FlatMapTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "FoldFailureTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FoldFailureTest.kt",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "RecoverFailureTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/RecoverFailureTest.kt",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "SuspendCatchingTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/SuspendCatchingTest.kt",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "ValueFormatExceptionDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/failure/ValueFormatExceptionDeterministicTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "IdsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/IdsDeterministicTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "NamesDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NamesDeterministicTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "NameSyntaxDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NameSyntaxDeterministicTest.kt",
        "tests": 12,
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "ResultsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/result/ResultsDeterministicTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "BotToolsExceptionGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/BotToolsExceptionGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "ValueFormatExceptionGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/ValueFormatExceptionGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "IdsGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/IdsGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "NamesGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/NamesGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "ResultsGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/result/ResultsGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "IdsJdaIntegrationTest",
        "module": "bottools-core",
        "testSet": "integration",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/id/IdsJdaIntegrationTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "JdaKtxLinkageTest",
        "module": "bottools-core",
        "testSet": "integration",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/JdaKtxLinkageTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "BotToolsExceptionNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/failure/BotToolsExceptionNonFunctionalTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "NamesNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/id/NamesNonFunctionalTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "ResultHelpersLinkageTest",
        "module": "bottools-data-sqlite",
        "testSet": "integration",
        "path": "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt",
        "tests": 29,
        "result": {
          "state": "passed",
          "passed": 29,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      },
      {
        "class": "SerializationLinkageTest",
        "module": "bottools-stats",
        "testSet": "integration",
        "path": "bottools-stats/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/SerializationLinkageTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T20:45:41Z"
        },
        "rows": []
      }
    ],
    "other": {
      "byModule": {
        "build-logic": {
          "gating": 3,
          "component": 16,
          "integration": 17,
          "deterministic": 5,
          "e2e": 4,
          "nonfunctional": 2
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
        "state": "OPEN"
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
  "followUps": [],
  "documents": [],
  "notes": {},
  "issueBoards": {
    "1": "../../dashboard.html",
    "64": "../64-failure-foundations/dashboard.html",
    "65": "../65-test-fixtures-packaging/dashboard.html",
    "66": "../66-ids-and-names/dashboard.html"
  },
  "links": {
    "workBoard": "../../../index.html",
    "repoBoard": "../../../../dashboards/index.html",
    "boards": {
      "text-codecs": "../../../../dashboards/text-codecs/index.html"
    }
  }
}
);
