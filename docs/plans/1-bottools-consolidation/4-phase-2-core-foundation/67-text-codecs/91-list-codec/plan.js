/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 91,
  "slug": "91-list-codec",
  "folder": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/91-list-codec",
  "kind": "issue",
  "title": "List codec",
  "issueTitle": "TextCodecs.list: parse accepts an item whose stored form is empty, which encode then refuses",
  "function": "`TextCodecs.list` (`bottools-core`, `com.spartanlabs.bottools.text`) reads and writes a list whose items another codec holds. Its `parse` turns away an item whose typed text is empty, but not one whose parsed value has an empty stored form, and its `encode` then throws for that list. This breaks the contract of `TextCodec`, by which a value from `parse` is always held, and `writeParsed` throws for what a person typed instead of returning a failure. Only an element codec that a consumer writes is known to reach it. This run corrects `parse`, so that such an item is the list's usual failure, and adds the component test that holds it.",
  "status": "built",
  "sized": "2026-12-27T06:12:55Z",
  "parent": null,
  "fixOf": {
    "issue": 67,
    "title": "Phase 2 · 4 — The text parsing vocabulary: TextParser, TextCodec and the supplied codecs",
    "board": "../dashboard.html"
  },
  "branch": "fix/issue-91-list-codec",
  "baseline": {
    "ref": "main",
    "sha": "f4b27b021115f7510790822ab4f214bb96b22242",
    "date": "2026-12-26"
  },
  "asBuilt": {
    "sha": "14b0a0eecb8cff15ae8774fa3258577ebc136162",
    "merge": "14b0a0eecb8cff15ae8774fa3258577ebc136162",
    "pr": 103,
    "date": "2026-12-27",
    "at": "2026-12-27T07:09:49Z",
    "commits": [
      {
        "sha": "f1849bb",
        "at": "2026-12-27T06:26:33Z",
        "step": "plan"
      }
    ],
    "footprint": {
      "computed": {
        "base": "f4b27b0",
        "merge": "14b0a0e",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 35,
        "add": 11526,
        "del": 431,
        "byKind": {
          "code": {
            "files": 2,
            "add": 29,
            "del": 7
          },
          "tests": {
            "files": 4,
            "add": 54,
            "del": 10
          },
          "documents": {
            "files": 7,
            "add": 277,
            "del": 0
          },
          "boards": {
            "files": 22,
            "add": 11166,
            "del": 414
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 28,
          "add": 11438,
          "del": 414,
          "kinds": {
            "documents": 272,
            "boards": 11580
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 15,
              "add": 11104,
              "del": 234,
              "kinds": {
                "documents": 272,
                "boards": 11066
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-bottools-consolidation/",
                  "files": 8,
                  "add": 9402,
                  "del": 0,
                  "kinds": {
                    "documents": 268,
                    "boards": 9134
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/",
                      "files": 8,
                      "add": 9402,
                      "del": 0,
                      "kinds": {
                        "documents": 268,
                        "boards": 9134
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "docs/plans/94-bottools-and-magicbot/",
                  "files": 4,
                  "add": 67,
                  "del": 33,
                  "kinds": {
                    "documents": 4,
                    "boards": 96
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 13,
              "add": 334,
              "del": 180,
              "kinds": {
                "boards": 514
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/text-codecs/",
                  "files": 4,
                  "add": 106,
                  "del": 76,
                  "kinds": {
                    "boards": 182
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/settings/",
                  "files": 4,
                  "add": 36,
                  "del": 40,
                  "kinds": {
                    "boards": 76
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "bottools-core/",
          "files": 6,
          "add": 83,
          "del": 17,
          "kinds": {
            "code": 36,
            "tests": 64
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "bottools-core/src/",
              "files": 6,
              "add": 83,
              "del": 17,
              "kinds": {
                "code": 36,
                "tests": 64
              },
              "system": null,
              "systems": 1,
              "children": [
                {
                  "path": "bottools-core/src/test/",
                  "files": 4,
                  "add": 54,
                  "del": 10,
                  "kinds": {
                    "tests": 64
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-core/src/test/kotlin/",
                      "files": 4,
                      "add": 54,
                      "del": 10,
                      "kinds": {
                        "tests": 64
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "bottools-core/src/main/",
                  "files": 2,
                  "add": 29,
                  "del": 7,
                  "kinds": {
                    "code": 36
                  },
                  "system": "text-codecs",
                  "children": [
                    {
                      "path": "bottools-core/src/main/kotlin/",
                      "files": 2,
                      "add": 29,
                      "del": 7,
                      "kinds": {
                        "code": 36
                      },
                      "system": "text-codecs"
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
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/91-list-codec/dashboard.html",
          "add": 6851,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/91-list-codec/plan.js",
          "add": 1143,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/91-list-codec/plan.json",
          "add": 1140,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 545,
          "del": 67,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 545,
          "del": 67,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 545,
          "del": 67,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/91-list-codec/plan.md",
          "add": 163,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 96,
          "del": 32,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 84,
          "del": 20,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/text-codecs/index.html",
          "add": 53,
          "del": 38,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/91-list-codec/final-implementation.md",
          "add": 88,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/text-codecs/content.json",
          "add": 43,
          "del": 29,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/settings/index.html",
          "add": 18,
          "del": 20,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/94-bottools-and-magicbot/dashboard.html",
          "add": 21,
          "del": 11,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/94-bottools-and-magicbot/plan.js",
          "add": 21,
          "del": 11,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/94-bottools-and-magicbot/plan.json",
          "add": 21,
          "del": 11,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/ListCodec.kt",
          "add": 26,
          "del": 5,
          "bin": false,
          "kind": "code",
          "system": "text-codecs"
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsListTest.kt",
          "add": 19,
          "del": 3,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/text/CleaningCodec.kt",
          "add": 21,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/settings/content.json",
          "add": 9,
          "del": 11,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/text/TextCodecsGatingTest.kt",
          "add": 13,
          "del": 2,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/settings/state.json",
          "add": 7,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/text-codecs/state.json",
          "add": 7,
          "del": 7,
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
          "path": "docs/dashboards/systems.json",
          "add": 5,
          "del": 5,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/70-typed-settings/consequences.md",
          "add": 7,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTextAccessTest.kt",
          "add": 1,
          "del": 5,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "CHANGELOG.md",
          "add": 5,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodecs.kt",
          "add": 3,
          "del": 2,
          "bin": false,
          "kind": "code",
          "system": "text-codecs"
        },
        {
          "path": "docs/dashboards/text-codecs/workspace.dsl",
          "add": 3,
          "del": 2,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/consequences.md",
          "add": 5,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/consequences.md",
          "add": 5,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/settings/workspace.dsl",
          "add": 2,
          "del": 2,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/94-bottools-and-magicbot/consequences.md",
          "add": 4,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 1,
          "del": 1,
          "bin": false,
          "kind": "boards",
          "system": null
        }
      ],
      "rest": {
        "files": 0,
        "add": 0,
        "del": 0
      }
    }
  },
  "systems": [
    {
      "slug": "text-codecs",
      "name": "Text parsing and codecs",
      "slot": 10,
      "top": "Text parsing and codecs",
      "status": "built",
      "board": "docs/dashboards/text-codecs/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-27T07:31:08Z",
    "updated": "2026-12-27T07:31:08Z",
    "detail": "Landed in PR #103.",
    "steps": [
      "sizing",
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
    "stages": [],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-27T07:31:08Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-27T06:12:55Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-27T06:12:55Z",
          "ended": "2026-12-27T06:26:35Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "sized",
            "at": "2026-12-27T06:12:55Z"
          },
          "detail": "A fix to the list codec that the text codecs' plan built: a typed list whose item has an empty stored form is accepted, and writing it is then refused.",
          "plan": {
            "state": "writing",
            "since": "2026-12-27T06:12:55Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-27T06:26:35Z",
          "ended": "2026-12-27T06:27:50Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-27T06:26:35Z"
          },
          "detail": "The list codec's parse is to check each item's stored form, so that every list it returns is one that encode takes.",
          "branch": "fix/issue-91-list-codec"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-27T06:27:50Z",
          "ended": "2026-12-27T06:29:00Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "branch-cut",
            "at": "2026-12-27T06:27:50Z"
          },
          "detail": "Branch `fix/issue-91-list-codec` cut; implementation starts."
        }
      ],
      "qa": [
        {
          "since": "2026-12-27T06:29:00Z",
          "ended": "2026-12-27T06:32:40Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-27T06:28:59Z"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T06:32:40Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "remediation",
              "note": "The code is correct as planned. All 821 tests of the six modules passed. Asked for: one case in the gating set, for an item that `encode` would refuse. The component tests cover that case in full. The finding touches the test of a typed item stored as empty text."
            }
          ]
        },
        {
          "since": "2026-12-27T06:34:08Z",
          "ended": "2026-12-27T06:36:11Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-27T06:34:08Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "approved",
              "date": "2026-12-27",
              "at": "2026-12-27T06:36:11Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              }
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-27T06:32:40Z",
          "ended": "2026-12-27T06:34:08Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-27T06:34:07Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "The gating set has a case for the refusal too. It fails over the list codec from before the fix, because parse succeeded, and passes over the fixed one. The gating set passed with 70 tests.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Add the gating case",
                "state": "done",
                "finished": "2026-12-27T06:34:07Z",
                "report": "The gating set has a case for the refusal too. It fails over the list codec from before the fix, because parse succeeded, and passes over the fixed one. The gating set passed with 70 tests."
              },
              {
                "id": "review",
                "name": "Review again",
                "state": "current",
                "started": "2026-12-27T06:34:07Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T06:32:40Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "remediation",
              "note": "The code is correct as planned. All 821 tests of the six modules passed. Asked for: one case in the gating set, for an item that `encode` would refuse. The component tests cover that case in full. The finding touches the test of a typed item stored as empty text."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-27T06:36:11Z",
          "ended": "2026-12-27T07:00:10Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-27T06:58:38Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-27T06:36:43Z",
                "finished": "2026-12-27T06:40:21Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-27T06:40:21Z",
                "finished": "2026-12-27T06:45:46Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-27T06:45:46Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-27T06:40:21Z",
                "finished": "2026-12-27T06:45:46Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-27T06:45:46Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-27T06:45:46Z",
                "finished": "2026-12-27T06:54:29Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-27T06:54:29Z",
                "finished": "2026-12-27T06:58:38Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-27T07:00:10Z",
          "ended": "2026-12-27T07:00:58Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-27T07:00:10Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-27T07:00:58Z",
          "ended": "2026-12-27T07:31:08Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-27T07:00:58Z",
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
        "date": "2026-12-27",
        "at": "2026-12-27T06:32:40Z",
        "findings": {
          "test": 1,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 1
        },
        "route": "remediation",
        "note": "The code is correct as planned. All 821 tests of the six modules passed. Asked for: one case in the gating set, for an item that `encode` would refuse. The component tests cover that case in full. The finding touches the test of a typed item stored as empty text."
      },
      {
        "pass": 2,
        "verdict": "approved",
        "date": "2026-12-27",
        "at": "2026-12-27T06:36:11Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        }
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
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-27T06:36:43Z",
          "finished": "2026-12-27T06:40:21Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-27T06:40:21Z",
          "finished": "2026-12-27T06:45:46Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-27T06:45:46Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-27T06:40:21Z",
          "finished": "2026-12-27T06:45:46Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-27T06:45:46Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-27T06:45:46Z",
          "finished": "2026-12-27T06:54:29Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-27T06:54:29Z",
          "finished": "2026-12-27T06:58:38Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap read from the code and the earlier records",
      "date": "2026-12-27",
      "note": "no research: written from #91, the code at the baseline, and what the records of #67 and #70 say of the defect"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-27",
      "ref": "plan.md",
      "note": "in this fix's own plan: whether a refusal by the element codec's `encode` is the list's failure or is let through; the other parts had one course each"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-27",
      "ref": "plan.md",
      "note": "one change with no stages: the check in `parse`, its component test, the changelog entry and the closed marks on the earlier records"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-27",
      "ref": "PR #103",
      "note": "merged as 14b0a0e"
    }
  ],
  "trail": [
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Branch `fix/issue-91-list-codec` cut; implementation starts"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Implementation stage reported"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 1: changes requested, 1 finding (1 other; 1 test)"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Correction: 1 stage done; Review again current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 2: approved"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Reconcile documentation, Reconcile plan in parallel"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Landed in PR #103, merge 14b0a0e",
      "ref": "PR #103"
    }
  ],
  "rows": [
    {
      "id": "list-parse",
      "group": "Code",
      "name": "`parse` of the list codec",
      "system": "text-codecs",
      "where": "`bottools-core`: `com.spartanlabs.bottools.text`, `ListCodec`",
      "gap": {
        "kind": "bug",
        "summary": "`parse` accepts a list that `encode` refuses. It checks that an item's typed text is not empty, and never looks at the stored form of the value read from it. An element codec that parses a text into a value stored as the empty text therefore gives a list its own codec cannot store, and `writeParsed` throws for typed text.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/ListCodec.kt:97` — an item is refused only when its text is empty or the element codec fails on it",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/ListCodec.kt:76` — `encode` and `format` throw for an item whose stored form is empty",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodec.kt:27` — the contract: a value that came from `decode` or `parse` is always held",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/setting/SettingAccess.kt:157` — a typed write encodes what `parse` returned, so the throw reaches its caller",
          "`../../70-typed-settings/final-implementation.md` §3.3 — tried by hand in #70: a lone U+0000, typed for a list whose element codec removes it, makes `writeParsed` throw `IllegalArgumentException`, and nothing is stored"
        ],
        "source": "../../70-typed-settings/final-implementation.md §3.3",
        "link": "../../70-typed-settings/final-implementation.md#33-what-was-tried-by-hand"
      },
      "options": [
        {
          "id": "check-stored-form-in-parse",
          "name": "Check each parsed item's stored form in `parse`, a refusal counting as a failure",
          "verdict": "accepted",
          "chosen": true,
          "summary": "`parse` keeps an item's value only when the element codec stores it as a text that is not empty. A small private function asks the question, and answers no when `encode` refuses the value.",
          "source": "plan.md, Code",
          "link": "plan.md#code"
        },
        {
          "id": "check-and-let-a-refusal-propagate",
          "name": "Check the stored form and let a refusal propagate",
          "why": "An element codec whose `parse` returns what its `encode` refuses would make the list's `parse` throw, which `TextCodec` says it never does.",
          "verdict": "declined",
          "source": "plan.md, Code",
          "link": "plan.md#code"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`parse` of a list codec fails a typed item whose value the element codec stores as the empty text.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "For a typed list holding an item whose value the element codec encodes as the empty text, `parse` returns the list's usual failure: a `ValueFormatException` whose `expected` is the list's `expects`. · It returns the same failure, and does not throw, for an item whose value the element's `encode` refuses with `IllegalArgumentException`. So every list that `parse` returns is one that `encode` takes, as `TextCodec` asks of a parsed value. · `encode`, `decode`, `format`, `expects`, the stored form and the public API do not change. · `decode` needs no check: it hands the element codec no empty …",
              "hash": "e0f9f5d111ce"
            }
          },
          {
            "text": "A refusal by the element codec's `encode` becomes the list's failure in `parse`, never a throw.",
            "ref": "plan.md#code",
            "excerpt": {
              "ref": "plan.md#code",
              "heading": "Code",
              "paragraph": "All in `bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/`.",
              "hash": "f885bcd62ce3"
            }
          },
          {
            "text": "`encode`, `decode`, `format` and the stored form stay as they are.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "For a typed list holding an item whose value the element codec encodes as the empty text, `parse` returns the list's usual failure: a `ValueFormatException` whose `expected` is the list's `expects`. · It returns the same failure, and does not throw, for an item whose value the element's `encode` refuses with `IllegalArgumentException`. So every list that `parse` returns is one that `encode` takes, as `TextCodec` asks of a parsed value. · `encode`, `decode`, `format`, `expects`, the stored form and the public API do not change. · `decode` needs no check: it hands the element codec no empty …",
              "hash": "e0f9f5d111ce"
            }
          }
        ],
        "defense": "A bug fix inside one private class. `parse` now asks of each item what `encode` asks when the list is written, so every list it returns is one that `encode` takes. Only the refusal that `TextCodec` names, `IllegalArgumentException`, is caught. `decode` needs no check, since it hands the element codec no empty item. No list over a codec of `TextCodecs` behaves differently.",
        "steps": [
          {
            "id": "code",
            "what": "Check each parsed item's stored form in `parse`, through a private function below the class, and say in the KDoc of the class and of `parse` that such an item fails.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/ListCodec.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#code"
          },
          {
            "id": "kdoc",
            "what": "Say in the KDoc of `TextCodecs.list` that `parse` also fails for an item stored as the empty text or refused by the element codec's `encode`.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodecs.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#code"
          }
        ],
        "tests": [
          "component — `TextCodecsListTest` (one case added): an item left empty and an item the element codec refuses to encode are the list's failure",
          "integration — `TextParserLinkageTest` in `bottools-data-sqlite` (unchanged): the one test outside core that parses a list, over an element codec of its own"
        ],
        "risks": [
          "A configuration key read with a list over a consumer's element codec has a problem for such a text, where the value was taken before",
          "`writeParsed` returns a failure for a list whose element codec breaks its contract, where it threw; its KDoc stays true, and no test states the throw for a list",
          "Each parsed item costs one more `encode`, so at most as many as the list's largest size"
        ],
        "source": "plan.md, Requirements, Root cause, Code and Risks",
        "link": "plan.md#code"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/ListCodec.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodecs.kt"
        ],
        "statements": [
          {
            "text": "A list codec's `parse` was made to fail an item whose value the element codec stores as the empty text.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-code",
            "excerpt": {
              "ref": "final-implementation.md#the-code",
              "heading": "The code",
              "paragraph": "Built as the plan states it, in `bottools-core`, package `com.spartanlabs.bottools.text`.",
              "hash": "870af2d54729"
            }
          },
          {
            "text": "A refusal by the element codec's `encode` became the list's failure in `parse`, with nothing thrown.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-code",
            "excerpt": {
              "ref": "final-implementation.md#the-code",
              "heading": "The code",
              "paragraph": "Built as the plan states it, in `bottools-core`, package `com.spartanlabs.bottools.text`.",
              "hash": "870af2d54729"
            }
          },
          {
            "text": "`encode`, `decode`, `format` and the stored form were left as they were.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-code",
            "excerpt": {
              "ref": "final-implementation.md#the-code",
              "heading": "The code",
              "paragraph": "Built as the plan states it, in `bottools-core`, package `com.spartanlabs.bottools.text`.",
              "hash": "870af2d54729"
            }
          }
        ]
      }
    },
    {
      "id": "list-parse-test",
      "group": "Tests",
      "name": "The test of a typed item stored as empty text",
      "system": "text-codecs",
      "where": "`bottools-core` tests: `TextCodecsListTest`",
      "gap": {
        "kind": "missing",
        "summary": "No test types an item whose value is stored as the empty text. The list's component test holds the refusal in `encode` and `format`, and the failure of an item that is empty once trimmed. The case between them was only tried by hand.",
        "evidence": [
          "`bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsListTest.kt:58` — `encode` and `format` refuse an item with an empty stored form",
          "`bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsListTest.kt:79` — `parse` fails on an item empty only after trimming, the nearest case held",
          "`bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTextAccessTest.kt:137` — an element codec that removes U+0000 is tested as a setting's own codec, never inside a list",
          "`../../70-typed-settings/final-implementation.md` §3.3 — no test keeps what was tried by hand"
        ],
        "source": "../../70-typed-settings/final-implementation.md §3.3",
        "link": "../../70-typed-settings/final-implementation.md#33-what-was-tried-by-hand"
      },
      "options": [
        {
          "id": "one-case-in-the-list-test",
          "name": "One case in the list codec's component test, with `CleaningCodec` shared from the test support",
          "verdict": "accepted",
          "chosen": true,
          "why": "The element codec that shows the defect exists already, private to the settings' test. Moved to the shared support, it serves both tests and is written once.",
          "source": "plan.md, Regression test",
          "link": "plan.md#regression-test"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A component test of the list codec covers an item left empty and an item the element codec refuses to encode.",
            "ref": "plan.md#regression-test",
            "excerpt": {
              "ref": "plan.md#regression-test",
              "heading": "Regression test",
              "paragraph": "Set: component. Package: `com.spartanlabs.testing.component.bottools.text`. File: `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsListTest.kt`.",
              "hash": "2930725598d2"
            }
          },
          {
            "text": "`CleaningCodec` moves to the shared test support, where both tests that need it use it.",
            "ref": "plan.md#regression-test",
            "excerpt": {
              "ref": "plan.md#regression-test",
              "heading": "Regression test",
              "paragraph": "Set: component. Package: `com.spartanlabs.testing.component.bottools.text`. File: `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsListTest.kt`.",
              "hash": "2930725598d2"
            }
          }
        ],
        "defense": "One case holds the two ways an item can fail, first and later in a list, and one text that is still read. Its first three assertions fail on the code as it is and pass with the fix, so the case shows the defect as well as its correction.",
        "steps": [
          {
            "id": "support",
            "what": "Move `CleaningCodec`, which removes U+0000 in `parse`, out of `SettingTextAccessTest` into the shared test support.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/text/CleaningCodec.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTextAccessTest.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#regression-test"
          },
          {
            "id": "case",
            "what": "Add the case to `TextCodecsListTest`, and name the behaviour in the KDoc of the class.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsListTest.kt"
            ],
            "check": "`./gradlew :bottools-core:check`",
            "link": "plan.md#regression-test"
          }
        ],
        "tests": [
          "component — `TextCodecsListTest`: the added case, `parse refuses an item that encode would refuse`",
          "component — `SettingTextAccessTest`: its cases as they are, over the moved codec"
        ],
        "risks": [],
        "source": "plan.md, Regression test",
        "link": "plan.md#regression-test"
      },
      "asBuilt": {
        "state": "amended",
        "changes": [
          {
            "what": "`TextCodecsGatingTest` also has a case for an item that `encode` would refuse, where the plan places the test in the component set alone. The case fails over the list codec from before the fix and passes over the corrected one.",
            "why": "Quality Review 1 found that the gating set had no case for such an item.",
            "when": "at the Correction, answering Quality Review 1",
            "link": "plan.md#regression-test",
            "ref": "final-implementation.md#the-gating-set-has-a-case-for-the-refusal-too"
          }
        ],
        "summary": null,
        "files": [
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsListTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/text/TextCodecsGatingTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTextAccessTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/text/CleaningCodec.kt"
        ],
        "statements": [
          {
            "text": "A component case covered an item left empty and one the element refuses to encode, and a gating case was added for an item left empty.",
            "state": "amended",
            "ref": "final-implementation.md#the-tests",
            "excerpt": {
              "ref": "final-implementation.md#the-tests",
              "heading": "The tests",
              "paragraph": "Component set: `TextCodecsListTest`, the case `parse refuses an item that encode would refuse`: a lone item left empty, a later item left empty and an item the element refuses to encode. · Gating set: `TextCodecsGatingTest`, the case `a list's parse refuses an item whose stored form is empty` (a deviation). · Shared support: `CleaningCodec` moved out of `SettingTextAccessTest` into `bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/text/CleaningCodec.kt`. `SettingTextAccessTest` and the two cases above use it.",
              "hash": "a1f58d981998"
            }
          },
          {
            "text": "`CleaningCodec` was moved to the shared test support, where `SettingTextAccessTest` and both new cases use it.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-tests",
            "excerpt": {
              "ref": "final-implementation.md#the-tests",
              "heading": "The tests",
              "paragraph": "Component set: `TextCodecsListTest`, the case `parse refuses an item that encode would refuse`: a lone item left empty, a later item left empty and an item the element refuses to encode. · Gating set: `TextCodecsGatingTest`, the case `a list's parse refuses an item whose stored form is empty` (a deviation). · Shared support: `CleaningCodec` moved out of `SettingTextAccessTest` into `bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/text/CleaningCodec.kt`. `SettingTextAccessTest` and the two cases above use it.",
              "hash": "a1f58d981998"
            }
          }
        ]
      }
    },
    {
      "id": "defect-records",
      "group": "Documents",
      "name": "The records that state the defect as open",
      "system": "text-codecs",
      "where": "the consequences of #67, #70 and #72 · the state boards of the text codecs and the settings",
      "gap": {
        "kind": "debt",
        "summary": "Five records state the defect as open. The consequences of #67 and #70 leave its correction to #91, those of #72 name it, and the text codecs' and the settings' state boards each show it as a gap. Each is out of date once `parse` is corrected.",
        "evidence": [
          "`../consequences.md:162` — the dated note of #70: a parsed value is not always held, and #91 is to correct it",
          "`../../70-typed-settings/consequences.md:173` — the known gap, and at line 218 the follow-up that names #91",
          "`../../72-configuration/consequences.md:151` — the defect does no harm to a configuration",
          "`docs/dashboards/text-codecs/content.json:1222` — the gap on the text codecs' state board",
          "`docs/dashboards/settings/content.json:866` — the gap on the settings' state board"
        ],
        "source": "../../70-typed-settings/consequences.md §5",
        "link": "../../70-typed-settings/consequences.md#5-known-gaps"
      },
      "options": [
        {
          "id": "closed-marks-with-a-link",
          "name": "Each mention marked closed, with a link to this fix",
          "verdict": "accepted",
          "chosen": true,
          "why": "The earlier records keep what they said, and a reader of any of them learns that the gap is closed and where.",
          "source": "plan.md, Documents",
          "link": "plan.md#documents"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each place that records the gap is marked closed when the build is recorded.",
            "ref": "plan.md#documents",
            "excerpt": {
              "ref": "plan.md#documents",
              "heading": "Documents",
              "paragraph": "`CHANGELOG.md`, under `## [Unreleased]`, a `### Fixed` section after `### Removed`: \"`TextCodecs.list`: `parse` returns the list's failure for a typed item whose value the element codec stores as the empty text or refuses to encode, instead of a list that `encode` then refused.\" · Unchanged: `README.md`, which names the list codec and states no grammar, and `bottools-core/api/bottools-core.api`, since neither the class nor the new function is public. · Where the gap is recorded. When the build is recorded, each of these mentions is marked closed, with a link to this fix, and the note in #67's …",
              "hash": "235024e337f1"
            }
          }
        ],
        "defense": "The plan names four mentions in the consequences of #67, #70 and #72. The two state boards that show the gap follow with the same landing. The roadmap of #94 gains the line that its consequences promise for each unit that lands.",
        "steps": [
          {
            "id": "marks",
            "what": "Mark the four mentions closed, each with a link to this fix; the note in the consequences of #67 also says what is no longer true.",
            "files": [
              "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/consequences.md",
              "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/70-typed-settings/consequences.md",
              "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/consequences.md"
            ],
            "link": "plan.md#documents"
          },
          {
            "id": "roadmap",
            "what": "Add the line for this unit to the consequences of the roadmap of #94.",
            "files": [
              "docs/plans/94-bottools-and-magicbot/consequences.md"
            ],
            "link": "plan.md#documents"
          },
          {
            "id": "boards",
            "what": "Bring the boards that show the gap up to date with the same landing.",
            "files": [
              "docs/dashboards/text-codecs/content.json",
              "docs/dashboards/settings/content.json"
            ],
            "link": "plan.md#documents"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md, Documents",
        "link": "plan.md#documents"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/consequences.md",
          "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/70-typed-settings/consequences.md",
          "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/consequences.md",
          "docs/plans/94-bottools-and-magicbot/consequences.md",
          "docs/dashboards/text-codecs/content.json",
          "docs/dashboards/settings/content.json"
        ],
        "statements": [
          {
            "text": "Each place that recorded the gap was given a dated note closing it, and the roadmap's consequences took their line for the unit.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-records-of-the-gap",
            "excerpt": {
              "ref": "final-implementation.md#the-records-of-the-gap",
              "heading": "The records of the gap",
              "paragraph": "Each place the plan lists has a dated note that closes it:",
              "hash": "53d33b07065a"
            }
          }
        ]
      }
    },
    {
      "id": "changelog-and-version",
      "group": "Documents",
      "name": "The changelog, the README and the version",
      "system": "text-codecs",
      "where": "`CHANGELOG.md` · `README.md` · the library's version",
      "gap": {
        "kind": "missing",
        "summary": "The changelog names no fix. Its unreleased part has sections for what was added, changed and removed, and none for a correction. The README names the list codec without its grammar, and the library stands at `1.0.0-SNAPSHOT` with nothing released.",
        "evidence": [
          "`CHANGELOG.md:9` — the unreleased part, whose sections are `Added`, `Changed` and `Removed`, with no `Fixed`",
          "`README.md:25` — the supplied codecs are named, lists among them, and no grammar is stated",
          "`build-logic/src/main/kotlin/BotToolsBuild.kt:45` — the one version of the library, `1.0.0-SNAPSHOT`",
          "`docs/plans/94-bottools-and-magicbot/architecture.md:885` — the roadmap leaves the library at that version for #91"
        ],
        "source": "the roadmap of #94, §10.5",
        "link": "../../../../94-bottools-and-magicbot/architecture.md#105-the-releases-and-what-waits-for-each"
      },
      "options": [
        {
          "id": "changelog-entry-alone",
          "name": "A changelog entry alone, the README and the version kept",
          "verdict": "accepted",
          "chosen": true,
          "why": "A consumer with an element codec of its own can see the difference, so the changelog says it. The README says nothing that changes, and the roadmap gives this fix no release.",
          "source": "plan.md, Documents and Version control",
          "link": "plan.md#documents"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CHANGELOG.md` gains a Fixed entry under Unreleased.",
            "ref": "plan.md#documents",
            "excerpt": {
              "ref": "plan.md#documents",
              "heading": "Documents",
              "paragraph": "`CHANGELOG.md`, under `## [Unreleased]`, a `### Fixed` section after `### Removed`: \"`TextCodecs.list`: `parse` returns the list's failure for a typed item whose value the element codec stores as the empty text or refuses to encode, instead of a list that `encode` then refused.\" · Unchanged: `README.md`, which names the list codec and states no grammar, and `bottools-core/api/bottools-core.api`, since neither the class nor the new function is public. · Where the gap is recorded. When the build is recorded, each of these mentions is marked closed, with a link to this fix, and the note in #67's …",
              "hash": "235024e337f1"
            }
          },
          {
            "text": "`README.md` stays as it is.",
            "ref": "plan.md#documents",
            "excerpt": {
              "ref": "plan.md#documents",
              "heading": "Documents",
              "paragraph": "`CHANGELOG.md`, under `## [Unreleased]`, a `### Fixed` section after `### Removed`: \"`TextCodecs.list`: `parse` returns the list's failure for a typed item whose value the element codec stores as the empty text or refuses to encode, instead of a list that `encode` then refused.\" · Unchanged: `README.md`, which names the list codec and states no grammar, and `bottools-core/api/bottools-core.api`, since neither the class nor the new function is public. · Where the gap is recorded. When the build is recorded, each of these mentions is marked closed, with a link to this fix, and the note in #67's …",
              "hash": "235024e337f1"
            }
          },
          {
            "text": "The library stays at `1.0.0-SNAPSHOT`.",
            "ref": "plan.md#version-control",
            "excerpt": {
              "ref": "plan.md#version-control",
              "heading": "Version control",
              "paragraph": "Branch `fix/issue-91-list-codec`. One `fix(core):` change: the code and its KDoc, the tests, the CHANGELOG entry, this plan and the closed marks above. No version bump: the library stays at `1.0.0-SNAPSHOT`, as section 10.5 of the roadmap says.",
              "hash": "bb5833bb1c9c"
            }
          }
        ],
        "defense": "The entry says that `parse` of a list returns the list's failure for an item stored as the empty text or refused by the element codec. The README names the list codec and states no grammar, so nothing in it is out of date. Nothing is published, and the roadmap of #94 leaves the version alone for this fix.",
        "steps": [
          {
            "id": "changelog",
            "what": "Add a `Fixed` section as the last one under `[Unreleased]`, with one entry for `TextCodecs.list`.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#documents"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md, Documents and Version control",
        "link": "plan.md#documents"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "CHANGELOG.md"
        ],
        "statements": [
          {
            "text": "The CHANGELOG took a Fixed entry under Unreleased.",
            "state": "as-planned",
            "ref": "final-implementation.md#changelog-and-version",
            "excerpt": {
              "ref": "final-implementation.md#changelog-and-version",
              "heading": "CHANGELOG and version",
              "paragraph": "`CHANGELOG.md` has a `### Fixed` section under `## [Unreleased]`, after `### Removed`, with the entry for `TextCodecs.list` as the plan words it. · `README.md` is unchanged. · The library stays at `1.0.0-SNAPSHOT`, and nothing is published.",
              "hash": "a0302ac1f9aa"
            }
          },
          {
            "text": "The README was left unchanged.",
            "state": "as-planned",
            "ref": "final-implementation.md#changelog-and-version",
            "excerpt": {
              "ref": "final-implementation.md#changelog-and-version",
              "heading": "CHANGELOG and version",
              "paragraph": "`CHANGELOG.md` has a `### Fixed` section under `## [Unreleased]`, after `### Removed`, with the entry for `TextCodecs.list` as the plan words it. · `README.md` is unchanged. · The library stays at `1.0.0-SNAPSHOT`, and nothing is published.",
              "hash": "a0302ac1f9aa"
            }
          },
          {
            "text": "The library stayed at `1.0.0-SNAPSHOT`.",
            "state": "as-planned",
            "ref": "final-implementation.md#changelog-and-version",
            "excerpt": {
              "ref": "final-implementation.md#changelog-and-version",
              "heading": "CHANGELOG and version",
              "paragraph": "`CHANGELOG.md` has a `### Fixed` section under `## [Unreleased]`, after `### Removed`, with the entry for `TextCodecs.list` as the plan words it. · `README.md` is unchanged. · The library stays at `1.0.0-SNAPSHOT`, and nothing is published.",
              "hash": "a0302ac1f9aa"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "A bug fix with no change to the public API. A list codec's `parse` returns its usual failure for a typed item that the list could not store, where it returned a list that `encode` then refused. Only a list over an element codec of a consumer's own can see the difference. Nothing is published, and the version stays at `1.0.0-SNAPSHOT`.",
    "none": null,
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "unreleased": true,
      "note": "`bottools-core` has never been released: the corrected `parse` reaches consumers with its first release"
    },
    "downstream": [
      {
        "who": "`bottools-core`",
        "kind": "artifact",
        "system": "text-codecs",
        "effect": "behaviour",
        "summary": "`parse` of a list over a consumer's own element codec fails an item stored as the empty text, or refused by that codec's `encode`. The ABI dump does not change, and no list over a codec of `TextCodecs` behaves differently.",
        "link": "plan.md#risks"
      },
      {
        "who": "Typed settings: `writeParsed`",
        "kind": "system",
        "system": null,
        "effect": "behaviour",
        "summary": "For such a list it returns a failure where it threw `IllegalArgumentException`. Its KDoc stays true.",
        "link": "plan.md#risks"
      },
      {
        "who": "A configuration key read with such a list codec",
        "kind": "consumer",
        "system": null,
        "effect": "behaviour",
        "summary": "The key now has a problem for such a text, where the value was taken: the configuration reader parses and never encodes.",
        "link": "plan.md#risks"
      }
    ],
    "adaptation": [],
    "api": [],
    "conversion": [],
    "changes": [],
    "source": "final-implementation.md, The code and CHANGELOG and version; plan.md, Risks",
    "link": "plan.md#risks",
    "dump": {
      "computed": {
        "base": "f4b27b0",
        "merge": "14b0a0e",
        "from": "git"
      },
      "dumps": [
        {
          "path": "bottools-core/api/bottools-core.api",
          "module": "bottools-core",
          "changed": false,
          "before": {
            "lines": 769,
            "classes": 86,
            "members": 511
          },
          "after": {
            "lines": 769,
            "classes": 86,
            "members": 511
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
    }
  },
  "tests": {
    "updated": "2026-12-27T06:36:11Z",
    "added": [],
    "amended": [
      {
        "class": "TextCodecsListTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsListTest.kt",
        "tests": 11,
        "rows": [
          "list-parse",
          "list-parse-test"
        ],
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-27T06:36:11Z"
        }
      },
      {
        "class": "SettingTextAccessTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTextAccessTest.kt",
        "tests": 16,
        "rows": [
          "list-parse-test"
        ],
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-27T06:36:11Z"
        }
      },
      {
        "class": "TextCodecsGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/text/TextCodecsGatingTest.kt",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-27T06:36:11Z"
        },
        "rows": [
          "list-parse",
          "list-parse-test"
        ],
        "stage": "Quality Review 1 fixes"
      }
    ],
    "relevant": [
      {
        "class": "TextCodecsRoundTripTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsRoundTripTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-27T06:36:11Z"
        }
      },
      {
        "class": "TextCodecsListDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsListDeterministicTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-27T06:36:11Z"
        }
      },
      {
        "class": "TextCodecsNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/text/TextCodecsNonFunctionalTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-27T06:36:11Z"
        }
      },
      {
        "class": "TextParserLinkageTest",
        "module": "bottools-data-sqlite",
        "testSet": "integration",
        "path": "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/TextParserLinkageTest.kt",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-27T06:36:11Z"
        }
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
  "roadmap": null,
  "followUps": [],
  "documents": [
    {
      "label": "Issue #91",
      "path": "https://github.com/SpartanLaboratories/KotlinBottools/issues/91",
      "note": "the defect, how it was found and the fix it proposes"
    },
    {
      "label": "Plan of the text codecs",
      "path": "../plan.md#52-what-each-codec-reads-and-writes",
      "note": "what the list codec was decided to read, write and hold (§5.2)"
    },
    {
      "label": "The order of the work",
      "path": "../../../../94-bottools-and-magicbot/architecture.md#101-the-units-in-order",
      "note": "this fix is unit 4 of the roadmap of #94, in its first stage; nothing holds it back, and #13 comes after it"
    }
  ],
  "notes": {},
  "issueBoards": {
    "1": "../../../dashboard.html",
    "4": "../../dashboard.html",
    "67": "../dashboard.html",
    "70": "../../70-typed-settings/dashboard.html",
    "72": "../../72-configuration/dashboard.html",
    "94": "../../../../94-bottools-and-magicbot/dashboard.html"
  },
  "links": {
    "workBoard": "../../../../index.html",
    "repoBoard": "../../../../../dashboards/index.html",
    "boards": {
      "text-codecs": "../../../../../dashboards/text-codecs/index.html"
    }
  }
}
);
