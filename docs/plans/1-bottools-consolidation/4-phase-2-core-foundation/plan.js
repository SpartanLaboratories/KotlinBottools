/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 4,
  "slug": "4-phase-2-core-foundation",
  "folder": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation",
  "kind": "tracking",
  "title": "Core foundation",
  "issueTitle": "Phase 2 — Core foundation: ids, failures, settings, storage ports and configuration",
  "function": "Phase 2 of the BotTools consolidation lays the foundation every later module of the library stands on, in `bottools-core`, with no Discord behaviour of its own: the ids, `BotToolsException` and its failure kinds, the `Result` helpers and `suspendCatching`, `Setting<T>` and its codecs, the storage ports with `InMemoryStorage` and the port contract suite, `BotConfig` and `Secret`, and the closed list of logging events. Its parts span two systems of the library's design, Storage and the Bot runtime's configuration, so its architecture comes first and its units after it. It is done when the port contract suite passes against `InMemoryStorage` and `BotConfig.load` returns every configuration problem in one `Result`; the version stays `1.0.0-SNAPSHOT`.",
  "status": "building",
  "sized": "2026-12-06T16:13:43Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "docs/issue-4-core-foundation-plan",
  "baseline": {
    "ref": "main",
    "sha": "400f9d25055b4dd8305b27f817f4d437baa5a73c",
    "date": "2026-12-06"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "kotlinbottools",
      "name": "KotlinBottools",
      "slot": 0,
      "top": "KotlinBottools",
      "status": "built",
      "board": "docs/dashboards/index.html"
    },
    {
      "slug": "build-and-ci-skeleton",
      "name": "Build and CI skeleton",
      "slot": 7,
      "top": "Build and CI skeleton",
      "status": "built",
      "board": null
    },
    {
      "slug": "storage",
      "name": "Storage",
      "slot": 3,
      "top": "Storage",
      "status": "planned",
      "board": null
    },
    {
      "slug": "bot-runtime",
      "name": "Bot runtime",
      "slot": 2,
      "top": "Bot runtime",
      "status": "planned",
      "board": null
    },
    {
      "slug": "failure-and-result",
      "name": "Failure model and Result helpers",
      "slot": 8,
      "top": "Failure model and Result helpers",
      "status": "built",
      "board": null
    },
    {
      "slug": "ids-and-names",
      "name": "Ids and names",
      "slot": 9,
      "top": "Ids and names",
      "status": "planned",
      "board": null
    },
    {
      "slug": "text-codecs",
      "name": "Text parsing and codecs",
      "slot": 10,
      "top": "Text parsing and codecs",
      "status": "planned",
      "board": null
    },
    {
      "slug": "settings",
      "name": "Settings",
      "slot": 11,
      "top": "Settings",
      "status": "planned",
      "board": null
    },
    {
      "slug": "logging-events",
      "name": "Logging events",
      "slot": 12,
      "top": "Logging events",
      "status": "planned",
      "board": null
    }
  ],
  "wip": {
    "step": "implementation",
    "since": "2026-12-07T00:33:53Z",
    "updated": "2026-12-07T00:33:53Z",
    "detail": "0 of 9 units landed; #64 in progress; #65 up next.",
    "steps": [
      "sizing",
      "interview",
      "research",
      "architecture",
      "document",
      "landing",
      "merge",
      "sub-issues",
      "implementation",
      "landed"
    ],
    "current": [
      "failure-foundations.built"
    ],
    "questions": [],
    "research": null,
    "interview": [],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [],
    "event": {
      "name": "sub-issues-filed",
      "at": "2026-12-06T20:32:39Z",
      "note": "final: filing done"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-06T16:13:43Z",
          "endedBy": "sized",
          "to": "architecture"
        }
      ],
      "architecture": [
        {
          "since": "2026-12-06T16:13:43Z",
          "ended": "2026-12-06T16:29:57Z",
          "endedBy": "halted",
          "to": "architecture",
          "event": {
            "name": "sized",
            "at": "2026-12-06T16:13:43Z"
          },
          "detail": "Sized as work spanning more than one system: the storage ports and the configuration belong to two systems of the parent design; the architecture for this unit comes next.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "current",
                "started": "2026-12-06T16:13:43Z"
              },
              {
                "id": "check",
                "state": "todo"
              },
              {
                "id": "report",
                "state": "todo"
              },
              {
                "id": "consequences",
                "state": "todo"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Is suspendCatching offered to the library's consumers, or kept for the library's own modules?",
              "options": [
                "Offered to consumers: public in bottools-core beside the Result helpers",
                "Library-only, shared through a new opt-in marker for the library's own modules",
                "Library-only, a private copy in each module that needs it"
              ],
              "answer": null,
              "asked": "2026-12-06T16:29:57Z",
              "answered": "2026-12-06T16:42:04Z"
            },
            {
              "text": "Does the library's configuration loading also serve an application's own keys?",
              "options": [
                "Library keys only: BotConfig.load reads the bot's own settings; an application reads its own keys with its own code",
                "As library keys only, and the reading machinery is public too, Experimental until an application has built against it"
              ],
              "answer": null,
              "asked": "2026-12-06T16:29:57Z",
              "answered": "2026-12-06T16:42:04Z"
            }
          ]
        },
        {
          "since": "2026-12-06T16:42:04Z",
          "ended": "2026-12-06T16:48:07Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "resumed",
            "at": "2026-12-06T16:42:04Z"
          },
          "detail": "suspendCatching is offered to the library's consumers, public beside the Result helpers; the configuration loading's reading machinery is public too, so an application's own keys share one problem list with the library's, Experimental until an application has built against it.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "current",
                "started": "2026-12-06T16:13:43Z"
              },
              {
                "id": "check",
                "state": "todo"
              },
              {
                "id": "report",
                "state": "todo"
              },
              {
                "id": "consequences",
                "state": "todo"
              }
            ]
          }
        },
        {
          "since": "2026-12-06T18:10:09Z",
          "ended": "2026-12-06T18:46:21Z",
          "endedBy": "halted",
          "to": "architecture",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-06T18:41:50Z"
          },
          "detail": "The check accepted the design with nine units after separating the ids and names from the text vocabulary so that storage and logging do not wait for the codecs, moving the failure for unparsable text and the time-type guard into the failure unit, placing the secret canary with configuration, and describing the reader's report and properties-file types.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-06T16:13:43Z",
                "finished": "2026-12-06T18:30:19Z",
                "report": "The draft places the core foundation in nine packages of bottools-core with no cycles and divides it into eight units: the failure base, the unpublished test fixtures, ids with text parsing, logging events, the keyed stores, typed settings, subscriptions with erasure, and configuration."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-06T18:30:19Z",
                "finished": "2026-12-06T18:41:50Z",
                "report": "The check accepted the design with nine units after separating the ids and names from the text vocabulary so that storage and logging do not wait for the codecs, moving the failure for unparsable text and the time-type guard into the failure unit, placing the secret canary with configuration, and describing the reader's report and properties-file types.",
                "result": "accepted"
              },
              {
                "id": "report",
                "state": "current",
                "started": "2026-12-06T18:41:50Z"
              },
              {
                "id": "consequences",
                "state": "todo"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Approve the architecture and its nine units as proposed, with changes, or have it reconsidered?",
              "options": [
                "Approve as proposed",
                "Approve with changes",
                "Reconsider"
              ],
              "answer": null,
              "asked": "2026-12-06T18:46:21Z",
              "answered": "2026-12-06T19:18:54Z"
            },
            {
              "text": "Which tier does suspendCatching take?",
              "options": [
                "Stable Core",
                "Experimental until an application has shipped against it"
              ],
              "answer": null,
              "asked": "2026-12-06T18:46:21Z",
              "answered": "2026-12-06T19:18:54Z"
            },
            {
              "text": "May more than one Discord user link the same game account?",
              "options": [
                "Yes: a link is keyed by user and game, and linking is an upsert",
                "No: an account is unique per game, and a second user's link fails with Conflict"
              ],
              "answer": null,
              "asked": "2026-12-06T18:46:21Z",
              "answered": "2026-12-06T19:18:54Z"
            },
            {
              "text": "Which event names does the core catalogue hold when this phase lands?",
              "options": [
                "Only config.loaded and config.unknown_key; the runtime's names arrive with the runtime",
                "Every name the parent design lists, declared now"
              ],
              "answer": null,
              "asked": "2026-12-06T18:46:21Z",
              "answered": "2026-12-06T19:18:54Z"
            },
            {
              "text": "Re-link the later phases to the particular units they need, in place of this issue?",
              "answer": null,
              "asked": "2026-12-06T18:46:21Z",
              "answered": "2026-12-06T19:18:54Z"
            },
            {
              "text": "Adopt the eight amendments to the parent design?",
              "answer": null,
              "asked": "2026-12-06T18:46:21Z",
              "answered": "2026-12-06T19:18:54Z"
            }
          ]
        },
        {
          "since": "2026-12-06T19:18:54Z",
          "ended": "2026-12-06T19:56:09Z",
          "endedBy": "plan-accepted",
          "to": "document",
          "event": {
            "name": "architecture-signed-off",
            "at": "2026-12-06T19:18:54Z"
          },
          "detail": "The unit's design is accepted as proposed: nine units in bottools-core, suspendCatching at Stable Core, account links keyed by user and game with no uniqueness, and the two configuration events in the core catalogue.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-06T16:13:43Z",
                "finished": "2026-12-06T18:30:19Z",
                "report": "The draft places the core foundation in nine packages of bottools-core with no cycles and divides it into eight units: the failure base, the unpublished test fixtures, ids with text parsing, logging events, the keyed stores, typed settings, subscriptions with erasure, and configuration."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-06T18:30:19Z",
                "finished": "2026-12-06T18:41:50Z",
                "report": "The check accepted the design with nine units after separating the ids and names from the text vocabulary so that storage and logging do not wait for the codecs, moving the failure for unparsable text and the time-type guard into the failure unit, placing the secret canary with configuration, and describing the reader's report and properties-file types.",
                "result": "accepted"
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-06T18:41:50Z",
                "finished": "2026-12-06T19:18:54Z",
                "report": "The unit's design is accepted as proposed: nine units in bottools-core, suspendCatching at Stable Core, account links keyed by user and game with no uniqueness, and the two configuration events in the core catalogue."
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-06T19:18:54Z",
                "finished": "2026-12-06T19:56:09Z",
                "report": "The consequences are written: the nine units, what the later phases and MagicBot take from them, the known gaps and the follow-ups, with the parent design amended by dated notes."
              }
            ]
          }
        }
      ],
      "research": [
        {
          "since": "2026-12-06T16:48:07Z",
          "ended": "2026-12-06T18:10:09Z",
          "endedBy": "researched",
          "to": "architecture",
          "event": {
            "name": "research-returned",
            "at": "2026-12-06T18:00:26Z",
            "note": "returned: result-helpers-on-the-toolchain"
          },
          "detail": "Research: 9 of 9 questions returned.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-06T16:48:07Z",
              "research": "2026-12-06T17:43:33Z",
              "verification": "2026-12-06T17:21:59Z",
              "complete": "2026-12-06T18:10:09Z"
            }
          },
          "questions": [
            {
              "question": "suspend-catching-and-result-helpers",
              "rows": [],
              "findings": "research/suspend-catching-and-result-helpers.md",
              "state": "complete",
              "started": "2026-12-06T16:58:45Z",
              "returned": "2026-12-06T17:20:52Z"
            },
            {
              "question": "configuration-reader",
              "rows": [],
              "findings": "research/configuration-reader.md",
              "state": "complete",
              "started": "2026-12-06T16:58:45Z",
              "returned": "2026-12-06T17:20:52Z"
            },
            {
              "question": "storage-port-shapes",
              "rows": [],
              "findings": "research/storage-port-shapes.md",
              "state": "complete",
              "started": "2026-12-06T16:58:45Z",
              "returned": "2026-12-06T17:20:52Z"
            },
            {
              "question": "settings-and-names",
              "rows": [],
              "findings": "research/settings-and-names.md",
              "state": "complete",
              "started": "2026-12-06T16:58:45Z",
              "returned": "2026-12-06T17:20:52Z"
            },
            {
              "question": "implementation-opt-in-and-binary-surface",
              "rows": [],
              "findings": "research/implementation-opt-in-and-binary-surface.md",
              "state": "complete",
              "started": "2026-12-06T16:58:45Z",
              "returned": "2026-12-06T17:20:52Z"
            },
            {
              "question": "time-types",
              "rows": [],
              "findings": "research/time-types.md",
              "state": "complete",
              "started": "2026-12-06T16:58:45Z",
              "returned": "2026-12-06T17:20:52Z"
            },
            {
              "question": "contract-suite-packaging",
              "rows": [],
              "findings": "research/contract-suite-packaging.md",
              "state": "complete",
              "started": "2026-12-06T16:58:45Z",
              "returned": "2026-12-06T17:20:52Z"
            },
            {
              "question": "logging-events",
              "rows": [],
              "findings": "research/logging-events.md",
              "state": "complete",
              "started": "2026-12-06T16:58:45Z",
              "returned": "2026-12-06T17:20:52Z"
            },
            {
              "question": "result-helpers-on-the-toolchain",
              "rows": [],
              "findings": "research/result-helpers-on-the-toolchain.md",
              "state": "complete",
              "started": "2026-12-06T17:43:33Z",
              "returned": "2026-12-06T18:00:26Z"
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-06T19:56:09Z",
          "ended": "2026-12-06T20:17:02Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-06T20:13:53Z",
            "note": "3 of 3 tasks done"
          },
          "detail": "Document: 3 of 3 tasks done; every task done.",
          "document": {
            "tasks": [
              {
                "id": "reconcile-plan",
                "name": "Confirm the design and its consequences are final",
                "state": "done",
                "started": "2026-12-06T19:57:39Z",
                "finished": "2026-12-06T19:58:52Z"
              },
              {
                "id": "state-boards",
                "name": "Draw the planned systems on the state boards",
                "state": "done",
                "started": "2026-12-06T19:58:52Z",
                "finished": "2026-12-06T20:07:15Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-06T20:07:15Z",
                "finished": "2026-12-06T20:13:53Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-06T20:17:02Z",
          "ended": "2026-12-06T20:17:31Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-06T20:17:02Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-06T20:17:31Z",
          "ended": "2026-12-06T20:31:22Z",
          "endedBy": "sub-issues-filed",
          "to": "sub-issues",
          "event": {
            "name": "landed",
            "at": "2026-12-06T20:26:45Z"
          },
          "detail": "The plan landed in PR #63; its units are filed next."
        }
      ],
      "sub-issues": [
        {
          "since": "2026-12-06T20:31:22Z",
          "ended": "2026-12-07T00:33:53Z",
          "endedBy": "sized",
          "to": "implementation",
          "event": {
            "name": "sub-issues-filed",
            "at": "2026-12-06T20:32:39Z",
            "note": "final: filing done"
          },
          "detail": "9 of 9 units filed as sub-issues; each unit's board appears when its run starts.",
          "units": {
            "done": 9,
            "total": 9
          }
        }
      ]
    },
    "next": "test-fixtures-packaging",
    "qa": [],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": {
      "pr": 63,
      "merge": "84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac"
    },
    "architecture": null,
    "asked": [
      {
        "step": "architecture",
        "text": "Is suspendCatching offered to the library's consumers, or kept for the library's own modules?",
        "options": [
          "Offered to consumers: public in bottools-core beside the Result helpers",
          "Library-only, shared through a new opt-in marker for the library's own modules",
          "Library-only, a private copy in each module that needs it"
        ],
        "answer": null,
        "asked": "2026-12-06T16:29:57Z",
        "answered": "2026-12-06T16:42:04Z"
      },
      {
        "step": "architecture",
        "text": "Does the library's configuration loading also serve an application's own keys?",
        "options": [
          "Library keys only: BotConfig.load reads the bot's own settings; an application reads its own keys with its own code",
          "As library keys only, and the reading machinery is public too, Experimental until an application has built against it"
        ],
        "answer": null,
        "asked": "2026-12-06T16:29:57Z",
        "answered": "2026-12-06T16:42:04Z"
      },
      {
        "step": "architecture",
        "text": "Approve the architecture and its nine units as proposed, with changes, or have it reconsidered?",
        "options": [
          "Approve as proposed",
          "Approve with changes",
          "Reconsider"
        ],
        "answer": null,
        "asked": "2026-12-06T18:46:21Z",
        "answered": "2026-12-06T19:18:54Z"
      },
      {
        "step": "architecture",
        "text": "Which tier does suspendCatching take?",
        "options": [
          "Stable Core",
          "Experimental until an application has shipped against it"
        ],
        "answer": null,
        "asked": "2026-12-06T18:46:21Z",
        "answered": "2026-12-06T19:18:54Z"
      },
      {
        "step": "architecture",
        "text": "May more than one Discord user link the same game account?",
        "options": [
          "Yes: a link is keyed by user and game, and linking is an upsert",
          "No: an account is unique per game, and a second user's link fails with Conflict"
        ],
        "answer": null,
        "asked": "2026-12-06T18:46:21Z",
        "answered": "2026-12-06T19:18:54Z"
      },
      {
        "step": "architecture",
        "text": "Which event names does the core catalogue hold when this phase lands?",
        "options": [
          "Only config.loaded and config.unknown_key; the runtime's names arrive with the runtime",
          "Every name the parent design lists, declared now"
        ],
        "answer": null,
        "asked": "2026-12-06T18:46:21Z",
        "answered": "2026-12-06T19:18:54Z"
      },
      {
        "step": "architecture",
        "text": "Re-link the later phases to the particular units they need, in place of this issue?",
        "answer": null,
        "asked": "2026-12-06T18:46:21Z",
        "answered": "2026-12-06T19:18:54Z"
      },
      {
        "step": "architecture",
        "text": "Adopt the eight amendments to the parent design?",
        "answer": null,
        "asked": "2026-12-06T18:46:21Z",
        "answered": "2026-12-06T19:18:54Z"
      }
    ],
    "waits": [
      {
        "step": "architecture",
        "since": "2026-12-06T16:29:57Z",
        "ended": "2026-12-06T16:42:04Z",
        "by": "halted"
      },
      {
        "step": "architecture",
        "since": "2026-12-06T18:46:21Z",
        "ended": "2026-12-06T19:18:54Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "reconcile-plan",
          "name": "Confirm the design and its consequences are final",
          "state": "done",
          "started": "2026-12-06T19:57:39Z",
          "finished": "2026-12-06T19:58:52Z"
        },
        {
          "id": "state-boards",
          "name": "Draw the planned systems on the state boards",
          "state": "done",
          "started": "2026-12-06T19:58:52Z",
          "finished": "2026-12-06T20:07:15Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-06T20:07:15Z",
          "finished": "2026-12-06T20:13:53Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-06",
      "ref": "research/README.md",
      "note": "nine questions answered; 172 claims checked against their sources on 2026-12-06: 171 hold, 1 fails with its conclusion still standing on the code"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-06",
      "ref": "architecture.md",
      "note": "nine units, each with the design the architecture chose for it (§7) and the alternatives it declined (§12)"
    },
    {
      "column": "verdict",
      "label": "Architecture final",
      "date": "2026-12-06",
      "ref": "architecture.md",
      "note": "nine units in landing order (§13.1), what the later phases need of them (§13.2) and the risks at the systems level (§14), with no consideration left open; the consequences written, and the parent design amended by dated notes"
    }
  ],
  "trail": [
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Sized; the architecture starts"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "Halted at the architecture: waiting on you (Two questions on the unit's public shape, before research starts.)"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "Resumed at the architecture"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research started: `suspend-catching-and-result-helpers`, `configuration-reader`, `storage-port-shapes`, `settings-and-names`, `implementation-opt-in-and-binary-surface`, `time-types`, `contract-suite-packaging`, `logging-events`"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `suspend-catching-and-result-helpers`",
      "ref": "research/suspend-catching-and-result-helpers.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `configuration-reader`",
      "ref": "research/configuration-reader.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `storage-port-shapes`",
      "ref": "research/storage-port-shapes.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `settings-and-names`",
      "ref": "research/settings-and-names.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `implementation-opt-in-and-binary-surface`",
      "ref": "research/implementation-opt-in-and-binary-surface.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `time-types`",
      "ref": "research/time-types.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `contract-suite-packaging`",
      "ref": "research/contract-suite-packaging.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `logging-events`",
      "ref": "research/logging-events.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Verification started: 8 findings"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research started: `result-helpers-on-the-toolchain`"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research returned: `result-helpers-on-the-toolchain`",
      "ref": "research/result-helpers-on-the-toolchain.md"
    },
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Research verified; the architecture next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "Architecture stage: check/accept · write: done — The draft places the core foundation in nine packages of bottools-core with no cycles and divides it into eight units: the failure base, the unpublished test fixtures, ids with text parsing, logging events, the keyed stores, typed settings, subscriptions with erasure, and configuration."
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "Architecture stage: report · check/accept: accepted — The check accepted the design with nine units after separating the ids and names from the text vocabulary so that storage and logging do not wait for the codecs, moving the failure for unparsable text and the time-type guard into the failure unit, placing the secret canary with configuration, and describing the reader's report and properties-file types."
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "Halted at the architecture: waiting on you (Sign-off of the unit's architecture and its nine proposed units, with three considerations, the later phases' new links and eight amendments to the parent design.)"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "Architecture signed off",
      "ref": "architecture.md"
    },
    {
      "date": "2026-12-06",
      "column": "verdict",
      "label": "Architecture final, with its units",
      "ref": "architecture.md"
    },
    {
      "date": "2026-12-06",
      "column": "verdict",
      "label": "Planning branch `docs/issue-4-core-foundation-plan` confirmed"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Document: Confirm the design and its consequences are final current"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Document: Draw the planned systems on the state boards current"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Document: every task done"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "The plan landed in PR #63, merge 84ed6ea",
      "ref": "PR #63"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "1 of 9 units filed as sub-issues"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "2 of 9 units filed as sub-issues"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "3 of 9 units filed as sub-issues"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "4 of 9 units filed as sub-issues"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "5 of 9 units filed as sub-issues"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "6 of 9 units filed as sub-issues"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "7 of 9 units filed as sub-issues"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "8 of 9 units filed as sub-issues"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "9 of 9 units filed as sub-issues"
    },
    {
      "date": "2026-12-06",
      "column": "considered",
      "label": "9 of 9 units filed as sub-issues; filing done"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "#64 started"
    }
  ],
  "rows": [
    {
      "id": "failure-foundations",
      "group": "Foundations",
      "name": "Failure foundations",
      "system": "kotlinbottools",
      "where": "`bottools-core`: `annotation`, `failure`, `result`",
      "unit": {
        "n": 1,
        "slug": "failure-foundations",
        "title": "Phase 2 · 1 — Failure base, Result helpers, suspendCatching and the inheritance marker",
        "blockedBy": [],
        "issue": 64,
        "board": "64-failure-foundations/dashboard.html",
        "folder": "64-failure-foundations/",
        "live": {
          "step": "document",
          "since": "2026-12-13T08:24:21Z",
          "updated": "2026-12-13T09:20:40Z",
          "detail": "Document: 7 of 7 tasks done; every task done.",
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
          "waitingOn": null,
          "resume": null,
          "qa": [
            {
              "note": "No defect in the production code; every test passes and none is skipped. Asked for: a component test of `suspendCatching` in which a cancelled caller receives the value of a block that finishes; the first two work commits passing the static analysis on their own, since the two loosened rules (`MaxLineLength` for comment lines, `InjectDispatcher` for test sources) arrive only with the third; the consequences matching the built ABI dump; and recorded decisions on the test sets the plan left open and on pinning the two loosened rules.",
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-13",
              "at": "2026-12-13T05:06:38Z",
              "findings": {
                "test": 7,
                "code": 4
              },
              "severity": {
                "minor": 2,
                "other": 9
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/ca070e8d/tests/index.html"
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-13",
              "at": "2026-12-13T07:53:14Z",
              "findings": {
                "test": 2,
                "code": 2
              },
              "severity": {
                "minor": 2,
                "other": 2
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/949b5d33/tests/index.html",
              "note": "No defect in the production code; all 231 tests pass, none is skipped, and each of the first two work commits now passes on its own. Asked for: a component test in which a cancellation captured as a failure passes through `recoverFailure` as a value, in `RecoverFailureTest`; two cancellation cases of the cross-module test, `ResultHelpersLinkageTest`, made independent of real elapsed time; and two corrections to the consequences document, which touch no Row."
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-13",
              "at": "2026-12-13T08:11:06Z",
              "findings": {
                "test": 0,
                "code": 2
              },
              "severity": {
                "minor": 2,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/dda89436/tests/index.html",
              "note": "No defect in the code or the tests; all 120 tests of the modules the fixes touched pass, none is skipped, and every test set is compliant. Two sentences of the record documents were corrected on the spot: the consequences document now names one more build-logic call site left as it is, `PublishedJvmVersionAttributeIntegrationTest`, which touches no Row; and the as-built record's deviation 4.8 now names both tests `RecoverFailureTest` holds beyond the plan's row, under its new heading, which the Row for the `Result` helpers now refers to."
            }
          ],
          "qaMax": 3,
          "status": "building",
          "branch": "feat/issue-64-failure-foundations",
          "event": {
            "name": "document",
            "at": "2026-12-13T09:20:40Z",
            "note": "7 of 7 tasks done"
          },
          "plan": {
            "state": "re-pass",
            "from": "qa",
            "pass": 1,
            "since": "2026-12-13T05:06:38Z"
          },
          "stages": [
            {
              "id": "s1",
              "name": "Failure base and parse failure",
              "state": "done",
              "rows": [
                "failure-base",
                "abi-dump-and-version"
              ],
              "brief": "Adds the stackless failure base and the parse failure kind, with their tests and their entries in the ABI dump.",
              "kind": "work",
              "steps": [
                {
                  "id": "a",
                  "name": "BotToolsException and its test"
                },
                {
                  "id": "b",
                  "name": "ValueFormatException and its test"
                },
                {
                  "id": "c",
                  "name": "The ABI dump"
                }
              ],
              "started": "2026-12-07T01:49:59Z",
              "report": "The failure base and the parse failure are built with their component tests and their entries in the ABI dump, and the core module's checks pass. Two points differ from the plan: the blank-check message reads \"The expected value must not be blank\", and the base class suppresses the detekt rule that reports an abstract class with no abstract member.",
              "late": true
            },
            {
              "id": "s2",
              "name": "Result helpers and suspendCatching",
              "state": "done",
              "rows": [
                "result-helpers",
                "suspend-catching",
                "coroutines-test-entry",
                "abi-dump-and-version"
              ],
              "brief": "Adds the three Result helpers and suspendCatching, tested on the coroutines test library, with their entries in the ABI dump.",
              "steps": [
                {
                  "id": "a",
                  "name": "Catalog entry and core test dependency"
                },
                {
                  "id": "b",
                  "name": "Results.kt"
                },
                {
                  "id": "c",
                  "name": "Tests of the three helpers"
                },
                {
                  "id": "d",
                  "name": "Tests of suspendCatching"
                },
                {
                  "id": "e",
                  "name": "The ABI dump"
                }
              ],
              "started": "2026-12-08T01:28:43Z",
              "finished": "2026-12-08T05:19:56Z",
              "report": "Stage s2 is built: the three Result helpers and suspendCatching, their component tests, the coroutines test library on the core module's test classpath, and the regenerated ABI dump. The core module's check passes. Comment lines are now exempt from the line-length limit, so the KDoc contract table can keep its long rows."
            },
            {
              "id": "s3",
              "name": "Inheritance marker",
              "state": "done",
              "rows": [
                "inheritance-marker",
                "abi-dump-and-version"
              ],
              "brief": "Adds the marker that gates implementing a seam, with its test and its entry in the ABI dump.",
              "steps": [
                {
                  "id": "a",
                  "name": "ExperimentalForInheritanceBotToolsApi"
                },
                {
                  "id": "b",
                  "name": "Its component test"
                },
                {
                  "id": "c",
                  "name": "The ABI dump"
                }
              ],
              "started": "2026-12-08T05:19:56Z",
              "finished": "2026-12-10T23:05:12Z",
              "report": "Stages s3 to s5 are built. The inheritance marker has its component tests and its entry in the regenerated ABI dump, and the core module passes every check. The SQLite module has the coroutines test library on its test classpath and its first test source, the integration tests that call the three Result helpers and suspendCatching across modules with lambdas that really suspend, on a real dispatcher and on the test scheduler. Both modules pass their checks. Test sources are now exempt from the rule against naming a dispatcher directly. The source guards are next."
            },
            {
              "id": "s4",
              "name": "Core checks",
              "state": "done",
              "rows": [
                "failure-base",
                "result-helpers",
                "suspend-catching",
                "inheritance-marker",
                "coroutines-test-entry",
                "abi-dump-and-version"
              ],
              "brief": "The core module builds and passes every check with the new code.",
              "steps": [
                {
                  "id": "a",
                  "name": "Run the core module's checks"
                }
              ],
              "finished": "2026-12-10T23:05:12Z",
              "report": "Stages s3 to s5 are built. The inheritance marker has its component tests and its entry in the regenerated ABI dump, and the core module passes every check. The SQLite module has the coroutines test library on its test classpath and its first test source, the integration tests that call the three Result helpers and suspendCatching across modules with lambdas that really suspend, on a real dispatcher and on the test scheduler. Both modules pass their checks. Test sources are now exempt from the rule against naming a dispatcher directly. The source guards are next."
            },
            {
              "id": "s5",
              "name": "Cross-module guard",
              "state": "done",
              "rows": [
                "cross-module-guard",
                "coroutines-test-entry"
              ],
              "brief": "Calls the helpers and suspendCatching from a second module on real suspension.",
              "steps": [
                {
                  "id": "a",
                  "name": "Test dependency of bottools-data-sqlite"
                },
                {
                  "id": "b",
                  "name": "The linkage test"
                }
              ],
              "finished": "2026-12-10T23:05:12Z",
              "report": "Stages s3 to s5 are built. The inheritance marker has its component tests and its entry in the regenerated ABI dump, and the core module passes every check. The SQLite module has the coroutines test library on its test classpath and its first test source, the integration tests that call the three Result helpers and suspendCatching across modules with lambdas that really suspend, on a real dispatcher and on the test scheduler. Both modules pass their checks. Test sources are now exempt from the rule against naming a dispatcher directly. The source guards are next."
            },
            {
              "id": "s6",
              "name": "Source guards",
              "state": "done",
              "rows": [
                "source-guards"
              ],
              "brief": "Switches on the call ban and the java.time import guard in the shared detekt configuration.",
              "steps": [
                {
                  "id": "a",
                  "name": "The two rules in detekt.yml"
                },
                {
                  "id": "b",
                  "name": "The sample projects' copy of the configuration"
                },
                {
                  "id": "c",
                  "name": "The gating tests"
                }
              ],
              "started": "2026-12-10T23:05:12Z",
              "finished": "2026-12-10T23:22:07Z",
              "report": "Stage s6 is built: the detekt configuration holds the two source guards, the ban on mapCatching and recoverCatching and the ban on importing java.time.Instant, Clock and Duration in bottools-core; the sample projects write the repository's configuration in full; and the gating tests check both guards, the folder the import guard names, and that the copy equals the file. The gating tests pass and both library modules pass their checks. The nested-build proofs are next."
            },
            {
              "id": "s7",
              "name": "Nested-build proofs",
              "state": "done",
              "rows": [
                "detekt-fixture",
                "source-guards"
              ],
              "brief": "Proves the two guards and the shipped shape of suspendCatching on sample projects.",
              "steps": [
                {
                  "id": "a",
                  "name": "Shipped-shape fixtures"
                },
                {
                  "id": "b",
                  "name": "The call-ban proof"
                },
                {
                  "id": "c",
                  "name": "The import-guard proof"
                }
              ],
              "started": "2026-12-10T23:22:07Z",
              "finished": "2026-12-13T04:14:06Z",
              "report": "Stage s7 is built: the nested-build proofs. The swallowed-cancellation integration tests now build with the repository's configuration and show that the body suspendCatching ships with is accepted while the same body with braces around its ensureActive call is reported. Two new integration test classes show that the call ban reports mapCatching and recoverCatching in main and test sources and leaves map and recover alone, and that the import guard reports the three banned java.time imports in a module named bottools-core and leaves a sibling module alone. All three classes pass. The documents are next."
            },
            {
              "id": "s8",
              "name": "Documents",
              "state": "done",
              "rows": [
                "readme-changelog"
              ],
              "brief": "Brings the README, the CHANGELOG and CONTRIBUTING up to date.",
              "steps": [
                {
                  "id": "a",
                  "name": "README",
                  "state": "done",
                  "finished": "2026-12-13T04:25:06Z"
                },
                {
                  "id": "b",
                  "name": "CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-13T04:25:24Z"
                },
                {
                  "id": "c",
                  "name": "CONTRIBUTING",
                  "state": "done",
                  "finished": "2026-12-13T04:25:57Z"
                }
              ],
              "started": "2026-12-13T04:14:06Z",
              "finished": "2026-12-13T04:26:11Z",
              "report": "The README now says bottools-core holds the three stability markers and the failure model. The CHANGELOG has one entry under Unreleased, Added, for the failure base, the parse failure, the Result helpers, suspendCatching, the inheritance marker, the coroutines test library, the cross-module test and the two detekt guards. CONTRIBUTING names the three markers, updates the bottools-core row of the module table, and gains the rule on suspendCatching, the rule on the kotlin.time types and an item on what the detekt configuration holds. One deviation: the CHANGELOG entry and CONTRIBUTING also name the two default rules the detekt configuration loosens (InjectDispatcher for test sources, MaxLineLength for comment lines), which the plan's text for these documents does not list."
            },
            {
              "id": "s9",
              "name": "Verification",
              "state": "done",
              "rows": [
                "failure-base",
                "result-helpers",
                "suspend-catching",
                "inheritance-marker",
                "coroutines-test-entry",
                "cross-module-guard",
                "detekt-fixture",
                "source-guards",
                "abi-dump-and-version"
              ],
              "brief": "Runs every check and test the change exercises.",
              "steps": [
                {
                  "id": "a",
                  "name": "Run the commands of section 8.3",
                  "state": "done",
                  "finished": "2026-12-13T04:33:16Z"
                }
              ],
              "started": "2026-12-13T04:26:11Z",
              "finished": "2026-12-13T04:33:21Z",
              "report": "Every command of the plan's section 8.3 passed. The check of bottools-core and the check of bottools-data-sqlite pass, the API dump check, detekt, Dokka and the component and integration tests of the two modules included. The detekt, detektMain and detektTest tasks of every library module pass with the two new rules. The umbrella's sources and javadoc jar checks and the aggregated API reference check pass. In build-logic, the gating tests pass, the seven nested-build integration classes that run a detekt task pass, and the configuration-cache reuse test passes. The contract table of suspendCatching renders in the generated API reference as one table with its six rows. Two points differ from the plan and are recorded as deviations: the generated API dump holds flatMap, foldFailure and suspendCatching under their own names and no line for recoverFailure, where the plan expects four mangled names; and Results.kt holds no note that the ensureActive line must not be reformatted, which the plan's risks section mentions and its file-by-file section does not."
            }
          ],
          "remediation": {
            "pass": 3,
            "route": "on-the-spot"
          },
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-13T08:12:41Z",
                "finished": "2026-12-13T08:24:21Z",
                "report": "The review found seventeen documentation points, none in the API reference's build: six KDoc sentences that overstate or omit part of a contract, and line comments missing on the cancellation mechanics of the tests. They are being applied to the comments and KDoc only."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-13T08:24:21Z",
                "finished": "2026-12-13T08:48:12Z",
                "report": "The review's findings are applied to KDoc and line comments in nine files, with no change to behaviour or the ABI dump, and the Dokka build completes with no warning. The plan, the as-built record and the consequences are now being brought in line with what is built."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-13T08:48:12Z",
                "report": "The review's findings are applied to KDoc and line comments in nine files, with no change to behaviour or the ABI dump, and the Dokka build completes with no warning. The plan, the as-built record and the consequences are now being brought in line with what is built."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-13T08:48:12Z",
                "finished": "2026-12-13T09:07:41Z",
                "report": "The as-built record now describes what is built, with eighteen deviations from the plan; the consequences name the known gaps and follow-ups; the phase and roadmap architecture each carry a dated note on foldFailure's wrap of a captured cancellation. The README and CHANGELOG already describe the change under Unreleased and no version moved, so neither changes. Headings of final-implementation.md changed: section 3.5 is now \"The nonfunctional bound\", section 3.6 is removed, sections 4.12 and 4.13 are replaced (their old anchors no longer exist; the import-group label is described in section 1 and the ABI dump in section 3.4, \"The compiled facade\"), and sections 4.16 to 4.18 are added, so board references to the removed anchors need repointing."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-13T09:07:41Z",
                "report": "The as-built record now describes what is built, with eighteen deviations from the plan; the consequences name the known gaps and follow-ups; the phase and roadmap architecture each carry a dated note on foldFailure's wrap of a captured cancellation. The README and CHANGELOG already describe the change under Unreleased and no version moved, so neither changes. Headings of final-implementation.md changed: section 3.5 is now \"The nonfunctional bound\", section 3.6 is removed, sections 4.12 and 4.13 are replaced (their old anchors no longer exist; the import-group label is described in section 1 and the ABI dump in section 3.4, \"The compiled facade\"), and sections 4.16 to 4.18 are added, so board references to the removed anchors need repointing."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-13T09:07:41Z",
                "finished": "2026-12-13T09:18:08Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-13T09:18:08Z",
                "finished": "2026-12-13T09:20:40Z"
              }
            ]
          },
          "history": {
            "sizing": [
              {
                "since": null,
                "ended": "2026-12-07T00:33:53Z",
                "endedBy": "sized",
                "to": "plan"
              }
            ],
            "plan": [
              {
                "since": "2026-12-07T00:33:53Z",
                "ended": "2026-12-07T00:55:19Z",
                "endedBy": "research-planning",
                "to": "research",
                "event": {
                  "name": "sized",
                  "at": "2026-12-07T00:33:53Z"
                },
                "detail": "Unit 1 of the core foundation: the failure base, the Result helpers, suspendCatching, the inheritance marker and their guards; the unit's slice of the design is re-checked against the code before it is built.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-07T00:33:53Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "current",
                      "started": "2026-12-07T00:33:53Z"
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
                "since": "2026-12-07T01:13:11Z",
                "ended": "2026-12-07T01:48:35Z",
                "endedBy": "plan-accepted",
                "to": "branch",
                "event": {
                  "name": "plan-stage",
                  "at": "2026-12-07T01:47:32Z"
                },
                "detail": "consequences.md records the new public API of bottools-core and its ABI dump, the reach of the shared detekt configuration over every library module and every sample build, the contracts with the sibling units, eight known gaps and six follow-ups.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-07T00:33:53Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "done",
                      "started": "2026-12-07T00:33:53Z",
                      "finished": "2026-12-07T01:16:12Z",
                      "report": "The unit's slice still fits the code at 84ed6ea: every place it cites holds, no sibling unit has landed, and detekt 2.0.0-alpha.6 carries both source guards."
                    },
                    {
                      "id": "write",
                      "state": "done",
                      "started": "2026-12-07T01:16:12Z",
                      "finished": "2026-12-07T01:31:05Z",
                      "report": "The draft holds the failure base, the parse failure, the Result helpers, suspendCatching and the inheritance marker with their component tests, the cross-module guard, the two detekt guards with their gating and nested-build proofs, and the document updates, in ten stages."
                    },
                    {
                      "id": "check",
                      "state": "done",
                      "started": "2026-12-07T01:31:05Z",
                      "finished": "2026-12-07T01:42:50Z",
                      "report": "The check found that the stages adding public API left the ABI dump to a later stage, that the rule-off detekt configuration would also switch the two new guards off, and that the seam with the test-fixtures unit's detekt edits was not pinned; each was fixed in the plan, which is accepted.",
                      "result": "accepted"
                    },
                    {
                      "id": "consequences",
                      "state": "done",
                      "started": "2026-12-07T01:42:50Z",
                      "finished": "2026-12-07T01:47:32Z",
                      "report": "consequences.md records the new public API of bottools-core and its ABI dump, the reach of the shared detekt configuration over every library module and every sample build, the contracts with the sibling units, eight known gaps and six follow-ups."
                    },
                    {
                      "id": "report",
                      "state": "done",
                      "started": "2026-12-07T01:47:32Z",
                      "finished": "2026-12-07T01:48:35Z",
                      "report": "The plan is accepted with nothing left open: nine stages build the failure base, the Result helpers, suspendCatching, the inheritance marker and their guards, and the consequences record what the later units must honour."
                    }
                  ]
                }
              }
            ],
            "research": [
              {
                "since": "2026-12-07T00:55:19Z",
                "ended": "2026-12-07T01:13:11Z",
                "endedBy": "researched",
                "to": "plan",
                "event": {
                  "name": "verification-started",
                  "at": "2026-12-07T01:07:31Z"
                },
                "detail": "Research: verifying 1 finding.",
                "research": {
                  "phase": "complete",
                  "drafted": 0,
                  "since": {
                    "planning": "2026-12-07T00:55:19Z",
                    "research": "2026-12-07T00:56:50Z",
                    "verification": "2026-12-07T01:07:31Z",
                    "complete": "2026-12-07T01:13:11Z"
                  }
                },
                "questions": [
                  {
                    "question": "detekt-forbidden-rules",
                    "rows": [
                      "source-guards"
                    ],
                    "findings": "research/detekt-forbidden-rules.md",
                    "state": "complete",
                    "started": "2026-12-07T00:56:50Z",
                    "returned": "2026-12-07T01:06:48Z"
                  }
                ]
              }
            ],
            "branch": [
              {
                "since": "2026-12-07T01:48:35Z",
                "ended": "2026-12-07T01:49:59Z",
                "endedBy": "branch-cut",
                "to": "implementation",
                "event": {
                  "name": "plan-accepted",
                  "at": "2026-12-07T01:48:35Z"
                },
                "detail": "The plan is accepted with nothing left open: nine stages build the failure base, the Result helpers, suspendCatching, the inheritance marker and their guards, and the consequences record what the later units must honour.",
                "branch": "feat/issue-64-failure-foundations"
              }
            ],
            "implementation": [
              {
                "since": "2026-12-07T01:49:59Z",
                "ended": "2026-12-07T01:50:18Z",
                "endedBy": "halted",
                "to": "implementation",
                "event": {
                  "name": "branch-cut",
                  "at": "2026-12-07T01:49:59Z"
                },
                "detail": "Branch `feat/issue-64-failure-foundations` cut; implementation starts at s1: Failure base and parse failure.",
                "stages": [
                  {
                    "id": "s1",
                    "name": "Failure base and parse failure",
                    "state": "current",
                    "rows": [
                      "failure-base",
                      "abi-dump-and-version"
                    ],
                    "kind": "work",
                    "steps": [
                      {
                        "id": "a",
                        "name": "BotToolsException and its test"
                      },
                      {
                        "id": "b",
                        "name": "ValueFormatException and its test"
                      },
                      {
                        "id": "c",
                        "name": "The ABI dump"
                      }
                    ],
                    "brief": "Adds the stackless failure base and the parse failure kind, with their tests and their entries in the ABI dump.",
                    "started": "2026-12-07T01:49:59Z"
                  },
                  {
                    "id": "s2",
                    "name": "Result helpers and suspendCatching",
                    "state": "todo",
                    "rows": [
                      "result-helpers",
                      "suspend-catching",
                      "coroutines-test-entry",
                      "abi-dump-and-version"
                    ],
                    "kind": "work",
                    "steps": [
                      {
                        "id": "a",
                        "name": "Catalog entry and core test dependency"
                      },
                      {
                        "id": "b",
                        "name": "Results.kt"
                      },
                      {
                        "id": "c",
                        "name": "Tests of the three helpers"
                      },
                      {
                        "id": "d",
                        "name": "Tests of suspendCatching"
                      },
                      {
                        "id": "e",
                        "name": "The ABI dump"
                      }
                    ],
                    "brief": "Adds the three Result helpers and suspendCatching, tested on the coroutines test library, with their entries in the ABI dump."
                  },
                  {
                    "id": "s3",
                    "name": "Inheritance marker",
                    "state": "todo",
                    "rows": [
                      "inheritance-marker",
                      "abi-dump-and-version"
                    ],
                    "kind": "work",
                    "steps": [
                      {
                        "id": "a",
                        "name": "ExperimentalForInheritanceBotToolsApi"
                      },
                      {
                        "id": "b",
                        "name": "Its component test"
                      },
                      {
                        "id": "c",
                        "name": "The ABI dump"
                      }
                    ],
                    "brief": "Adds the marker that gates implementing a seam, with its test and its entry in the ABI dump."
                  },
                  {
                    "id": "s4",
                    "name": "Core checks",
                    "state": "todo",
                    "rows": [
                      "failure-base",
                      "result-helpers",
                      "suspend-catching",
                      "inheritance-marker",
                      "coroutines-test-entry",
                      "abi-dump-and-version"
                    ],
                    "kind": "check",
                    "steps": [
                      {
                        "id": "a",
                        "name": "Run the core module's checks"
                      }
                    ],
                    "brief": "The core module builds and passes every check with the new code."
                  },
                  {
                    "id": "s5",
                    "name": "Cross-module guard",
                    "state": "todo",
                    "rows": [
                      "cross-module-guard",
                      "coroutines-test-entry"
                    ],
                    "kind": "work",
                    "steps": [
                      {
                        "id": "a",
                        "name": "Test dependency of bottools-data-sqlite"
                      },
                      {
                        "id": "b",
                        "name": "The linkage test"
                      }
                    ],
                    "brief": "Calls the helpers and suspendCatching from a second module on real suspension."
                  },
                  {
                    "id": "s6",
                    "name": "Source guards",
                    "state": "todo",
                    "rows": [
                      "source-guards"
                    ],
                    "kind": "work",
                    "steps": [
                      {
                        "id": "a",
                        "name": "The two rules in detekt.yml"
                      },
                      {
                        "id": "b",
                        "name": "The sample projects' copy of the configuration"
                      },
                      {
                        "id": "c",
                        "name": "The gating tests"
                      }
                    ],
                    "brief": "Switches on the call ban and the java.time import guard in the shared detekt configuration."
                  },
                  {
                    "id": "s7",
                    "name": "Nested-build proofs",
                    "state": "todo",
                    "rows": [
                      "detekt-fixture",
                      "source-guards"
                    ],
                    "kind": "work",
                    "steps": [
                      {
                        "id": "a",
                        "name": "Shipped-shape fixtures"
                      },
                      {
                        "id": "b",
                        "name": "The call-ban proof"
                      },
                      {
                        "id": "c",
                        "name": "The import-guard proof"
                      }
                    ],
                    "brief": "Proves the two guards and the shipped shape of suspendCatching on sample projects."
                  },
                  {
                    "id": "s8",
                    "name": "Documents",
                    "state": "todo",
                    "rows": [
                      "readme-changelog"
                    ],
                    "kind": "work",
                    "steps": [
                      {
                        "id": "a",
                        "name": "README"
                      },
                      {
                        "id": "b",
                        "name": "CHANGELOG"
                      },
                      {
                        "id": "c",
                        "name": "CONTRIBUTING"
                      }
                    ],
                    "brief": "Brings the README, the CHANGELOG and CONTRIBUTING up to date."
                  },
                  {
                    "id": "s9",
                    "name": "Verification",
                    "state": "todo",
                    "rows": [
                      "failure-base",
                      "result-helpers",
                      "suspend-catching",
                      "inheritance-marker",
                      "coroutines-test-entry",
                      "cross-module-guard",
                      "detekt-fixture",
                      "source-guards",
                      "abi-dump-and-version"
                    ],
                    "kind": "check",
                    "steps": [
                      {
                        "id": "a",
                        "name": "Run the commands of section 8.3"
                      }
                    ],
                    "brief": "Runs every check and test the change exercises."
                  }
                ],
                "held": true
              },
              {
                "since": "2026-12-07T04:45:50Z",
                "ended": "2026-12-07T05:12:26Z",
                "endedBy": "run-restarted",
                "to": "implementation",
                "event": {
                  "name": "resumed",
                  "at": "2026-12-07T04:45:50Z"
                },
                "detail": "The user has built stage s1, the failure base and parse failure, and asked for it to be checked against the plan before the rest is built.",
                "stages": [
                  {
                    "id": "s1",
                    "name": "Failure base and parse failure",
                    "state": "current",
                    "rows": [
                      "failure-base",
                      "abi-dump-and-version"
                    ],
                    "kind": "work",
                    "steps": [
                      {
                        "id": "a",
                        "name": "BotToolsException and its test"
                      },
                      {
                        "id": "b",
                        "name": "ValueFormatException and its test"
                      },
                      {
                        "id": "c",
                        "name": "The ABI dump"
                      }
                    ],
                    "brief": "Adds the stackless failure base and the parse failure kind, with their tests and their entries in the ABI dump.",
                    "started": "2026-12-07T01:49:59Z"
                  },
                  {
                    "id": "s2",
                    "name": "Result helpers and suspendCatching",
                    "state": "todo",
                    "rows": [
                      "result-helpers",
                      "suspend-catching",
                      "coroutines-test-entry",
                      "abi-dump-and-version"
                    ],
                    "kind": "work",
                    "steps": [
                      {
                        "id": "a",
                        "name": "Catalog entry and core test dependency"
                      },
                      {
                        "id": "b",
                        "name": "Results.kt"
                      },
                      {
                        "id": "c",
                        "name": "Tests of the three helpers"
                      },
                      {
                        "id": "d",
                        "name": "Tests of suspendCatching"
                      },
                      {
                        "id": "e",
                        "name": "The ABI dump"
                      }
                    ],
                    "brief": "Adds the three Result helpers and suspendCatching, tested on the coroutines test library, with their entries in the ABI dump."
                  },
                  {
                    "id": "s3",
                    "name": "Inheritance marker",
                    "state": "todo",
                    "rows": [
                      "inheritance-marker",
                      "abi-dump-and-version"
                    ],
                    "kind": "work",
                    "steps": [
                      {
                        "id": "a",
                        "name": "ExperimentalForInheritanceBotToolsApi"
                      },
                      {
                        "id": "b",
                        "name": "Its component test"
                      },
                      {
                        "id": "c",
                        "name": "The ABI dump"
                      }
                    ],
                    "brief": "Adds the marker that gates implementing a seam, with its test and its entry in the ABI dump."
                  },
                  {
                    "id": "s4",
                    "name": "Core checks",
                    "state": "todo",
                    "rows": [
                      "failure-base",
                      "result-helpers",
                      "suspend-catching",
                      "inheritance-marker",
                      "coroutines-test-entry",
                      "abi-dump-and-version"
                    ],
                    "kind": "check",
                    "steps": [
                      {
                        "id": "a",
                        "name": "Run the core module's checks"
                      }
                    ],
                    "brief": "The core module builds and passes every check with the new code."
                  },
                  {
                    "id": "s5",
                    "name": "Cross-module guard",
                    "state": "todo",
                    "rows": [
                      "cross-module-guard",
                      "coroutines-test-entry"
                    ],
                    "kind": "work",
                    "steps": [
                      {
                        "id": "a",
                        "name": "Test dependency of bottools-data-sqlite"
                      },
                      {
                        "id": "b",
                        "name": "The linkage test"
                      }
                    ],
                    "brief": "Calls the helpers and suspendCatching from a second module on real suspension."
                  },
                  {
                    "id": "s6",
                    "name": "Source guards",
                    "state": "todo",
                    "rows": [
                      "source-guards"
                    ],
                    "kind": "work",
                    "steps": [
                      {
                        "id": "a",
                        "name": "The two rules in detekt.yml"
                      },
                      {
                        "id": "b",
                        "name": "The sample projects' copy of the configuration"
                      },
                      {
                        "id": "c",
                        "name": "The gating tests"
                      }
                    ],
                    "brief": "Switches on the call ban and the java.time import guard in the shared detekt configuration."
                  },
                  {
                    "id": "s7",
                    "name": "Nested-build proofs",
                    "state": "todo",
                    "rows": [
                      "detekt-fixture",
                      "source-guards"
                    ],
                    "kind": "work",
                    "steps": [
                      {
                        "id": "a",
                        "name": "Shipped-shape fixtures"
                      },
                      {
                        "id": "b",
                        "name": "The call-ban proof"
                      },
                      {
                        "id": "c",
                        "name": "The import-guard proof"
                      }
                    ],
                    "brief": "Proves the two guards and the shipped shape of suspendCatching on sample projects."
                  },
                  {
                    "id": "s8",
                    "name": "Documents",
                    "state": "todo",
                    "rows": [
                      "readme-changelog"
                    ],
                    "kind": "work",
                    "steps": [
                      {
                        "id": "a",
                        "name": "README"
                      },
                      {
                        "id": "b",
                        "name": "CHANGELOG"
                      },
                      {
                        "id": "c",
                        "name": "CONTRIBUTING"
                      }
                    ],
                    "brief": "Brings the README, the CHANGELOG and CONTRIBUTING up to date."
                  },
                  {
                    "id": "s9",
                    "name": "Verification",
                    "state": "todo",
                    "rows": [
                      "failure-base",
                      "result-helpers",
                      "suspend-catching",
                      "inheritance-marker",
                      "coroutines-test-entry",
                      "cross-module-guard",
                      "detekt-fixture",
                      "source-guards",
                      "abi-dump-and-version"
                    ],
                    "kind": "check",
                    "steps": [
                      {
                        "id": "a",
                        "name": "Run the commands of section 8.3"
                      }
                    ],
                    "brief": "Runs every check and test the change exercises."
                  }
                ],
                "outage": "The computer was shut down; the run is taken up again from its handoff."
              },
              {
                "since": "2026-12-07T18:13:01Z",
                "ended": "2026-12-13T04:44:38Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-13T04:33:21Z",
                  "note": "s9 reported done; Quality Review next"
                },
                "detail": "Every command of the plan's section 8.3 passed. The check of bottools-core and the check of bottools-data-sqlite pass, the API dump check, detekt, Dokka and the component and integration tests of the two modules included. The detekt, detektMain and detektTest tasks of every library module pass with the two new rules. The umbrella's sources and javadoc jar checks and the aggregated API reference check pass. In build-logic, the gating tests pass, the seven nested-build integration classes that run a detekt task pass, and the configuration-cache reuse test passes. The contract table of suspendCatching renders in the generated API reference as one table with its six rows. Two points differ from the plan and are recorded as deviations: the generated API dump holds flatMap, foldFailure and suspendCatching under their own names and no line for recoverFailure, where the plan expects four mangled names; and Results.kt holds no note that the ensureActive line must not be reformatted, which the plan's risks section mentions and its file-by-file section does not.",
                "stages": [
                  {
                    "id": "s1",
                    "name": "Failure base and parse failure",
                    "state": "done",
                    "rows": [
                      "failure-base",
                      "abi-dump-and-version"
                    ],
                    "brief": "Adds the stackless failure base and the parse failure kind, with their tests and their entries in the ABI dump.",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "a",
                        "name": "BotToolsException and its test"
                      },
                      {
                        "id": "b",
                        "name": "ValueFormatException and its test"
                      },
                      {
                        "id": "c",
                        "name": "The ABI dump"
                      }
                    ],
                    "started": "2026-12-07T01:49:59Z",
                    "report": "The failure base and the parse failure are built with their component tests and their entries in the ABI dump, and the core module's checks pass. Two points differ from the plan: the blank-check message reads \"The expected value must not be blank\", and the base class suppresses the detekt rule that reports an abstract class with no abstract member.",
                    "late": true
                  },
                  {
                    "id": "s2",
                    "name": "Result helpers and suspendCatching",
                    "state": "done",
                    "rows": [
                      "result-helpers",
                      "suspend-catching",
                      "coroutines-test-entry",
                      "abi-dump-and-version"
                    ],
                    "brief": "Adds the three Result helpers and suspendCatching, tested on the coroutines test library, with their entries in the ABI dump.",
                    "steps": [
                      {
                        "id": "a",
                        "name": "Catalog entry and core test dependency"
                      },
                      {
                        "id": "b",
                        "name": "Results.kt"
                      },
                      {
                        "id": "c",
                        "name": "Tests of the three helpers"
                      },
                      {
                        "id": "d",
                        "name": "Tests of suspendCatching"
                      },
                      {
                        "id": "e",
                        "name": "The ABI dump"
                      }
                    ],
                    "started": "2026-12-08T01:28:43Z",
                    "finished": "2026-12-08T05:19:56Z",
                    "report": "Stage s2 is built: the three Result helpers and suspendCatching, their component tests, the coroutines test library on the core module's test classpath, and the regenerated ABI dump. The core module's check passes. Comment lines are now exempt from the line-length limit, so the KDoc contract table can keep its long rows."
                  },
                  {
                    "id": "s3",
                    "name": "Inheritance marker",
                    "state": "done",
                    "rows": [
                      "inheritance-marker",
                      "abi-dump-and-version"
                    ],
                    "brief": "Adds the marker that gates implementing a seam, with its test and its entry in the ABI dump.",
                    "steps": [
                      {
                        "id": "a",
                        "name": "ExperimentalForInheritanceBotToolsApi"
                      },
                      {
                        "id": "b",
                        "name": "Its component test"
                      },
                      {
                        "id": "c",
                        "name": "The ABI dump"
                      }
                    ],
                    "started": "2026-12-08T05:19:56Z",
                    "finished": "2026-12-10T23:05:12Z",
                    "report": "Stages s3 to s5 are built. The inheritance marker has its component tests and its entry in the regenerated ABI dump, and the core module passes every check. The SQLite module has the coroutines test library on its test classpath and its first test source, the integration tests that call the three Result helpers and suspendCatching across modules with lambdas that really suspend, on a real dispatcher and on the test scheduler. Both modules pass their checks. Test sources are now exempt from the rule against naming a dispatcher directly. The source guards are next."
                  },
                  {
                    "id": "s4",
                    "name": "Core checks",
                    "state": "done",
                    "rows": [
                      "failure-base",
                      "result-helpers",
                      "suspend-catching",
                      "inheritance-marker",
                      "coroutines-test-entry",
                      "abi-dump-and-version"
                    ],
                    "brief": "The core module builds and passes every check with the new code.",
                    "steps": [
                      {
                        "id": "a",
                        "name": "Run the core module's checks"
                      }
                    ],
                    "finished": "2026-12-10T23:05:12Z",
                    "report": "Stages s3 to s5 are built. The inheritance marker has its component tests and its entry in the regenerated ABI dump, and the core module passes every check. The SQLite module has the coroutines test library on its test classpath and its first test source, the integration tests that call the three Result helpers and suspendCatching across modules with lambdas that really suspend, on a real dispatcher and on the test scheduler. Both modules pass their checks. Test sources are now exempt from the rule against naming a dispatcher directly. The source guards are next."
                  },
                  {
                    "id": "s5",
                    "name": "Cross-module guard",
                    "state": "done",
                    "rows": [
                      "cross-module-guard",
                      "coroutines-test-entry"
                    ],
                    "brief": "Calls the helpers and suspendCatching from a second module on real suspension.",
                    "steps": [
                      {
                        "id": "a",
                        "name": "Test dependency of bottools-data-sqlite"
                      },
                      {
                        "id": "b",
                        "name": "The linkage test"
                      }
                    ],
                    "finished": "2026-12-10T23:05:12Z",
                    "report": "Stages s3 to s5 are built. The inheritance marker has its component tests and its entry in the regenerated ABI dump, and the core module passes every check. The SQLite module has the coroutines test library on its test classpath and its first test source, the integration tests that call the three Result helpers and suspendCatching across modules with lambdas that really suspend, on a real dispatcher and on the test scheduler. Both modules pass their checks. Test sources are now exempt from the rule against naming a dispatcher directly. The source guards are next."
                  },
                  {
                    "id": "s6",
                    "name": "Source guards",
                    "state": "done",
                    "rows": [
                      "source-guards"
                    ],
                    "brief": "Switches on the call ban and the java.time import guard in the shared detekt configuration.",
                    "steps": [
                      {
                        "id": "a",
                        "name": "The two rules in detekt.yml"
                      },
                      {
                        "id": "b",
                        "name": "The sample projects' copy of the configuration"
                      },
                      {
                        "id": "c",
                        "name": "The gating tests"
                      }
                    ],
                    "started": "2026-12-10T23:05:12Z",
                    "finished": "2026-12-10T23:22:07Z",
                    "report": "Stage s6 is built: the detekt configuration holds the two source guards, the ban on mapCatching and recoverCatching and the ban on importing java.time.Instant, Clock and Duration in bottools-core; the sample projects write the repository's configuration in full; and the gating tests check both guards, the folder the import guard names, and that the copy equals the file. The gating tests pass and both library modules pass their checks. The nested-build proofs are next."
                  },
                  {
                    "id": "s7",
                    "name": "Nested-build proofs",
                    "state": "done",
                    "rows": [
                      "detekt-fixture",
                      "source-guards"
                    ],
                    "brief": "Proves the two guards and the shipped shape of suspendCatching on sample projects.",
                    "steps": [
                      {
                        "id": "a",
                        "name": "Shipped-shape fixtures"
                      },
                      {
                        "id": "b",
                        "name": "The call-ban proof"
                      },
                      {
                        "id": "c",
                        "name": "The import-guard proof"
                      }
                    ],
                    "started": "2026-12-10T23:22:07Z",
                    "finished": "2026-12-13T04:14:06Z",
                    "report": "Stage s7 is built: the nested-build proofs. The swallowed-cancellation integration tests now build with the repository's configuration and show that the body suspendCatching ships with is accepted while the same body with braces around its ensureActive call is reported. Two new integration test classes show that the call ban reports mapCatching and recoverCatching in main and test sources and leaves map and recover alone, and that the import guard reports the three banned java.time imports in a module named bottools-core and leaves a sibling module alone. All three classes pass. The documents are next."
                  },
                  {
                    "id": "s8",
                    "name": "Documents",
                    "state": "done",
                    "rows": [
                      "readme-changelog"
                    ],
                    "brief": "Brings the README, the CHANGELOG and CONTRIBUTING up to date.",
                    "steps": [
                      {
                        "id": "a",
                        "name": "README",
                        "state": "done",
                        "finished": "2026-12-13T04:25:06Z"
                      },
                      {
                        "id": "b",
                        "name": "CHANGELOG",
                        "state": "done",
                        "finished": "2026-12-13T04:25:24Z"
                      },
                      {
                        "id": "c",
                        "name": "CONTRIBUTING",
                        "state": "done",
                        "finished": "2026-12-13T04:25:57Z"
                      }
                    ],
                    "started": "2026-12-13T04:14:06Z",
                    "finished": "2026-12-13T04:26:11Z",
                    "report": "The README now says bottools-core holds the three stability markers and the failure model. The CHANGELOG has one entry under Unreleased, Added, for the failure base, the parse failure, the Result helpers, suspendCatching, the inheritance marker, the coroutines test library, the cross-module test and the two detekt guards. CONTRIBUTING names the three markers, updates the bottools-core row of the module table, and gains the rule on suspendCatching, the rule on the kotlin.time types and an item on what the detekt configuration holds. One deviation: the CHANGELOG entry and CONTRIBUTING also name the two default rules the detekt configuration loosens (InjectDispatcher for test sources, MaxLineLength for comment lines), which the plan's text for these documents does not list."
                  },
                  {
                    "id": "s9",
                    "name": "Verification",
                    "state": "done",
                    "rows": [
                      "failure-base",
                      "result-helpers",
                      "suspend-catching",
                      "inheritance-marker",
                      "coroutines-test-entry",
                      "cross-module-guard",
                      "detekt-fixture",
                      "source-guards",
                      "abi-dump-and-version"
                    ],
                    "brief": "Runs every check and test the change exercises.",
                    "steps": [
                      {
                        "id": "a",
                        "name": "Run the commands of section 8.3",
                        "state": "done",
                        "finished": "2026-12-13T04:33:16Z"
                      }
                    ],
                    "started": "2026-12-13T04:26:11Z",
                    "finished": "2026-12-13T04:33:21Z",
                    "report": "Every command of the plan's section 8.3 passed. The check of bottools-core and the check of bottools-data-sqlite pass, the API dump check, detekt, Dokka and the component and integration tests of the two modules included. The detekt, detektMain and detektTest tasks of every library module pass with the two new rules. The umbrella's sources and javadoc jar checks and the aggregated API reference check pass. In build-logic, the gating tests pass, the seven nested-build integration classes that run a detekt task pass, and the configuration-cache reuse test passes. The contract table of suspendCatching renders in the generated API reference as one table with its six rows. Two points differ from the plan and are recorded as deviations: the generated API dump holds flatMap, foldFailure and suspendCatching under their own names and no line for recoverFailure, where the plan expects four mangled names; and Results.kt holds no note that the ensureActive line must not be reformatted, which the plan's risks section mentions and its file-by-file section does not."
                  }
                ]
              }
            ],
            "qa": [
              {
                "since": "2026-12-13T04:44:38Z",
                "ended": "2026-12-13T05:06:38Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-13T04:44:38Z",
                  "note": "Quality Review 1: running"
                },
                "detail": "Quality Review 1 running.",
                "qa": [
                  {
                    "pass": 1,
                    "verdict": "changes-requested",
                    "date": "2026-12-13",
                    "at": "2026-12-13T05:06:38Z",
                    "findings": {
                      "test": 7,
                      "code": 4
                    },
                    "route": "re-plan-then-remediation",
                    "report": "build/reports/tests/index.html",
                    "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/ca070e8d/tests/index.html",
                    "note": "No defect in the production code; every test passes and none is skipped. Asked for: a component test of `suspendCatching` in which a cancelled caller receives the value of a block that finishes; the first two work commits passing the static analysis on their own, since the two loosened rules (`MaxLineLength` for comment lines, `InjectDispatcher` for test sources) arrive only with the third; the consequences matching the built ABI dump; and recorded decisions on the test sets the plan left open and on pinning the two loosened rules."
                  }
                ]
              },
              {
                "since": "2026-12-13T07:35:14Z",
                "ended": "2026-12-13T07:53:14Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-13T07:35:14Z",
                  "note": "Quality Review 2: running"
                },
                "detail": "The fixes the first review asked for are built and committed on the branch feat/issue-64-failure-foundations-2: foldFailure now throws a captured cancellation wrapped in an IllegalStateException, the core units have gating, deterministic and nonfunctional tests, the two loosened static-analysis rules are pinned and proved, and each of the first two commits passes on its own.",
                "qa": [
                  {
                    "pass": 2,
                    "verdict": "changes-requested",
                    "date": "2026-12-13",
                    "at": "2026-12-13T07:53:14Z",
                    "findings": {
                      "test": 2,
                      "code": 2
                    },
                    "severity": {
                      "minor": 2,
                      "other": 2
                    },
                    "route": "remediation",
                    "report": "build/reports/tests/index.html",
                    "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/949b5d33/tests/index.html",
                    "note": "No defect in the production code; all 231 tests pass, none is skipped, and each of the first two work commits now passes on its own. Asked for: a component test in which a cancellation captured as a failure passes through `recoverFailure` as a value, in `RecoverFailureTest`; two cancellation cases of the cross-module test, `ResultHelpersLinkageTest`, made independent of real elapsed time; and two corrections to the consequences document, which touch no Row."
                  }
                ]
              },
              {
                "since": "2026-12-13T07:59:01Z",
                "ended": "2026-12-13T08:11:06Z",
                "endedBy": "document",
                "to": "document",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-13T07:59:01Z",
                  "note": "Quality Review 3: running"
                },
                "detail": "The four changes the second review asked for are committed: a component test of recoverFailure with a captured cancellation, the cross-module cancellation cases made independent of elapsed time, and two corrections to the consequences document.",
                "qa": [
                  {
                    "pass": 3,
                    "verdict": "running",
                    "date": "2026-12-13",
                    "at": "2026-12-13T07:59:01Z",
                    "findings": {}
                  }
                ]
              },
              {
                "since": null,
                "ended": "2026-12-13T08:11:06Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "document",
                  "at": "2026-12-13T08:12:41Z",
                  "note": "0 of 7 tasks done"
                },
                "qa": [
                  {
                    "pass": 3,
                    "verdict": "changes-requested",
                    "date": "2026-12-13",
                    "at": "2026-12-13T08:11:06Z",
                    "findings": {
                      "test": 0,
                      "code": 2
                    },
                    "severity": {
                      "minor": 2,
                      "other": 0
                    },
                    "route": "on-the-spot",
                    "report": "build/reports/tests/index.html",
                    "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/dda89436/tests/index.html",
                    "note": "No defect in the code or the tests; all 120 tests of the modules the fixes touched pass, none is skipped, and every test set is compliant. Two sentences of the record documents were corrected on the spot: the consequences document now names one more build-logic call site left as it is, `PublishedJvmVersionAttributeIntegrationTest`, which touches no Row; and the as-built record's deviation 4.8 now names both tests `RecoverFailureTest` holds beyond the plan's row, under its new heading, which the Row for the `Result` helpers now refers to."
                  }
                ]
              }
            ],
            "remediation": [
              {
                "since": "2026-12-13T05:06:38Z",
                "ended": "2026-12-13T07:35:14Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-13T05:06:38Z",
                  "note": "Quality Review 1: changes-requested"
                },
                "detail": "Every test passes and no declared test is skipped, and the review found no defect in the production code. It asks for one more component test of suspendCatching (a cancelled caller receives the value of a block that finishes), for the first two work commits to pass the static analysis on their own, for the consequences document to match the built ABI dump, and for recorded decisions on the test sets the plan did not settle and on pinning the two loosened static-analysis rules.",
                "remediation": {
                  "pass": 1,
                  "route": "re-plan-then-remediation"
                },
                "qa": [
                  {
                    "note": "No defect in the production code; every test passes and none is skipped. Asked for: a component test of `suspendCatching` in which a cancelled caller receives the value of a block that finishes; the first two work commits passing the static analysis on their own, since the two loosened rules (`MaxLineLength` for comment lines, `InjectDispatcher` for test sources) arrive only with the third; the consequences matching the built ABI dump; and recorded decisions on the test sets the plan left open and on pinning the two loosened rules.",
                    "pass": 1,
                    "verdict": "changes-requested",
                    "date": "2026-12-13",
                    "at": "2026-12-13T05:06:38Z",
                    "findings": {
                      "test": 7,
                      "code": 4
                    },
                    "severity": {
                      "minor": 2,
                      "other": 9
                    },
                    "route": "re-plan-then-remediation",
                    "report": "build/reports/tests/index.html",
                    "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/ca070e8d/tests/index.html"
                  }
                ]
              },
              {
                "since": "2026-12-13T07:53:14Z",
                "ended": "2026-12-13T07:59:01Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-13T07:53:14Z",
                  "note": "Quality Review 2: changes-requested"
                },
                "detail": "All 231 tests pass with none skipped, each of the first two commits passes on its own, and the review found no defect in the production code. It asks for a component test that a captured cancellation passes through recoverFailure as a value, for two cross-module cancellation cases to stop depending on real elapsed time, and for two corrections to the consequences document.",
                "remediation": {
                  "pass": 2,
                  "route": "remediation"
                },
                "qa": [
                  {
                    "pass": 2,
                    "verdict": "changes-requested",
                    "date": "2026-12-13",
                    "at": "2026-12-13T07:53:14Z",
                    "findings": {
                      "test": 2,
                      "code": 2
                    },
                    "severity": {
                      "minor": 2,
                      "other": 2
                    },
                    "route": "remediation",
                    "report": "build/reports/tests/index.html",
                    "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/949b5d33/tests/index.html",
                    "note": "No defect in the production code; all 231 tests pass, none is skipped, and each of the first two work commits now passes on its own. Asked for: a component test in which a cancellation captured as a failure passes through `recoverFailure` as a value, in `RecoverFailureTest`; two cancellation cases of the cross-module test, `ResultHelpersLinkageTest`, made independent of real elapsed time; and two corrections to the consequences document, which touch no Row."
                  }
                ]
              },
              {
                "since": "2026-12-13T08:11:06Z",
                "ended": "2026-12-13T08:24:21Z",
                "endedBy": "document",
                "to": "document",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-13T08:11:06Z",
                  "note": "Quality Review 3: changes-requested"
                },
                "detail": "Every test set is compliant and the code and tests are correct. Two sentences in the record documents were corrected on the spot: the consequences document now names one more build-logic call site, and deviation 4.8 of the as-built record now names both extra tests of RecoverFailureTest. Its heading changed with it, to \"4.8 RecoverFailureTest has two tests more than the plan's row\", so board references to the old heading's anchor need the new one.",
                "remediation": {
                  "pass": 3,
                  "route": "on-the-spot"
                },
                "qa": [
                  {
                    "pass": 3,
                    "verdict": "changes-requested",
                    "date": "2026-12-13",
                    "at": "2026-12-13T08:11:06Z",
                    "findings": {
                      "test": 0,
                      "code": 2
                    },
                    "severity": {
                      "minor": 2,
                      "other": 0
                    },
                    "route": "on-the-spot",
                    "report": "build/reports/tests/index.html",
                    "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/dda89436/tests/index.html",
                    "note": "No defect in the code or the tests; all 120 tests of the modules the fixes touched pass, none is skipped, and every test set is compliant. Two sentences of the record documents were corrected on the spot: the consequences document now names one more build-logic call site left as it is, `PublishedJvmVersionAttributeIntegrationTest`, which touches no Row; and the as-built record's deviation 4.8 now names both tests `RecoverFailureTest` holds beyond the plan's row, under its new heading, which the Row for the `Result` helpers now refers to."
                  }
                ]
              }
            ],
            "document": [
              {
                "since": "2026-12-13T08:11:06Z",
                "ended": "2026-12-13T08:11:06Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "document",
                  "at": "2026-12-13T08:12:41Z",
                  "note": "0 of 7 tasks done"
                },
                "detail": "main has not moved and no version moves. The inline documentation and the generated API reference of the change are being reviewed.",
                "document": {
                  "tasks": [
                    {
                      "id": "documentation-review",
                      "name": "Documentation review",
                      "state": "current",
                      "started": "2026-12-13T08:12:41Z"
                    },
                    {
                      "id": "reconcile-documentation",
                      "name": "Reconcile documentation",
                      "state": "todo"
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
                }
              }
            ]
          },
          "rowNames": {
            "failure-base": "The failure base and the parse failure",
            "result-helpers": "The `Result` helpers",
            "suspend-catching": "`suspendCatching`",
            "inheritance-marker": "The inheritance marker",
            "coroutines-test-entry": "The coroutines test library",
            "cross-module-guard": "The cross-module guard",
            "detekt-fixture": "The detekt fixture of the shipped shape",
            "source-guards": "The two source guards",
            "readme-changelog": "`README.md` and `CHANGELOG.md`",
            "abi-dump-and-version": "The ABI dump and the version"
          },
          "recon": {
            "interview": {
              "reconstructed": true,
              "ended": null,
              "trail": [],
              "milestones": []
            }
          }
        },
        "dates": {
          "created": "2026-12-06",
          "landed": null
        },
        "tests": {
          "base": "main",
          "updated": "2026-12-13T08:11:06Z",
          "added": [
            {
              "class": "com.spartanlabs.testing.component.bottools.result.FoldFailureTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FoldFailureTest.kt",
              "tests": 8,
              "rows": [
                "result-helpers"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.result.RecoverFailureTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/RecoverFailureTest.kt",
              "tests": 9,
              "rows": [
                "result-helpers"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.result.SuspendCatchingTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/SuspendCatchingTest.kt",
              "tests": 13,
              "rows": [
                "suspend-catching",
                "coroutines-test-entry"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.result.FlatMapTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FlatMapTest.kt",
              "tests": 6,
              "rows": [
                "result-helpers"
              ],
              "stage": "s2",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.failure.BotToolsExceptionTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/BotToolsExceptionTest.kt",
              "tests": 9,
              "rows": [
                "failure-base"
              ],
              "stage": "s1",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.failure.ValueFormatExceptionTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/ValueFormatExceptionTest.kt",
              "tests": 11,
              "rows": [
                "failure-base"
              ],
              "stage": "s1",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.annotation.ExperimentalForInheritanceBotToolsApiTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalForInheritanceBotToolsApiTest.kt",
              "tests": 8,
              "rows": [
                "inheritance-marker"
              ],
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.bottools.linkage.ResultHelpersLinkageTest",
              "module": "bottools-data-sqlite",
              "testSet": "integration",
              "path": "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt",
              "tests": 29,
              "rows": [
                "cross-module-guard",
                "result-helpers",
                "suspend-catching",
                "failure-base",
                "coroutines-test-entry"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 29,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.bottools.buildlogic.DetektForbiddenMethodCallIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenMethodCallIntegrationTest.kt",
              "tests": 7,
              "rows": [
                "source-guards"
              ],
              "stage": "s7",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-13T07:53:14Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.bottools.buildlogic.DetektForbiddenImportIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenImportIntegrationTest.kt",
              "tests": 7,
              "rows": [
                "source-guards"
              ],
              "stage": "s7",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-13T07:53:14Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.gating.bottools.failure.BotToolsExceptionGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/BotToolsExceptionGatingTest.kt",
              "tests": 1,
              "rows": [
                "failure-base"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.gating.bottools.failure.ValueFormatExceptionGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/ValueFormatExceptionGatingTest.kt",
              "tests": 1,
              "rows": [
                "failure-base"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.gating.bottools.result.ResultsGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/result/ResultsGatingTest.kt",
              "tests": 1,
              "rows": [
                "result-helpers",
                "suspend-catching"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.gating.bottools.annotation.ExperimentalForInheritanceBotToolsApiGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/annotation/ExperimentalForInheritanceBotToolsApiGatingTest.kt",
              "tests": 1,
              "rows": [
                "inheritance-marker"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.deterministic.bottools.failure.ValueFormatExceptionDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/failure/ValueFormatExceptionDeterministicTest.kt",
              "tests": 1,
              "rows": [
                "failure-base"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.deterministic.bottools.result.ResultsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/result/ResultsDeterministicTest.kt",
              "tests": 3,
              "rows": [
                "result-helpers"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.nonfunctional.bottools.failure.BotToolsExceptionNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/failure/BotToolsExceptionNonFunctionalTest.kt",
              "tests": 1,
              "rows": [
                "failure-base"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.bottools.buildlogic.DetektLoosenedRulesIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektLoosenedRulesIntegrationTest.kt",
              "tests": 7,
              "rows": [
                "source-guards",
                "suspend-catching",
                "cross-module-guard"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-13T07:53:14Z"
              }
            }
          ],
          "amended": [
            {
              "class": "com.spartanlabs.testing.gating.bottools.buildlogic.RootScriptsAgreementGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt",
              "tests": 14,
              "rows": [
                "source-guards"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-13T07:53:14Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.bottools.buildlogic.DetektSuspendFunSwallowedCancellationIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt",
              "tests": 10,
              "rows": [
                "detekt-fixture"
              ],
              "stage": "s7",
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-13T07:53:14Z"
              }
            }
          ],
          "relevant": [
            {
              "class": "ExperimentalBotToolsApiTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 7,
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "SupportedExtensionTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "JdaKtxLinkageTest",
              "module": "bottools-core",
              "testSet": "integration",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              }
            },
            {
              "class": "BuildLogicPluginsGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-13T07:53:14Z",
                "pass": 2
              }
            },
            {
              "class": "WorkflowsAgreementGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "tests": 7,
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-13T07:53:14Z",
                "pass": 2
              }
            },
            {
              "class": "KotlinLibraryConventionIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "tests": 9,
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-13T07:53:14Z"
              }
            },
            {
              "class": "DokkaConventionIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "tests": 8,
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-13T07:53:14Z"
              }
            },
            {
              "class": "JavaFloorCheckIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-13T07:53:14Z"
              }
            },
            {
              "class": "LoggingBackendCheckIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-13T07:53:14Z"
              }
            },
            {
              "class": "ConfigurationCacheReuseNonFunctionalTest",
              "module": "build-logic",
              "testSet": "nonfunctional",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-13T05:06:38Z"
              }
            },
            {
              "class": "SerializationLinkageTest",
              "module": "bottools-stats",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-13T08:11:06Z"
              },
              "testSet": "integration"
            },
            {
              "class": "ApiValidationIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "tests": 7,
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-13T07:53:14Z"
              }
            },
            {
              "class": "UmbrellaJarsIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-13T07:53:14Z"
              }
            },
            {
              "class": "ReleasableMetadataIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "tests": 7,
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-13T07:53:14Z"
              }
            },
            {
              "class": "TestSetSelectionIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-13T07:53:14Z"
              }
            },
            {
              "class": "PublishedJvmVersionAttributeIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "tests": 2,
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-13T07:53:14Z"
              }
            },
            {
              "class": "VerifyNoLoggingBackendRegistrationIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-13T07:53:14Z"
              }
            }
          ],
          "rowNames": {
            "failure-base": "The failure base and the parse failure",
            "result-helpers": "The `Result` helpers",
            "suspend-catching": "`suspendCatching`",
            "inheritance-marker": "The inheritance marker",
            "coroutines-test-entry": "The coroutines test library",
            "cross-module-guard": "The cross-module guard",
            "detekt-fixture": "The detekt fixture of the shipped shape",
            "source-guards": "The two source guards"
          }
        },
        "run": {
          "visits": [
            {
              "step": "plan",
              "label": "Plan · visit 1",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-07T00:33:53Z",
              "to": "2026-12-07T00:55:19Z",
              "ms": 1286000
            },
            {
              "step": "research",
              "label": "Research",
              "family": "planning",
              "shade": 50,
              "from": "2026-12-07T00:55:19Z",
              "to": "2026-12-07T01:13:11Z",
              "ms": 1072000
            },
            {
              "step": "plan",
              "label": "Plan · visit 2",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-07T01:13:11Z",
              "to": "2026-12-07T01:48:35Z",
              "ms": 2124000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-07T01:48:35Z",
              "to": "2026-12-07T01:49:59Z",
              "ms": 84000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 1",
              "family": "build",
              "shade": 100,
              "from": "2026-12-07T01:49:59Z",
              "to": "2026-12-07T01:50:18Z",
              "ms": 19000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 2",
              "family": "build",
              "shade": 100,
              "from": "2026-12-07T04:45:50Z",
              "to": "2026-12-07T05:12:26Z",
              "ms": 1596000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 3",
              "family": "build",
              "shade": 100,
              "from": "2026-12-07T18:13:01Z",
              "to": "2026-12-13T04:44:38Z",
              "ms": 469897000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-13T04:44:38Z",
              "to": "2026-12-13T05:06:38Z",
              "ms": 1320000
            },
            {
              "step": "remediation",
              "label": "Resolution",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-13T05:06:38Z",
              "to": "2026-12-13T07:35:14Z",
              "ms": 8916000
            },
            {
              "step": "qa",
              "label": "Quality Review 2",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-13T07:35:14Z",
              "to": "2026-12-13T07:53:14Z",
              "ms": 1080000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-13T07:53:14Z",
              "to": "2026-12-13T07:59:01Z",
              "ms": 347000
            },
            {
              "step": "qa",
              "label": "Quality Review 3 · visit 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-13T07:59:01Z",
              "to": "2026-12-13T08:11:06Z",
              "ms": 725000
            },
            {
              "step": "qa",
              "label": "Quality Review 3 · visit 2",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-13T08:11:06Z",
              "to": "2026-12-13T08:11:06Z",
              "ms": 0
            },
            {
              "step": "document",
              "label": "Document · visit 1",
              "family": "landing",
              "shade": 50,
              "from": "2026-12-13T08:11:06Z",
              "to": "2026-12-13T08:11:06Z",
              "ms": 0
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 3",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-13T08:11:06Z",
              "to": "2026-12-13T08:24:21Z",
              "ms": 795000
            }
          ],
          "activeMs": 489261000,
          "untimed": 1,
          "rows": 12,
          "asBuilt": {
            "amended": 6,
            "deviated": 2,
            "as-planned": 4
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "at": "2026-12-13T05:06:38Z",
              "findings": {
                "test": 7,
                "code": 4
              },
              "route": "re-plan-then-remediation"
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "at": "2026-12-13T07:53:14Z",
              "findings": {
                "test": 2,
                "code": 2
              },
              "route": "remediation"
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "at": "2026-12-13T08:11:06Z",
              "findings": {
                "test": 0,
                "code": 2
              },
              "route": "on-the-spot"
            }
          ],
          "sized": "2026-12-07T00:33:53Z",
          "merged": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing in `bottools-core` gives an expected failure a base or handles a `Result` around a suspend call. The module's main sources are the two stability markers, neither of which gates implementing an interface, and the build has no coroutine test library.",
        "evidence": [
          "`bottools-core/api/bottools-core.api:1` — the ABI dump holds the two markers only",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/ExperimentalBotToolsApi.kt:27` — the existing marker, an opt-in to change, not to implementation",
          "`gradle/libs.versions.toml:10` — the coroutines entry, with no test artifact beside it"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "ensure-active-first",
          "name": "A stackless `BotToolsException` base, the inline `foldFailure`, `flatMap` and `recoverFailure`, and a non-inline `suspendCatching` that checks the caller's job with `ensureActive()` first, public at Stable Core, with an inheritance marker of its own",
          "verdict": "accepted",
          "source": "architecture.md §7.2",
          "link": "architecture.md#72-failure-model-and-result-helpers"
        },
        {
          "id": "rethrow-every-cancellation",
          "name": "`suspendCatching` that rethrows every `CancellationException`",
          "verdict": "declined",
          "why": "An inner timeout, a cancelled `Deferred` or a stray `CancellationException` would become a silent cancellation of the caller; it protects only a wrapped `Flow` `emit`, which the library's blocks almost never contain.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "suspend-inline",
          "name": "`suspendCatching` as `suspend inline`",
          "verdict": "declined",
          "why": "It is the shape KT-92303 breaks across modules, and an inlined body cannot be fixed without recompiling its callers.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "either-or-sealed-failures",
          "name": "An `Either` or two-parameter result type, or a sealed failure hierarchy",
          "verdict": "declined",
          "why": "Other modules add stores and failure kinds; `kotlin.Result` with one open base is what the parent design fixed.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "library-only-suspend-catching",
          "name": "`suspendCatching` kept for the library's own modules, behind a marker of their own or as a private copy in each",
          "verdict": "declined",
          "why": "Applications such as MagicBot and plugin authors make the same suspend calls, so the function is offered to them, public beside the `Result` helpers.",
          "source": "architecture.md §1.1",
          "link": "architecture.md#11-what-the-unit-must-achieve"
        },
        {
          "id": "experimental-suspend-catching",
          "name": "`suspendCatching` Experimental until an application has shipped against it",
          "verdict": "declined",
          "why": "Its contract rests on the calling coroutine's own job state alone, the one point every source agrees on, and the component tests pin each case; Experimental would put an opt-in on every call site.",
          "source": "architecture.md §7.2",
          "link": "architecture.md#72-failure-model-and-result-helpers"
        },
        {
          "id": "experimental-marker-as-gate",
          "name": "`ExperimentalBotToolsApi` as the gate on implementing an interface",
          "verdict": "declined",
          "why": "A module-wide opt-in to a seam that may change would silently grant that it may be implemented.",
          "source": "architecture.md §7.1",
          "link": "architecture.md#71-stability-markers"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Every expected failure extends `BotToolsException`, an abstract base whose instances carry no stack trace.",
            "ref": "architecture.md#72-failure-model-and-result-helpers",
            "excerpt": {
              "ref": "architecture.md#72-failure-model-and-result-helpers",
              "heading": "7.2 Failure model and `Result` helpers",
              "paragraph": "Owns. The base of every expected failure, the failure kind for text that does not parse, and the functions that handle a `Result`.",
              "hash": "b6b9177592cd"
            }
          },
          {
            "text": "`ValueFormatException` reports text that does not parse by what was expected, never by the input.",
            "ref": "architecture.md#72-failure-model-and-result-helpers",
            "excerpt": {
              "ref": "architecture.md#72-failure-model-and-result-helpers",
              "heading": "7.2 Failure model and `Result` helpers",
              "paragraph": "Owns. The base of every expected failure, the failure kind for text that does not parse, and the functions that handle a `Result`.",
              "hash": "b6b9177592cd"
            }
          },
          {
            "text": "`foldFailure`, `flatMap` and `recoverFailure` are public, non-suspend `inline` functions.",
            "ref": "architecture.md#72-failure-model-and-result-helpers",
            "excerpt": {
              "ref": "architecture.md#72-failure-model-and-result-helpers",
              "heading": "7.2 Failure model and `Result` helpers",
              "paragraph": "Owns. The base of every expected failure, the failure kind for text that does not parse, and the functions that handle a `Result`.",
              "hash": "b6b9177592cd"
            }
          },
          {
            "text": "`suspendCatching` lets a cancellation propagate only when the calling coroutine is no longer active.",
            "ref": "architecture.md#72-failure-model-and-result-helpers",
            "excerpt": {
              "ref": "architecture.md#72-failure-model-and-result-helpers",
              "heading": "7.2 Failure model and `Result` helpers",
              "paragraph": "Owns. The base of every expected failure, the failure kind for text that does not parse, and the functions that handle a `Result`.",
              "hash": "b6b9177592cd"
            }
          },
          {
            "text": "`suspendCatching` is non-inline, so a fix reaches callers without recompiling them.",
            "ref": "architecture.md#72-failure-model-and-result-helpers",
            "excerpt": {
              "ref": "architecture.md#72-failure-model-and-result-helpers",
              "heading": "7.2 Failure model and `Result` helpers",
              "paragraph": "Owns. The base of every expected failure, the failure kind for text that does not parse, and the functions that handle a `Result`.",
              "hash": "b6b9177592cd"
            }
          },
          {
            "text": "`suspendCatching` is Stable Core.",
            "ref": "architecture.md#72-failure-model-and-result-helpers",
            "excerpt": {
              "ref": "architecture.md#72-failure-model-and-result-helpers",
              "heading": "7.2 Failure model and `Result` helpers",
              "paragraph": "Owns. The base of every expected failure, the failure kind for text that does not parse, and the functions that handle a `Result`.",
              "hash": "b6b9177592cd"
            }
          },
          {
            "text": "Implementing a gated interface needs the opt-in marker `ExperimentalForInheritanceBotToolsApi`.",
            "ref": "architecture.md#71-stability-markers",
            "excerpt": {
              "ref": "architecture.md#71-stability-markers",
              "heading": "7.1 Stability markers",
              "paragraph": "Owns. The third marker, `ExperimentalForInheritanceBotToolsApi`, beside the two that exist. It is shaped as WebTools' `ExperimentalForInheritanceWebToolsApi` is: `@RequiresOptIn(level = ERROR)`, binary retention, `@MustBeDocumented` and an empty `@Target()`, so it can only be the argument of `@SubclassOptInRequired` and of `@OptIn`.",
              "hash": "eaf73e89e85a"
            }
          },
          {
            "text": "A test in a second module calls the helpers and `suspendCatching` across the module boundary on every change of Kotlin version.",
            "ref": "architecture.md#72-failure-model-and-result-helpers",
            "excerpt": {
              "ref": "architecture.md#72-failure-model-and-result-helpers",
              "heading": "7.2 Failure model and `Result` helpers",
              "paragraph": "Owns. The base of every expected failure, the failure kind for text that does not parse, and the functions that handle a `Result`.",
              "hash": "b6b9177592cd"
            }
          }
        ],
        "defense": "Additive surface in `bottools-core`, the first of the phase and blocked by no other unit: the base every later failure kind extends, and the functions that handle a `Result` around a suspend call, offered to applications and plugin authors as well as the library's own modules. The HTTP call surface (#8) needs only this unit and the fixtures conventions.",
        "steps": [],
        "tests": [
          "Component tests pin each case of `suspendCatching`'s contract, and a third marker test covers `ExperimentalForInheritanceBotToolsApi`",
          "Integration: the cross-module guard, `bottools-data-sqlite`'s first test source, calls each helper and `suspendCatching` with lambdas that really suspend",
          "Integration: the detekt convention's test gains the `ensureActive`-first shape as an accepted fixture and a broken variant as a reported one",
          "Source guards: no `mapCatching` or `recoverCatching` in library code, and no `java.time` type that shares a name with a `kotlin.time` one in core's imports"
        ],
        "leaves": [
          "Each system's own failure kinds: `StorageException` (unit 6), `ConfigFailure` (unit 9), `HttpFailure` (#8)",
          "MockK, declared by the first later unit whose tests mock a collaborator"
        ],
        "risks": [
          "kotlinx.coroutines #1814 and #3658 are open and other libraries rethrow every `CancellationException`: the contract rests on the caller's job state alone, a test pins each case, and the function is non-inline, so a correction needs no recompiling of callers",
          "KT-92303 is open with no fix version: no `suspend inline` function returning `Result` is published, and the cross-module guard runs on every change of Kotlin version"
        ],
        "source": "architecture.md §7.2 · §13.1 unit 1",
        "link": "architecture.md#72-failure-model-and-result-helpers"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "#64's run has started; it is not merged yet."
      }
    },
    {
      "id": "test-fixtures-packaging",
      "group": "Foundations",
      "name": "Unpublished test fixtures",
      "system": "build-and-ci-skeleton",
      "where": "`build-logic` · `config/detekt/detekt.yml`",
      "unit": {
        "n": 2,
        "slug": "test-fixtures-packaging",
        "title": "Phase 2 · 2 — Unpublished test fixtures in the build conventions",
        "blockedBy": [],
        "issue": 65,
        "dates": {
          "created": "2026-12-06",
          "landed": null
        }
      },
      "gap": {
        "kind": "risk",
        "summary": "Applying `java-test-fixtures` to a module today would publish its fixtures, and no check would fail. With the plugin applied, the publishing plugin adds three test-fixtures variants that reach the `.module` file and the POM while every existing check still passes.",
        "evidence": [
          "`build-logic/src/main/kotlin/bottools.published-library.gradle.kts:91` — the checks joined to `check`, none of which reads a test-fixtures variant",
          "`research/contract-suite-packaging.md` F2–F7 — the three variants added, and no existing check failing on them"
        ],
        "source": "architecture.md §7.11",
        "link": "architecture.md#711-build-changes"
      },
      "options": [
        {
          "id": "skip-and-fail-on-variants",
          "name": "Skip the three test-fixtures variants in `bottools.published-library`, and fail the build on any test-fixtures variant or capability in a `.module` file, before any module applies the plugin",
          "verdict": "accepted",
          "source": "architecture.md §7.11",
          "link": "architecture.md#711-build-changes"
        },
        {
          "id": "separate-suite-module",
          "name": "A separate unpublished module for the contract suite",
          "verdict": "declined",
          "why": "It loses `internal` access and carries explicit API mode, an ABI dump and Dokka for a test suite.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "published-fixtures",
          "name": "Publishing the test fixtures now",
          "verdict": "declined",
          "why": "Published fixtures for plugin and provider authors are a later phase of the parent design; this design publishes none.",
          "source": "architecture.md §4",
          "link": "architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The published-library convention skips the three test-fixtures variants wherever the plugin is applied.",
            "ref": "architecture.md#711-build-changes",
            "excerpt": {
              "ref": "architecture.md#711-build-changes",
              "heading": "7.11 Build changes",
              "paragraph": "One unit is the build alone: the conventions for unpublished test fixtures. Two modules need them, core for its contract suite and `bottools-http` for `FakeApiClient`, and they must be in place before either applies the plugin, because without them the fixtures reach the publication and no existing check fails. Every other change lands with the first code that needs it (§13).",
              "hash": "7c19169c2f11"
            }
          },
          {
            "text": "A check fails when a test-fixtures variant or capability reaches a generated `.module` file.",
            "ref": "architecture.md#711-build-changes",
            "excerpt": {
              "ref": "architecture.md#711-build-changes",
              "heading": "7.11 Build changes",
              "paragraph": "One unit is the build alone: the conventions for unpublished test fixtures. Two modules need them, core for its contract suite and `bottools-http` for `FakeApiClient`, and they must be in place before either applies the plugin, because without them the fixtures reach the publication and no existing check fails. Every other change lands with the first code that needs it (§13).",
              "hash": "7c19169c2f11"
            }
          },
          {
            "text": "detekt excludes `testFixtures` sources from the rules that test code trips.",
            "ref": "architecture.md#711-build-changes",
            "excerpt": {
              "ref": "architecture.md#711-build-changes",
              "heading": "7.11 Build changes",
              "paragraph": "One unit is the build alone: the conventions for unpublished test fixtures. Two modules need them, core for its contract suite and `bottools-http` for `FakeApiClient`, and they must be in place before either applies the plugin, because without them the fixtures reach the publication and no existing check fails. Every other change lands with the first code that needs it (§13).",
              "hash": "7c19169c2f11"
            }
          },
          {
            "text": "The conventions are in place before any module applies `java-test-fixtures`.",
            "ref": "architecture.md#711-build-changes",
            "excerpt": {
              "ref": "architecture.md#711-build-changes",
              "heading": "7.11 Build changes",
              "paragraph": "One unit is the build alone: the conventions for unpublished test fixtures. Two modules need them, core for its contract suite and `bottools-http` for `FakeApiClient`, and they must be in place before either applies the plugin, because without them the fixtures reach the publication and no existing check fails. Every other change lands with the first code that needs it (§13).",
              "hash": "7c19169c2f11"
            }
          }
        ],
        "defense": "Build configuration alone, in the conventions, with no library code and no module applying the plugin. It lands before core's contract suite (unit 6) and `bottools-http`'s `FakeApiClient` (#8) apply `java-test-fixtures`, because without it their fixtures reach the publication and no existing check fails.",
        "steps": [],
        "tests": [
          "Each change proved on sample projects, as the existing gates are: the three variants skipped, and the `.module` check failing on a test-fixtures variant or capability"
        ],
        "leaves": [
          "Applying `java-test-fixtures` to `bottools-core` (unit 6) and to `bottools-http` (#8)",
          "Publishing the test fixtures (#17)"
        ],
        "risks": [
          "Test fixtures reaching the `.module` file and POM of `bottools-core`: the skip and the failing check land before any module applies the plugin"
        ],
        "source": "architecture.md §7.11 · §13.1 unit 2",
        "link": "architecture.md#711-build-changes"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #65; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "ids-and-names",
      "group": "Foundations",
      "name": "Ids and names",
      "system": "kotlinbottools",
      "where": "`bottools-core`: `id`",
      "unit": {
        "n": 3,
        "slug": "ids-and-names",
        "title": "Phase 2 · 3 — Ids and validated names",
        "blockedBy": [
          64
        ],
        "issue": 66,
        "dates": {
          "created": "2026-12-06",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "No type in `bottools-core` names a Discord snowflake or a stored name. Its main sources are the two stability markers, so the ports have nothing to key their data by.",
        "evidence": [
          "`bottools-core/api/bottools-core.api:1` — the ABI dump holds the two markers only",
          "`research/settings-and-names.md` F4 — names as value classes over validated text"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "value-classes-one-grammar",
          "name": "Five ids as value classes over `Long` and six names as value classes over text checked by one grammar, with `parse` the only way in for stored or typed data",
          "verdict": "accepted",
          "source": "architecture.md §7.3",
          "link": "architecture.md#73-ids-and-names"
        },
        {
          "id": "sealed-or-enum-names",
          "name": "Sealed name sets, or an enum, in core",
          "verdict": "declined",
          "why": "The set grows with every module, and core cannot name another module's games.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "constants-in-core",
          "name": "Constants in core for names other modules own",
          "verdict": "declined",
          "why": "A name's constants live with the module that owns it, as extension properties on the name's companion.",
          "source": "architecture.md §4",
          "link": "architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`GuildId`, `UserId`, `ChannelId`, `RoleId` and `MessageId` are value classes over `Long`, printed unsigned.",
            "ref": "architecture.md#73-ids-and-names",
            "excerpt": {
              "ref": "architecture.md#73-ids-and-names",
              "heading": "7.3 Ids and names",
              "paragraph": "Owns. The five ids, the six stored names, and the one grammar for names.",
              "hash": "19b224412039"
            }
          },
          {
            "text": "`SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId` and `SettingKey` are value classes over validated text.",
            "ref": "architecture.md#73-ids-and-names",
            "excerpt": {
              "ref": "architecture.md#73-ids-and-names",
              "heading": "7.3 Ids and names",
              "paragraph": "Owns. The five ids, the six stored names, and the one grammar for names.",
              "hash": "19b224412039"
            }
          },
          {
            "text": "One grammar of dotted lowercase segments, at most 64 characters long, serves every name.",
            "ref": "architecture.md#73-ids-and-names",
            "excerpt": {
              "ref": "architecture.md#73-ids-and-names",
              "heading": "7.3 Ids and names",
              "paragraph": "Owns. The five ids, the six stored names, and the one grammar for names.",
              "hash": "19b224412039"
            }
          },
          {
            "text": "Stored or typed data becomes a name only through `parse`, which fails with `ValueFormatException`.",
            "ref": "architecture.md#73-ids-and-names",
            "excerpt": {
              "ref": "architecture.md#73-ids-and-names",
              "heading": "7.3 Ids and names",
              "paragraph": "Owns. The five ids, the six stored names, and the one grammar for names.",
              "hash": "19b224412039"
            }
          },
          {
            "text": "A name's constants live in the module that owns the name, never in core.",
            "ref": "architecture.md#73-ids-and-names",
            "excerpt": {
              "ref": "architecture.md#73-ids-and-names",
              "heading": "7.3 Ids and names",
              "paragraph": "Owns. The five ids, the six stored names, and the one grammar for names.",
              "hash": "19b224412039"
            }
          },
          {
            "text": "The grammar can loosen in a later release and never tighten.",
            "ref": "architecture.md#73-ids-and-names",
            "excerpt": {
              "ref": "architecture.md#73-ids-and-names",
              "heading": "7.3 Ids and names",
              "paragraph": "Owns. The five ids, the six stored names, and the one grammar for names.",
              "hash": "19b224412039"
            }
          }
        ],
        "defense": "Additive in `bottools-core`, and fixed before any release because later versions and operators read these names: the JVM name of every port method that takes an id embeds the id's qualified name. The ports, the emitter and the codecs all key on it.",
        "steps": [],
        "tests": [
          "One test of the shared grammar and its one message, through the one internal validator every name type uses"
        ],
        "leaves": [
          "Each name's constants, in the module that owns the name, with a test there that touches each one",
          "The id codecs (unit 4)"
        ],
        "risks": [
          "Names fixed now are fixed for good: all are fixed in this unit, before any release, and the grammar can only loosen",
          "A value-class check bypassed by reflection, a mock or generated code: data enters only through `parse`, and storage adapters and the importer are bound by the contract suite and the names' KDoc"
        ],
        "source": "architecture.md §7.3 · §13.1 unit 3",
        "link": "architecture.md#73-ids-and-names"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #66; its run has not started. It starts once #64 has landed."
      }
    },
    {
      "id": "text-codecs",
      "group": "Text and events",
      "name": "Text codecs",
      "system": "kotlinbottools",
      "where": "`bottools-core`: `text`",
      "unit": {
        "n": 4,
        "slug": "text-codecs",
        "title": "Phase 2 · 4 — The text parsing vocabulary: TextParser, TextCodec and the supplied codecs",
        "blockedBy": [
          66
        ],
        "issue": 67,
        "dates": {
          "created": "2026-12-06",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing turns a person's or an operator's text into a typed value. The earlier property commands hold every value as a string, and settings and configuration have no shared grammar per value type.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:6` — `PropertyCommand` over a string-valued property",
          "`research/settings-and-names.md` F2 — the codec as a library-owned interface"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "parser-and-codec",
          "name": "`TextParser`, a parse-only `fun interface`, and `TextCodec`, which adds the stored form, both Supported Extensions, with one codec per value type in `TextCodecs`",
          "verdict": "accepted",
          "source": "architecture.md §7.4",
          "link": "architecture.md#74-text-parsing-and-codecs"
        },
        {
          "id": "kserializer-codec",
          "name": "`KSerializer` as the settings codec",
          "verdict": "declined",
          "why": "It puts kotlinx-serialization on core's API, reports bad input by exceptions and has no lenient form for a person's text.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "separate-parser-sets",
          "name": "Separate parser sets for configuration and settings",
          "verdict": "declined",
          "why": "Two grammars for one value type, which the two would spell differently.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`TextParser` is a parse-only `fun interface`, so a lambda is a parser.",
            "ref": "architecture.md#74-text-parsing-and-codecs",
            "excerpt": {
              "ref": "architecture.md#74-text-parsing-and-codecs",
              "heading": "7.4 Text parsing and codecs",
              "paragraph": "Owns. The one vocabulary that turns text into typed values, for configuration keys and for settings alike.",
              "hash": "1e3d7dd72c57"
            }
          },
          {
            "text": "`TextCodec` adds a canonical stored form that never changes for an existing value.",
            "ref": "architecture.md#74-text-parsing-and-codecs",
            "excerpt": {
              "ref": "architecture.md#74-text-parsing-and-codecs",
              "heading": "7.4 Text parsing and codecs",
              "paragraph": "Owns. The one vocabulary that turns text into typed values, for configuration keys and for settings alike.",
              "hash": "1e3d7dd72c57"
            }
          },
          {
            "text": "`TextParser` and `TextCodec` are Supported Extensions.",
            "ref": "architecture.md#10-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#10-extension-and-stability",
              "heading": "10. Extension and stability",
              "paragraph": "Two consequences of the tiers:",
              "hash": "c85ff2f6c2e7"
            }
          },
          {
            "text": "`TextCodecs` supplies one codec per value type: text, whole numbers, booleans, durations, the five ids, enums and lists.",
            "ref": "architecture.md#74-text-parsing-and-codecs",
            "excerpt": {
              "ref": "architecture.md#74-text-parsing-and-codecs",
              "heading": "7.4 Text parsing and codecs",
              "paragraph": "Owns. The one vocabulary that turns text into typed values, for configuration keys and for settings alike.",
              "hash": "1e3d7dd72c57"
            }
          },
          {
            "text": "A configuration key and a setting of one type read the same spellings.",
            "ref": "architecture.md#74-text-parsing-and-codecs",
            "excerpt": {
              "ref": "architecture.md#74-text-parsing-and-codecs",
              "heading": "7.4 Text parsing and codecs",
              "paragraph": "Owns. The one vocabulary that turns text into typed values, for configuration keys and for settings alike.",
              "hash": "1e3d7dd72c57"
            }
          }
        ],
        "defense": "Additive in `bottools-core`: one parsing vocabulary for settings and configuration alike, so a configuration key and a setting of one type read the same spellings. Its two interfaces are Supported Extensions, so new members arrive only with defaults.",
        "steps": [],
        "tests": [
          "Round trips, `decode(encode(v)) == v`, for every supplied codec, the duration and list codecs included",
          "The cross-module check of a lambda used as a parser"
        ],
        "leaves": [
          "`Setting<T>` (unit 7) and `ConfigKey<T>` (unit 9), which hold a codec and a parser"
        ],
        "risks": [
          "A parser that throws is a defect of the parser: the reader turns it into a problem for its key, and the typed settings read reports stored text that does not decode as `Corrupt`",
          "A secret's text in a failure: a failure states what was expected, never the input"
        ],
        "source": "architecture.md §7.4 · §13.1 unit 4",
        "link": "architecture.md#74-text-parsing-and-codecs"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #67; its run has not started. It starts once #66 has landed."
      }
    },
    {
      "id": "logging-events",
      "group": "Text and events",
      "name": "Logging events",
      "system": "kotlinbottools",
      "where": "`bottools-core`: `logging` · the library convention",
      "unit": {
        "n": 5,
        "slug": "logging-events",
        "title": "Phase 2 · 5 — Named logging events and their emitter",
        "blockedBy": [
          66
        ],
        "issue": 68,
        "dates": {
          "created": "2026-12-06",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The library has no named logging events and no way to emit one. `bottools-core` declares no logging library, and logback reaches the tests at run time only, so no test can capture a record.",
        "evidence": [
          "`bottools-core/build.gradle.kts:7` — `api` JDA and kotlinx-coroutines, `implementation` jda-ktx, and no logging library",
          "`build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts:67` — logback as `testRuntimeOnly`"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "catalogue-and-emitter",
          "name": "`EventName` in the names' grammar, one `EventCatalogue` per module, and `EventLog`, an emitter that hides kotlin-logging and takes typed fields only",
          "verdict": "accepted",
          "source": "architecture.md §7.10",
          "link": "architecture.md#710-logging-events"
        },
        {
          "id": "enum-constants-or-sealed",
          "name": "Event names as an enum per module, `const val` strings or a sealed hierarchy",
          "verdict": "declined",
          "why": "An enum needs an interface to be open and grows as a source-compatibility trap; constants have no validation and no list; a sealed type cannot be extended by another module.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "name-as-marker-or-message",
          "name": "The event name as a marker, the message text or the logger name",
          "verdict": "declined",
          "why": "Key-values are what logback's default layout prints and JSON encoders carry as fields.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "builder-per-module",
          "name": "Each module calling kotlin-logging's event builder directly",
          "verdict": "declined",
          "why": "The typed fields that enforce the id and secret rules would be copied into every module.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "recording-provider",
          "name": "A second, recording slf4j provider to capture events in tests",
          "verdict": "declined",
          "why": "slf4j binds one provider, and its choice between two is in effect random; records are captured with logback's `ListAppender` instead.",
          "source": "architecture.md §7.10",
          "link": "architecture.md#710-logging-events"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each module lists its event names in one object that extends `EventCatalogue`.",
            "ref": "architecture.md#710-logging-events",
            "excerpt": {
              "ref": "architecture.md#710-logging-events",
              "heading": "7.10 Logging events",
              "paragraph": "Owns. The type of an event name, the catalogue that lists a module's names, core's catalogue, and the emitter.",
              "hash": "6429f5fa78f1"
            }
          },
          {
            "text": "A catalogue rejects a duplicate name or one outside the names' grammar.",
            "ref": "architecture.md#710-logging-events",
            "excerpt": {
              "ref": "architecture.md#710-logging-events",
              "heading": "7.10 Logging events",
              "paragraph": "Owns. The type of an event name, the catalogue that lists a module's names, core's catalogue, and the emitter.",
              "hash": "6429f5fa78f1"
            }
          },
          {
            "text": "`EventLog` emits events through kotlin-logging with no kotlin-logging or slf4j type in any signature.",
            "ref": "architecture.md#710-logging-events",
            "excerpt": {
              "ref": "architecture.md#710-logging-events",
              "heading": "7.10 Logging events",
              "paragraph": "Owns. The type of an event name, the catalogue that lists a module's names, core's catalogue, and the emitter.",
              "hash": "6429f5fa78f1"
            }
          },
          {
            "text": "An event's name travels as its first key-value, under the key `event.name`.",
            "ref": "architecture.md#710-logging-events",
            "excerpt": {
              "ref": "architecture.md#710-logging-events",
              "heading": "7.10 Logging events",
              "paragraph": "Owns. The type of an event name, the catalogue that lists a module's names, core's catalogue, and the emitter.",
              "hash": "6429f5fa78f1"
            }
          },
          {
            "text": "`EventFields` takes typed values only, with no field for a `Secret` or for `Any`.",
            "ref": "architecture.md#710-logging-events",
            "excerpt": {
              "ref": "architecture.md#710-logging-events",
              "heading": "7.10 Logging events",
              "paragraph": "Owns. The type of an event name, the catalogue that lists a module's names, core's catalogue, and the emitter.",
              "hash": "6429f5fa78f1"
            }
          },
          {
            "text": "kotlin-logging 8.0.7 and slf4j-api 2.0.19 are `implementation` dependencies of `bottools-core`.",
            "ref": "architecture.md#54-third-party-libraries",
            "excerpt": {
              "ref": "architecture.md#54-third-party-libraries",
              "heading": "5.4 Third-party libraries",
              "paragraph": "No published runtime classpath gains a logging backend, so `verifyNoLoggingBackend` is unaffected.",
              "hash": "52f2d07ad9d5"
            }
          },
          {
            "text": "The logging events are Experimental.",
            "ref": "architecture.md#10-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#10-extension-and-stability",
              "heading": "10. Extension and stability",
              "paragraph": "Two consequences of the tiers:",
              "hash": "c85ff2f6c2e7"
            }
          }
        ],
        "defense": "Additive in `bottools-core`, and the library's first code that logs: each module's closed list of events and one emitter that keeps kotlin-logging and slf4j out of every signature. It is Experimental, so an event can still change while operators start to query them.",
        "steps": [],
        "tests": [
          "The catalogue's test meets a duplicate or an invalid name first, at class initialisation",
          "The event-capture helper in core's test sources, over logback's `ListAppender`, with logback on the test compile classpath"
        ],
        "leaves": [
          "`CoreEvents`' two names, the operator's table of events and its drift test (unit 9)",
          "The runtime's nine event names (#7)",
          "The capture helper's move to core's test fixtures, with the first module outside core that asserts an event (#6 or #9)"
        ],
        "risks": [
          "An event's shape changes while operators query it: the events are Experimental, the table in `docs/` records each change, and graduation is recorded in the changelog",
          "Dokka 2.3.0's regression 4620: `EventCatalogue` holds no member typed from an `implementation` dependency, and loggers are top-level `private val`s",
          "A secret reaching a log: `EventFields` has no field for a `Secret` or for `Any`"
        ],
        "source": "architecture.md §7.10 · §13.1 unit 5",
        "link": "architecture.md#710-logging-events"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #68; its run has not started. It starts once #66 has landed."
      }
    },
    {
      "id": "storage-keyed-stores",
      "group": "Storage and settings",
      "name": "Keyed stores",
      "system": "storage",
      "where": "`bottools-core`: `storage` · its test fixtures",
      "unit": {
        "n": 6,
        "slug": "storage-keyed-stores",
        "title": "Phase 2 · 6 — Storage failure kinds, the keyed stores, InMemoryStorage and the contract suite",
        "blockedBy": [
          65,
          66
        ],
        "issue": 69,
        "dates": {
          "created": "2026-12-06",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing stores a bot's data behind a contract. The earlier code reads and writes XML through `KotGDP` and its `DataAccessPoint`, and `bottools-core` declares no port and no test fixtures.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/dataprocessing/KotGDP.kt:18` — `KotGDP`, the XML data access",
          "`legacy/src/main/kotlin/bottools/dataprocessing/KotGDP.kt:98` — its `DataAccessPoint`",
          "`research/storage-port-shapes.md` §6 — the shapes the earlier storage research left open"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "gated-ports-in-memory-suite",
          "name": "Port interfaces gated for implementation, each method `suspend` and returning `Result`, read in pages by `after` and `limit`, with six open `StorageException` kinds, `InMemoryStorage` under one JVM lock, and one contract suite in core's unpublished test fixtures",
          "verdict": "accepted",
          "source": "architecture.md §7.6",
          "link": "architecture.md#76-storage-ports"
        },
        {
          "id": "page-type-or-token",
          "name": "A page type or an opaque continuation token",
          "verdict": "declined",
          "why": "A position built from the last element needs no encoding and survives a restart.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "sealed-storage-exception",
          "name": "A sealed `StorageException`",
          "verdict": "declined",
          "why": "Another module's store could add no kind, and each new kind would break an exhaustive `when`.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "cas-mutex-or-dispatcher",
          "name": "Compare-and-set on immutable state, a coroutine `Mutex` or a single-lane dispatcher for `InMemoryStorage`",
          "verdict": "declined",
          "why": "A lost race would rerun the transform, breaking its at-most-once rule; nothing stops a suspension inside a `Mutex`; a dispatcher costs a thread hop per call for no gain.",
          "source": "architecture.md §7.7",
          "link": "architecture.md#77-inmemorystorage"
        },
        {
          "id": "account-unique-per-game",
          "name": "A game account unique per game, a second user's link failing with `Conflict`",
          "verdict": "declined",
          "why": "A link records a claim the provider has confirmed exists, not proof of ownership; a link is keyed by user and game, linking is an upsert, and the importer carries over every earlier link, two members who recorded one account included.",
          "source": "architecture.md §7.6",
          "link": "architecture.md#76-storage-ports"
        },
        {
          "id": "test-factory-over-implementations",
          "name": "`@TestFactory` or parameterized tests over the implementations",
          "verdict": "declined",
          "why": "They need every implementation on one classpath.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Every port method is `suspend`, is one complete unit of work and returns `Result`.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "f130a222d211"
            }
          },
          {
            "text": "Implementing a port needs the opt-in `ExperimentalForInheritanceBotToolsApi`.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "f130a222d211"
            }
          },
          {
            "text": "A paged read takes an exclusive `after` position and a `limit`, with no page type or token.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "f130a222d211"
            }
          },
          {
            "text": "An account link is keyed by user and game, and `link` is an upsert.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "f130a222d211"
            }
          },
          {
            "text": "`PluginKvStore.update` runs its transform at most once.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "f130a222d211"
            }
          },
          {
            "text": "`StorageException` has six open kinds: `NotFound`, `Conflict`, `Busy`, `SchemaTooNew`, `Corrupt` and `Unexpected`.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "f130a222d211"
            }
          },
          {
            "text": "`InMemoryStorage` serialises every call on one JVM lock, with no suspension inside it.",
            "ref": "architecture.md#77-inmemorystorage",
            "excerpt": {
              "ref": "architecture.md#77-inmemorystorage",
              "heading": "7.7 `InMemoryStorage`",
              "paragraph": "Owns. One public final class that implements all six ports, for tests and for a bot that needs no durability.",
              "hash": "d4f7e9254e3c"
            }
          },
          {
            "text": "One contract suite in `bottools-core`'s unpublished test fixtures proves any implementation of the ports.",
            "ref": "architecture.md#78-the-port-contract-suite",
            "excerpt": {
              "ref": "architecture.md#78-the-port-contract-suite",
              "heading": "7.8 The port contract suite",
              "paragraph": "Owns. The executable statement of the ports' contract, for any implementation.",
              "hash": "2771eb07a171"
            }
          }
        ],
        "defense": "Additive in `bottools-core`, the Storage system's first part: four of the six ports, their failure kinds, the reference implementation and the contract suite the SQLite storage (#6) later runs unchanged. Implementing a port is gated, so the library can add methods in feature releases.",
        "steps": [],
        "tests": [
          "Component: the suite's classes for the four ports, run against `InMemoryStorage` under `componentTest`",
          "The suite pins ordering, a character outside the Basic Multilingual Plane included, page boundaries with the `limit` precondition, and `update`'s once-only rule under concurrent increments",
          "Component: a test reads each gated type's class bytes for its gate"
        ],
        "leaves": [
          "`SubscriptionStore`, `UserDataEraser` and the completed suite (unit 8)",
          "Typed access to settings (unit 7)",
          "`Conflict`, `Busy`, `SchemaTooNew` and `Unexpected`, raised and tested by the SQLite storage (#6)"
        ],
        "risks": [
          "Ports grow before a second implementation proves them: implementing is gated, and the suite moves with the ports",
          "Two implementations drift apart on ordering, paging or `update`: one suite for both, text ordered by its UTF-8 bytes, times in whole milliseconds",
          "The gate removed unnoticed, since neither the dump nor the compiler sees it: the class-bytes test",
          "One lock serialises every call of `InMemoryStorage`: no I/O and no suspension inside it, and SQLite is the durable store"
        ],
        "source": "architecture.md §7.6–§7.8 · §13.1 unit 6",
        "link": "architecture.md#76-storage-ports"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #69; its run has not started. It starts once #65 and #66 have landed."
      }
    },
    {
      "id": "typed-settings",
      "group": "Storage and settings",
      "name": "Typed settings",
      "system": "kotlinbottools",
      "where": "`bottools-core`: `setting`",
      "unit": {
        "n": 7,
        "slug": "typed-settings",
        "title": "Phase 2 · 7 — Setting<T> and typed access to guild settings",
        "blockedBy": [
          67,
          69
        ],
        "issue": 70,
        "dates": {
          "created": "2026-12-06",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Guild settings have no type. The earlier property commands read and write every setting as a string, and nothing ties a stored key to the codec that reads it.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:6` — `PropertyCommand` over a string-valued property",
          "`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:31` — `TargetablePropertyCommand`, string-valued too",
          "`research/settings-and-names.md` F1 — the four operations the two consumers need"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "one-setting-type",
          "name": "One final `Setting<T>` holding a key, a codec and an optional default, with four typed extension functions on `GuildSettingStore`",
          "verdict": "accepted",
          "source": "architecture.md §7.5",
          "link": "architecture.md#75-settings"
        },
        {
          "id": "two-setting-types",
          "name": "Two setting types, one always yielding a value, or a default given at the read",
          "verdict": "declined",
          "why": "The admin plugin and `property<T>` handle `Setting<*>` uniformly through one type.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "equality-on-key",
          "name": "Equality of `Setting` on its key",
          "verdict": "declined",
          "why": "It hides two codecs stored under one key.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`Setting<T>` is one final class holding a `SettingKey`, a `TextCodec` and an optional default.",
            "ref": "architecture.md#75-settings",
            "excerpt": {
              "ref": "architecture.md#75-settings",
              "heading": "7.5 Settings",
              "paragraph": "Owns. `Setting<T>`, and typed access to the settings port.",
              "hash": "832920b6548e"
            }
          },
          {
            "text": "Two settings are equal only when they are the same instance.",
            "ref": "architecture.md#75-settings",
            "excerpt": {
              "ref": "architecture.md#75-settings",
              "heading": "7.5 Settings",
              "paragraph": "Owns. `Setting<T>`, and typed access to the settings port.",
              "hash": "832920b6548e"
            }
          },
          {
            "text": "A stored value that does not decode is `Corrupt`, never a silent fall back to the default.",
            "ref": "architecture.md#75-settings",
            "excerpt": {
              "ref": "architecture.md#75-settings",
              "heading": "7.5 Settings",
              "paragraph": "Owns. `Setting<T>`, and typed access to the settings port.",
              "hash": "832920b6548e"
            }
          },
          {
            "text": "`readFormatted` and `writeParsed` read and write any `Setting<*>` in a person's text.",
            "ref": "architecture.md#75-settings",
            "excerpt": {
              "ref": "architecture.md#75-settings",
              "heading": "7.5 Settings",
              "paragraph": "Owns. `Setting<T>`, and typed access to the settings port.",
              "hash": "832920b6548e"
            }
          },
          {
            "text": "A setting's key starts with its owner's segment, as in `reactionroles.default_role`.",
            "ref": "architecture.md#75-settings",
            "excerpt": {
              "ref": "architecture.md#75-settings",
              "heading": "7.5 Settings",
              "paragraph": "Owns. `Setting<T>`, and typed access to the settings port.",
              "hash": "832920b6548e"
            }
          }
        ],
        "defense": "Additive in `bottools-core`: one final typed key over the settings port, which stays text in and text out, so the admin plugin and the command model's `property<T>` handle every `Setting<*>` through one type. A new setting needs no migration, because storage holds encoded text.",
        "steps": [],
        "tests": [
          "`read`, `write`, `readFormatted` and `writeParsed` tested against `InMemoryStorage`"
        ],
        "leaves": [
          "The registry of settings, their descriptions and who may change one (#7)",
          "`property<T>(setting)` (#5)"
        ],
        "risks": [
          "Setting keys are stored contract, read by later versions: each follows the names' grammar with its owner's segment first",
          "Stored text that does not decode: `Corrupt`, never a silent fall back to the default"
        ],
        "source": "architecture.md §7.5 · §13.1 unit 7",
        "link": "architecture.md#75-settings"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #70; its run has not started. It starts once #67 and #69 have landed."
      }
    },
    {
      "id": "storage-subscriptions-and-erasure",
      "group": "Storage and settings",
      "name": "Subscriptions and erasure",
      "system": "storage",
      "where": "`bottools-core`: `storage` · its test fixtures",
      "unit": {
        "n": 8,
        "slug": "storage-subscriptions-and-erasure",
        "title": "Phase 2 · 8 — Subscriptions, atomic erasure and the completed contract suite",
        "blockedBy": [
          69
        ],
        "issue": 71,
        "dates": {
          "created": "2026-12-06",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing records what a bot polls, or erases a person's data in one step. The parent design's trackers and feeds need due reads that survive a restart, and its delete-my-data needs one atomic erasure across every store.",
        "evidence": [
          "`bottools-core/api/bottools-core.api:1` — no port at the baseline",
          "`research/storage-port-shapes.md` F1 — offset paging skips rows when the scan itself changes the filter",
          "`research/storage-port-shapes.md` §6.6 — the erasure report"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "due-position-and-atomic-erasure",
          "name": "Due reads most-overdue first through `DuePosition`, each row's health stored with it, and erasure as one atomic operation reporting its counts by `DataSetName`",
          "verdict": "accepted",
          "source": "architecture.md §7.6",
          "link": "architecture.md#76-storage-ports"
        },
        {
          "id": "due-reads-in-key-order",
          "name": "Due reads in key order",
          "verdict": "declined",
          "why": "A tick that ends early on a rate limit starves the rows that sort last.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "erasure-counts-per-table",
          "name": "Erasure counts per table",
          "verdict": "declined",
          "why": "An in-memory store has no tables, and a migration would rename what a person sees.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A subscription is keyed by guild, channel, kind and target.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "f130a222d211"
            }
          },
          {
            "text": "The person a subscription is about is stored as its subject, apart from the key.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "f130a222d211"
            }
          },
          {
            "text": "Each subscription stores `nextPollAt`, which the due reads use.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "f130a222d211"
            }
          },
          {
            "text": "A due read returns the most overdue subscriptions first, paged by `DuePosition`.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "f130a222d211"
            }
          },
          {
            "text": "`recordFailure` returns the updated row.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "f130a222d211"
            }
          },
          {
            "text": "`eraseUser` and `eraseGuild` are each one atomic operation across every store.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "f130a222d211"
            }
          },
          {
            "text": "An erasure report counts by dataset name, such as `core.account_links` and `kv.<pluginId>`.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "f130a222d211"
            }
          },
          {
            "text": "The `Flow` page helpers are extension functions on the ports, never members.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "f130a222d211"
            }
          }
        ],
        "defense": "Additive in `bottools-core`: the last two ports, completing the six and the contract suite, which meets the first acceptance criterion. The due read and erasure carry the parent design's tracker tick, feed poll and delete-my-data flows.",
        "steps": [],
        "tests": [
          "Component: the suite's classes for the two ports against `InMemoryStorage`, with the scan-while-recording test, erasure as a concurrent reader sees it on real threads, and the report's fixed keys",
          "The port contract suite passes against `InMemoryStorage` in the component set (acceptance criterion 1)"
        ],
        "leaves": [
          "The subscription kinds and their key helpers: `MatchFeed` and `GameNews` (#10), `Feed` (#15)",
          "The stored `next_poll_at` and its due index in SQLite (#6)"
        ],
        "risks": [
          "A tick that ends early on a rate limit starving the rows that sort last: due reads go most overdue first, by `(nextPollAt, key)`",
          "Erasure counts a person sees must survive a table's renaming: they are keyed by dataset name, every fixed dataset present with zeros",
          "The `Flow` page helpers are unproven until the tracker and the feed poll use them: Experimental, and extension functions only"
        ],
        "source": "architecture.md §7.6 · §13.1 unit 8",
        "link": "architecture.md#76-storage-ports"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #71; its run has not started. It starts once #69 has landed."
      }
    },
    {
      "id": "configuration",
      "group": "Configuration",
      "name": "Configuration",
      "system": "bot-runtime",
      "where": "`bottools-core`: `config`, `logging`",
      "unit": {
        "n": 9,
        "slug": "configuration",
        "title": "Phase 2 · 9 — Configuration reader, Secret and BotConfig",
        "blockedBy": [
          67,
          68
        ],
        "issue": 72,
        "dates": {
          "created": "2026-12-06",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The bot reads its token from a `key.txt` file and has no validated configuration. Nothing reads the environment or a properties file, collects every problem in one pass, or keeps a secret out of a log.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:65` — the token read from `key.txt`",
          "`research/configuration-reader.md` F1 — declared names are what mature configuration libraries validate"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "declared-keys-one-pass",
          "name": "Declared keys resolved in one pass by a public, Experimental reader, with `Secret`, and `BotConfig` whose builder and `load` share one validation; `CoreEvents` holding `config.loaded` and `config.unknown_key`",
          "verdict": "accepted",
          "source": "architecture.md §7.9",
          "link": "architecture.md#79-configuration"
        },
        {
          "id": "reading-session-or-binding",
          "name": "A reading session for configuration, or binding onto a constructor",
          "verdict": "declined",
          "why": "A session cannot know the declared set before reading, so it cannot find unknown keys or collisions; binding needs reflection or a compiler plugin.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "relaxed-binding",
          "name": "Relaxed binding and camelCase keys",
          "verdict": "declined",
          "why": "A camelCase-to-words conversion is lossy for acronyms, and accepting two spellings doubles the names to collide.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "data-class-bot-config",
          "name": "`BotConfig` as a `data class`, or a constructor of defaults",
          "verdict": "declined",
          "why": "`copy` and `componentN` change with every field, and there would be two construction paths to one validation.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "intent-enum-or-jda-type",
          "name": "An enum of privileged intents, or JDA's `GatewayIntent`, in `BotConfig`",
          "verdict": "declined",
          "why": "The first is a second list to keep equal to JDA's; the second puts a JDA type in a JDA-free signature.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "library-keys-only",
          "name": "Library keys only, an application reading its own keys with its own code",
          "verdict": "declined",
          "why": "An application's problems and the library's would come back in two lists; with the reader public, one list covers both.",
          "source": "architecture.md §1.1",
          "link": "architecture.md#11-what-the-unit-must-achieve"
        },
        {
          "id": "every-event-name-now",
          "name": "Every event name the parent design lists, declared in `CoreEvents` now",
          "verdict": "declined",
          "why": "The runtime's names join with the runtime, so each arrives with its fields settled by the code beside it and the operators' table never lists an event nothing emits.",
          "source": "architecture.md §7.10",
          "link": "architecture.md#710-logging-events"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "An application declares its keys in a `ConfigSchema` and reads them with the library's in one pass under its own prefix.",
            "ref": "architecture.md#79-configuration",
            "excerpt": {
              "ref": "architecture.md#79-configuration",
              "heading": "7.9 Configuration",
              "paragraph": "Owns. `Secret`; the configuration failure; the reader; `BotConfig`, its values, its keys and its start-up validations.",
              "hash": "12187d7cfbff"
            }
          },
          {
            "text": "The reader returns every problem in one `ConfigFailure`.",
            "ref": "architecture.md#79-configuration",
            "excerpt": {
              "ref": "architecture.md#79-configuration",
              "heading": "7.9 Configuration",
              "paragraph": "Owns. `Secret`; the configuration failure; the reader; `BotConfig`, its values, its keys and its start-up validations.",
              "hash": "12187d7cfbff"
            }
          },
          {
            "text": "The environment wins over the properties file.",
            "ref": "architecture.md#79-configuration",
            "excerpt": {
              "ref": "architecture.md#79-configuration",
              "heading": "7.9 Configuration",
              "paragraph": "Owns. `Secret`; the configuration failure; the reader; `BotConfig`, its values, its keys and its start-up validations.",
              "hash": "12187d7cfbff"
            }
          },
          {
            "text": "The token is read from the environment or its `_FILE` form, never from the properties file.",
            "ref": "architecture.md#79-configuration",
            "excerpt": {
              "ref": "architecture.md#79-configuration",
              "heading": "7.9 Configuration",
              "paragraph": "Owns. `Secret`; the configuration failure; the reader; `BotConfig`, its values, its keys and its start-up validations.",
              "hash": "12187d7cfbff"
            }
          },
          {
            "text": "`BotConfig` holds the privileged intents as names, with no JDA type in its signature.",
            "ref": "architecture.md#79-configuration",
            "excerpt": {
              "ref": "architecture.md#79-configuration",
              "heading": "7.9 Configuration",
              "paragraph": "Owns. `Secret`; the configuration failure; the reader; `BotConfig`, its values, its keys and its start-up validations.",
              "hash": "12187d7cfbff"
            }
          },
          {
            "text": "`BotConfig.load` takes the key prefix as its first parameter.",
            "ref": "architecture.md#79-configuration",
            "excerpt": {
              "ref": "architecture.md#79-configuration",
              "heading": "7.9 Configuration",
              "paragraph": "Owns. `Secret`; the configuration failure; the reader; `BotConfig`, its values, its keys and its start-up validations.",
              "hash": "12187d7cfbff"
            }
          },
          {
            "text": "An unknown key under the prefix is logged as the warning `config.unknown_key` and never returned.",
            "ref": "architecture.md#79-configuration",
            "excerpt": {
              "ref": "architecture.md#79-configuration",
              "heading": "7.9 Configuration",
              "paragraph": "Owns. `Secret`; the configuration failure; the reader; `BotConfig`, its values, its keys and its start-up validations.",
              "hash": "12187d7cfbff"
            }
          },
          {
            "text": "`Secret`'s `toString` is constant.",
            "ref": "architecture.md#79-configuration",
            "excerpt": {
              "ref": "architecture.md#79-configuration",
              "heading": "7.9 Configuration",
              "paragraph": "Owns. `Secret`; the configuration failure; the reader; `BotConfig`, its values, its keys and its start-up validations.",
              "hash": "12187d7cfbff"
            }
          },
          {
            "text": "The reader is Experimental until an application has built against it.",
            "ref": "architecture.md#10-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#10-extension-and-stability",
              "heading": "10. Extension and stability",
              "paragraph": "Two consequences of the tiers:",
              "hash": "c85ff2f6c2e7"
            }
          },
          {
            "text": "`CoreEvents` holds `config.loaded` and `config.unknown_key`.",
            "ref": "architecture.md#710-logging-events",
            "excerpt": {
              "ref": "architecture.md#710-logging-events",
              "heading": "7.10 Logging events",
              "paragraph": "Owns. The type of an event name, the catalogue that lists a module's names, core's catalogue, and the emitter.",
              "hash": "6429f5fa78f1"
            }
          }
        ],
        "defense": "Additive in `bottools-core`, the Bot runtime's configuration: `BotConfig.load` is Stable Core over a reader that stays Experimental until an application has built against it, MagicBot expected first. It meets the second acceptance criterion.",
        "steps": [],
        "tests": [
          "The canary test: a configuration holding a sentinel secret, and no captured record carrying it",
          "The drift test that keeps the operator's table of events in `docs/` equal to the code",
          "`BotConfig.load` returns every configuration problem in one `Result` (acceptance criterion 2)"
        ],
        "leaves": [
          "Mapping intent names to JDA, and the fall back to mention mode (#7)",
          "An application's own keys, declared in its own `ConfigSchema`"
        ],
        "risks": [
          "A secret reaching a log or a message: `Secret`'s constant `toString`, parsers that report what was expected, no `Secret` field in the emitter, and the canary test",
          "Configuration keys are fixed for good once operators write them: fixed before any release, with no relaxed binding",
          "`Secret`'s comparison goes through `MessageDigest.isEqual`, and `Secret` promises no timing property of its own"
        ],
        "source": "architecture.md §7.9 · §13.1 unit 9",
        "link": "architecture.md#79-configuration"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #72; its run has not started. It starts once #67 and #68 have landed."
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "`bottools-core` gains the foundation every later module compiles against, in nine units, while nothing is published and the version stays `1.0.0-SNAPSHOT`. Names that later versions and operators read are fixed before any release: the ids' packages, the six stored names and their grammar, the setting keys, the dataset names and `BotConfig`'s twelve configuration keys. The test fixtures stay unpublished, and four later phases wait on the units they need instead of the whole phase.",
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "unreleased": true,
      "note": "nothing is published and no version moves; each unit grows `bottools-core`'s public API and its ABI dump"
    },
    "none": null,
    "downstream": [
      {
        "who": "`bottools-core`",
        "kind": "artifact",
        "system": "kotlinbottools",
        "effect": "additive",
        "summary": "Its public API grows with each unit, and its ABI dump with it: declarations behind `@ExperimentalBotToolsApi` stay out of the dump, and the gated ports stay in it. It gains kotlin-logging 8.0.7 and slf4j-api 2.0.19 as `implementation` dependencies, on a consumer's runtime classpath only, and publishes no logging backend.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Operators of a bot",
        "kind": "operator",
        "system": "bot-runtime",
        "effect": "additive",
        "summary": "`BotConfig`'s twelve keys and the names they map to, such as `MAGICBOT_SHUTDOWN_CANCEL_TIMEOUT` and `magicbot.shutdown.cancel-timeout`, are fixed before any release. Each logging event carries its name under `event.name`, which logback's default layout prints and a custom pattern shows only with `%kvp`.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The build conventions",
        "kind": "system",
        "system": "build-and-ci-skeleton",
        "effect": "behaviour",
        "summary": "The published-library convention skips the test-fixtures variants and fails on one in a generated `.module` file; the library convention declares logback as `testImplementation`; detekt excludes `testFixtures` sources from the rules test code trips. Every later change meets the new guards.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The later phases (#5, #6, #7, #8)",
        "kind": "system",
        "system": "kotlinbottools",
        "effect": "additive",
        "summary": "Each is blocked by the units it needs instead of by #4 as a whole, and builds on them: the command model on `Setting<T>` and the emitter, the SQLite storage on every port and the contract suite, the bot runtime on `BotConfig`, and the HTTP call surface on the failure base and the fixtures conventions. The release (#16) stays blocked by #4.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "MagicBot",
        "kind": "repository",
        "system": null,
        "effect": "additive",
        "summary": "Its skeleton (MagicBot#2) reads its configuration through the reader, its own keys and the library's in one pass under the prefix `MAGICBOT`; its legacy import (MagicBot#4) writes into the ports through the new names and keys.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "WebTools",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "Unchanged by this phase. WebTools#115, filed during its research, asks that its HTTP facade take the cancellation contract `suspendCatching` takes.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      }
    ],
    "adaptation": [
      {
        "who": "The SQLite storage (#6)",
        "need": "required",
        "system": "storage",
        "summary": "Implement the six ports with `@OptIn` on the class, run the contract suite through core's test fixtures in its integration set, raise and test the four kinds `InMemoryStorage` cannot reach, and meet what the ports pin: a stored `next_poll_at` with its due index, each row's subject, text in UTF-8 byte order, whole milliseconds and erasure counts by dataset name.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The bot runtime (#7)",
        "need": "required",
        "system": "bot-runtime",
        "summary": "Map `BotConfig`'s intent names to `GatewayIntent` constants, turn a bare prefix in servers without `MESSAGE_CONTENT` into a start-up warning and a fall back to mention mode, add its nine event names to `CoreEvents` with the code that emits them, and reject a duplicate setting key in its registry.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "MagicBot",
        "need": "required",
        "system": null,
        "summary": "Its legacy import builds every name from data through `parse`, writes the legacy default role and welcome message under the new setting keys, builds each subscription's key through its kind's helpers with the person it is about as its subject, and carries every legacy account link.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      }
    ],
    "api": [
      {
        "surface": "`ExperimentalForInheritanceBotToolsApi`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "kotlinbottools",
        "summary": "The third stability marker: an error-level opt-in, used only as the argument of `@SubclassOptInRequired` and `@OptIn`, that gates implementing an interface.",
        "link": "architecture.md#71-stability-markers"
      },
      {
        "surface": "`BotToolsException`, `ValueFormatException`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "stable-core",
        "system": "kotlinbottools",
        "summary": "The stackless abstract base of every expected failure, open to every module, application and plugin, and the open kind for text that does not parse.",
        "link": "architecture.md#72-failure-model-and-result-helpers"
      },
      {
        "surface": "`foldFailure`, `flatMap`, `recoverFailure`, `suspendCatching`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "kotlinbottools",
        "summary": "Three public non-suspend `inline` helpers over `Result`, and the non-inline `suspendCatching`, which lets a cancellation propagate only when the calling coroutine is no longer active.",
        "link": "architecture.md#72-failure-model-and-result-helpers"
      },
      {
        "surface": "The five ids and the six names",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "kotlinbottools",
        "summary": "`GuildId`, `UserId`, `ChannelId`, `RoleId` and `MessageId` over `Long`; `SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId` and `SettingKey` over text checked by one grammar, built from data only through `parse`.",
        "link": "architecture.md#73-ids-and-names"
      },
      {
        "surface": "`TextParser`, `TextCodec`",
        "change": "added",
        "tier": "supported-extension",
        "extendTier": "supported-extension",
        "system": "kotlinbottools",
        "summary": "A parse-only `fun interface`, and the codec that adds a canonical stored form; new members arrive only with defaults.",
        "link": "architecture.md#74-text-parsing-and-codecs"
      },
      {
        "surface": "`TextCodecs`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "kotlinbottools",
        "summary": "One supplied codec per value type: text, whole numbers, booleans, durations, the five ids, enums and lists.",
        "link": "architecture.md#74-text-parsing-and-codecs"
      },
      {
        "surface": "`Setting<T>` and typed access",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "kotlinbottools",
        "summary": "A final class over a `SettingKey`, a `TextCodec` and an optional default, with `read`, `write`, `readFormatted` and `writeParsed` as extension functions on `GuildSettingStore`.",
        "link": "architecture.md#75-settings"
      },
      {
        "surface": "The six storage ports",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "experimental",
        "system": "storage",
        "summary": "`AccountLinkStore`, `SubscriptionStore`, `GuildSettingStore`, `JobStateStore`, `PluginKvStore` and `UserDataEraser`, every method `suspend` and returning `Result`; implementing one needs the opt-in `ExperimentalForInheritanceBotToolsApi` through `@SubclassOptInRequired`, until it graduates.",
        "link": "architecture.md#76-storage-ports"
      },
      {
        "surface": "`StorageException` and its six kinds",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "stable-core",
        "system": "storage",
        "summary": "An abstract base with six open kinds, `NotFound`, `Conflict`, `Busy`, `SchemaTooNew`, `Corrupt` and `Unexpected`, under which an implementation may add its own.",
        "link": "architecture.md#76-storage-ports"
      },
      {
        "surface": "`InMemoryStorage`, `ErasureReport`, `DataSetName` and the ports' value types",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "storage",
        "summary": "The reference implementation of all six ports, and the values the ports carry: final classes that gain properties additively, and sealed values for what a stored column can hold.",
        "link": "architecture.md#77-inmemorystorage"
      },
      {
        "surface": "The `Flow` page helpers",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "storage",
        "summary": "Cold `Flow` extension functions over the paged reads, unproven until the match tracker and the feed poll use them.",
        "link": "architecture.md#76-storage-ports"
      },
      {
        "surface": "`Secret`, `BotConfig` and its values, `ConfigFailure`, `ConfigProblem`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "bot-runtime",
        "summary": "`Secret` with a constant `toString`; `BotConfig` with its `Builder`, `build` and `load`, which share one validation; `ShardTotal`, `ShardSelection` and `CommandRegistration`; and the failure that lists every problem.",
        "link": "architecture.md#79-configuration"
      },
      {
        "surface": "The configuration reader",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "bot-runtime",
        "summary": "`ConfigKey`, `ConfigSchema`, `ConfigInputs`, `ConfigValues`, `ConfigReport`, `ConfigProperties`, `BotConfig.keys` and `BotConfig.from`: final classes, Experimental until an application has built against them.",
        "link": "architecture.md#79-configuration"
      },
      {
        "surface": "`EventCatalogue`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "experimental",
        "system": "kotlinbottools",
        "summary": "The abstract class each module extends once with an object listing its event names, validated and free of duplicates.",
        "link": "architecture.md#710-logging-events"
      },
      {
        "surface": "`EventName`, `CoreEvents`, `EventLog`, `EventFields` and the key `event.name`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "kotlinbottools",
        "summary": "The event name, core's catalogue with `config.loaded` and `config.unknown_key`, and the emitter with its typed fields, which keeps kotlin-logging and slf4j out of every signature.",
        "link": "architecture.md#710-logging-events"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "units": [
      {
        "unit": "failure-foundations",
        "basis": "plan",
        "summary": "`bottools-core` gains, at Stable Core, the failure model every later unit fails with: the stackless `BotToolsException` and `ValueFormatException`, the `Result` helpers `foldFailure`, `flatMap` and `recoverFailure`, `suspendCatching`, and `ExperimentalForInheritanceBotToolsApi`, the marker that gates implementing a seam. The shared detekt configuration gains two source guards that hold every library module and every sample build. Nothing is published.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "`bottools-core` has never been released: its new API reaches consumers with its first release, and this unit publishes nothing"
        },
        "source": "64-failure-foundations/consequences.md §1 to §4",
        "link": "64-failure-foundations/consequences.md#1-published-artifacts"
      }
    ]
  },
  "tests": null,
  "roadmap": {
    "issue": 1,
    "title": "BotTools consolidation & MagicBot (tracking)",
    "asOf": "2026-12-06",
    "items": [
      {
        "issue": 2,
        "title": "Phase 0 — History rewrite: purge secrets and data from the six bot repositories",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 3,
        "title": "Phase 1 — Build skeleton: multi-module build, conventions, CI and repository scaffolding",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 4,
        "title": "Phase 2 — Core foundation: ids, failures, settings, storage ports and configuration",
        "state": "OPEN",
        "ref": "../roadmap.md#phase-2--core-foundation",
        "section": "Phase 2 — Core foundation"
      },
      {
        "issue": 5,
        "title": "Phase 3 — Command model: definitions, validation, typed invocation, dispatch and help",
        "state": "OPEN"
      },
      {
        "issue": 6,
        "title": "Phase 4 — SQLite storage: migrations, erasure and backups",
        "state": "OPEN"
      },
      {
        "issue": 7,
        "title": "Phase 5 — Bot runtime: plugins, events, gateway, jobs, registration and built-in commands",
        "state": "OPEN"
      },
      {
        "issue": 8,
        "title": "Phase 6a — HTTP call surface: the bottools-http API, endpoint vocabulary, failures and test fake",
        "state": "OPEN"
      },
      {
        "issue": 9,
        "title": "Phase 6b — WebTools adapter: the internal adapter, composite build, strict pin, alignment checks and CI lanes",
        "state": "OPEN"
      },
      {
        "issue": 10,
        "title": "Phase 7 — Stats provider framework: provider SPI, account links, match tracker and game news",
        "state": "OPEN"
      },
      {
        "issue": 11,
        "title": "Phase 8 — Reaction-roles plugin, with the default role and welcome message on join",
        "state": "OPEN"
      },
      {
        "issue": 12,
        "title": "Phase 9 — Math plugin",
        "state": "OPEN"
      },
      {
        "issue": 13,
        "title": "Phase 10 — Admin plugin: typed get and set over guild settings",
        "state": "OPEN"
      },
      {
        "issue": 14,
        "title": "Phase 11 — Weather plugin: conditions and forecast from Open-Meteo",
        "state": "OPEN"
      },
      {
        "issue": 15,
        "title": "Phase 12 — Feeds plugin: RSS and Atom subscriptions with content safeguards",
        "state": "OPEN"
      },
      {
        "issue": 16,
        "title": "Phase 17 — Release 1.0.0 to Maven Central and archive the predecessor repositories",
        "state": "OPEN"
      },
      {
        "issue": 17,
        "title": "Phase 18 — Published test fixtures for plugin and provider authors (Experimental)",
        "state": "OPEN"
      },
      {
        "issue": 18,
        "title": "Phase 19 — Poker plugin: playable Texas hold 'em (Experimental)",
        "state": "OPEN"
      },
      {
        "issue": 19,
        "title": "Phase 23 — Desktop manager on SpartanUI and SpartanGraphics (unscheduled)",
        "state": "OPEN"
      }
    ]
  },
  "followUps": [
    {
      "issue": 5,
      "note": "MockK, at 1.14.13 or newer, declared by the first later unit whose tests mock a collaborator; in the parent's order the command model"
    },
    {
      "issue": 6,
      "note": "the event-capture helper moves to core's test fixtures with the first module outside core that asserts an event: the SQLite storage or the WebTools adapter (#9)"
    },
    {
      "issue": 7,
      "note": "the runtime's nine event names join `CoreEvents` with the code that emits them, and `BotConfig` and `Secret` replace the legacy token read"
    },
    {
      "issue": 17,
      "note": "publishing core's test fixtures publishes the port contract suite with them"
    },
    {
      "issue": 56,
      "note": "the library logs through kotlin-logging: the logging-events unit brings the first code that does, behind core's emitter"
    },
    {
      "issue": 58,
      "note": "each unit's new Kotlin files group their imports as the organisation's Commenting page sets out"
    },
    {
      "issue": 115,
      "repo": "SpartanLaboratories/WebTools",
      "note": "filed during this phase's research: the HTTP facade returns a transport's cancellation as a failure while the calling coroutine is still active"
    },
    {
      "issue": 2,
      "repo": "SpartanLaboratories/MagicBot",
      "note": "its skeleton reads its configuration through the reader, the application expected to build against it first"
    },
    {
      "issue": 4,
      "repo": "SpartanLaboratories/MagicBot",
      "note": "its legacy import builds names through `parse`, writes the legacy settings under the new keys and carries every account link"
    }
  ],
  "documents": [
    {
      "path": "architecture.md",
      "label": "Systems design",
      "note": "the nine units (§13), their designs (§7) and the alternatives declined (§12)"
    },
    {
      "path": "consequences.md",
      "label": "Consequences",
      "note": "published artifacts, blast radius, adoption, the later phases, known gaps and follow-ups"
    },
    {
      "path": "research/README.md",
      "label": "Research",
      "note": "nine questions and their verified findings"
    },
    {
      "path": "../architecture.md#14-decomposition",
      "label": "The parent design",
      "note": "unit `core-foundation`, with its dated notes of 2026-12-06"
    },
    {
      "path": "../roadmap.md#phase-2--core-foundation",
      "label": "The roadmap",
      "note": "Phase 2, with its note on what Phases 3, 4, 5 and 6a wait for"
    }
  ],
  "notes": {},
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "kotlinbottools": "../../../dashboards/index.html"
    }
  }
}
);
