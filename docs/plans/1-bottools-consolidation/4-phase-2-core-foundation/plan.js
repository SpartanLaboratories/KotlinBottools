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
      "status": "built",
      "board": "docs/dashboards/storage/index.html"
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
      "status": "built",
      "board": "docs/dashboards/ids-and-names/index.html"
    },
    {
      "slug": "text-codecs",
      "name": "Text parsing and codecs",
      "slot": 10,
      "top": "Text parsing and codecs",
      "status": "built",
      "board": "docs/dashboards/text-codecs/index.html"
    },
    {
      "slug": "settings",
      "name": "Settings",
      "slot": 11,
      "top": "Settings",
      "status": "built",
      "board": "docs/dashboards/settings/index.html"
    },
    {
      "slug": "logging-events",
      "name": "Logging events",
      "slot": 12,
      "top": "Logging events",
      "status": "built",
      "board": "docs/dashboards/logging-events/index.html"
    },
    {
      "slug": "configuration",
      "name": "Configuration",
      "slot": 2,
      "top": "Bot runtime",
      "status": "built",
      "board": "docs/dashboards/configuration/index.html"
    }
  ],
  "wip": {
    "step": "implementation",
    "since": "2026-12-07T00:33:53Z",
    "updated": "2026-12-25T16:39:04Z",
    "detail": "8 of 9 units landed; #72 in progress.",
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
      "configuration.built"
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
    "next": null,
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
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "#64 landed"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "#65 started"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "#65 landed"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "#66 started"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "#66 complete: the review approved"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "#66 landed"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "#67 started"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "#67 complete: the review approved"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "#67 landed"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "#68 started"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "#68 landed"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "#69 started"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "#69 landed"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "#71 started"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "#71 landed"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "#70 started"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "#70 complete: the review approved"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "#70 landed"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "#72 started"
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
        "dates": {
          "created": "2026-12-06",
          "landed": "2026-12-13"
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
        "dump": {
          "merge": "d08368e",
          "dumps": 6,
          "changed": true,
          "lines": [
            6,
            25
          ],
          "classes": [
            2,
            6
          ],
          "members": [
            0,
            7
          ],
          "added": {
            "classes": 4,
            "members": 7
          },
          "removed": {
            "classes": 0,
            "members": 0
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
              "shade": 0,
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
            },
            {
              "step": "document",
              "label": "Document · visit 2",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-13T08:24:21Z",
              "to": "2026-12-13T09:22:52Z",
              "ms": 3511000
            },
            {
              "step": "landing",
              "label": "Landing",
              "family": "landing",
              "shade": 50,
              "from": "2026-12-13T09:22:52Z",
              "to": "2026-12-13T09:23:34Z",
              "ms": 42000
            },
            {
              "step": "merge",
              "label": "Merge",
              "family": "landing",
              "shade": 100,
              "from": "2026-12-13T09:23:34Z",
              "to": "2026-12-13T09:31:45Z",
              "ms": 491000
            }
          ],
          "activeMs": 493305000,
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
          "merged": "2026-12-13T09:31:45Z"
        },
        "landing": {
          "pr": 73,
          "merge": "d08368e1ea900371c2d33e8df98bc4c5a1ee988e"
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
        "state": "landed",
        "summary": "Landed through PR #73 as d08368e. `bottools-core` holds, at Stable Core, the failure base and the parse failure, the `Result` helpers and `suspendCatching`, and the inheritance marker; `foldFailure` throws a captured cancellation wrapped in an `IllegalStateException`. The shared detekt configuration holds the two source guards and loosens `InjectDispatcher` for test sources and `MaxLineLength` for comment lines."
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
          "landed": "2026-12-22"
        },
        "board": "65-test-fixtures-packaging/dashboard.html",
        "folder": "65-test-fixtures-packaging/",
        "tests": {
          "updated": "2026-12-22T03:00:08Z",
          "added": [
            {
              "class": "TestFixturesScanComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/TestFixturesScanComponentTest.kt",
              "tests": 11,
              "stage": "s1",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "VerifyNoPublishedTestFixturesComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/VerifyNoPublishedTestFixturesComponentTest.kt",
              "tests": 15,
              "stage": "s1",
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "TestFixturesScanDeterministicTest",
              "module": "build-logic",
              "testSet": "deterministic",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/buildlogic/TestFixturesScanDeterministicTest.kt",
              "tests": 13,
              "stage": "s1",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "TestFixturesSkipIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/TestFixturesSkipIntegrationTest.kt",
              "tests": 7,
              "stage": "s4",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "VerifyNoPublishedTestFixturesIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/VerifyNoPublishedTestFixturesIntegrationTest.kt",
              "tests": 6,
              "stage": "s4",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "DetektTestFixturesExemptionsIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektTestFixturesExemptionsIntegrationTest.kt",
              "tests": 5,
              "stage": "s7",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "SampleProjectComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/SampleProjectComponentTest.kt",
              "tests": 4,
              "rows": [
                "sample-project-proofs"
              ],
              "stage": "Quality Review 3 fixes"
            }
          ],
          "amended": [
            {
              "class": "BuildLogicPluginsGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/BuildLogicPluginsGatingTest.kt",
              "tests": 5,
              "stage": "s2",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "PublishToMavenLocalEndToEndTest",
              "module": "build-logic",
              "testSet": "e2e",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/PublishToMavenLocalEndToEndTest.kt",
              "tests": 5,
              "stage": "s4",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "ConfigurationCacheReuseNonFunctionalTest",
              "module": "build-logic",
              "testSet": "nonfunctional",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/ConfigurationCacheReuseNonFunctionalTest.kt",
              "tests": 6,
              "stage": "s4",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "RootScriptsAgreementGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt",
              "tests": 17,
              "stage": "s6",
              "result": {
                "state": "passed",
                "passed": 17,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "DetektLoosenedRulesIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektLoosenedRulesIntegrationTest.kt",
              "tests": 8,
              "stage": "s7",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "DetektForbiddenMethodCallIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenMethodCallIntegrationTest.kt",
              "tests": 7,
              "stage": "s7",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "DetektForbiddenImportIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenImportIntegrationTest.kt",
              "tests": 7,
              "stage": "s7",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "DetektSuspendFunSwallowedCancellationIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt",
              "tests": 12,
              "stage": "s7",
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            }
          ],
          "relevant": [
            {
              "class": "WorkflowsAgreementGatingTest",
              "module": "build-logic",
              "tests": 7,
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "DokkaConventionIntegrationTest",
              "module": "build-logic",
              "tests": 8,
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "JavaFloorCheckIntegrationTest",
              "module": "build-logic",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "LoggingBackendCheckIntegrationTest",
              "module": "build-logic",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "ReleasableMetadataIntegrationTest",
              "module": "build-logic",
              "tests": 7,
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "KotlinLibraryConventionIntegrationTest",
              "module": "build-logic",
              "tests": 9,
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            },
            {
              "class": "StrictPinConsumerEndToEndTest",
              "module": "build-logic",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-22T02:51:22Z"
              }
            }
          ],
          "other": {
            "byModule": {
              "bottools-core": {
                "gating": 4,
                "component": 9,
                "integration": 1,
                "deterministic": 2,
                "nonfunctional": 1
              },
              "bottools-data-sqlite": {
                "integration": 1
              },
              "bottools-stats": {
                "integration": 1
              }
            }
          },
          "rowNames": {
            "sample-project-proofs": "The proofs on sample projects"
          }
        },
        "run": {
          "visits": [
            {
              "step": "interview",
              "label": "Interview · visit 1",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-21T22:10:35Z",
              "to": "2026-12-21T22:32:58Z",
              "ms": 1343000
            },
            {
              "step": "interview",
              "label": "Interview · visit 2",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-21T23:36:23Z",
              "to": "2026-12-21T23:40:50Z",
              "ms": 267000
            },
            {
              "step": "research",
              "label": "Research",
              "family": "planning",
              "shade": 67,
              "from": "2026-12-21T23:40:50Z",
              "to": "2026-12-21T23:40:50Z",
              "ms": 0
            },
            {
              "step": "plan",
              "label": "Plan",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-21T23:40:50Z",
              "to": "2026-12-22T00:31:49Z",
              "ms": 3059000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-22T00:31:49Z",
              "to": "2026-12-22T00:33:23Z",
              "ms": 94000
            },
            {
              "step": "implementation",
              "label": "Implementation",
              "family": "build",
              "shade": 100,
              "from": "2026-12-22T00:33:23Z",
              "to": "2026-12-22T01:49:41Z",
              "ms": 4578000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-22T01:49:41Z",
              "to": "2026-12-22T01:49:41Z",
              "ms": 0
            },
            {
              "step": "remediation",
              "label": "Correction",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-22T01:49:41Z",
              "to": "2026-12-22T01:54:25Z",
              "ms": 284000
            },
            {
              "step": "qa",
              "label": "Quality Review 2",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-22T01:54:25Z",
              "to": "2026-12-22T02:15:04Z",
              "ms": 1239000
            },
            {
              "step": "remediation",
              "label": "Resolution of Quality Review 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-22T02:15:04Z",
              "to": "2026-12-22T02:32:42Z",
              "ms": 1058000
            },
            {
              "step": "qa",
              "label": "Quality Review 3",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-22T02:33:20Z",
              "to": "2026-12-22T02:51:22Z",
              "ms": 1082000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 3",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-22T02:54:29Z",
              "to": "2026-12-22T03:00:08Z",
              "ms": 339000
            },
            {
              "step": "document",
              "label": "Document",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-22T03:00:08Z",
              "to": "2026-12-22T04:23:35Z",
              "ms": 5007000
            },
            {
              "step": "landing",
              "label": "Landing",
              "family": "landing",
              "shade": 50,
              "from": "2026-12-22T14:38:42Z",
              "to": "2026-12-22T14:39:33Z",
              "ms": 51000
            },
            {
              "step": "merge",
              "label": "Merge",
              "family": "landing",
              "shade": 100,
              "from": "2026-12-22T14:39:33Z",
              "to": "2026-12-22T14:50:36Z",
              "ms": 663000
            }
          ],
          "activeMs": 19064000,
          "untimed": 1,
          "rows": 7,
          "asBuilt": {
            "as-planned": 5,
            "amended": 2
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "at": "2026-12-22T01:49:41Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "route": "remediation"
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "at": "2026-12-22T02:15:04Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "route": "re-plan-then-remediation"
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "at": "2026-12-22T02:51:22Z",
              "findings": {
                "test": 6,
                "code": 0
              },
              "route": "on-the-spot"
            }
          ],
          "sized": "2026-12-21T22:10:35Z",
          "merged": "2026-12-22T14:50:36Z"
        },
        "dump": {
          "merge": "d2ad610",
          "dumps": 6,
          "changed": false,
          "lines": [
            25,
            25
          ],
          "classes": [
            6,
            6
          ],
          "members": [
            7,
            7
          ],
          "added": {
            "classes": 0,
            "members": 0
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "landing": {
          "pr": 75,
          "merge": "d2ad6104362d5219aa2f84bb39476ecb723f4aa1"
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
        "state": "landed",
        "summary": "Landed through PR #75 as d2ad610. `bottools.published-library` skips the three test-fixtures variants of any module that applies `java-test-fixtures`, and `verifyNoPublishedTestFixtures` fails `check` and every publication of the six published modules on a test-fixtures variant or capability in a generated `.module` file. The shared detekt configuration leaves `src/testFixtures` alone in `InjectDispatcher` and nine rules that test code trips, and holds it to both source guards and `SuspendFunSwallowedCancellation`. No module applies the plugin yet, and nothing is published."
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
          "landed": "2026-12-22"
        },
        "board": "66-ids-and-names/dashboard.html",
        "folder": "66-ids-and-names/",
        "tests": {
          "updated": "2026-12-22T17:01:07Z",
          "added": [
            {
              "class": "NameSyntaxDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NameSyntaxDeterministicTest.kt",
              "tests": 12,
              "stage": "s1",
              "rows": [
                "grammar",
                "grammar-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-22T17:01:07Z"
              }
            },
            {
              "class": "IdsTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/IdsTest.kt",
              "tests": 6,
              "stage": "s2",
              "rows": [
                "ids"
              ],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-22T17:01:07Z"
              }
            },
            {
              "class": "IdsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/IdsDeterministicTest.kt",
              "tests": 3,
              "stage": "s2",
              "rows": [
                "ids"
              ],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-22T17:01:07Z"
              }
            },
            {
              "class": "IdsGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/IdsGatingTest.kt",
              "tests": 1,
              "stage": "s2",
              "rows": [
                "ids"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-22T17:01:07Z"
              }
            },
            {
              "class": "IdsJdaIntegrationTest",
              "module": "bottools-core",
              "testSet": "integration",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/id/IdsJdaIntegrationTest.kt",
              "tests": 1,
              "stage": "s2",
              "rows": [
                "ids"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-22T17:01:07Z"
              }
            },
            {
              "class": "NameConstructorTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstructorTest.kt",
              "tests": 5,
              "stage": "s3",
              "rows": [
                "names",
                "parse"
              ],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-22T17:01:07Z"
              }
            },
            {
              "class": "NameParseTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameParseTest.kt",
              "tests": 7,
              "stage": "s3",
              "rows": [
                "parse",
                "grammar-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-22T17:01:07Z"
              }
            },
            {
              "class": "NameComparisonTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameComparisonTest.kt",
              "tests": 5,
              "stage": "s3",
              "rows": [
                "names"
              ],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-22T17:01:07Z"
              }
            },
            {
              "class": "NameConstantTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstantTest.kt",
              "tests": 1,
              "stage": "s3",
              "rows": [
                "names"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-22T17:01:07Z"
              }
            },
            {
              "class": "NamesDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NamesDeterministicTest.kt",
              "tests": 3,
              "stage": "s3",
              "rows": [
                "grammar-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-22T17:01:07Z"
              }
            },
            {
              "class": "NamesGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/NamesGatingTest.kt",
              "tests": 1,
              "stage": "s3",
              "rows": [
                "names",
                "parse"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-22T17:01:07Z"
              }
            },
            {
              "class": "NamesNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/id/NamesNonFunctionalTest.kt",
              "tests": 4,
              "stage": "s4",
              "rows": [
                "grammar-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-22T17:01:07Z"
              }
            }
          ],
          "amended": [],
          "relevant": [],
          "other": {
            "byModule": {
              "bottools-data-sqlite": {
                "integration": 1
              },
              "bottools-stats": {
                "integration": 1
              },
              "build-logic": {
                "gating": 3,
                "component": 15,
                "integration": 17,
                "deterministic": 5,
                "e2e": 4,
                "nonfunctional": 2
              }
            }
          },
          "rowNames": {
            "ids": "The five ids",
            "names": "The six stored names",
            "grammar": "The one grammar for names",
            "parse": "Two ways in: the constructor and `parse`",
            "grammar-tests": "The grammar's tests"
          }
        },
        "run": {
          "visits": [
            {
              "step": "interview",
              "label": "Interview · visit 1",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-22T15:20:20Z",
              "to": "2026-12-22T15:33:09Z",
              "ms": 769000
            },
            {
              "step": "interview",
              "label": "Interview · visit 2",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-22T16:12:01Z",
              "to": "2026-12-22T16:14:53Z",
              "ms": 172000
            },
            {
              "step": "research",
              "label": "Research",
              "family": "planning",
              "shade": 67,
              "from": "2026-12-22T16:14:53Z",
              "to": "2026-12-22T16:14:53Z",
              "ms": 0
            },
            {
              "step": "plan",
              "label": "Plan",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-22T16:14:53Z",
              "to": "2026-12-22T16:45:23Z",
              "ms": 1830000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-22T16:45:23Z",
              "to": "2026-12-22T16:46:22Z",
              "ms": 59000
            },
            {
              "step": "implementation",
              "label": "Implementation",
              "family": "build",
              "shade": 100,
              "from": "2026-12-22T16:46:22Z",
              "to": "2026-12-22T16:57:47Z",
              "ms": 685000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 50,
              "from": "2026-12-22T16:57:47Z",
              "to": "2026-12-22T17:01:07Z",
              "ms": 200000
            },
            {
              "step": "document",
              "label": "Document",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-22T17:01:07Z",
              "to": "2026-12-22T18:00:15Z",
              "ms": 3548000
            },
            {
              "step": "landing",
              "label": "Landing",
              "family": "landing",
              "shade": 50,
              "from": "2026-12-22T18:00:15Z",
              "to": "2026-12-22T18:01:05Z",
              "ms": 50000
            },
            {
              "step": "merge",
              "label": "Merge",
              "family": "landing",
              "shade": 100,
              "from": "2026-12-22T18:01:05Z",
              "to": "2026-12-22T18:13:30Z",
              "ms": 745000
            }
          ],
          "activeMs": 8058000,
          "untimed": 1,
          "rows": 10,
          "asBuilt": {
            "as-planned": 10
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "approved",
              "at": "2026-12-22T17:01:07Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "route": null
            }
          ],
          "sized": "2026-12-22T15:20:20Z",
          "merged": "2026-12-22T18:13:30Z"
        },
        "dump": {
          "merge": "3a97b4a",
          "dumps": 6,
          "changed": true,
          "lines": [
            25,
            227
          ],
          "classes": [
            6,
            23
          ],
          "members": [
            7,
            158
          ],
          "added": {
            "classes": 17,
            "members": 151
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "landing": {
          "pr": 77,
          "merge": "3a97b4a2a8de988f454c49c4bd7a98a143038309"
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
              "hash": "1dfcfd9ccc96"
            }
          },
          {
            "text": "`SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId` and `SettingKey` are value classes over validated text.",
            "ref": "architecture.md#73-ids-and-names",
            "excerpt": {
              "ref": "architecture.md#73-ids-and-names",
              "heading": "7.3 Ids and names",
              "paragraph": "Owns. The five ids, the six stored names, and the one grammar for names.",
              "hash": "1dfcfd9ccc96"
            }
          },
          {
            "text": "One grammar of dotted lowercase segments, at most 64 characters long, serves every name.",
            "ref": "architecture.md#73-ids-and-names",
            "excerpt": {
              "ref": "architecture.md#73-ids-and-names",
              "heading": "7.3 Ids and names",
              "paragraph": "Owns. The five ids, the six stored names, and the one grammar for names.",
              "hash": "1dfcfd9ccc96"
            }
          },
          {
            "text": "Stored or typed data becomes a name only through `parse`, which fails with `ValueFormatException`.",
            "ref": "architecture.md#73-ids-and-names",
            "excerpt": {
              "ref": "architecture.md#73-ids-and-names",
              "heading": "7.3 Ids and names",
              "paragraph": "Owns. The five ids, the six stored names, and the one grammar for names.",
              "hash": "1dfcfd9ccc96"
            }
          },
          {
            "text": "A name's constants live in the module that owns the name, never in core.",
            "ref": "architecture.md#73-ids-and-names",
            "excerpt": {
              "ref": "architecture.md#73-ids-and-names",
              "heading": "7.3 Ids and names",
              "paragraph": "Owns. The five ids, the six stored names, and the one grammar for names.",
              "hash": "1dfcfd9ccc96"
            }
          },
          {
            "text": "The grammar can loosen in a later release and never tighten.",
            "ref": "architecture.md#73-ids-and-names",
            "excerpt": {
              "ref": "architecture.md#73-ids-and-names",
              "heading": "7.3 Ids and names",
              "paragraph": "Owns. The five ids, the six stored names, and the one grammar for names.",
              "hash": "1dfcfd9ccc96"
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
        "state": "landed",
        "summary": "Landed through PR #77 as 3a97b4a. `bottools-core` holds, at Stable Core, the five snowflake ids, whose constructors refuse `0` and which print unsigned, and the six validated names, each with a throwing constructor for literals and a `parse` for data. One internal validator checks the names' grammar, ready for `EventName` and `DataSetName`. The ABI dump gains eleven classes and six companions and loses nothing."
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
          "landed": "2026-12-22"
        },
        "board": "67-text-codecs/dashboard.html",
        "folder": "67-text-codecs/",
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
          },
          "rowNames": {
            "text-parser": "`TextParser`, the parse-only seam",
            "text-codec": "`TextCodec`, the stored form and the typed form",
            "scalar-codecs": "The text, number, boolean and enum codecs",
            "id-codecs": "The id codecs",
            "duration-codec": "The duration codec",
            "list-codec": "The list codec",
            "round-trip-tests": "The round-trip tests",
            "cross-module-parser": "A lambda parser across modules"
          }
        },
        "run": {
          "visits": [
            {
              "step": "plan",
              "label": "Plan · visit 1",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-22T18:41:21Z",
              "to": "2026-12-22T19:08:56Z",
              "ms": 1655000
            },
            {
              "step": "plan",
              "label": "Plan · visit 2",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-22T19:16:44Z",
              "to": "2026-12-22T19:54:49Z",
              "ms": 2285000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-22T19:54:49Z",
              "to": "2026-12-22T19:55:46Z",
              "ms": 57000
            },
            {
              "step": "implementation",
              "label": "Implementation",
              "family": "build",
              "shade": 100,
              "from": "2026-12-22T19:55:46Z",
              "to": "2026-12-22T20:22:28Z",
              "ms": 1602000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-22T20:22:28Z",
              "to": "2026-12-22T20:29:18Z",
              "ms": 410000
            },
            {
              "step": "remediation",
              "label": "Correction",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-22T20:29:18Z",
              "to": "2026-12-22T20:32:10Z",
              "ms": 172000
            },
            {
              "step": "qa",
              "label": "Quality Review 2",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-22T20:32:10Z",
              "to": "2026-12-22T20:37:38Z",
              "ms": 328000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-22T20:37:38Z",
              "to": "2026-12-22T20:41:02Z",
              "ms": 204000
            },
            {
              "step": "qa",
              "label": "Quality Review 3",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-22T20:41:02Z",
              "to": "2026-12-22T20:45:41Z",
              "ms": 279000
            },
            {
              "step": "document",
              "label": "Document",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-22T20:45:41Z",
              "to": "2026-12-22T21:57:44Z",
              "ms": 4323000
            },
            {
              "step": "landing",
              "label": "Landing",
              "family": "landing",
              "shade": 50,
              "from": "2026-12-22T21:57:44Z",
              "to": "2026-12-22T21:58:16Z",
              "ms": 32000
            },
            {
              "step": "merge",
              "label": "Merge",
              "family": "landing",
              "shade": 100,
              "from": "2026-12-22T21:58:16Z",
              "to": "2026-12-22T22:07:41Z",
              "ms": 565000
            }
          ],
          "activeMs": 11912000,
          "untimed": 2,
          "rows": 11,
          "asBuilt": {
            "as-planned": 9,
            "amended": 2
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "at": "2026-12-22T20:29:18Z",
              "findings": {
                "test": 5,
                "code": 2
              },
              "route": "remediation"
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "at": "2026-12-22T20:37:38Z",
              "findings": {
                "test": 6,
                "code": 0
              },
              "route": "remediation"
            },
            {
              "pass": 3,
              "verdict": "approved",
              "at": "2026-12-22T20:45:41Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "route": null
            }
          ],
          "sized": "2026-12-22T18:41:21Z",
          "merged": "2026-12-22T22:07:41Z"
        },
        "dump": {
          "merge": "a782ccc",
          "dumps": 6,
          "changed": true,
          "lines": [
            227,
            261
          ],
          "classes": [
            23,
            27
          ],
          "members": [
            158,
            180
          ],
          "added": {
            "classes": 4,
            "members": 22
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "landing": {
          "pr": 78,
          "merge": "a782cccedd6f705478107669cdbcb36bf5babee9"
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
              "hash": "806254968cb6"
            }
          },
          {
            "text": "`TextCodec` adds a canonical stored form that never changes for an existing value.",
            "ref": "architecture.md#74-text-parsing-and-codecs",
            "excerpt": {
              "ref": "architecture.md#74-text-parsing-and-codecs",
              "heading": "7.4 Text parsing and codecs",
              "paragraph": "Owns. The one vocabulary that turns text into typed values, for configuration keys and for settings alike.",
              "hash": "806254968cb6"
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
              "hash": "806254968cb6"
            }
          },
          {
            "text": "A configuration key and a setting of one type read the same spellings.",
            "ref": "architecture.md#74-text-parsing-and-codecs",
            "excerpt": {
              "ref": "architecture.md#74-text-parsing-and-codecs",
              "heading": "7.4 Text parsing and codecs",
              "paragraph": "Owns. The one vocabulary that turns text into typed values, for configuration keys and for settings alike.",
              "hash": "806254968cb6"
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
        "state": "landed",
        "summary": "Landed through PR #78 as a782ccc. `bottools-core` holds `TextParser` and `TextCodec`, Supported Extensions open for a consumer to implement, and `TextCodecs`, at Stable Core, with a codec for booleans, bounded text, whole numbers, the five ids, durations, enums and lists. A supplied codec's `encode` and `format` refuse a value it cannot hold, and no failure holds the text read. The ABI dump gains four classes and loses none, and nothing is published."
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
          "landed": "2026-12-23"
        },
        "board": "68-logging-events/dashboard.html",
        "folder": "68-logging-events/",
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
          },
          "rowNames": {
            "event-name": "`EventName`, the type of an event's name",
            "event-catalogue": "`EventCatalogue`, a module's list of events",
            "event-log": "`EventLog`, the emitter",
            "event-fields": "`EventFields`, the typed fields of an event",
            "event-name-key": "`event.name`, the key an event's name travels under",
            "logging-libraries": "kotlin-logging and slf4j-api on `bottools-core`",
            "event-capture": "Capturing events in tests",
            "emitted-record-tests": "The emitted record, checked by running it",
            "abi-dump-and-version": "The ABI dump and the version"
          }
        },
        "run": {
          "visits": [
            {
              "step": "plan",
              "label": "Plan · visit 1",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-23T13:10:14Z",
              "to": "2026-12-23T13:37:43Z",
              "ms": 1649000
            },
            {
              "step": "plan",
              "label": "Plan · visit 2",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-23T16:49:39Z",
              "to": "2026-12-23T16:51:30Z",
              "ms": 111000
            },
            {
              "step": "research",
              "label": "Research · visit 1",
              "family": "planning",
              "shade": 50,
              "from": "2026-12-23T16:51:30Z",
              "to": "2026-12-23T17:24:32Z",
              "ms": 1982000
            },
            {
              "step": "research",
              "label": "Research · visit 2",
              "family": "planning",
              "shade": 50,
              "from": "2026-12-23T17:28:27Z",
              "to": "2026-12-23T17:29:33Z",
              "ms": 66000
            },
            {
              "step": "plan",
              "label": "Plan · visit 3",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-23T17:29:33Z",
              "to": "2026-12-23T18:12:34Z",
              "ms": 2581000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-23T18:12:34Z",
              "to": "2026-12-23T18:14:02Z",
              "ms": 88000
            },
            {
              "step": "implementation",
              "label": "Implementation",
              "family": "build",
              "shade": 100,
              "from": "2026-12-23T18:14:02Z",
              "to": "2026-12-23T18:31:18Z",
              "ms": 1036000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-23T18:31:18Z",
              "to": "2026-12-23T18:38:40Z",
              "ms": 442000
            },
            {
              "step": "remediation",
              "label": "Correction",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-23T18:38:40Z",
              "to": "2026-12-23T18:40:34Z",
              "ms": 114000
            },
            {
              "step": "qa",
              "label": "Quality Review 2",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-23T18:40:34Z",
              "to": "2026-12-23T18:47:29Z",
              "ms": 415000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-23T18:47:29Z",
              "to": "2026-12-23T18:48:54Z",
              "ms": 85000
            },
            {
              "step": "qa",
              "label": "Quality Review 3",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-23T18:48:54Z",
              "to": "2026-12-23T18:55:41Z",
              "ms": 407000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 3",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-23T19:45:16Z",
              "to": "2026-12-23T19:56:09Z",
              "ms": 653000
            },
            {
              "step": "document",
              "label": "Document · visit 1",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-23T19:56:09Z",
              "to": "2026-12-23T20:12:30Z",
              "ms": 981000
            },
            {
              "step": "document",
              "label": "Document · visit 2",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-23T20:27:12Z",
              "to": "2026-12-23T21:09:59Z",
              "ms": 2567000
            },
            {
              "step": "landing",
              "label": "Landing",
              "family": "landing",
              "shade": 50,
              "from": "2026-12-23T21:09:59Z",
              "to": "2026-12-23T21:10:43Z",
              "ms": 44000
            },
            {
              "step": "merge",
              "label": "Merge",
              "family": "landing",
              "shade": 100,
              "from": "2026-12-23T21:10:43Z",
              "to": "2026-12-23T21:20:10Z",
              "ms": 567000
            }
          ],
          "activeMs": 13788000,
          "untimed": 1,
          "rows": 12,
          "asBuilt": {
            "as-planned": 12
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "at": "2026-12-23T18:38:40Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "route": "remediation"
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "at": "2026-12-23T18:47:29Z",
              "findings": {
                "test": 3,
                "code": 0
              },
              "route": "remediation"
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "at": "2026-12-23T18:55:41Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "route": "on-the-spot"
            }
          ],
          "sized": "2026-12-23T13:10:14Z",
          "merged": "2026-12-23T21:20:10Z"
        },
        "dump": {
          "merge": "685a367",
          "dumps": 6,
          "changed": false,
          "lines": [
            261,
            261
          ],
          "classes": [
            27,
            27
          ],
          "members": [
            180,
            180
          ],
          "added": {
            "classes": 0,
            "members": 0
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "landing": {
          "pr": 80,
          "merge": "685a367e103163bb9b69908a9f488fcdf9249663"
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
              "hash": "275e0e9b04a5"
            }
          },
          {
            "text": "A catalogue rejects a duplicate name or one outside the names' grammar.",
            "ref": "architecture.md#710-logging-events",
            "excerpt": {
              "ref": "architecture.md#710-logging-events",
              "heading": "7.10 Logging events",
              "paragraph": "Owns. The type of an event name, the catalogue that lists a module's names, core's catalogue, and the emitter.",
              "hash": "275e0e9b04a5"
            }
          },
          {
            "text": "`EventLog` emits events through kotlin-logging with no kotlin-logging or slf4j type in any signature.",
            "ref": "architecture.md#710-logging-events",
            "excerpt": {
              "ref": "architecture.md#710-logging-events",
              "heading": "7.10 Logging events",
              "paragraph": "Owns. The type of an event name, the catalogue that lists a module's names, core's catalogue, and the emitter.",
              "hash": "275e0e9b04a5"
            }
          },
          {
            "text": "An event's name travels as its first key-value, under the key `event.name`.",
            "ref": "architecture.md#710-logging-events",
            "excerpt": {
              "ref": "architecture.md#710-logging-events",
              "heading": "7.10 Logging events",
              "paragraph": "Owns. The type of an event name, the catalogue that lists a module's names, core's catalogue, and the emitter.",
              "hash": "275e0e9b04a5"
            }
          },
          {
            "text": "`EventFields` takes typed values only, with no field for a `Secret` or for `Any`.",
            "ref": "architecture.md#710-logging-events",
            "excerpt": {
              "ref": "architecture.md#710-logging-events",
              "heading": "7.10 Logging events",
              "paragraph": "Owns. The type of an event name, the catalogue that lists a module's names, core's catalogue, and the emitter.",
              "hash": "275e0e9b04a5"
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
        "state": "landed",
        "summary": "Landed through PR #80 as 685a367. `bottools-core` holds the package `logging`, all of it Experimental: `EventName`, `EventCatalogue`, the emitter `EventLog` and its typed `EventFields`, with kotlin-logging and slf4j-api on its runtime classpath only. No `Exception` reaches the caller of a logging call. The ABI dump does not change, the library logs no event of its own yet, and nothing is published."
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
          "landed": "2026-12-24"
        },
        "board": "69-storage-keyed-stores/dashboard.html",
        "folder": "69-storage-keyed-stores/",
        "tests": {
          "base": "55020365bdad2e8a5e9ea4c438e9bd0a17ab7f98",
          "updated": "2026-12-24T02:58:55Z",
          "added": [
            {
              "class": "StorageExceptionTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StorageExceptionTest.kt",
              "tests": 4,
              "rows": [
                "storage-exception"
              ],
              "stage": "s1",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "DataSetNameTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/DataSetNameTest.kt",
              "tests": 3,
              "rows": [
                "data-set-name"
              ],
              "stage": "s1",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "StorageNamesDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StorageNamesDeterministicTest.kt",
              "tests": 5,
              "rows": [
                "data-set-name",
                "storage-exception"
              ],
              "stage": "s1",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "StoredValuesTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoredValuesTest.kt",
              "tests": 7,
              "rows": [
                "account-link-store",
                "guild-setting-store",
                "job-state-store",
                "plugin-kv-store"
              ],
              "stage": "s2",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "StoredTextDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StoredTextDeterministicTest.kt",
              "tests": 2,
              "rows": [
                "plugin-kv-store"
              ],
              "stage": "s2",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "InMemoryAccountLinkStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryAccountLinkStoreTest.kt",
              "tests": 15,
              "rows": [
                "account-link-store",
                "in-memory-storage",
                "contract-suite"
              ],
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "InMemoryGuildSettingStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryGuildSettingStoreTest.kt",
              "tests": 11,
              "rows": [
                "guild-setting-store",
                "in-memory-storage",
                "contract-suite"
              ],
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "InMemoryJobStateStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryJobStateStoreTest.kt",
              "tests": 14,
              "rows": [
                "job-state-store",
                "in-memory-storage",
                "contract-suite"
              ],
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "InMemoryPluginKvStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryPluginKvStoreTest.kt",
              "tests": 25,
              "rows": [
                "plugin-kv-store",
                "paging-contract",
                "in-memory-storage",
                "contract-suite"
              ],
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 25,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-24T02:58:55Z"
              }
            },
            {
              "class": "SuspendingAccountLinkStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingAccountLinkStoreTest.kt",
              "tests": 15,
              "rows": [
                "account-link-store",
                "contract-suite"
              ],
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "SuspendingGuildSettingStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingGuildSettingStoreTest.kt",
              "tests": 11,
              "rows": [
                "guild-setting-store",
                "contract-suite"
              ],
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "SuspendingJobStateStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingJobStateStoreTest.kt",
              "tests": 14,
              "rows": [
                "job-state-store",
                "contract-suite"
              ],
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "SuspendingPluginKvStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingPluginKvStoreTest.kt",
              "tests": 25,
              "rows": [
                "plugin-kv-store",
                "paging-contract",
                "contract-suite"
              ],
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 25,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-24T02:58:55Z"
              }
            },
            {
              "class": "StoragePortsGateTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePortsGateTest.kt",
              "tests": 2,
              "rows": [
                "implementation-gate"
              ],
              "stage": "s4",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "InMemoryStorageGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt",
              "tests": 21,
              "rows": [
                "in-memory-storage",
                "account-link-store",
                "guild-setting-store",
                "plugin-kv-store",
                "job-state-store",
                "paging-contract",
                "data-set-name",
                "storage-exception"
              ],
              "stage": "s4",
              "result": {
                "state": "passed",
                "passed": 21,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-24T02:58:55Z"
              }
            },
            {
              "class": "InMemoryStorageNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt",
              "tests": 2,
              "rows": [
                "in-memory-storage",
                "paging-contract"
              ],
              "stage": "s4",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "StoredValuesNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/StoredValuesNonFunctionalTest.kt",
              "tests": 2,
              "rows": [
                "storage-exception",
                "plugin-kv-store"
              ],
              "stage": "s4",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "PageLimitDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/PageLimitDeterministicTest.kt",
              "tests": 1,
              "rows": [
                "paging-contract"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "RecordedTimeDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/RecordedTimeDeterministicTest.kt",
              "tests": 2,
              "rows": [
                "job-state-store"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            }
          ],
          "amended": [
            {
              "class": "ExperimentalBotToolsApiTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalBotToolsApiTest.kt",
              "rows": [
                "implementation-gate"
              ],
              "stage": "s4",
              "tests": 7,
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "ExperimentalForInheritanceBotToolsApiTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalForInheritanceBotToolsApiTest.kt",
              "rows": [
                "implementation-gate"
              ],
              "stage": "s4",
              "tests": 8,
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "SupportedExtensionTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/SupportedExtensionTest.kt",
              "rows": [
                "implementation-gate"
              ],
              "stage": "s4",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecTest.kt",
              "rows": [
                "implementation-gate"
              ],
              "stage": "s4",
              "tests": 8,
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextParserTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextParserTest.kt",
              "rows": [
                "implementation-gate"
              ],
              "stage": "s4",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            }
          ],
          "relevant": [
            {
              "class": "TextCodecsGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/text/TextCodecsGatingTest.kt",
              "tests": 6,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "EventLogGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/logging/EventLogGatingTest.kt",
              "tests": 4,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "ResultsGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/result/ResultsGatingTest.kt",
              "tests": 1,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "BotToolsExceptionGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/BotToolsExceptionGatingTest.kt",
              "tests": 1,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "NamesGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/NamesGatingTest.kt",
              "tests": 1,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "ExperimentalForInheritanceBotToolsApiGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/annotation/ExperimentalForInheritanceBotToolsApiGatingTest.kt",
              "tests": 1,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "ValueFormatExceptionGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/ValueFormatExceptionGatingTest.kt",
              "tests": 1,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "IdsGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/IdsGatingTest.kt",
              "tests": 1,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "EventLogTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventLogTest.kt",
              "tests": 15,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "FoldFailureTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FoldFailureTest.kt",
              "tests": 8,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "SuspendCatchingTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/SuspendCatchingTest.kt",
              "tests": 13,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "NameParseTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameParseTest.kt",
              "tests": 7,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "BotToolsExceptionTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/BotToolsExceptionTest.kt",
              "tests": 9,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "IdsTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/IdsTest.kt",
              "tests": 6,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "NameComparisonTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameComparisonTest.kt",
              "tests": 5,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsFailureTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsFailureTest.kt",
              "tests": 2,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "EventFieldsTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventFieldsTest.kt",
              "tests": 6,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "NameConstructorTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstructorTest.kt",
              "tests": 5,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsListTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsListTest.kt",
              "tests": 10,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "ValueFormatExceptionTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/ValueFormatExceptionTest.kt",
              "tests": 11,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsEnumerationTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsEnumerationTest.kt",
              "tests": 11,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "LoggingSurfaceTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/LoggingSurfaceTest.kt",
              "tests": 4,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "RecoverFailureTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/RecoverFailureTest.kt",
              "tests": 9,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsBooleanTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsBooleanTest.kt",
              "tests": 6,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsDurationTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsDurationTest.kt",
              "tests": 6,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsIdsTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsIdsTest.kt",
              "tests": 8,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "EventCatalogueTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventCatalogueTest.kt",
              "tests": 4,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "FlatMapTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FlatMapTest.kt",
              "tests": 6,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "NameConstantTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstantTest.kt",
              "tests": 1,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsRoundTripTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsRoundTripTest.kt",
              "tests": 1,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsSurfaceTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsSurfaceTest.kt",
              "tests": 4,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsTextTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsTextTest.kt",
              "tests": 6,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsWholeNumberTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsWholeNumberTest.kt",
              "tests": 5,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "EventLogOutputIntegrationTest",
              "module": "bottools-core",
              "testSet": "integration",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/logging/EventLogOutputIntegrationTest.kt",
              "tests": 4,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsJdaIntegrationTest",
              "module": "bottools-core",
              "testSet": "integration",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/text/TextCodecsJdaIntegrationTest.kt",
              "tests": 6,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "JdaKtxLinkageTest",
              "module": "bottools-core",
              "testSet": "integration",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/JdaKtxLinkageTest.kt",
              "tests": 4,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "IdsJdaIntegrationTest",
              "module": "bottools-core",
              "testSet": "integration",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/id/IdsJdaIntegrationTest.kt",
              "tests": 1,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "LogTextDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/logging/LogTextDeterministicTest.kt",
              "tests": 5,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "NameSyntaxDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NameSyntaxDeterministicTest.kt",
              "tests": 12,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "EventFieldKeysDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/logging/EventFieldKeysDeterministicTest.kt",
              "tests": 3,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "ResultsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/result/ResultsDeterministicTest.kt",
              "tests": 3,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "CodecSupportDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/CodecSupportDeterministicTest.kt",
              "tests": 5,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsListDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsListDeterministicTest.kt",
              "tests": 6,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "ValueFormatExceptionDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/failure/ValueFormatExceptionDeterministicTest.kt",
              "tests": 1,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "IdsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/IdsDeterministicTest.kt",
              "tests": 3,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "NamesDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NamesDeterministicTest.kt",
              "tests": 3,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsEnumerationDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsEnumerationDeterministicTest.kt",
              "tests": 3,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsIdsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsIdsDeterministicTest.kt",
              "tests": 6,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsTextDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsTextDeterministicTest.kt",
              "tests": 3,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsWholeNumberDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsWholeNumberDeterministicTest.kt",
              "tests": 4,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsBooleanDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsBooleanDeterministicTest.kt",
              "tests": 3,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsDurationDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsDurationDeterministicTest.kt",
              "tests": 4,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsPhrasesDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsPhrasesDeterministicTest.kt",
              "tests": 1,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "EventLogNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/logging/EventLogNonFunctionalTest.kt",
              "tests": 4,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "TextCodecsNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/text/TextCodecsNonFunctionalTest.kt",
              "tests": 4,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "NamesNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/id/NamesNonFunctionalTest.kt",
              "tests": 4,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            },
            {
              "class": "BotToolsExceptionNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/failure/BotToolsExceptionNonFunctionalTest.kt",
              "tests": 1,
              "rows": [],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T02:53:07Z"
              }
            }
          ],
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
              },
              "build-logic": {
                "gating": {
                  "classes": 3
                },
                "component": {
                  "classes": 16
                },
                "integration": {
                  "classes": 17
                },
                "deterministic": {
                  "classes": 5
                },
                "e2e": {
                  "classes": 4
                },
                "nonfunctional": {
                  "classes": 2
                }
              }
            }
          },
          "rowNames": {
            "storage-exception": "`StorageException` and its six kinds",
            "data-set-name": "`DataSetName`, the name of a stored dataset",
            "paging-contract": "The paging contract",
            "guild-setting-store": "`GuildSettingStore`, a guild's settings",
            "plugin-kv-store": "`PluginKvStore`, a plugin's own data, with `update`",
            "job-state-store": "`JobStateStore`, where a background job stands",
            "account-link-store": "`AccountLinkStore`, a person's game accounts",
            "in-memory-storage": "`InMemoryStorage` over the four ports",
            "implementation-gate": "The gate on implementing a port, read from class bytes",
            "contract-suite": "The contract suite, in core's test fixtures"
          }
        },
        "run": {
          "visits": [
            {
              "step": "interview",
              "label": "Interview · visit 1",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-24T00:15:57Z",
              "to": "2026-12-24T00:39:01Z",
              "ms": 1384000
            },
            {
              "step": "interview",
              "label": "Interview · visit 2",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-24T01:02:07Z",
              "to": "2026-12-24T01:02:50Z",
              "ms": 43000
            },
            {
              "step": "research",
              "label": "Research",
              "family": "planning",
              "shade": 67,
              "from": "2026-12-24T01:02:50Z",
              "to": "2026-12-24T01:02:50Z",
              "ms": 0
            },
            {
              "step": "plan",
              "label": "Plan",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-24T01:02:50Z",
              "to": "2026-12-24T02:11:56Z",
              "ms": 4146000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-24T02:11:56Z",
              "to": "2026-12-24T02:13:11Z",
              "ms": 75000
            },
            {
              "step": "implementation",
              "label": "Implementation",
              "family": "build",
              "shade": 100,
              "from": "2026-12-24T02:13:11Z",
              "to": "2026-12-24T02:29:34Z",
              "ms": 983000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-24T02:29:34Z",
              "to": "2026-12-24T02:37:58Z",
              "ms": 504000
            },
            {
              "step": "remediation",
              "label": "Correction",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-24T02:37:58Z",
              "to": "2026-12-24T02:40:58Z",
              "ms": 180000
            },
            {
              "step": "qa",
              "label": "Quality Review 2",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-24T02:40:58Z",
              "to": "2026-12-24T02:46:11Z",
              "ms": 313000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-24T02:46:11Z",
              "to": "2026-12-24T02:47:27Z",
              "ms": 76000
            },
            {
              "step": "qa",
              "label": "Quality Review 3",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-24T02:47:27Z",
              "to": "2026-12-24T02:53:07Z",
              "ms": 340000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 3",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-24T02:56:21Z",
              "to": "2026-12-24T02:58:55Z",
              "ms": 154000
            },
            {
              "step": "document",
              "label": "Document",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-24T02:58:55Z",
              "to": "2026-12-24T04:01:59Z",
              "ms": 3784000
            },
            {
              "step": "landing",
              "label": "Landing",
              "family": "landing",
              "shade": 50,
              "from": "2026-12-24T04:01:59Z",
              "to": "2026-12-24T04:02:39Z",
              "ms": 40000
            },
            {
              "step": "merge",
              "label": "Merge",
              "family": "landing",
              "shade": 100,
              "from": "2026-12-24T04:02:39Z",
              "to": "2026-12-24T04:13:20Z",
              "ms": 641000
            }
          ],
          "activeMs": 12663000,
          "untimed": 1,
          "rows": 13,
          "asBuilt": {
            "as-planned": 12,
            "amended": 1
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "at": "2026-12-24T02:37:58Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "route": "remediation"
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "at": "2026-12-24T02:46:11Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "route": "remediation"
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "at": "2026-12-24T02:53:07Z",
              "findings": {
                "test": 4,
                "code": 1
              },
              "route": "remediation"
            }
          ],
          "sized": "2026-12-24T00:15:57Z",
          "merged": "2026-12-24T04:13:20Z"
        },
        "dump": {
          "merge": "beedfda",
          "dumps": 6,
          "changed": true,
          "lines": [
            261,
            499
          ],
          "classes": [
            27,
            56
          ],
          "members": [
            180,
            331
          ],
          "added": {
            "classes": 29,
            "members": 151
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "landing": {
          "pr": 84,
          "merge": "beedfda1add0302d131269eed6a24b318e115ba7"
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
              "hash": "7f9ce531610d"
            }
          },
          {
            "text": "Implementing a port needs the opt-in `ExperimentalForInheritanceBotToolsApi`.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "7f9ce531610d"
            }
          },
          {
            "text": "A paged read takes an exclusive `after` position and a `limit`, with no page type or token.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "7f9ce531610d"
            }
          },
          {
            "text": "An account link is keyed by user and game, and `link` is an upsert.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "7f9ce531610d"
            }
          },
          {
            "text": "`PluginKvStore.update` runs its transform at most once.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "7f9ce531610d"
            }
          },
          {
            "text": "`StorageException` has six open kinds: `NotFound`, `Conflict`, `Busy`, `SchemaTooNew`, `Corrupt` and `Unexpected`.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "7f9ce531610d"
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
        "state": "landed",
        "summary": "Landed through PR #84 as beedfda. `bottools-core` holds, at Stable Core to call, the package `storage`: `StorageException` with its six kinds, `DataSetName`, the four stores for account links, guild settings, job states and plugin entries with their value types, and `InMemoryStorage` over all four. Implementing a store is Experimental. The contract suite, 65 cases, is in the module's test fixtures, the first of any module, and passes over `InMemoryStorage` and over a store that changes threads. The ABI dump gains 238 lines and loses none, and nothing is published."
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
          "landed": "2026-12-25"
        },
        "board": "70-typed-settings/dashboard.html",
        "folder": "70-typed-settings/",
        "tests": {
          "updated": "2026-12-25T02:33:09Z",
          "added": [
            {
              "class": "SettingTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTest.kt",
              "tests": 8,
              "stage": "s1",
              "rows": [
                "setting-type",
                "setting-default",
                "settings-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-25T02:33:09Z"
              }
            },
            {
              "class": "SettingAccessTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingAccessTest.kt",
              "tests": 16,
              "stage": "s2",
              "rows": [
                "typed-access",
                "settings-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 16,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-25T02:33:09Z"
              }
            },
            {
              "class": "SettingTextAccessTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTextAccessTest.kt",
              "tests": 16,
              "stage": "s3",
              "rows": [
                "person-text-access",
                "settings-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 16,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-25T02:33:09Z"
              }
            },
            {
              "class": "SettingGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/setting/SettingGatingTest.kt",
              "tests": 2,
              "stage": "s4",
              "rows": [
                "setting-default",
                "typed-access",
                "person-text-access",
                "settings-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-25T02:33:09Z"
              }
            },
            {
              "class": "SettingTextsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/setting/SettingTextsDeterministicTest.kt",
              "tests": 5,
              "stage": "s4",
              "rows": [
                "setting-type",
                "typed-access",
                "person-text-access",
                "settings-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-25T02:33:09Z"
              }
            },
            {
              "class": "SettingPrivacyNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/setting/SettingPrivacyNonFunctionalTest.kt",
              "tests": 5,
              "stage": "s4",
              "rows": [
                "setting-default",
                "typed-access",
                "person-text-access",
                "settings-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-25T02:33:09Z"
              }
            }
          ],
          "amended": [
            {
              "class": "StoredTextDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StoredTextDeterministicTest.kt",
              "tests": 5,
              "stage": "s3",
              "rows": [
                "person-text-access",
                "settings-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-25T02:33:09Z"
              }
            }
          ],
          "relevant": [],
          "other": {
            "byModule": {
              "bottools-core": {
                "gating": 52,
                "component": 465,
                "integration": 15,
                "deterministic": 78,
                "nonfunctional": 19
              },
              "bottools-data-sqlite": {
                "integration": 39
              },
              "bottools-stats": {
                "integration": 1
              }
            }
          },
          "rowNames": {
            "setting-type": "`Setting<T>`, the typed key",
            "setting-default": "The default of a setting",
            "typed-access": "`read` and `write` in the setting's type",
            "person-text-access": "`readFormatted` and `writeParsed` in a person's text",
            "settings-tests": "The tests against `InMemoryStorage`"
          }
        },
        "run": {
          "visits": [
            {
              "step": "interview",
              "label": "Interview",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-24T16:27:52Z",
              "to": "2026-12-24T16:45:30Z",
              "ms": 1058000
            },
            {
              "step": "research",
              "label": "Research",
              "family": "planning",
              "shade": 67,
              "from": "2026-12-24T16:45:30Z",
              "to": "2026-12-24T16:45:30Z",
              "ms": 0
            },
            {
              "step": "plan",
              "label": "Plan · visit 1",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-24T16:45:30Z",
              "to": "2026-12-24T16:51:53Z",
              "ms": 383000
            },
            {
              "step": "plan",
              "label": "Plan · visit 2",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-25T01:36:30Z",
              "to": "2026-12-25T02:07:24Z",
              "ms": 1854000
            },
            {
              "step": "plan",
              "label": "Plan · visit 3",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-25T02:09:04Z",
              "to": "2026-12-25T02:11:37Z",
              "ms": 153000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-25T02:11:37Z",
              "to": "2026-12-25T02:13:30Z",
              "ms": 113000
            },
            {
              "step": "implementation",
              "label": "Implementation",
              "family": "build",
              "shade": 100,
              "from": "2026-12-25T02:13:30Z",
              "to": "2026-12-25T02:21:17Z",
              "ms": 467000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-25T02:21:17Z",
              "to": "2026-12-25T02:26:22Z",
              "ms": 305000
            },
            {
              "step": "remediation",
              "label": "Correction",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-25T02:26:22Z",
              "to": "2026-12-25T02:28:45Z",
              "ms": 143000
            },
            {
              "step": "qa",
              "label": "Quality Review 2",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-25T02:28:45Z",
              "to": "2026-12-25T02:33:09Z",
              "ms": 264000
            },
            {
              "step": "document",
              "label": "Document",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-25T02:33:09Z",
              "to": "2026-12-25T03:30:16Z",
              "ms": 3427000
            },
            {
              "step": "landing",
              "label": "Landing",
              "family": "landing",
              "shade": 50,
              "from": "2026-12-25T03:30:16Z",
              "to": "2026-12-25T03:31:27Z",
              "ms": 71000
            },
            {
              "step": "merge",
              "label": "Merge",
              "family": "landing",
              "shade": 100,
              "from": "2026-12-25T03:31:27Z",
              "to": "2026-12-25T06:48:34Z",
              "ms": 11827000
            }
          ],
          "activeMs": 20065000,
          "untimed": 1,
          "rows": 8,
          "asBuilt": {
            "as-planned": 7,
            "amended": 1
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "at": "2026-12-25T02:26:22Z",
              "findings": {},
              "route": "remediation"
            },
            {
              "pass": 2,
              "verdict": "approved",
              "at": "2026-12-25T02:33:09Z",
              "findings": {},
              "route": null
            }
          ],
          "sized": "2026-12-24T16:27:52Z",
          "merged": "2026-12-25T06:48:34Z"
        },
        "dump": {
          "merge": "29de98e",
          "dumps": 6,
          "changed": true,
          "lines": [
            614,
            631
          ],
          "classes": [
            68,
            70
          ],
          "members": [
            410,
            421
          ],
          "added": {
            "classes": 2,
            "members": 11
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "landing": {
          "pr": 92,
          "merge": "29de98e2d7ac7ab9bfe9e753ead0417dcbd087ef"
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
              "hash": "336d1bda4f96"
            }
          },
          {
            "text": "Two settings are equal only when they are the same instance.",
            "ref": "architecture.md#75-settings",
            "excerpt": {
              "ref": "architecture.md#75-settings",
              "heading": "7.5 Settings",
              "paragraph": "Owns. `Setting<T>`, and typed access to the settings port.",
              "hash": "336d1bda4f96"
            }
          },
          {
            "text": "A stored value that does not decode is `Corrupt`, never a silent fall back to the default.",
            "ref": "architecture.md#75-settings",
            "excerpt": {
              "ref": "architecture.md#75-settings",
              "heading": "7.5 Settings",
              "paragraph": "Owns. `Setting<T>`, and typed access to the settings port.",
              "hash": "336d1bda4f96"
            }
          },
          {
            "text": "`readFormatted` and `writeParsed` read and write any `Setting<*>` in a person's text.",
            "ref": "architecture.md#75-settings",
            "excerpt": {
              "ref": "architecture.md#75-settings",
              "heading": "7.5 Settings",
              "paragraph": "Owns. `Setting<T>`, and typed access to the settings port.",
              "hash": "336d1bda4f96"
            }
          },
          {
            "text": "A setting's key starts with its owner's segment, as in `reactionroles.default_role`.",
            "ref": "architecture.md#75-settings",
            "excerpt": {
              "ref": "architecture.md#75-settings",
              "heading": "7.5 Settings",
              "paragraph": "Owns. `Setting<T>`, and typed access to the settings port.",
              "hash": "336d1bda4f96"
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
        "state": "landed",
        "summary": "Landed through PR #92 as 29de98e. `bottools-core` holds, at Stable Core, the package `setting`: `Setting<T>`, a final class over a key, a codec and an optional default, and `read`, `write`, `readFormatted` and `writeParsed` on `GuildSettingStore`, which stays text in and text out. Every typed write and every default is checked by decoding the encoded value again, and a stored text that does not decode is `Corrupt`, never the default. The ABI dump grows from 614 to 631 lines and loses no declaration, and nothing is published."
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
          "landed": "2026-12-24"
        },
        "board": "71-storage-subscriptions-and-erasure/dashboard.html",
        "folder": "71-storage-subscriptions-and-erasure/",
        "tests": {
          "updated": "2026-12-24T14:16:28Z",
          "added": [
            {
              "class": "InMemorySubscriptionStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemorySubscriptionStoreTest.kt",
              "tests": 39,
              "rows": [
                "subscription-store",
                "subscription-health",
                "due-reads",
                "in-memory-storage",
                "contract-suite"
              ],
              "stage": "s2",
              "result": {
                "state": "passed",
                "passed": 39,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-24T06:53:40Z"
              }
            },
            {
              "class": "SuspendingSubscriptionStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingSubscriptionStoreTest.kt",
              "tests": 39,
              "rows": [
                "subscription-store",
                "contract-suite"
              ],
              "stage": "s2",
              "result": {
                "state": "passed",
                "passed": 39,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-24T06:53:40Z"
              }
            },
            {
              "class": "InMemoryUserDataEraserTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryUserDataEraserTest.kt",
              "tests": 9,
              "rows": [
                "user-data-eraser",
                "erasure-report",
                "in-memory-storage",
                "contract-suite"
              ],
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-24T06:53:40Z"
              }
            },
            {
              "class": "SuspendingUserDataEraserTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingUserDataEraserTest.kt",
              "tests": 9,
              "rows": [
                "user-data-eraser",
                "contract-suite"
              ],
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-24T06:53:40Z"
              }
            },
            {
              "class": "ErasureReportTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/ErasureReportTest.kt",
              "tests": 5,
              "rows": [
                "erasure-report"
              ],
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-24T06:53:40Z"
              }
            },
            {
              "class": "ErasureReportDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/ErasureReportDeterministicTest.kt",
              "tests": 4,
              "rows": [
                "erasure-report"
              ],
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-24T06:53:40Z"
              }
            },
            {
              "class": "StoragePagesTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePagesTest.kt",
              "tests": 12,
              "rows": [
                "flow-page-helpers"
              ],
              "stage": "s4",
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T07:13:33Z"
              }
            }
          ],
          "amended": [
            {
              "class": "StoredValuesTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoredValuesTest.kt",
              "tests": 11,
              "rows": [
                "subscription-health",
                "due-reads",
                "erasure-report"
              ],
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-24T06:53:40Z"
              }
            },
            {
              "class": "StoredTextDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StoredTextDeterministicTest.kt",
              "tests": 4,
              "rows": [
                "subscription-store"
              ],
              "stage": "s1",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-24T06:53:40Z"
              }
            },
            {
              "class": "RecordedTimeDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/RecordedTimeDeterministicTest.kt",
              "tests": 3,
              "rows": [
                "subscription-health",
                "due-reads"
              ],
              "stage": "s1",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-24T06:53:40Z"
              }
            },
            {
              "class": "StorageNamesDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StorageNamesDeterministicTest.kt",
              "tests": 5,
              "rows": [
                "subscription-store"
              ],
              "stage": "s2",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-24T06:53:40Z"
              }
            },
            {
              "class": "StoragePortsGateTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePortsGateTest.kt",
              "tests": 2,
              "rows": [
                "implementation-gate"
              ],
              "stage": "s5",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-24T06:53:40Z"
              }
            },
            {
              "class": "InMemoryStorageGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt",
              "tests": 36,
              "rows": [
                "subscription-store",
                "subscription-health",
                "due-reads",
                "user-data-eraser",
                "erasure-report",
                "flow-page-helpers",
                "in-memory-storage"
              ],
              "stage": "s5",
              "result": {
                "state": "passed",
                "passed": 36,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-24T07:01:19Z"
              }
            },
            {
              "class": "InMemoryStorageNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt",
              "tests": 4,
              "rows": [
                "due-reads",
                "in-memory-storage"
              ],
              "stage": "s5",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-24T07:13:33Z"
              }
            },
            {
              "class": "StoredValuesNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/StoredValuesNonFunctionalTest.kt",
              "tests": 2,
              "rows": [
                "subscription-store",
                "subscription-health"
              ],
              "stage": "s5",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-24T06:53:40Z"
              }
            }
          ],
          "relevant": [
            {
              "class": "InMemoryPluginKvStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 25,
              "result": {
                "state": "passed",
                "passed": 25,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-24T06:53:40Z"
              }
            },
            {
              "class": "StorageExceptionTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-24T06:53:40Z"
              }
            },
            {
              "class": "SuspendingPluginKvStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 25,
              "result": {
                "state": "passed",
                "passed": 25,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-24T06:53:40Z"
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
          },
          "rowNames": {
            "subscription-store": "`SubscriptionStore`, what a bot polls for a channel",
            "subscription-health": "`Subscription`, its cursor and its health",
            "due-reads": "Due reads and `DuePosition`",
            "user-data-eraser": "`UserDataEraser`, a person's or a guild's data erased in one step",
            "erasure-report": "`ErasureReport`, what was erased, by dataset",
            "flow-page-helpers": "The `Flow` page helpers",
            "in-memory-storage": "`InMemoryStorage` over all six ports",
            "contract-suite": "The completed contract suite",
            "implementation-gate": "The gate on implementing the two new ports"
          }
        },
        "run": {
          "visits": [
            {
              "step": "interview",
              "label": "Interview · visit 1",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-24T04:24:45Z",
              "to": "2026-12-24T04:24:52Z",
              "ms": 7000
            },
            {
              "step": "interview",
              "label": "Interview · visit 2",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-24T04:27:41Z",
              "to": "2026-12-24T04:52:04Z",
              "ms": 1463000
            },
            {
              "step": "interview",
              "label": "Interview · visit 3",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-24T05:06:23Z",
              "to": "2026-12-24T05:07:00Z",
              "ms": 37000
            },
            {
              "step": "research",
              "label": "Research",
              "family": "planning",
              "shade": 67,
              "from": "2026-12-24T05:07:00Z",
              "to": "2026-12-24T05:07:00Z",
              "ms": 0
            },
            {
              "step": "plan",
              "label": "Plan",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-24T05:07:00Z",
              "to": "2026-12-24T06:29:18Z",
              "ms": 4938000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-24T06:29:18Z",
              "to": "2026-12-24T06:30:37Z",
              "ms": 79000
            },
            {
              "step": "implementation",
              "label": "Implementation",
              "family": "build",
              "shade": 100,
              "from": "2026-12-24T06:30:37Z",
              "to": "2026-12-24T06:47:09Z",
              "ms": 992000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-24T06:47:09Z",
              "to": "2026-12-24T06:53:40Z",
              "ms": 391000
            },
            {
              "step": "remediation",
              "label": "Correction",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-24T06:53:40Z",
              "to": "2026-12-24T06:54:42Z",
              "ms": 62000
            },
            {
              "step": "qa",
              "label": "Quality Review 2",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-24T06:54:42Z",
              "to": "2026-12-24T07:01:19Z",
              "ms": 397000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-24T07:01:19Z",
              "to": "2026-12-24T07:05:57Z",
              "ms": 278000
            },
            {
              "step": "qa",
              "label": "Quality Review 3",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-24T07:05:57Z",
              "to": "2026-12-24T07:13:33Z",
              "ms": 456000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 3",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-24T14:13:14Z",
              "to": "2026-12-24T14:16:28Z",
              "ms": 194000
            },
            {
              "step": "document",
              "label": "Document",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-24T14:16:28Z",
              "to": "2026-12-24T15:21:41Z",
              "ms": 3913000
            },
            {
              "step": "landing",
              "label": "Landing",
              "family": "landing",
              "shade": 50,
              "from": "2026-12-24T15:21:41Z",
              "to": "2026-12-24T15:22:32Z",
              "ms": 51000
            },
            {
              "step": "merge",
              "label": "Merge",
              "family": "landing",
              "shade": 100,
              "from": "2026-12-24T15:22:32Z",
              "to": "2026-12-24T15:34:41Z",
              "ms": 729000
            }
          ],
          "activeMs": 13987000,
          "untimed": 1,
          "rows": 13,
          "asBuilt": {
            "as-planned": 13
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "at": "2026-12-24T06:53:40Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "route": "remediation"
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "at": "2026-12-24T07:01:19Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "route": "remediation"
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "at": "2026-12-24T07:13:33Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "route": "remediation"
            }
          ],
          "sized": "2026-12-24T04:24:45Z",
          "merged": "2026-12-24T15:34:41Z"
        },
        "dump": {
          "merge": "8224a77",
          "dumps": 6,
          "changed": true,
          "lines": [
            499,
            614
          ],
          "classes": [
            56,
            68
          ],
          "members": [
            331,
            410
          ],
          "added": {
            "classes": 12,
            "members": 79
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "landing": {
          "pr": 90,
          "merge": "8224a777693f7773dc284231bf987d31f00798c0"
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
              "hash": "7f9ce531610d"
            }
          },
          {
            "text": "The person a subscription is about is stored as its subject, apart from the key.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "7f9ce531610d"
            }
          },
          {
            "text": "Each subscription stores `nextPollAt`, which the due reads use.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "7f9ce531610d"
            }
          },
          {
            "text": "A due read returns the most overdue subscriptions first, paged by `DuePosition`.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "7f9ce531610d"
            }
          },
          {
            "text": "`recordFailure` returns the updated row.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "7f9ce531610d"
            }
          },
          {
            "text": "`eraseUser` and `eraseGuild` are each one atomic operation across every store.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "7f9ce531610d"
            }
          },
          {
            "text": "An erasure report counts by dataset name, such as `core.account_links` and `kv.<pluginId>`.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "7f9ce531610d"
            }
          },
          {
            "text": "The `Flow` page helpers are extension functions on the ports, never members.",
            "ref": "architecture.md#76-storage-ports",
            "excerpt": {
              "ref": "architecture.md#76-storage-ports",
              "heading": "7.6 Storage ports",
              "paragraph": "Owns. Six ports, their value types, their failure kinds, and the contract every implementation meets.",
              "hash": "7f9ce531610d"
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
        "state": "landed",
        "summary": "Landed through PR #90 as 8224a77. `bottools-core` holds, at Stable Core to call, the last two of the six storage ports: `SubscriptionStore` with its value types, and `UserDataEraser`, which erases a person's or a guild's data in one step and returns an `ErasureReport`. Implementing either is Experimental, and so are the four `Flow` page helpers. `InMemoryStorage` implements all six ports, and the contract suite, 113 cases in six classes, passes over it and over a store that changes threads, which meets the first acceptance criterion of #4. The ABI dump grows from 499 to 614 lines and loses no declaration, and nothing is published."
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
        },
        "board": "72-configuration/dashboard.html",
        "folder": "72-configuration/",
        "live": {
          "step": "document",
          "since": "2026-12-25T19:11:17Z",
          "updated": "2026-12-25T20:32:19Z",
          "detail": "Document: 7 of 7 stages done; every stage done.",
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
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T18:53:05Z",
              "findings": {
                "test": 10,
                "code": 0
              },
              "severity": {
                "minor": 2,
                "other": 8
              },
              "route": "remediation",
              "note": "The code has no finding. All 803 tests this review ran, in 112 classes of three modules, passed, and none was skipped. All 10 findings are on the tests, 2 of them minor. They touch the declared keys, where a value comes from, the unknown keys, the two events, `BotConfig`, the failure that lists every problem, and the configuration tests as a whole."
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T19:03:20Z",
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
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/949b5d33/tests/index.html",
              "note": "All 776 tests this review ran, in 109 classes of `bottools-core`, passed, and none was skipped. It had 4 findings, 2 of them minor. Two component cases were missing: that a schema made from another keeps its checks and its reserved namespaces, and that the shard range is read by its property name. The changelog and the as-built record did not yet say, as the KDoc and the README did, that a problem never holds the text read for a key."
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T19:10:12Z",
              "findings": {
                "test": 2,
                "code": 1
              },
              "severity": {
                "minor": 3,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/dda89436/tests/index.html",
              "note": "All 817 tests this review ran, in 112 classes of three modules, passed, and none was skipped. It had 3 findings, all minor, one of them counted under code though the review found no defect there. Two test cases were missing: one for the checks that a schema made from another keeps, and one for reading a properties file. They touch the declared keys, where a value comes from, and the configuration tests, and were to be added on the spot, with no further review."
            }
          ],
          "qaMax": 3,
          "status": "building",
          "branch": "feat/issue-72-configuration",
          "event": {
            "name": "document",
            "at": "2026-12-25T20:32:19Z",
            "note": "7 of 7 stages done"
          },
          "interview": [
            {
              "text": "May a secret key carry a default, so that an application can declare a secret that may be absent?",
              "options": [
                "Yes, with the application's own type (recommended)",
                "Yes, and the library also ships the type",
                "No, a secret is always required"
              ],
              "answer": "Yes: a secret key may carry a default of the application's own type",
              "asked": "2026-12-25T17:06:14Z",
              "answered": "2026-12-25T17:11:02Z"
            },
            {
              "text": "Which durations do the four timeouts accept?",
              "options": [
                "One wide range for all four, 1 ms to 1 day (recommended)",
                "A tight range for each",
                "Any finite duration above zero"
              ],
              "answer": "One range for all four, from 1 ms to 1 day",
              "asked": "2026-12-25T17:06:14Z",
              "answered": "2026-12-25T17:11:02Z"
            },
            {
              "text": "Does this change add a dated note to the phase design's section 7.9, recording what the unit settles beyond its text?",
              "options": [
                "Yes, with this change (recommended)",
                "No"
              ],
              "answer": "Yes: this change adds a dated note to section 7.9",
              "asked": "2026-12-25T17:06:14Z",
              "answered": "2026-12-25T17:11:02Z"
            }
          ],
          "stages": [
            {
              "id": "s1",
              "name": "The secret and the failure",
              "state": "done",
              "rows": [
                "secret",
                "config-failure",
                "abi-dump-and-version"
              ],
              "brief": "A secret never shows its text, and a failed configuration lists every problem",
              "kind": "work",
              "steps": [
                {
                  "id": "values",
                  "name": "Secret, ConfigProblem and ConfigFailure",
                  "state": "done",
                  "finished": "2026-12-25T18:30:52Z"
                },
                {
                  "id": "tests",
                  "name": "SecretTest and ConfigFailureTest",
                  "state": "done",
                  "finished": "2026-12-25T18:31:15Z"
                },
                {
                  "id": "dump",
                  "name": "the ABI dump",
                  "state": "done",
                  "finished": "2026-12-25T18:31:24Z"
                }
              ],
              "started": "2026-12-25T18:29:50Z",
              "finished": "2026-12-25T18:31:25Z",
              "report": "Secret, ConfigProblem and ConfigFailure are in place with their documentation. Their 8 component cases pass. The ABI dump grew by 22 lines, from 631 to 653, exactly the lines the plan lists, and no landed line changed."
            },
            {
              "id": "s2",
              "name": "The reader",
              "state": "done",
              "rows": [
                "declared-keys",
                "names-and-sources",
                "unknown-keys",
                "core-events",
                "configuration-tests"
              ],
              "brief": "Declared keys are read in one pass from the environment, a properties file and their defaults",
              "kind": "work",
              "steps": [
                {
                  "id": "names",
                  "name": "ConfigNames and ConfigKey",
                  "state": "done",
                  "finished": "2026-12-25T18:32:04Z"
                },
                {
                  "id": "inputs",
                  "name": "ConfigInputs, SecretFiles and ConfigValues",
                  "state": "done",
                  "finished": "2026-12-25T18:32:25Z"
                },
                {
                  "id": "resolving",
                  "name": "KeyResolver, ConfigCheck and ConfigReport",
                  "state": "done",
                  "finished": "2026-12-25T18:32:50Z"
                },
                {
                  "id": "schema",
                  "name": "ConfigSchema, the unknown names and CoreEvents",
                  "state": "done",
                  "finished": "2026-12-25T18:33:37Z"
                },
                {
                  "id": "tests",
                  "name": "the reader's component and deterministic classes",
                  "state": "done",
                  "finished": "2026-12-25T18:35:50Z"
                }
              ],
              "started": "2026-12-25T18:31:25Z",
              "finished": "2026-12-25T18:35:51Z",
              "report": "The reader is in place: names, keys, inputs, resolving, checks, unknown names, the schema and the two events of CoreEvents. Its code is the plan's listings. The 27 component cases and 3 deterministic cases pass, the logging surface test covers CoreEvents, detekt reports nothing and the ABI dump is unchanged, because the reader is Experimental."
            },
            {
              "id": "s3",
              "name": "The bot's configuration",
              "state": "done",
              "rows": [
                "bot-config",
                "fields-and-rules",
                "abi-dump-and-version"
              ],
              "brief": "Twelve keys, their defaults and their rules make one configuration, loaded or built in code",
              "kind": "work",
              "steps": [
                {
                  "id": "values",
                  "name": "the shard, registration and intent values",
                  "state": "done",
                  "finished": "2026-12-25T18:36:17Z"
                },
                {
                  "id": "rules",
                  "name": "BotConfigRules and BotConfigKeys",
                  "state": "done",
                  "finished": "2026-12-25T18:36:51Z"
                },
                {
                  "id": "config",
                  "name": "BotConfig with its builder and load",
                  "state": "done",
                  "finished": "2026-12-25T18:37:24Z"
                },
                {
                  "id": "tests",
                  "name": "the component and deterministic classes of the bot's configuration",
                  "state": "done",
                  "finished": "2026-12-25T18:39:14Z"
                },
                {
                  "id": "dump",
                  "name": "the ABI dump",
                  "state": "done",
                  "finished": "2026-12-25T18:39:29Z"
                }
              ],
              "started": "2026-12-25T18:35:51Z",
              "finished": "2026-12-25T18:39:30Z",
              "report": "BotConfig is in place with its builder, load, the twelve keys and the rules both share, beside the shard, registration and intent values. The 15 component cases and 3 deterministic cases pass and detekt reports nothing. The ABI dump grew by 116 lines, from 653 to 769: the added classes are exactly those the plan lists, and no landed line changed."
            },
            {
              "id": "s4",
              "name": "Files",
              "state": "done",
              "rows": [
                "names-and-sources",
                "configuration-tests"
              ],
              "brief": "A properties file and real secret files feed a read",
              "kind": "work",
              "steps": [
                {
                  "id": "properties",
                  "name": "ConfigProperties",
                  "state": "done",
                  "finished": "2026-12-25T18:39:51Z"
                },
                {
                  "id": "build",
                  "name": "the variable the tests' process holds",
                  "state": "done",
                  "finished": "2026-12-25T18:40:10Z"
                },
                {
                  "id": "tests",
                  "name": "ConfigPropertiesTest and the integration class",
                  "state": "done",
                  "finished": "2026-12-25T18:40:55Z"
                }
              ],
              "started": "2026-12-25T18:39:30Z",
              "finished": "2026-12-25T18:40:56Z",
              "report": "ConfigProperties reads a properties text or file, and the module's test tasks hold the variable that one test reads from the process's own environment. The 3 component cases and the 5 integration cases with real files pass, and detekt reports nothing."
            },
            {
              "id": "s5",
              "name": "The events table, smoke and privacy",
              "state": "done",
              "rows": [
                "secret",
                "config-failure",
                "bot-config",
                "configuration-tests",
                "events-table"
              ],
              "brief": "The operator's table matches the code, each promise has a smoke case and no value is shown",
              "kind": "work",
              "steps": [
                {
                  "id": "table",
                  "name": "docs/logging-events.md and the test that holds it to the code",
                  "state": "done",
                  "finished": "2026-12-25T18:41:24Z"
                },
                {
                  "id": "smoke",
                  "name": "ConfigGatingTest",
                  "state": "done",
                  "finished": "2026-12-25T18:41:43Z"
                },
                {
                  "id": "privacy",
                  "name": "ConfigPrivacyNonFunctionalTest",
                  "state": "done",
                  "finished": "2026-12-25T18:42:33Z"
                }
              ],
              "started": "2026-12-25T18:40:56Z",
              "finished": "2026-12-25T18:42:34Z",
              "report": "The operator's table docs/logging-events.md is written, and a gating test keeps it equal to the code. The 10 gating cases and the 3 privacy cases pass, over 14 reads that are each given a secret or a value nothing may show, and detekt reports nothing."
            },
            {
              "id": "s6",
              "name": "Documents",
              "state": "done",
              "rows": [
                "readme-changelog"
              ],
              "brief": "The repository's documents describe the configuration and its events",
              "kind": "work",
              "steps": [
                {
                  "id": "documents",
                  "name": "README.md, CHANGELOG.md and CONTRIBUTING.md",
                  "state": "done",
                  "finished": "2026-12-25T18:43:00Z"
                }
              ],
              "started": "2026-12-25T18:42:34Z",
              "finished": "2026-12-25T18:43:01Z",
              "report": "The README has the section on configuring a bot with its twelve keys, the changelog has two new entries, and the contributing guide has the rule on the events table. The text is the plan's. Both README examples compile against the module."
            },
            {
              "id": "s7",
              "name": "Proof",
              "state": "done",
              "rows": [
                "configuration-tests",
                "events-table",
                "abi-dump-and-version"
              ],
              "brief": "The module, the root scripts' agreement and the API reference pass with the change",
              "kind": "check",
              "steps": [
                {
                  "id": "core",
                  "name": "check bottools-core",
                  "state": "done",
                  "finished": "2026-12-25T18:43:58Z"
                },
                {
                  "id": "sets",
                  "name": "run each set's task",
                  "state": "done",
                  "finished": "2026-12-25T18:44:18Z"
                },
                {
                  "id": "scripts",
                  "name": "the root scripts' agreement test",
                  "state": "done",
                  "finished": "2026-12-25T18:44:29Z"
                },
                {
                  "id": "reference",
                  "name": "the umbrella's jars and the aggregated reference",
                  "state": "done",
                  "finished": "2026-12-25T18:45:08Z"
                }
              ],
              "started": "2026-12-25T18:43:01Z",
              "finished": "2026-12-25T18:45:21Z",
              "report": "Everything passes. The check of bottools-core ran 763 tests in 109 classes with none failed or skipped: gating 64, component 558, deterministic 94, integration 20, nonfunctional 27. Those are the plan's counts. Each new class has a result under its own set's task. The root scripts' agreement test passes with 17 cases. The umbrella's jars and the aggregated API reference build and verify, and the reference has the pages of the config package.",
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
                "finished": "2026-12-25T19:11:17Z",
                "report": "The two minor test gaps are filled. The core module's tests and test lint pass with 778 tests."
              }
            ]
          },
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-25T19:11:17Z",
                "finished": "2026-12-25T19:29:21Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-25T19:29:21Z",
                "finished": "2026-12-25T19:44:31Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-25T19:44:31Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-25T19:44:31Z",
                "finished": "2026-12-25T20:06:53Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-25T20:06:53Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-25T20:14:43Z",
                "finished": "2026-12-25T20:29:26Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-25T20:29:26Z",
                "finished": "2026-12-25T20:32:19Z"
              }
            ]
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
                    "answer": "Yes: a secret key may carry a default of the application's own type",
                    "asked": "2026-12-25T17:06:14Z",
                    "answered": "2026-12-25T17:11:02Z"
                  },
                  {
                    "text": "Which durations do the four timeouts accept?",
                    "options": [
                      "One wide range for all four, 1 ms to 1 day (recommended)",
                      "A tight range for each",
                      "Any finite duration above zero"
                    ],
                    "answer": "One range for all four, from 1 ms to 1 day",
                    "asked": "2026-12-25T17:06:14Z",
                    "answered": "2026-12-25T17:11:02Z"
                  },
                  {
                    "text": "Does this change add a dated note to the phase design's section 7.9, recording what the unit settles beyond its text?",
                    "options": [
                      "Yes, with this change (recommended)",
                      "No"
                    ],
                    "answer": "Yes: this change adds a dated note to section 7.9",
                    "asked": "2026-12-25T17:06:14Z",
                    "answered": "2026-12-25T17:11:02Z"
                  }
                ],
                "held": true
              },
              {
                "since": "2026-12-25T17:11:02Z",
                "ended": "2026-12-25T17:11:34Z",
                "endedBy": "researched",
                "to": "plan",
                "event": {
                  "name": "resumed",
                  "at": "2026-12-25T17:11:02Z"
                },
                "detail": "All three recommendations taken: a secret key may carry a default of the application's own type; one range of 1 ms to 1 day for the four timeouts; a dated note on the phase design's section 7.9.",
                "interview": [
                  {
                    "text": "May a secret key carry a default, so that an application can declare a secret that may be absent?",
                    "options": [
                      "Yes, with the application's own type (recommended)",
                      "Yes, and the library also ships the type",
                      "No, a secret is always required"
                    ],
                    "answer": "Yes: a secret key may carry a default of the application's own type",
                    "asked": "2026-12-25T17:06:14Z",
                    "answered": "2026-12-25T17:11:02Z"
                  },
                  {
                    "text": "Which durations do the four timeouts accept?",
                    "options": [
                      "One wide range for all four, 1 ms to 1 day (recommended)",
                      "A tight range for each",
                      "Any finite duration above zero"
                    ],
                    "answer": "One range for all four, from 1 ms to 1 day",
                    "asked": "2026-12-25T17:06:14Z",
                    "answered": "2026-12-25T17:11:02Z"
                  },
                  {
                    "text": "Does this change add a dated note to the phase design's section 7.9, recording what the unit settles beyond its text?",
                    "options": [
                      "Yes, with this change (recommended)",
                      "No"
                    ],
                    "answer": "Yes: this change adds a dated note to section 7.9",
                    "asked": "2026-12-25T17:06:14Z",
                    "answered": "2026-12-25T17:11:02Z"
                  }
                ]
              }
            ],
            "plan": [
              {
                "since": "2026-12-25T17:11:34Z",
                "ended": "2026-12-25T18:24:08Z",
                "endedBy": "plan-accepted",
                "to": "branch",
                "event": {
                  "name": "plan-stage",
                  "at": "2026-12-25T18:23:09Z"
                },
                "detail": "The consequences record the first events that core logs, the inputs its test tasks gain, what the bot runtime and MagicBot take, nine gaps that stay and each follow-up with its owner.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-25T17:11:34Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "done",
                      "started": "2026-12-25T17:11:34Z",
                      "finished": "2026-12-25T17:57:34Z",
                      "report": "The parsers, the logging events, the failure base and the ids that this unit builds on match the phase design as built, so its scope, seams and tiers stand."
                    },
                    {
                      "id": "write",
                      "state": "done",
                      "started": "2026-12-25T17:57:34Z",
                      "finished": "2026-12-25T18:09:30Z",
                      "report": "The draft holds seven stages, every main file in full, the exact document texts, the ABI dump and 77 test cases in 15 classes."
                    },
                    {
                      "id": "check",
                      "state": "done",
                      "rounds": [
                        {
                          "started": "2026-12-25T18:09:30Z",
                          "finished": "2026-12-25T18:16:34Z",
                          "report": "The plan is accepted: its listings build, its 77 test cases pass, and the check added comments to the patterns, made two descriptions exact and gave each follow-up one home.",
                          "result": "accepted"
                        }
                      ],
                      "started": "2026-12-25T18:18:52Z",
                      "reopened": "A key that a later release adds can meet one that an application already declares, and the plan did not say what follows or how to avoid it.",
                      "finished": "2026-12-25T18:19:23Z",
                      "report": "The plan is accepted: its README text, its KDoc and its risks now say that an application keeps its keys under a namespace of its own, because a later release can add keys.",
                      "result": "accepted"
                    },
                    {
                      "id": "consequences",
                      "state": "done",
                      "rounds": [
                        {
                          "started": "2026-12-25T18:16:34Z",
                          "finished": "2026-12-25T18:18:52Z",
                          "report": "The change's surroundings are gone through, and the record of them is not written yet."
                        }
                      ],
                      "started": "2026-12-25T18:19:23Z",
                      "finished": "2026-12-25T18:23:09Z",
                      "report": "The consequences record the first events that core logs, the inputs its test tasks gain, what the bot runtime and MagicBot take, nine gaps that stay and each follow-up with its owner."
                    },
                    {
                      "id": "report",
                      "state": "done",
                      "started": "2026-12-25T18:23:09Z",
                      "finished": "2026-12-25T18:24:08Z",
                      "report": "The plan is accepted, with seven stages and nothing left open."
                    }
                  ]
                }
              }
            ],
            "branch": [
              {
                "since": "2026-12-25T18:24:08Z",
                "ended": "2026-12-25T18:29:50Z",
                "endedBy": "branch-cut",
                "to": "implementation",
                "event": {
                  "name": "plan-accepted",
                  "at": "2026-12-25T18:24:08Z"
                },
                "detail": "The plan is accepted, with seven stages and nothing left open.",
                "branch": "feat/issue-72-configuration"
              }
            ],
            "implementation": [
              {
                "since": "2026-12-25T18:29:50Z",
                "ended": "2026-12-25T18:46:15Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-25T18:45:21Z",
                  "note": "s7 reported done; Quality Review next"
                },
                "detail": "Everything passes. The check of bottools-core ran 763 tests in 109 classes with none failed or skipped: gating 64, component 558, deterministic 94, integration 20, nonfunctional 27. Those are the plan's counts. Each new class has a result under its own set's task. The root scripts' agreement test passes with 17 cases. The umbrella's jars and the aggregated API reference build and verify, and the reference has the pages of the config package.",
                "stages": [
                  {
                    "id": "s1",
                    "name": "The secret and the failure",
                    "state": "done",
                    "rows": [
                      "secret",
                      "config-failure",
                      "abi-dump-and-version"
                    ],
                    "brief": "A secret never shows its text, and a failed configuration lists every problem",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "values",
                        "name": "Secret, ConfigProblem and ConfigFailure",
                        "state": "done",
                        "finished": "2026-12-25T18:30:52Z"
                      },
                      {
                        "id": "tests",
                        "name": "SecretTest and ConfigFailureTest",
                        "state": "done",
                        "finished": "2026-12-25T18:31:15Z"
                      },
                      {
                        "id": "dump",
                        "name": "the ABI dump",
                        "state": "done",
                        "finished": "2026-12-25T18:31:24Z"
                      }
                    ],
                    "started": "2026-12-25T18:29:50Z",
                    "finished": "2026-12-25T18:31:25Z",
                    "report": "Secret, ConfigProblem and ConfigFailure are in place with their documentation. Their 8 component cases pass. The ABI dump grew by 22 lines, from 631 to 653, exactly the lines the plan lists, and no landed line changed."
                  },
                  {
                    "id": "s2",
                    "name": "The reader",
                    "state": "done",
                    "rows": [
                      "declared-keys",
                      "names-and-sources",
                      "unknown-keys",
                      "core-events",
                      "configuration-tests"
                    ],
                    "brief": "Declared keys are read in one pass from the environment, a properties file and their defaults",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "names",
                        "name": "ConfigNames and ConfigKey",
                        "state": "done",
                        "finished": "2026-12-25T18:32:04Z"
                      },
                      {
                        "id": "inputs",
                        "name": "ConfigInputs, SecretFiles and ConfigValues",
                        "state": "done",
                        "finished": "2026-12-25T18:32:25Z"
                      },
                      {
                        "id": "resolving",
                        "name": "KeyResolver, ConfigCheck and ConfigReport",
                        "state": "done",
                        "finished": "2026-12-25T18:32:50Z"
                      },
                      {
                        "id": "schema",
                        "name": "ConfigSchema, the unknown names and CoreEvents",
                        "state": "done",
                        "finished": "2026-12-25T18:33:37Z"
                      },
                      {
                        "id": "tests",
                        "name": "the reader's component and deterministic classes",
                        "state": "done",
                        "finished": "2026-12-25T18:35:50Z"
                      }
                    ],
                    "started": "2026-12-25T18:31:25Z",
                    "finished": "2026-12-25T18:35:51Z",
                    "report": "The reader is in place: names, keys, inputs, resolving, checks, unknown names, the schema and the two events of CoreEvents. Its code is the plan's listings. The 27 component cases and 3 deterministic cases pass, the logging surface test covers CoreEvents, detekt reports nothing and the ABI dump is unchanged, because the reader is Experimental."
                  },
                  {
                    "id": "s3",
                    "name": "The bot's configuration",
                    "state": "done",
                    "rows": [
                      "bot-config",
                      "fields-and-rules",
                      "abi-dump-and-version"
                    ],
                    "brief": "Twelve keys, their defaults and their rules make one configuration, loaded or built in code",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "values",
                        "name": "the shard, registration and intent values",
                        "state": "done",
                        "finished": "2026-12-25T18:36:17Z"
                      },
                      {
                        "id": "rules",
                        "name": "BotConfigRules and BotConfigKeys",
                        "state": "done",
                        "finished": "2026-12-25T18:36:51Z"
                      },
                      {
                        "id": "config",
                        "name": "BotConfig with its builder and load",
                        "state": "done",
                        "finished": "2026-12-25T18:37:24Z"
                      },
                      {
                        "id": "tests",
                        "name": "the component and deterministic classes of the bot's configuration",
                        "state": "done",
                        "finished": "2026-12-25T18:39:14Z"
                      },
                      {
                        "id": "dump",
                        "name": "the ABI dump",
                        "state": "done",
                        "finished": "2026-12-25T18:39:29Z"
                      }
                    ],
                    "started": "2026-12-25T18:35:51Z",
                    "finished": "2026-12-25T18:39:30Z",
                    "report": "BotConfig is in place with its builder, load, the twelve keys and the rules both share, beside the shard, registration and intent values. The 15 component cases and 3 deterministic cases pass and detekt reports nothing. The ABI dump grew by 116 lines, from 653 to 769: the added classes are exactly those the plan lists, and no landed line changed."
                  },
                  {
                    "id": "s4",
                    "name": "Files",
                    "state": "done",
                    "rows": [
                      "names-and-sources",
                      "configuration-tests"
                    ],
                    "brief": "A properties file and real secret files feed a read",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "properties",
                        "name": "ConfigProperties",
                        "state": "done",
                        "finished": "2026-12-25T18:39:51Z"
                      },
                      {
                        "id": "build",
                        "name": "the variable the tests' process holds",
                        "state": "done",
                        "finished": "2026-12-25T18:40:10Z"
                      },
                      {
                        "id": "tests",
                        "name": "ConfigPropertiesTest and the integration class",
                        "state": "done",
                        "finished": "2026-12-25T18:40:55Z"
                      }
                    ],
                    "started": "2026-12-25T18:39:30Z",
                    "finished": "2026-12-25T18:40:56Z",
                    "report": "ConfigProperties reads a properties text or file, and the module's test tasks hold the variable that one test reads from the process's own environment. The 3 component cases and the 5 integration cases with real files pass, and detekt reports nothing."
                  },
                  {
                    "id": "s5",
                    "name": "The events table, smoke and privacy",
                    "state": "done",
                    "rows": [
                      "secret",
                      "config-failure",
                      "bot-config",
                      "configuration-tests",
                      "events-table"
                    ],
                    "brief": "The operator's table matches the code, each promise has a smoke case and no value is shown",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "table",
                        "name": "docs/logging-events.md and the test that holds it to the code",
                        "state": "done",
                        "finished": "2026-12-25T18:41:24Z"
                      },
                      {
                        "id": "smoke",
                        "name": "ConfigGatingTest",
                        "state": "done",
                        "finished": "2026-12-25T18:41:43Z"
                      },
                      {
                        "id": "privacy",
                        "name": "ConfigPrivacyNonFunctionalTest",
                        "state": "done",
                        "finished": "2026-12-25T18:42:33Z"
                      }
                    ],
                    "started": "2026-12-25T18:40:56Z",
                    "finished": "2026-12-25T18:42:34Z",
                    "report": "The operator's table docs/logging-events.md is written, and a gating test keeps it equal to the code. The 10 gating cases and the 3 privacy cases pass, over 14 reads that are each given a secret or a value nothing may show, and detekt reports nothing."
                  },
                  {
                    "id": "s6",
                    "name": "Documents",
                    "state": "done",
                    "rows": [
                      "readme-changelog"
                    ],
                    "brief": "The repository's documents describe the configuration and its events",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "documents",
                        "name": "README.md, CHANGELOG.md and CONTRIBUTING.md",
                        "state": "done",
                        "finished": "2026-12-25T18:43:00Z"
                      }
                    ],
                    "started": "2026-12-25T18:42:34Z",
                    "finished": "2026-12-25T18:43:01Z",
                    "report": "The README has the section on configuring a bot with its twelve keys, the changelog has two new entries, and the contributing guide has the rule on the events table. The text is the plan's. Both README examples compile against the module."
                  },
                  {
                    "id": "s7",
                    "name": "Proof",
                    "state": "done",
                    "rows": [
                      "configuration-tests",
                      "events-table",
                      "abi-dump-and-version"
                    ],
                    "brief": "The module, the root scripts' agreement and the API reference pass with the change",
                    "kind": "check",
                    "steps": [
                      {
                        "id": "core",
                        "name": "check bottools-core",
                        "state": "done",
                        "finished": "2026-12-25T18:43:58Z"
                      },
                      {
                        "id": "sets",
                        "name": "run each set's task",
                        "state": "done",
                        "finished": "2026-12-25T18:44:18Z"
                      },
                      {
                        "id": "scripts",
                        "name": "the root scripts' agreement test",
                        "state": "done",
                        "finished": "2026-12-25T18:44:29Z"
                      },
                      {
                        "id": "reference",
                        "name": "the umbrella's jars and the aggregated reference",
                        "state": "done",
                        "finished": "2026-12-25T18:45:08Z"
                      }
                    ],
                    "started": "2026-12-25T18:43:01Z",
                    "finished": "2026-12-25T18:45:21Z",
                    "report": "Everything passes. The check of bottools-core ran 763 tests in 109 classes with none failed or skipped: gating 64, component 558, deterministic 94, integration 20, nonfunctional 27. Those are the plan's counts. Each new class has a result under its own set's task. The root scripts' agreement test passes with 17 cases. The umbrella's jars and the aggregated API reference build and verify, and the reference has the pages of the config package.",
                    "result": "passed"
                  }
                ]
              }
            ],
            "qa": [
              {
                "since": "2026-12-25T18:46:15Z",
                "ended": "2026-12-25T18:53:05Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-25T18:46:15Z",
                  "note": "Quality Review 1: running"
                },
                "detail": "Quality Review 1 running.",
                "qa": [
                  {
                    "pass": 1,
                    "verdict": "changes-requested",
                    "date": "2026-12-25",
                    "at": "2026-12-25T18:53:05Z",
                    "findings": {
                      "test": 10,
                      "code": 0
                    },
                    "severity": {
                      "minor": 2,
                      "other": 8
                    },
                    "route": "remediation",
                    "note": "The code has no finding. All 803 tests this review ran, in 112 classes of three modules, passed, and none was skipped. All 10 findings are on the tests, 2 of them minor. They touch the declared keys, where a value comes from, the unknown keys, the two events, `BotConfig`, the failure that lists every problem, and the configuration tests as a whole."
                  }
                ]
              },
              {
                "since": "2026-12-25T18:55:58Z",
                "ended": "2026-12-25T19:03:20Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-25T18:55:58Z",
                  "note": "Quality Review 2: running"
                },
                "detail": "Quality Review 2 running.",
                "qa": [
                  {
                    "pass": 2,
                    "verdict": "changes-requested",
                    "date": "2026-12-25",
                    "at": "2026-12-25T19:03:20Z",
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
                    "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/949b5d33/tests/index.html",
                    "note": "All 776 tests this review ran, in 109 classes of `bottools-core`, passed, and none was skipped. It had 4 findings, 2 of them minor. Two component cases were missing: that a schema made from another keeps its checks and its reserved namespaces, and that the shard range is read by its property name. The changelog and the as-built record did not yet say, as the KDoc and the README did, that a problem never holds the text read for a key."
                  }
                ]
              },
              {
                "since": "2026-12-25T19:04:29Z",
                "ended": "2026-12-25T19:10:12Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-25T19:04:29Z",
                  "note": "Quality Review 3: running"
                },
                "detail": "Quality Review 3 running.",
                "qa": [
                  {
                    "pass": 3,
                    "verdict": "changes-requested",
                    "date": "2026-12-25",
                    "at": "2026-12-25T19:10:12Z",
                    "findings": {
                      "test": 2,
                      "code": 1
                    },
                    "severity": {
                      "minor": 3,
                      "other": 0
                    },
                    "route": "on-the-spot",
                    "report": "build/reports/tests/index.html",
                    "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/dda89436/tests/index.html",
                    "note": "All 817 tests this review ran, in 112 classes of three modules, passed, and none was skipped. It had 3 findings, all minor, one of them counted under code though the review found no defect there. Two test cases were missing: one for the checks that a schema made from another keeps, and one for reading a properties file. They touch the declared keys, where a value comes from, and the configuration tests, and were to be added on the spot, with no further review."
                  }
                ]
              }
            ],
            "remediation": [
              {
                "since": "2026-12-25T18:53:05Z",
                "ended": "2026-12-25T18:55:58Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-25T18:55:58Z",
                  "note": "1 of 2 stages done; the next current"
                },
                "detail": "Thirteen test cases were added for the gaps found, and the comments and README now say that a problem never holds the text read for a key. The core module's checks pass with 776 tests.",
                "remediation": {
                  "pass": 1,
                  "route": "remediation",
                  "steps": [
                    {
                      "id": "fixes",
                      "name": "Fixes for Quality Review 1's findings",
                      "state": "done",
                      "finished": "2026-12-25T18:55:58Z",
                      "report": "Thirteen test cases were added for the gaps found, and the comments and README now say that a problem never holds the text read for a key. The core module's checks pass with 776 tests."
                    },
                    {
                      "id": "review",
                      "name": "Quality Review 2",
                      "state": "current",
                      "started": "2026-12-25T18:55:58Z"
                    }
                  ]
                },
                "qa": [
                  {
                    "pass": 1,
                    "verdict": "changes-requested",
                    "date": "2026-12-25",
                    "at": "2026-12-25T18:53:05Z",
                    "findings": {
                      "test": 10,
                      "code": 0
                    },
                    "severity": {
                      "minor": 2,
                      "other": 8
                    },
                    "route": "remediation",
                    "note": "The code has no finding. All 803 tests this review ran, in 112 classes of three modules, passed, and none was skipped. All 10 findings are on the tests, 2 of them minor. They touch the declared keys, where a value comes from, the unknown keys, the two events, `BotConfig`, the failure that lists every problem, and the configuration tests as a whole."
                  }
                ]
              },
              {
                "since": "2026-12-25T19:03:20Z",
                "ended": "2026-12-25T19:04:29Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-25T19:04:29Z",
                  "note": "1 of 2 stages done; the next current"
                },
                "detail": "One component case was added for what a derived schema keeps, the shard range case now also reads the property name, and the changelog and the as-built record carry the narrowed wording. The core module's checks pass with 777 tests.",
                "remediation": {
                  "pass": 2,
                  "route": "remediation",
                  "steps": [
                    {
                      "id": "fixes",
                      "name": "Fixes for Quality Review 2's findings",
                      "state": "done",
                      "finished": "2026-12-25T19:04:29Z",
                      "report": "One component case was added for what a derived schema keeps, the shard range case now also reads the property name, and the changelog and the as-built record carry the narrowed wording. The core module's checks pass with 777 tests."
                    },
                    {
                      "id": "review",
                      "name": "Quality Review 3",
                      "state": "current",
                      "started": "2026-12-25T19:04:29Z"
                    }
                  ]
                },
                "qa": [
                  {
                    "pass": 2,
                    "verdict": "changes-requested",
                    "date": "2026-12-25",
                    "at": "2026-12-25T19:03:20Z",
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
                    "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/949b5d33/tests/index.html",
                    "note": "All 776 tests this review ran, in 109 classes of `bottools-core`, passed, and none was skipped. It had 4 findings, 2 of them minor. Two component cases were missing: that a schema made from another keeps its checks and its reserved namespaces, and that the shard range is read by its property name. The changelog and the as-built record did not yet say, as the KDoc and the README did, that a problem never holds the text read for a key."
                  }
                ]
              },
              {
                "since": "2026-12-25T19:10:12Z",
                "ended": "2026-12-25T19:11:17Z",
                "endedBy": "document",
                "to": "document",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-25T19:11:17Z",
                  "note": "1 of 1 stage done"
                },
                "detail": "The two minor test gaps are filled. The core module's tests and test lint pass with 778 tests.",
                "remediation": {
                  "pass": 3,
                  "route": "on-the-spot",
                  "steps": [
                    {
                      "id": "fixes",
                      "name": "Fixes for Quality Review 3's findings",
                      "state": "done",
                      "finished": "2026-12-25T19:11:17Z",
                      "report": "The two minor test gaps are filled. The core module's tests and test lint pass with 778 tests."
                    }
                  ]
                },
                "qa": [
                  {
                    "pass": 3,
                    "verdict": "changes-requested",
                    "date": "2026-12-25",
                    "at": "2026-12-25T19:10:12Z",
                    "findings": {
                      "test": 2,
                      "code": 1
                    },
                    "severity": {
                      "minor": 3,
                      "other": 0
                    },
                    "route": "on-the-spot",
                    "report": "build/reports/tests/index.html",
                    "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/dda89436/tests/index.html",
                    "note": "All 817 tests this review ran, in 112 classes of three modules, passed, and none was skipped. It had 3 findings, all minor, one of them counted under code though the review found no defect there. Two test cases were missing: one for the checks that a schema made from another keeps, and one for reading a properties file. They touch the declared keys, where a value comes from, and the configuration tests, and were to be added on the spot, with no further review."
                  }
                ]
              }
            ]
          },
          "rowNames": {
            "secret": "`Secret`, the value that never prints itself",
            "config-failure": "`ConfigFailure` and `ConfigProblem`, every problem at once",
            "declared-keys": "The reader: declared keys, one pass",
            "names-and-sources": "Where a value comes from, and under which name",
            "unknown-keys": "Unknown keys under the prefix",
            "bot-config": "`BotConfig`, its builder and `load`",
            "fields-and-rules": "The twelve fields, their keys and the start-up rules",
            "core-events": "`CoreEvents`, with `config.loaded` and `config.unknown_key`",
            "configuration-tests": "The configuration tests and the canary",
            "events-table": "The operator's table of events",
            "readme-changelog": "The README and the changelog",
            "abi-dump-and-version": "The ABI dump and the version"
          },
          "recon": {
            "research": {
              "reconstructed": true,
              "ended": "2026-12-25",
              "trail": [
                {
                  "date": "2026-12-25",
                  "label": "Nothing to research; the plan next"
                }
              ],
              "milestones": [
                {
                  "date": "2026-12-06",
                  "label": "Research verified, in #4's run",
                  "ref": "../research/README.md",
                  "note": "written on this board at sized from #4's research summary, its findings on the configuration reader and architecture §2.1, with this unit's row in §13.1, and from the code at the baseline, which holds the parsers of #67 and the logging events of #68"
                }
              ]
            }
          }
        },
        "tests": {
          "updated": "2026-12-25T19:11:17Z",
          "added": [
            {
              "class": "SecretTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/SecretTest.kt",
              "tests": 4,
              "stage": "s1",
              "rows": [
                "secret",
                "configuration-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              }
            },
            {
              "class": "ConfigFailureTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigFailureTest.kt",
              "tests": 4,
              "stage": "s1",
              "rows": [
                "config-failure",
                "configuration-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              }
            },
            {
              "class": "ConfigSchemaTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigSchemaTest.kt",
              "tests": 10,
              "stage": "Quality Review 3 fixes",
              "rows": [
                "declared-keys",
                "unknown-keys",
                "configuration-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-25T19:10:53Z"
              }
            },
            {
              "class": "ConfigReadTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigReadTest.kt",
              "tests": 12,
              "stage": "Quality Review 1 fixes",
              "rows": [
                "declared-keys",
                "names-and-sources",
                "configuration-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              }
            },
            {
              "class": "ConfigEventsTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigEventsTest.kt",
              "tests": 8,
              "stage": "Quality Review 1 fixes",
              "rows": [
                "unknown-keys",
                "core-events",
                "configuration-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              }
            },
            {
              "class": "ConfigNamesDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/config/ConfigNamesDeterministicTest.kt",
              "tests": 7,
              "stage": "Quality Review 1 fixes",
              "rows": [
                "declared-keys",
                "names-and-sources",
                "unknown-keys",
                "configuration-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              }
            },
            {
              "class": "BotConfigTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/BotConfigTest.kt",
              "tests": 7,
              "stage": "s3",
              "rows": [
                "bot-config",
                "configuration-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              }
            },
            {
              "class": "BotConfigLoadTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/BotConfigLoadTest.kt",
              "tests": 8,
              "stage": "Quality Review 2 fixes",
              "rows": [
                "bot-config",
                "fields-and-rules",
                "configuration-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              }
            },
            {
              "class": "PrivilegedIntentsTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/PrivilegedIntentsTest.kt",
              "tests": 1,
              "stage": "s3",
              "rows": [
                "fields-and-rules",
                "configuration-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              }
            },
            {
              "class": "BotConfigRulesDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/config/BotConfigRulesDeterministicTest.kt",
              "tests": 3,
              "stage": "s3",
              "rows": [
                "fields-and-rules",
                "configuration-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              }
            },
            {
              "class": "ConfigPropertiesTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigPropertiesTest.kt",
              "tests": 3,
              "stage": "s4",
              "rows": [
                "names-and-sources",
                "configuration-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              }
            },
            {
              "class": "ConfigFilesIntegrationTest",
              "module": "bottools-core",
              "testSet": "integration",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/config/ConfigFilesIntegrationTest.kt",
              "tests": 7,
              "stage": "Quality Review 1 fixes",
              "rows": [
                "names-and-sources",
                "configuration-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              }
            },
            {
              "class": "LoggingEventsTableGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/logging/LoggingEventsTableGatingTest.kt",
              "tests": 3,
              "stage": "s5",
              "rows": [
                "events-table",
                "configuration-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              }
            },
            {
              "class": "ConfigGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/config/ConfigGatingTest.kt",
              "tests": 12,
              "stage": "Quality Review 3 fixes",
              "rows": [
                "config-failure",
                "declared-keys",
                "names-and-sources",
                "unknown-keys",
                "bot-config",
                "configuration-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-25T19:10:53Z"
              }
            },
            {
              "class": "ConfigPrivacyNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/config/ConfigPrivacyNonFunctionalTest.kt",
              "tests": 3,
              "stage": "s5",
              "rows": [
                "secret",
                "config-failure",
                "configuration-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              }
            }
          ],
          "amended": [
            {
              "class": "LoggingSurfaceTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/LoggingSurfaceTest.kt",
              "tests": 4,
              "stage": "s2",
              "rows": [
                "core-events"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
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
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalBotToolsApiTest.kt",
              "rows": []
            },
            {
              "class": "ExperimentalForInheritanceBotToolsApiTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 8,
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalForInheritanceBotToolsApiTest.kt",
              "rows": []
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
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/SupportedExtensionTest.kt",
              "rows": []
            },
            {
              "class": "BotToolsExceptionTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 9,
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/BotToolsExceptionTest.kt",
              "rows": []
            },
            {
              "class": "ValueFormatExceptionTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 11,
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/failure/ValueFormatExceptionTest.kt",
              "rows": []
            },
            {
              "class": "IdsTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/IdsTest.kt",
              "rows": []
            },
            {
              "class": "NameComparisonTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameComparisonTest.kt",
              "rows": []
            },
            {
              "class": "NameConstantTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstantTest.kt",
              "rows": []
            },
            {
              "class": "NameConstructorTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameConstructorTest.kt",
              "rows": []
            },
            {
              "class": "NameParseTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 7,
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/id/NameParseTest.kt",
              "rows": []
            },
            {
              "class": "EventCatalogueTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventCatalogueTest.kt",
              "rows": []
            },
            {
              "class": "EventFieldsTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventFieldsTest.kt",
              "rows": []
            },
            {
              "class": "EventLogTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 15,
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/logging/EventLogTest.kt",
              "rows": []
            },
            {
              "class": "FlatMapTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FlatMapTest.kt",
              "rows": []
            },
            {
              "class": "FoldFailureTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 8,
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/FoldFailureTest.kt",
              "rows": []
            },
            {
              "class": "RecoverFailureTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 9,
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/RecoverFailureTest.kt",
              "rows": []
            },
            {
              "class": "SuspendCatchingTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 13,
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/result/SuspendCatchingTest.kt",
              "rows": []
            },
            {
              "class": "SettingAccessTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 16,
              "result": {
                "state": "passed",
                "passed": 16,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingAccessTest.kt",
              "rows": []
            },
            {
              "class": "SettingTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 8,
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTest.kt",
              "rows": []
            },
            {
              "class": "SettingTextAccessTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 16,
              "result": {
                "state": "passed",
                "passed": 16,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/setting/SettingTextAccessTest.kt",
              "rows": []
            },
            {
              "class": "DataSetNameTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/DataSetNameTest.kt",
              "rows": []
            },
            {
              "class": "ErasureReportTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/ErasureReportTest.kt",
              "rows": []
            },
            {
              "class": "InMemoryAccountLinkStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 15,
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryAccountLinkStoreTest.kt",
              "rows": []
            },
            {
              "class": "InMemoryGuildSettingStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 11,
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryGuildSettingStoreTest.kt",
              "rows": []
            },
            {
              "class": "InMemoryJobStateStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 14,
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryJobStateStoreTest.kt",
              "rows": []
            },
            {
              "class": "InMemoryPluginKvStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 25,
              "result": {
                "state": "passed",
                "passed": 25,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryPluginKvStoreTest.kt",
              "rows": []
            },
            {
              "class": "InMemorySubscriptionStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 39,
              "result": {
                "state": "passed",
                "passed": 39,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemorySubscriptionStoreTest.kt",
              "rows": []
            },
            {
              "class": "InMemoryUserDataEraserTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 9,
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/InMemoryUserDataEraserTest.kt",
              "rows": []
            },
            {
              "class": "StorageExceptionTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StorageExceptionTest.kt",
              "rows": []
            },
            {
              "class": "StoragePagesTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 12,
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePagesTest.kt",
              "rows": []
            },
            {
              "class": "StoragePortsGateTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 2,
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoragePortsGateTest.kt",
              "rows": []
            },
            {
              "class": "StoredValuesTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 11,
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/StoredValuesTest.kt",
              "rows": []
            },
            {
              "class": "SuspendingAccountLinkStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 15,
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingAccountLinkStoreTest.kt",
              "rows": []
            },
            {
              "class": "SuspendingGuildSettingStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 11,
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingGuildSettingStoreTest.kt",
              "rows": []
            },
            {
              "class": "SuspendingJobStateStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 14,
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingJobStateStoreTest.kt",
              "rows": []
            },
            {
              "class": "SuspendingPluginKvStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 25,
              "result": {
                "state": "passed",
                "passed": 25,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingPluginKvStoreTest.kt",
              "rows": []
            },
            {
              "class": "SuspendingSubscriptionStoreTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 39,
              "result": {
                "state": "passed",
                "passed": 39,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingSubscriptionStoreTest.kt",
              "rows": []
            },
            {
              "class": "SuspendingUserDataEraserTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 9,
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/storage/SuspendingUserDataEraserTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 8,
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsBooleanTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsBooleanTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsDurationTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsDurationTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsEnumerationTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 11,
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsEnumerationTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsFailureTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 2,
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsFailureTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsIdsTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 8,
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsIdsTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsListTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 10,
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsListTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsRoundTripTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsRoundTripTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsSurfaceTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsSurfaceTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsTextTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsTextTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsWholeNumberTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecsWholeNumberTest.kt",
              "rows": []
            },
            {
              "class": "TextParserTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextParserTest.kt",
              "rows": []
            },
            {
              "class": "ValueFormatExceptionDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/failure/ValueFormatExceptionDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "IdsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/IdsDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "NameSyntaxDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 12,
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NameSyntaxDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "NamesDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/id/NamesDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "EventFieldKeysDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/logging/EventFieldKeysDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "LogTextDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/logging/LogTextDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "ResultsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/result/ResultsDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "SettingTextsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/setting/SettingTextsDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "ErasureReportDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/ErasureReportDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "PageLimitDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/PageLimitDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "RecordedTimeDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/RecordedTimeDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "StorageNamesDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StorageNamesDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "StoredTextDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/storage/StoredTextDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "CodecSupportDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/CodecSupportDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsBooleanDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsBooleanDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsDurationDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsDurationDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsEnumerationDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsEnumerationDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsIdsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsIdsDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsListDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsListDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsPhrasesDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsPhrasesDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsTextDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsTextDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsWholeNumberDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsWholeNumberDeterministicTest.kt",
              "rows": []
            },
            {
              "class": "ExperimentalForInheritanceBotToolsApiGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/annotation/ExperimentalForInheritanceBotToolsApiGatingTest.kt",
              "rows": []
            },
            {
              "class": "BotToolsExceptionGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/BotToolsExceptionGatingTest.kt",
              "rows": []
            },
            {
              "class": "ValueFormatExceptionGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/failure/ValueFormatExceptionGatingTest.kt",
              "rows": []
            },
            {
              "class": "IdsGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/IdsGatingTest.kt",
              "rows": []
            },
            {
              "class": "NamesGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/id/NamesGatingTest.kt",
              "rows": []
            },
            {
              "class": "EventLogGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/logging/EventLogGatingTest.kt",
              "rows": []
            },
            {
              "class": "ResultsGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/result/ResultsGatingTest.kt",
              "rows": []
            },
            {
              "class": "SettingGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "tests": 2,
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/setting/SettingGatingTest.kt",
              "rows": []
            },
            {
              "class": "InMemoryStorageGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "tests": 36,
              "result": {
                "state": "passed",
                "passed": 36,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/storage/InMemoryStorageGatingTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/text/TextCodecsGatingTest.kt",
              "rows": []
            },
            {
              "class": "IdsJdaIntegrationTest",
              "module": "bottools-core",
              "testSet": "integration",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/id/IdsJdaIntegrationTest.kt",
              "rows": []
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
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/JdaKtxLinkageTest.kt",
              "rows": []
            },
            {
              "class": "EventLogOutputIntegrationTest",
              "module": "bottools-core",
              "testSet": "integration",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/logging/EventLogOutputIntegrationTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsJdaIntegrationTest",
              "module": "bottools-core",
              "testSet": "integration",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/text/TextCodecsJdaIntegrationTest.kt",
              "rows": []
            },
            {
              "class": "BotToolsExceptionNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/failure/BotToolsExceptionNonFunctionalTest.kt",
              "rows": []
            },
            {
              "class": "NamesNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/id/NamesNonFunctionalTest.kt",
              "rows": []
            },
            {
              "class": "EventLogNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/logging/EventLogNonFunctionalTest.kt",
              "rows": []
            },
            {
              "class": "SettingPrivacyNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/setting/SettingPrivacyNonFunctionalTest.kt",
              "rows": []
            },
            {
              "class": "InMemoryStorageNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/InMemoryStorageNonFunctionalTest.kt",
              "rows": []
            },
            {
              "class": "StoredValuesNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "tests": 2,
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/storage/StoredValuesNonFunctionalTest.kt",
              "rows": []
            },
            {
              "class": "TextCodecsNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/text/TextCodecsNonFunctionalTest.kt",
              "rows": []
            },
            {
              "class": "ResultHelpersLinkageTest",
              "module": "bottools-data-sqlite",
              "testSet": "integration",
              "tests": 29,
              "result": {
                "state": "passed",
                "passed": 29,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/ResultHelpersLinkageTest.kt",
              "rows": []
            },
            {
              "class": "TextParserLinkageTest",
              "module": "bottools-data-sqlite",
              "testSet": "integration",
              "tests": 10,
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/TextParserLinkageTest.kt",
              "rows": []
            },
            {
              "class": "SerializationLinkageTest",
              "module": "bottools-stats",
              "testSet": "integration",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-25T19:10:12Z"
              },
              "path": "bottools-stats/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/SerializationLinkageTest.kt",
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
          },
          "rowNames": {
            "secret": "`Secret`, the value that never prints itself",
            "config-failure": "`ConfigFailure` and `ConfigProblem`, every problem at once",
            "declared-keys": "The reader: declared keys, one pass",
            "names-and-sources": "Where a value comes from, and under which name",
            "unknown-keys": "Unknown keys under the prefix",
            "bot-config": "`BotConfig`, its builder and `load`",
            "fields-and-rules": "The twelve fields, their keys and the start-up rules",
            "core-events": "`CoreEvents`, with `config.loaded` and `config.unknown_key`",
            "configuration-tests": "The configuration tests and the canary",
            "events-table": "The operator's table of events"
          }
        },
        "run": {
          "visits": [
            {
              "step": "interview",
              "label": "Interview · visit 1",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-25T16:39:04Z",
              "to": "2026-12-25T17:06:14Z",
              "ms": 1630000
            },
            {
              "step": "interview",
              "label": "Interview · visit 2",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-25T17:11:02Z",
              "to": "2026-12-25T17:11:34Z",
              "ms": 32000
            },
            {
              "step": "research",
              "label": "Research",
              "family": "planning",
              "shade": 67,
              "from": "2026-12-25T17:11:34Z",
              "to": "2026-12-25T17:11:34Z",
              "ms": 0
            },
            {
              "step": "plan",
              "label": "Plan",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-25T17:11:34Z",
              "to": "2026-12-25T18:24:08Z",
              "ms": 4354000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-25T18:24:08Z",
              "to": "2026-12-25T18:29:50Z",
              "ms": 342000
            },
            {
              "step": "implementation",
              "label": "Implementation",
              "family": "build",
              "shade": 100,
              "from": "2026-12-25T18:29:50Z",
              "to": "2026-12-25T18:46:15Z",
              "ms": 985000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-25T18:46:15Z",
              "to": "2026-12-25T18:53:05Z",
              "ms": 410000
            },
            {
              "step": "remediation",
              "label": "Correction",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-25T18:53:05Z",
              "to": "2026-12-25T18:55:58Z",
              "ms": 173000
            },
            {
              "step": "qa",
              "label": "Quality Review 2",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-25T18:55:58Z",
              "to": "2026-12-25T19:03:20Z",
              "ms": 442000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-25T19:03:20Z",
              "to": "2026-12-25T19:04:29Z",
              "ms": 69000
            },
            {
              "step": "qa",
              "label": "Quality Review 3",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-25T19:04:29Z",
              "to": "2026-12-25T19:10:12Z",
              "ms": 343000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 3",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-25T19:10:12Z",
              "to": "2026-12-25T19:11:17Z",
              "ms": 65000
            }
          ],
          "activeMs": 8845000,
          "untimed": 1,
          "rows": 13,
          "asBuilt": {
            "as-planned": 10,
            "amended": 2,
            "pending": 1
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "at": "2026-12-25T18:53:05Z",
              "findings": {
                "test": 10,
                "code": 0
              },
              "route": "remediation"
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "at": "2026-12-25T19:03:20Z",
              "findings": {
                "test": 2,
                "code": 2
              },
              "route": "remediation"
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "at": "2026-12-25T19:10:12Z",
              "findings": {
                "test": 2,
                "code": 1
              },
              "route": "on-the-spot"
            }
          ],
          "sized": "2026-12-25T16:39:04Z",
          "merged": null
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
              "hash": "994de053d3b0"
            }
          },
          {
            "text": "The reader returns every problem in one `ConfigFailure`.",
            "ref": "architecture.md#79-configuration",
            "excerpt": {
              "ref": "architecture.md#79-configuration",
              "heading": "7.9 Configuration",
              "paragraph": "Owns. `Secret`; the configuration failure; the reader; `BotConfig`, its values, its keys and its start-up validations.",
              "hash": "994de053d3b0"
            }
          },
          {
            "text": "The environment wins over the properties file.",
            "ref": "architecture.md#79-configuration",
            "excerpt": {
              "ref": "architecture.md#79-configuration",
              "heading": "7.9 Configuration",
              "paragraph": "Owns. `Secret`; the configuration failure; the reader; `BotConfig`, its values, its keys and its start-up validations.",
              "hash": "994de053d3b0"
            }
          },
          {
            "text": "The token is read from the environment or its `_FILE` form, never from the properties file.",
            "ref": "architecture.md#79-configuration",
            "excerpt": {
              "ref": "architecture.md#79-configuration",
              "heading": "7.9 Configuration",
              "paragraph": "Owns. `Secret`; the configuration failure; the reader; `BotConfig`, its values, its keys and its start-up validations.",
              "hash": "994de053d3b0"
            }
          },
          {
            "text": "`BotConfig` holds the privileged intents as names, with no JDA type in its signature.",
            "ref": "architecture.md#79-configuration",
            "excerpt": {
              "ref": "architecture.md#79-configuration",
              "heading": "7.9 Configuration",
              "paragraph": "Owns. `Secret`; the configuration failure; the reader; `BotConfig`, its values, its keys and its start-up validations.",
              "hash": "994de053d3b0"
            }
          },
          {
            "text": "`BotConfig.load` takes the key prefix as its first parameter.",
            "ref": "architecture.md#79-configuration",
            "excerpt": {
              "ref": "architecture.md#79-configuration",
              "heading": "7.9 Configuration",
              "paragraph": "Owns. `Secret`; the configuration failure; the reader; `BotConfig`, its values, its keys and its start-up validations.",
              "hash": "994de053d3b0"
            }
          },
          {
            "text": "An unknown key under the prefix is logged as the warning `config.unknown_key` and never returned.",
            "ref": "architecture.md#79-configuration",
            "excerpt": {
              "ref": "architecture.md#79-configuration",
              "heading": "7.9 Configuration",
              "paragraph": "Owns. `Secret`; the configuration failure; the reader; `BotConfig`, its values, its keys and its start-up validations.",
              "hash": "994de053d3b0"
            }
          },
          {
            "text": "`Secret`'s `toString` is constant.",
            "ref": "architecture.md#79-configuration",
            "excerpt": {
              "ref": "architecture.md#79-configuration",
              "heading": "7.9 Configuration",
              "paragraph": "Owns. `Secret`; the configuration failure; the reader; `BotConfig`, its values, its keys and its start-up validations.",
              "hash": "994de053d3b0"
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
              "hash": "275e0e9b04a5"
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
        "summary": "#72's run has started; it is not merged yet."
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
      "note": "nothing is published and no version moves; the units grow `bottools-core`'s public API, and its ABI dump where they add a declaration it records"
    },
    "none": null,
    "downstream": [
      {
        "who": "`bottools-core`",
        "kind": "artifact",
        "system": "kotlinbottools",
        "effect": "additive",
        "summary": "Its public API grows with the units, and its ABI dump with each declaration the dump records: those behind `@ExperimentalBotToolsApi`, the logging events among them, stay out of it, and the gated ports stay in it. It gains kotlin-logging 8.0.7 and slf4j-api 2.0.19 as `implementation` dependencies, on a consumer's runtime classpath only, and publishes no logging backend.",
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
        "summary": "The published-library convention skips the test-fixtures variants and fails on one in a generated `.module` file; the library convention declares logback as `testImplementation`; detekt excludes `testFixtures` sources from the rules test code trips, and leaves test sources alone in `InjectDispatcher` and comment lines in `MaxLineLength`. Every later change meets the new guards.",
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
        "summary": "Implement the six ports with `@OptIn` on the class, run the contract suite through core's test fixtures in its integration set, raise and test the four kinds `InMemoryStorage` cannot reach, test that it builds stored names through `parse` and reports a broken stored row as `Corrupt`, which the suite cannot, and meet what the ports pin: a stored `next_poll_at` with its due index, each row's subject, text in UTF-8 byte order, whole milliseconds and erasure counts by dataset name. If it adds the second event catalogue, before the WebTools adapter (#9) does, add the test that names are unique across catalogues.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The bot runtime (#7)",
        "need": "required",
        "system": "bot-runtime",
        "summary": "Map `BotConfig`'s intent names to `GatewayIntent` constants, turn a bare prefix in servers without `MESSAGE_CONTENT` into a start-up warning and a fall back to mention mode, add its nine event names to `CoreEvents` with the code that emits them, reject a duplicate setting key in its registry, compute a job's next due time after a failure and pass it to `recordFailure`, and let a plugin's own erasure report nothing by default, since the store already removes the plugin's stored entries.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "MagicBot",
        "need": "required",
        "system": null,
        "summary": "Its legacy import builds every name from data through `parse`, writes the legacy default role and welcome message under the new setting keys, builds each subscription's key through its kind's helpers with the person it is about as its subject and the cursor it starts from, carries every legacy account link, and settles what it does with an account, a target or a text the stores refuse.",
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
        "summary": "Three public non-suspend `inline` helpers over `Result`, and the non-inline `suspendCatching`, which lets a cancellation propagate only when the calling coroutine is no longer active. `foldFailure` throws a captured `CancellationException` wrapped in an `IllegalStateException`, so the coroutine that folds it fails.",
        "link": "architecture.md#72-failure-model-and-result-helpers"
      },
      {
        "surface": "The five ids and the six names",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "kotlinbottools",
        "summary": "`GuildId`, `UserId`, `ChannelId`, `RoleId` and `MessageId` over a `Long` that is never `0`, which the constructor refuses; `SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId` and `SettingKey` over text checked by one grammar, built from data only through `parse`. An owner's constant is an extension property with a getter on the name's companion.",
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
        "summary": "One supplied codec per value type: text, whole numbers, booleans, durations, the five ids, enums and lists, as six properties and seven factories whose every parameter is required. `encode` and `format` throw `IllegalArgumentException` for a value the codec cannot hold, and a factory throws it for an argument it cannot use.",
        "link": "architecture.md#74-text-parsing-and-codecs"
      },
      {
        "surface": "`Setting<T>` and typed access",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "kotlinbottools",
        "summary": "A final class over a `SettingKey`, a `TextCodec` and an optional default, with `read`, `write`, `readFormatted` and `writeParsed` as extension functions on `GuildSettingStore`. Every typed write, and every default, is checked by decoding the encoded value again, and one that fails the check throws `IllegalArgumentException`. Typed text that cannot be stored is a `ValueFormatException`, but for one case of a list (#91), which throws.",
        "link": "architecture.md#75-settings"
      },
      {
        "surface": "The six storage ports",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "experimental",
        "system": "storage",
        "summary": "`AccountLinkStore`, `SubscriptionStore`, `GuildSettingStore`, `JobStateStore`, `PluginKvStore` and `UserDataEraser`, every method `suspend` and returning `Result`; implementing one needs the opt-in `ExperimentalForInheritanceBotToolsApi` through `@SubclassOptInRequired`, until it graduates. A removal returns `Result<Boolean>`, `recordFailure` stores a job's next due time with the failure, and a page position from the scan of another plugin, guild or kind is refused. `subscribe` takes the cursor a new row starts from, `resume` takes the next poll time, and a change to a subscription that is not there returns `NotFound`. Within one scan of what is due, a subscription recorded as due already can be met again.",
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
        "summary": "The reference implementation of all six ports, and the values the ports carry: final classes that gain properties additively, and sealed values for what a stored column can hold. A key's text and an account hold 1 to 256 characters, a subscription's target 1 to 2048, and no stored text holds U+0000 or a broken surrogate pair. The job states are the dataset `core.job_states`.",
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
        "summary": "The event name, core's catalogue with `config.loaded` and `config.unknown_key`, and the emitter with its typed fields, which keeps kotlin-logging and slf4j out of every signature. No `Exception` reaches the caller of a logging call; an `Error` passes through.",
        "link": "architecture.md#710-logging-events"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "units": [
      {
        "unit": "failure-foundations",
        "basis": "as-built",
        "summary": "`bottools-core` gains, at Stable Core, the failure model every later unit fails with: the stackless `BotToolsException` and `ValueFormatException`, the `Result` helpers `foldFailure`, `flatMap` and `recoverFailure`, `suspendCatching`, and `ExperimentalForInheritanceBotToolsApi`, the marker that gates implementing a seam; `foldFailure` throws a captured cancellation wrapped in an `IllegalStateException`. The shared detekt configuration gains two source guards that hold every library module and every sample build, and loosens two default rules for test sources and comment lines. Nothing is published.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "`bottools-core` has never been released: its new API reaches consumers with its first release, and this unit publishes nothing"
        },
        "source": "64-failure-foundations/consequences.md §1 to §4",
        "link": "64-failure-foundations/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "`foldFailure` throws a captured `CancellationException` wrapped in an `IllegalStateException`, and later code maps a captured cancellation to a failure kind of its own before a chain ends in it.",
            "why": "Rethrown at the end of a chain, a captured cancellation ended the coroutine as if it had been cancelled and hid the failure.",
            "when": "#64 landing",
            "ref": "64-failure-foundations/plan.md#143-foldfailure-and-a-captured-cancellation"
          },
          {
            "what": "The shared detekt configuration loosens `InjectDispatcher` for test sources and `MaxLineLength` for comment lines in every library module, and a third new nested-build class proves it.",
            "why": "A test names the real dispatcher it runs on, and a row of a KDoc table cannot wrap.",
            "when": "#64 landing",
            "ref": "64-failure-foundations/final-implementation.md#43-maxlinelength-leaves-comment-lines-alone"
          },
          {
            "what": "The ABI dump records `flatMap`, `foldFailure` and `suspendCatching` under their own names and no line for `recoverFailure`, which the compiler marks synthetic.",
            "why": "The plan expected the four functions under mangled JVM names; a top-level function over `kotlin.Result` keeps its name here, and the validator leaves a synthetic member out.",
            "when": "#64 landing",
            "ref": "64-failure-foundations/final-implementation.md#34-the-compiled-facade"
          },
          {
            "what": "`bottools-core` gains gating, deterministic and nonfunctional tests for its four units, which every `check` runs.",
            "why": "Each unit is tested in every set that applies to it.",
            "when": "#64 landing",
            "ref": "64-failure-foundations/plan.md#145-the-gating-deterministic-and-nonfunctional-sets"
          }
        ]
      },
      {
        "unit": "test-fixtures-packaging",
        "basis": "as-built",
        "summary": "The build alone changes: `bottools.published-library` skips the three test-fixtures variants of any module that applies `java-test-fixtures`, `verifyNoPublishedTestFixtures`, a fourth check of what is published, runs in `check` and before every publication of the six published modules, and the shared detekt configuration leaves `src/testFixtures` alone in `InjectDispatcher` and nine rules that test code trips. No module applies the plugin yet, so every publication holds the five files it held before. Nothing is published.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "nothingPublished": true,
          "note": "no published artifact, ABI dump or version changes: the change is to the build alone"
        },
        "source": "65-test-fixtures-packaging/consequences.md §1 to §5",
        "link": "65-test-fixtures-packaging/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "`build-logic` gains three new component classes rather than two: `SampleProjectComponentTest` pins where the sample projects' test-fixtures factory puts the plugin and when it fails.",
            "why": "The plan named no test class for the factory; its behaviour is pinned beside the scan's and the check's.",
            "when": "#65 landing",
            "ref": "65-test-fixtures-packaging/final-implementation.md#42-the-tests-pin-cases-beyond-the-tables-of-plan-8"
          }
        ]
      },
      {
        "unit": "ids-and-names",
        "basis": "as-built",
        "summary": "`bottools-core` gains, at Stable Core, the package `com.spartanlabs.bottools.id`: the five snowflake ids, value classes over a `Long` that is never `0`, printed unsigned, and the six names, value classes over text in one grammar, each `Comparable` with a public companion that holds `parse`, which returns a `Result` and never throws. The grammar's validator is internal, and the later units call it for `EventName` and `DataSetName`. The ABI dump gains eleven classes and six companions, 202 lines, and loses none; no other module, build file or dependency changes. Nothing is published.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "`bottools-core` has never been released: the ids and the names reach consumers with its first release, and this unit publishes nothing"
        },
        "source": "66-ids-and-names/consequences.md §1 to §4",
        "link": "66-ids-and-names/consequences.md#1-published-artifacts",
        "changes": []
      },
      {
        "unit": "text-codecs",
        "basis": "as-built",
        "summary": "`bottools-core` gains the package `com.spartanlabs.bottools.text`: `TextParser`, a parse-only interface, and `TextCodec`, which adds a strict stored form, both Supported Extensions open for a consumer to implement, and `TextCodecs`, at Stable Core, which supplies a codec for booleans, bounded text, whole numbers, the five ids, durations, enums and lists. The codec classes are internal, and the ABI dump gains the `text` package's four classes, 34 lines, and loses none. No other module's API, build file or dependency changes, and nothing is published.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "`bottools-core` has never been released: the text parsing vocabulary reaches consumers with its first release, and this unit publishes nothing"
        },
        "source": "67-text-codecs/consequences.md §1 to §4",
        "link": "67-text-codecs/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "The cost of an oversized input is bounded in the number of list items read, not in the length of what is read: one long list item, or a long run of leading whitespace, is read through before the text is refused.",
            "why": "The plan said an oversized text costs a length comparison and an oversized list a bounded prefix. That holds for a text that does not open with whitespace and for a list of short items; the code is the plan's, and its documentation states the bound it gives.",
            "when": "#67 landing",
            "ref": "67-text-codecs/final-implementation.md#43-the-cost-of-an-oversized-input-is-bounded-by-what-the-codecs-read"
          }
        ]
      },
      {
        "unit": "logging-events",
        "basis": "as-built",
        "summary": "`bottools-core` gains the package `com.spartanlabs.bottools.logging`, all of it Experimental: `EventName`, `EventCatalogue`, `EventLog` and `EventFields`. Its runtime dependencies gain kotlin-logging 8.0.7 and slf4j-api 2.0.19, neither on a consumer's compile classpath, and the ABI dump does not change. In the build, every Kotlin module's tests can name logback's types. Nothing is published, and core's own first events come with the configuration unit (#72).",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "`bottools-core` has never been released: the logging events reach consumers with its first release, and this unit publishes nothing"
        },
        "source": "68-logging-events/consequences.md §1 to §4",
        "link": "68-logging-events/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "The API documentation and the changelog promise that no `Exception` reaches the caller of a logging call; an `Error` passes through.",
            "why": "The plan's changelog text said that logging an event never fails the caller, while its own design lets an `Error` through.",
            "when": "#68 landing",
            "ref": "68-logging-events/final-implementation.md#the-documentation-comments-and-the-changelog-say-more-than-the-plans-text"
          },
          {
            "what": "The direction marks stay in a text, so in some viewers a text can still move the punctuation beside it; the embeddings, overrides and isolates are replaced, as planned.",
            "why": "Replacing the marks would protect from nothing more and would damage ordinary Arabic and Hebrew text.",
            "when": "#68 landing",
            "ref": "68-logging-events/consequences.md#5-known-gaps"
          },
          {
            "what": "The timing case on a text of a million code points is to be watched in the build job: it ended once in an `InternalError` of the JDK.",
            "why": "The cause is not established. The case passed in 31 runs of its class on the same code.",
            "when": "#68 landing",
            "ref": "68-logging-events/final-implementation.md#33-what-the-heavier-cases-cost"
          }
        ]
      },
      {
        "unit": "storage-keyed-stores",
        "basis": "as-built",
        "summary": "`bottools-core` gains, at Stable Core to call, the package `com.spartanlabs.bottools.storage`: `StorageException` with its six kinds, `DataSetName`, the stores `AccountLinkStore`, `GuildSettingStore`, `JobStateStore` and `PluginKvStore` with their value types, and `InMemoryStorage`, which implements the four. Implementing a store is Experimental, behind `ExperimentalForInheritanceBotToolsApi`. The ABI dump gains 238 lines and loses none, and no dependency is added. The module is the first to apply `java-test-fixtures`, for the contract suite of 65 cases that the SQLite storage (#6) runs later; the fixtures stay unpublished. Nothing is published.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "`bottools-core` has never been released: the stores reach consumers with its first release, and this unit publishes nothing"
        },
        "source": "69-storage-keyed-stores/consequences.md §1 to §4",
        "link": "69-storage-keyed-stores/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "The contract suite an implementation must pass has 65 cases, not 59: three remove something from a store that holds nothing, and three hold a guild's scan to what a plugin's scan is held to.",
            "why": "`InMemoryStorage` has another path for a user, guild or plugin that was never written, and a store can read a guild's page by another query than a plugin's.",
            "when": "#69 landing",
            "ref": "69-storage-keyed-stores/final-implementation.md#three-contracts-have-more-cases"
          },
          {
            "what": "The SQLite storage's own tests also cover a stored name built through `parse` and a stored `0` read as an id the entry's owner lacks.",
            "why": "The suite writes only through the stores, so it cannot make a stored row that a name, an id or a value type refuses.",
            "when": "#69 landing",
            "ref": "69-storage-keyed-stores/consequences.md#6-follow-ups"
          },
          {
            "what": "The API reference says that an account identifies a person, that a plugin's value can be a secret, and that neither the types nor a store's contract encrypts them.",
            "why": "A consumer reads the API reference without the plan, so what stored data can reveal stands there.",
            "when": "#69 landing",
            "ref": "69-storage-keyed-stores/final-implementation.md#the-comments-say-more-than-the-plans-text-and-two-stand-above-the-kdoc"
          },
          {
            "what": "The API reference says that the time a call waits before `Busy` is the store's own bound, and that a store without one never returns this kind.",
            "why": "No store interface states a bound, so a caller reads there which stores can be busy.",
            "when": "#69 landing",
            "ref": "69-storage-keyed-stores/final-implementation.md#the-comments-say-more-than-the-plans-text-and-two-stand-above-the-kdoc"
          },
          {
            "what": "The API pages print the sequence diagram of `PluginKvStore` as its source text, in a code block.",
            "why": "The diagram was added beyond the plan, and nothing in the documentation build draws it. The list above it states the same rules in words.",
            "when": "#69 landing",
            "ref": "69-storage-keyed-stores/consequences.md#5-known-gaps"
          }
        ]
      },
      {
        "unit": "storage-subscriptions-and-erasure",
        "basis": "as-built",
        "summary": "`bottools-core` gains, at Stable Core to call, the last two of the six storage ports: `SubscriptionStore` with its value types, and `UserDataEraser`, which erases a person's or a guild's data in one step and returns an `ErasureReport`. Implementing either is Experimental, behind `ExperimentalForInheritanceBotToolsApi`, and the four `Flow` page helpers are Experimental too. `InMemoryStorage` implements all six ports, and the contract suite covers each, which meets the first acceptance criterion of #4. The ABI dump grows from 499 to 614 lines, and no dependency is added. Nothing is published.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "`bottools-core` has never been released: the subscriptions and the erasure reach consumers with its first release, and this unit publishes nothing"
        },
        "source": "71-storage-subscriptions-and-erasure/consequences.md §1 to §4",
        "link": "71-storage-subscriptions-and-erasure/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "The module's check gains 141 test cases, seven more than the 134 planned.",
            "why": "The Quality Reviews asked for three more smoke cases, two more load cases and two more cases for the page helpers. The `test` task runs 633 tests where the plan expects 626.",
            "when": "#71 landing",
            "ref": "71-storage-subscriptions-and-erasure/final-implementation.md#deviations"
          },
          {
            "what": "The API pages print the sequence diagram of `dueSubscriptionPages` as its source text too, as they do that of `SubscriptionStore`.",
            "why": "The diagram was added beyond the plan, because the organisation's documentation levels ask for one in the source of a coroutine flow that is not trivial. Nothing in the documentation build draws it; the text above it says the same in words.",
            "when": "#71 landing",
            "ref": "71-storage-subscriptions-and-erasure/consequences.md#5-known-gaps"
          },
          {
            "what": "Three more landed stores change, by their KDoc alone: `AccountLinkStore`, `GuildSettingStore` and `JobStateStore`. `AccountLinkStore` also says that a linked account can identify a person and that nothing there encrypts it.",
            "why": "A consumer reads the API reference without the plan, so what stored data can reveal stands there.",
            "when": "#71 landing",
            "ref": "71-storage-subscriptions-and-erasure/final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-three-more-landed-files-change"
          },
          {
            "what": "The API reference of each of the six ports says that where the work of a call runs is the implementation's choice, and that the caller resumes in its own coroutine context.",
            "why": "A caller relies on it, and no signature shows it.",
            "when": "#71 landing",
            "ref": "71-storage-subscriptions-and-erasure/final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-three-more-landed-files-change"
          },
          {
            "what": "The API reference of `UserDataEraser` says that no call undoes an erasure.",
            "why": "What cannot be undone stands where a consumer reads it.",
            "when": "#71 landing",
            "ref": "71-storage-subscriptions-and-erasure/final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-three-more-landed-files-change"
          },
          {
            "what": "The API reference of the four page helpers says that the flow runs in the coroutine context of its collector.",
            "why": "A caller relies on where the flow runs, and no signature shows it.",
            "when": "#71 landing",
            "ref": "71-storage-subscriptions-and-erasure/final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-three-more-landed-files-change"
          }
        ]
      },
      {
        "unit": "typed-settings",
        "basis": "as-built",
        "summary": "`bottools-core` gains, at Stable Core, the package `com.spartanlabs.bottools.setting`: the class `Setting`, which holds a setting's key, its codec and an optional default, and `read`, `write`, `readFormatted` and `writeParsed` on `GuildSettingStore`. Every typed write is checked by decoding the encoded value again. The ABI dump gains 17 lines and no line of it changes, and no store, dependency or build file changes. Nothing is published.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "`bottools-core` has never been released: the typed settings reach consumers with its first release, and this unit publishes nothing"
        },
        "source": "70-typed-settings/consequences.md §1 to §4",
        "link": "70-typed-settings/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "The module's check gains 53 test cases, four more than the 49 planned.",
            "why": "Quality Review 1 found three gaps in the tests, and four cases close them.",
            "when": "#70 landing",
            "ref": "70-typed-settings/final-implementation.md#the-tests-hold-four-more-cases-and-one-more-support-file"
          },
          {
            "what": "`writeParsed` can throw `IllegalArgumentException` for what a person typed, where the plan promises a failure: for a list whose element codec, a consumer's own, reads an item as a value with an empty stored form. Nothing is stored, and no element codec that `TextCodecs` supplies gives such a value.",
            "why": "`TextCodecs.list` accepts such an item in `parse` and refuses the list in `encode`. The defect is in the landed list codec and was found by hand on the final sources; #91 holds it.",
            "when": "#70 landing",
            "ref": "70-typed-settings/consequences.md#5-known-gaps"
          },
          {
            "what": "The API reference of the four functions says what a cancelled caller meets, that where the store's work runs is the store's choice, and that calls may be made at the same time from any thread, as the store allows.",
            "why": "A consumer reads the API reference without the plan, so what a caller of a typed function meets stands there.",
            "when": "#70 landing",
            "ref": "70-typed-settings/final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-that-of-storedtext-changes-too"
          },
          {
            "what": "The API reference of `readFormatted` and `writeParsed` says that what a codec throws against its contract reaches the caller unchanged. That of `read` and `write` does not say so of theirs.",
            "why": "A consumer reads the API reference without the plan, so what a caller of a typed function meets stands there. The gap on `read` and `write` is recorded with the known gaps.",
            "when": "#70 landing",
            "ref": "70-typed-settings/final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-that-of-storedtext-changes-too"
          },
          {
            "what": "The API reference of `read` and `writeParsed` says that no message of a failure holds the stored or the typed text, and that a failure of the store can have a cause, whose message is that of the layer below the store.",
            "why": "Whoever logs or shows a failure has to know what it can hold.",
            "when": "#70 landing",
            "ref": "70-typed-settings/final-implementation.md#the-kdoc-says-more-than-the-plans-text-and-that-of-storedtext-changes-too"
          }
        ]
      },
      {
        "unit": "configuration",
        "basis": "plan",
        "summary": "`bottools-core` gains the package `com.spartanlabs.bottools.config`. `Secret`, `ConfigFailure`, and `BotConfig` with its builder, its values and `load` are Stable Core; the reader for an application's own keys and `CoreEvents` are Experimental. `BotConfig.load` returns every problem of a configuration in one `Result`, which meets the second acceptance criterion of #4. The library logs its first two events, listed in `docs/logging-events.md`. The ABI dump grows from 631 to 769 lines, and no dependency is added. Nothing is published.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "`bottools-core` has never been released: the configuration reaches consumers with its first release, and this unit publishes nothing"
        },
        "source": "72-configuration/consequences.md §1 to §4",
        "link": "72-configuration/consequences.md#1-published-artifacts",
        "changes": []
      }
    ],
    "changes": [
      {
        "unit": "failure-foundations",
        "when": "#64 landing",
        "entry": "api.2",
        "system": "kotlinbottools",
        "what": "`foldFailure` throws a captured `CancellationException` as the cause of an `IllegalStateException`, so the coroutine that folds it fails instead of ending as if it had been cancelled; it rethrows every other failure that is not a `BotToolsException`. A chain's code maps a captured cancellation, an inner timeout's above all, to a failure kind of its own before it ends in `foldFailure`.",
        "why": "The design had `foldFailure` narrow a failure to the base and rethrow the rest, which ended a coroutine that folded a captured cancellation as if it had been cancelled; the design and the roadmap carry a dated note of 2026-12-13 on it.",
        "ref": "architecture.md#72-failure-model-and-result-helpers"
      },
      {
        "unit": "failure-foundations",
        "when": "#64 landing",
        "entry": "downstream.2",
        "system": "build-and-ci-skeleton",
        "what": "The shared detekt configuration also loosens two default rules in every library module and every sample build: `InjectDispatcher` leaves test sources alone, and `MaxLineLength` leaves comment lines alone.",
        "why": "A test names the real dispatcher it runs on, and a row of a KDoc table cannot wrap.",
        "ref": "64-failure-foundations/final-implementation.md#43-maxlinelength-leaves-comment-lines-alone"
      },
      {
        "unit": "test-fixtures-packaging",
        "when": "#65 landing",
        "none": true
      },
      {
        "unit": "ids-and-names",
        "when": "#66 landing",
        "entry": "api.3",
        "system": "kotlinbottools",
        "what": "An id is never `0`: each id's constructor throws `IllegalArgumentException` for `0` and accepts every other `Long`, so code that turns text or stored data into an id maps a `0` to the absence it stands for first.",
        "why": "The design gave the ids as value classes over `Long` and had only the id codecs reject `0`; JDA and the stored data use `0` to mark an absent id. The design carries a dated note of 2026-12-22 on it.",
        "ref": "architecture.md#73-ids-and-names"
      },
      {
        "unit": "ids-and-names",
        "when": "#66 landing",
        "entry": "api.3",
        "system": "kotlinbottools",
        "what": "An owner's constant for a name is written with a getter, so an invalid literal throws each time the constant is read, not at class initialisation; the owning module's test reads every constant it defines.",
        "why": "Kotlin allows no initializer on an extension property; the design had an invalid constant fail at class initialisation. The same dated note covers it.",
        "ref": "architecture.md#73-ids-and-names"
      },
      {
        "unit": "text-codecs",
        "when": "#67 landing",
        "entry": "api.5",
        "system": "kotlinbottools",
        "what": "The surface of `TextCodecs` is fixed as six properties and seven factories with every parameter required, and a factory throws `IllegalArgumentException`, when it is called, for an argument it cannot use.",
        "why": "The design named one codec per value type and gave no signature and no check of a factory's arguments. The same dated note covers it.",
        "ref": "architecture.md#74-text-parsing-and-codecs"
      },
      {
        "unit": "text-codecs",
        "when": "#67 landing",
        "entry": "api.5",
        "system": "kotlinbottools",
        "what": "A supplied codec's `encode` and `format` throw `IllegalArgumentException`, with a message that never holds the value, for a value the codec cannot hold, so a typed write through a supplied codec fails before anything is stored and needs no check of its own. A codec a consumer writes may refuse the same way and need not, so the typed settings (#70) are to check that one themselves.",
        "why": "The design left open what `encode` does with a value outside the codec's range. It carries a dated note of 2026-12-22 on it.",
        "ref": "architecture.md#74-text-parsing-and-codecs"
      },
      {
        "unit": "logging-events",
        "when": "#68 landing",
        "entry": "downstream.0",
        "system": "kotlinbottools",
        "what": "The ABI dump does not grow with this unit: all its declarations are Experimental, which the dump leaves out. A unit regenerates the dump only when it adds a declaration the dump records.",
        "why": "The design had every unit leave `main` with a larger dump. It carries a dated note of 2026-12-23 on it.",
        "ref": "architecture.md#131-the-units"
      },
      {
        "unit": "logging-events",
        "when": "#68 landing",
        "entry": "api.14",
        "system": "kotlinbottools",
        "what": "No `Exception` reaches the caller of a logging call, and an `Error` passes through.",
        "why": "The design said that emission never fails a caller. An `Error` is no failure of an event, and `suspendCatching` lets one through too.",
        "ref": "68-logging-events/consequences.md#23-documents-and-boards"
      },
      {
        "unit": "logging-events",
        "when": "#68 landing",
        "entry": "adaptation.0",
        "system": "storage",
        "what": "The test that event names are unique across catalogues comes with the second catalogue, in the SQLite storage (#6) or the WebTools adapter (#9), whichever first declares names of its own.",
        "why": "The design has one such test. This phase plans one catalogue, core's, so there is nothing yet to compare it with.",
        "ref": "68-logging-events/plan.md#no-check-that-names-are-unique-across-catalogues"
      },
      {
        "unit": "storage-keyed-stores",
        "when": "#69 landing",
        "entry": "api.7",
        "system": "storage",
        "what": "A removal returns `Result<Boolean>`: it succeeds either way, and says whether something was removed.",
        "why": "The design left open what removing something absent returns. It carries a dated note of 2026-12-23 on it.",
        "ref": "architecture.md#76-storage-ports"
      },
      {
        "unit": "storage-keyed-stores",
        "when": "#69 landing",
        "entry": "api.7",
        "system": "storage",
        "what": "`recordFailure` takes a job's next due time and stores it with the failure.",
        "why": "A bot that restarts then waits out the delay after a failure. The design had only a success store the next due time; the same dated note covers it.",
        "ref": "architecture.md#76-storage-ports"
      },
      {
        "unit": "storage-keyed-stores",
        "when": "#69 landing",
        "entry": "api.7",
        "system": "storage",
        "what": "A page position from the scan of another plugin or guild is refused with `IllegalArgumentException`.",
        "why": "The design said nothing of such a position. The same dated note covers it.",
        "ref": "architecture.md#76-storage-ports"
      },
      {
        "unit": "storage-keyed-stores",
        "when": "#69 landing",
        "entry": "api.9",
        "system": "storage",
        "what": "A key-value key's text and an account hold 1 to 256 characters, other stored texts have no length limit, and a text with U+0000 or a broken surrogate pair is refused with `IllegalArgumentException`.",
        "why": "The design called a key's text bounded and gave no bound, and no rule for the characters. The same dated note covers it.",
        "ref": "architecture.md#76-storage-ports"
      },
      {
        "unit": "storage-keyed-stores",
        "when": "#69 landing",
        "entry": "api.9",
        "system": "storage",
        "what": "The job states are a dataset of their own, `core.job_states`, the name a job's `NotFound` carries.",
        "why": "The design's list of datasets is the erasure report's, which has no job states. The same dated note covers it.",
        "ref": "architecture.md#76-storage-ports"
      },
      {
        "unit": "storage-keyed-stores",
        "when": "#69 landing",
        "entry": "adaptation.0",
        "system": "storage",
        "what": "The SQLite storage tests by itself that it builds stored names through `parse` and reports a broken stored row as `Corrupt`.",
        "why": "The design had the contract suite hold a store to it. The suite writes only through the stores, so it cannot make such a row.",
        "ref": "69-storage-keyed-stores/consequences.md#5-known-gaps"
      },
      {
        "unit": "storage-keyed-stores",
        "when": "#69 landing",
        "entry": "adaptation.1",
        "system": "storage",
        "what": "The bot runtime computes a job's next due time after a failure and passes it to `recordFailure`.",
        "why": "The store keeps the time it is given and holds no rule for the delay.",
        "ref": "69-storage-keyed-stores/consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "unit": "storage-keyed-stores",
        "when": "#69 landing",
        "entry": "adaptation.2",
        "system": null,
        "what": "MagicBot's import settles what it does with an account or a text the stores refuse.",
        "why": "The rule for stored texts makes `link` and `set` throw for one.",
        "ref": "69-storage-keyed-stores/consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "unit": "storage-subscriptions-and-erasure",
        "when": "#71 landing",
        "entry": "api.7",
        "system": "storage",
        "what": "A subscription recorded during a scan of what is due, with a next poll time that is already due, can be met again in the same scan.",
        "why": "The next poll time is part of the scan's order. The design had every row met at most once within a scan. It carries a dated note of 2026-12-24 on it.",
        "ref": "architecture.md#76-storage-ports"
      },
      {
        "unit": "storage-subscriptions-and-erasure",
        "when": "#71 landing",
        "entry": "api.7",
        "system": "storage",
        "what": "`subscribe` takes the cursor a new row starts from, and a row that is there keeps its own.",
        "why": "An import then carries a cursor over, and a second run resets none. The design named no starting cursor. The same dated note covers it.",
        "ref": "architecture.md#76-storage-ports"
      },
      {
        "unit": "storage-subscriptions-and-erasure",
        "when": "#71 landing",
        "entry": "api.7",
        "system": "storage",
        "what": "`resume` takes the time of the next poll. It clears the last error, as a recorded success does, and a pause keeps its reason there.",
        "why": "The design left open when a resumed row is polled next and what clears the last error. The same dated note covers it.",
        "ref": "architecture.md#76-storage-ports"
      },
      {
        "unit": "storage-subscriptions-and-erasure",
        "when": "#71 landing",
        "entry": "api.7",
        "system": "storage",
        "what": "A change to a subscription that is not there returns `NotFound` of `core.subscriptions` and makes none.",
        "why": "A poll that was under way then cannot bring back a row that was removed or erased. The design did not say what such a change does. The same dated note covers it.",
        "ref": "architecture.md#76-storage-ports"
      },
      {
        "unit": "storage-subscriptions-and-erasure",
        "when": "#71 landing",
        "entry": "api.7",
        "system": "storage",
        "what": "A page position from the due scan of another kind is refused with `IllegalArgumentException`.",
        "why": "The keyed stores refuse a position of another plugin or guild in the same way. The same dated note covers it.",
        "ref": "architecture.md#76-storage-ports"
      },
      {
        "unit": "storage-subscriptions-and-erasure",
        "when": "#71 landing",
        "entry": "api.9",
        "system": "storage",
        "what": "A subscription's target holds 1 to 2048 characters. A cursor, an error and the reason of a pause have no length limit and may be empty, and the rule for the characters of a stored text holds for all of them.",
        "why": "The design called the target bounded and gave no bound. The same dated note covers it.",
        "ref": "architecture.md#76-storage-ports"
      },
      {
        "unit": "storage-subscriptions-and-erasure",
        "when": "#71 landing",
        "entry": "adaptation.1",
        "system": "bot-runtime",
        "what": "A plugin's own erasure can report nothing by default in the bot runtime.",
        "why": "The parent design has that default remove the plugin's stored entries, and the store's erasure already removes them.",
        "ref": "71-storage-subscriptions-and-erasure/consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "unit": "storage-subscriptions-and-erasure",
        "when": "#71 landing",
        "entry": "adaptation.2",
        "system": null,
        "what": "MagicBot's import writes each subscription with the cursor it starts from, and settles what it does with a target outside 1 to 2048 characters.",
        "why": "`subscribe` takes the starting cursor, and a target outside its rule makes the call throw.",
        "ref": "71-storage-subscriptions-and-erasure/consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "unit": "typed-settings",
        "when": "#70 landing",
        "entry": "api.6",
        "system": "kotlinbottools",
        "what": "Every typed write, and the constructor of a `Setting` with a default, checks that the encoded value decodes again, for every codec, the supplied ones included. A value that fails the check throws `IllegalArgumentException`, and nothing is stored.",
        "why": "The design had a write encode and store, and its note on the codecs held that a write through a supplied codec needs no check of its own. A supplied list can hold a consumer's element codec, and one rule needs no mark on the supplied codecs. The design carries a dated note of 2026-12-24 on it.",
        "ref": "architecture.md#75-settings"
      },
      {
        "unit": "typed-settings",
        "when": "#70 landing",
        "entry": "api.6",
        "system": "kotlinbottools",
        "what": "A `Corrupt` of the typed read names the setting's key and carries the codec's failure as its cause.",
        "why": "The design said only that stored text that does not decode is `Corrupt`. The same dated note covers it.",
        "ref": "architecture.md#75-settings"
      },
      {
        "unit": "typed-settings",
        "when": "#70 landing",
        "entry": "api.6",
        "system": "kotlinbottools",
        "what": "Typed text whose stored form holds U+0000 or an unpaired surrogate is a `ValueFormatException` of `writeParsed`. The same value given to `write` throws `IllegalArgumentException`.",
        "why": "The design said nothing of typed text that parses and that no store takes. The same dated note covers it.",
        "ref": "architecture.md#75-settings"
      },
      {
        "unit": "typed-settings",
        "when": "#70 landing",
        "entry": "api.6",
        "system": "kotlinbottools",
        "what": "`writeParsed` throws `IllegalArgumentException` for typed text of a list whose element codec, a consumer's own, reads an item as a value with an empty stored form.",
        "why": "The design has a parsed value always held. The landed list codec accepts such an item in `parse` and refuses the list in `encode`; #91 holds the defect.",
        "ref": "70-typed-settings/consequences.md#5-known-gaps"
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
  "notes": {
    "corrections": [
      {
        "what": "The configuration is named among the systems, with its own board: the part of the bot runtime that #72 builds.",
        "when": "2026-12-25"
      }
    ]
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "kotlinbottools": "../../../dashboards/index.html",
      "storage": "../../../dashboards/storage/index.html",
      "ids-and-names": "../../../dashboards/ids-and-names/index.html",
      "text-codecs": "../../../dashboards/text-codecs/index.html",
      "settings": "../../../dashboards/settings/index.html",
      "logging-events": "../../../dashboards/logging-events/index.html",
      "configuration": "../../../dashboards/configuration/index.html"
    }
  }
}
);
