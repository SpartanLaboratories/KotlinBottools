/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 94,
  "slug": "94-bottools-and-magicbot",
  "folder": "docs/plans/94-bottools-and-magicbot",
  "kind": "tracking",
  "title": "Bottools and magicbot",
  "issueTitle": "Roadmap: bottools and MagicBot",
  "function": "The library and its first consumer are planned together but tracked apart. #1 holds the library's phases and a roadmap for both; SpartanLaboratories/MagicBot#1 holds MagicBot's phases and has no plan in its own repository. Each side waits on the other: #16 needs MagicBot's first four phases, and those need the library's. What this run does is being written from the documents.",
  "status": "planned",
  "sized": "2026-12-25T23:25:48Z",
  "parent": null,
  "fixOf": null,
  "branch": null,
  "baseline": {
    "ref": "main",
    "sha": "9af37daa20231e69b41b8e7ef01e8dfc0a0eaeee",
    "date": "2026-12-25"
  },
  "asBuilt": null,
  "systems": [],
  "wip": {
    "step": "architecture",
    "since": "2026-12-26T01:29:14Z",
    "updated": "2026-12-26T03:25:14Z",
    "detail": "The design is accepted after its check: one order of 36 entries over nine units in four repositories, with corrections to the needs between entries, the steps that hold one back, the values of the GitHub Project and the wording of the issues it amends.",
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
      "considered"
    ],
    "questions": [
      {
        "question": "central-snapshot-repository",
        "rows": [],
        "findings": "research/central-snapshot-repository.md",
        "state": "complete",
        "started": "2026-12-26T00:30:24Z",
        "returned": "2026-12-26T00:30:42Z"
      },
      {
        "question": "snapshot-automation",
        "rows": [],
        "findings": "research/snapshot-automation.md",
        "state": "complete",
        "started": "2026-12-26T00:30:24Z",
        "returned": "2026-12-26T01:05:53Z"
      },
      {
        "question": "composite-with-the-build-framework",
        "rows": [],
        "findings": "research/composite-with-the-build-framework.md",
        "state": "complete",
        "started": "2026-12-26T00:30:24Z",
        "returned": "2026-12-26T01:05:53Z"
      },
      {
        "question": "discord-before-going-live",
        "rows": [],
        "findings": "research/discord-before-going-live.md",
        "state": "complete",
        "started": "2026-12-26T00:30:24Z",
        "returned": "2026-12-26T01:05:53Z"
      },
      {
        "question": "dota-2-sources-today",
        "rows": [],
        "findings": "research/dota-2-sources-today.md",
        "state": "complete",
        "started": "2026-12-26T00:30:24Z",
        "returned": "2026-12-26T01:05:53Z"
      },
      {
        "question": "later-game-and-weather-sources-today",
        "rows": [],
        "findings": "research/later-game-and-weather-sources-today.md",
        "state": "complete",
        "started": "2026-12-26T00:30:24Z",
        "returned": "2026-12-26T01:05:53Z"
      },
      {
        "question": "project-over-several-repositories",
        "rows": [],
        "findings": "research/project-over-several-repositories.md",
        "state": "complete",
        "started": "2026-12-26T00:30:24Z",
        "returned": "2026-12-26T01:05:53Z"
      }
    ],
    "research": {
      "phase": "complete",
      "drafted": 0,
      "since": {
        "planning": "2026-12-26T00:02:51Z",
        "research": "2026-12-26T00:30:24Z",
        "verification": "2026-12-26T01:07:34Z",
        "complete": "2026-12-26T01:29:14Z"
      }
    },
    "interview": [
      {
        "text": "What has to be tried live before the library's 1.0.0 goes out?",
        "options": [
          "In each of MagicBot's first four issues, as written",
          "In one live-check issue of its own that holds the library's release back",
          "After the library's release, before MagicBot's own 1.0.0"
        ],
        "answer": null,
        "asked": "2026-12-25T23:54:33Z",
        "answered": "2026-12-25T23:57:07Z"
      },
      {
        "text": "When does the real import of the old bots' data run, and when are the old copies deleted?",
        "options": [
          "Inside MagicBot#4, before 1.0.0, as written",
          "After MagicBot 1.0.0, as an issue of its own, on the machine that will host the bot",
          "With the live check, the copies kept until the bot is hosted and backed up"
        ],
        "answer": null,
        "asked": "2026-12-25T23:54:33Z",
        "answered": "2026-12-25T23:57:07Z"
      },
      {
        "text": "How far does this roadmap go, and is the desktop manager in it?",
        "options": [
          "Everything both tracking issues hold, except the desktop manager",
          "Up to MagicBot 1.0.0 and the archiving of the predecessors",
          "Everything, the desktop manager included as the last unit"
        ],
        "answer": null,
        "asked": "2026-12-25T23:54:33Z",
        "answered": "2026-12-25T23:57:07Z"
      },
      {
        "text": "Are pre-release snapshots on Maven Central still wanted?",
        "options": [
          "No",
          "Yes, published by hand after each library phase",
          "Yes, published automatically"
        ],
        "answer": null,
        "asked": "2026-12-25T23:54:33Z",
        "answered": "2026-12-25T23:57:07Z"
      }
    ],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [],
    "event": {
      "name": "plan-stage",
      "at": "2026-12-26T03:25:14Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-25T23:25:48Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-25T23:25:48Z",
          "ended": "2026-12-25T23:54:33Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-25T23:25:48Z"
          },
          "detail": "One roadmap across the library, MagicBot and the shared build: the order of the units, the links between them, the releases and the shared work.",
          "interview": [
            {
              "text": "What has to be tried live before the library's 1.0.0 goes out?",
              "options": [
                "In each of MagicBot's first four issues, as written",
                "In one live-check issue of its own that holds the library's release back",
                "After the library's release, before MagicBot's own 1.0.0"
              ],
              "answer": null,
              "asked": "2026-12-25T23:54:33Z",
              "answered": "2026-12-25T23:57:07Z"
            },
            {
              "text": "When does the real import of the old bots' data run, and when are the old copies deleted?",
              "options": [
                "Inside MagicBot#4, before 1.0.0, as written",
                "After MagicBot 1.0.0, as an issue of its own, on the machine that will host the bot",
                "With the live check, the copies kept until the bot is hosted and backed up"
              ],
              "answer": null,
              "asked": "2026-12-25T23:54:33Z",
              "answered": "2026-12-25T23:57:07Z"
            },
            {
              "text": "How far does this roadmap go, and is the desktop manager in it?",
              "options": [
                "Everything both tracking issues hold, except the desktop manager",
                "Up to MagicBot 1.0.0 and the archiving of the predecessors",
                "Everything, the desktop manager included as the last unit"
              ],
              "answer": null,
              "asked": "2026-12-25T23:54:33Z",
              "answered": "2026-12-25T23:57:07Z"
            },
            {
              "text": "Are pre-release snapshots on Maven Central still wanted?",
              "options": [
                "No",
                "Yes, published by hand after each library phase",
                "Yes, published automatically"
              ],
              "answer": null,
              "asked": "2026-12-25T23:54:33Z",
              "answered": "2026-12-25T23:57:07Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-25T23:57:07Z",
          "ended": "2026-12-26T00:02:51Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "resumed",
            "at": "2026-12-25T23:57:07Z"
          },
          "detail": "One live-check issue holds the library's 1.0.0 back; the real import of the old data runs after MagicBot 1.0.0, in an issue of its own outside the roadmap; the roadmap takes in everything both tracking issues hold except the desktop manager; pre-release snapshots are published automatically, and the release process changes for that before the library's release.",
          "interview": [
            {
              "text": "What has to be tried live before the library's 1.0.0 goes out?",
              "options": [
                "In each of MagicBot's first four issues, as written",
                "In one live-check issue of its own that holds the library's release back",
                "After the library's release, before MagicBot's own 1.0.0"
              ],
              "answer": null,
              "asked": "2026-12-25T23:54:33Z",
              "answered": "2026-12-25T23:57:07Z"
            },
            {
              "text": "When does the real import of the old bots' data run, and when are the old copies deleted?",
              "options": [
                "Inside MagicBot#4, before 1.0.0, as written",
                "After MagicBot 1.0.0, as an issue of its own, on the machine that will host the bot",
                "With the live check, the copies kept until the bot is hosted and backed up"
              ],
              "answer": null,
              "asked": "2026-12-25T23:54:33Z",
              "answered": "2026-12-25T23:57:07Z"
            },
            {
              "text": "How far does this roadmap go, and is the desktop manager in it?",
              "options": [
                "Everything both tracking issues hold, except the desktop manager",
                "Up to MagicBot 1.0.0 and the archiving of the predecessors",
                "Everything, the desktop manager included as the last unit"
              ],
              "answer": null,
              "asked": "2026-12-25T23:54:33Z",
              "answered": "2026-12-25T23:57:07Z"
            },
            {
              "text": "Are pre-release snapshots on Maven Central still wanted?",
              "options": [
                "No",
                "Yes, published by hand after each library phase",
                "Yes, published automatically"
              ],
              "answer": null,
              "asked": "2026-12-25T23:54:33Z",
              "answered": "2026-12-25T23:57:07Z"
            }
          ]
        }
      ],
      "research": [
        {
          "since": "2026-12-26T00:02:51Z",
          "ended": "2026-12-26T01:29:14Z",
          "endedBy": "researched",
          "to": "architecture",
          "event": {
            "name": "verification-started",
            "at": "2026-12-26T01:07:34Z"
          },
          "detail": "Research: verifying 7 findings.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-26T00:02:51Z",
              "research": "2026-12-26T00:30:24Z",
              "verification": "2026-12-26T01:07:34Z",
              "complete": "2026-12-26T01:29:14Z"
            }
          },
          "questions": [
            {
              "question": "central-snapshot-repository",
              "rows": [],
              "findings": "research/central-snapshot-repository.md",
              "state": "complete",
              "started": "2026-12-26T00:30:24Z",
              "returned": "2026-12-26T00:30:42Z"
            },
            {
              "question": "snapshot-automation",
              "rows": [],
              "findings": "research/snapshot-automation.md",
              "state": "complete",
              "started": "2026-12-26T00:30:24Z",
              "returned": "2026-12-26T01:05:53Z"
            },
            {
              "question": "composite-with-the-build-framework",
              "rows": [],
              "findings": "research/composite-with-the-build-framework.md",
              "state": "complete",
              "started": "2026-12-26T00:30:24Z",
              "returned": "2026-12-26T01:05:53Z"
            },
            {
              "question": "discord-before-going-live",
              "rows": [],
              "findings": "research/discord-before-going-live.md",
              "state": "complete",
              "started": "2026-12-26T00:30:24Z",
              "returned": "2026-12-26T01:05:53Z"
            },
            {
              "question": "dota-2-sources-today",
              "rows": [],
              "findings": "research/dota-2-sources-today.md",
              "state": "complete",
              "started": "2026-12-26T00:30:24Z",
              "returned": "2026-12-26T01:05:53Z"
            },
            {
              "question": "later-game-and-weather-sources-today",
              "rows": [],
              "findings": "research/later-game-and-weather-sources-today.md",
              "state": "complete",
              "started": "2026-12-26T00:30:24Z",
              "returned": "2026-12-26T01:05:53Z"
            },
            {
              "question": "project-over-several-repositories",
              "rows": [],
              "findings": "research/project-over-several-repositories.md",
              "state": "complete",
              "started": "2026-12-26T00:30:24Z",
              "returned": "2026-12-26T01:05:53Z"
            }
          ]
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
    "landing": null,
    "waits": [
      {
        "step": "interview",
        "since": "2026-12-25T23:54:33Z",
        "ended": "2026-12-25T23:57:07Z",
        "by": "halted"
      }
    ],
    "architecture": {
      "stages": [
        {
          "id": "write",
          "state": "done",
          "started": "2026-12-26T01:29:14Z",
          "finished": "2026-12-26T02:51:22Z",
          "report": "The design is drafted: eight units and one order over 36 entries in four repositories, with every need marked as met by landing or by a published version, the releases with their tags, and the steps a person takes before an entry."
        },
        {
          "id": "check",
          "state": "done",
          "started": "2026-12-26T02:51:22Z",
          "finished": "2026-12-26T03:25:14Z",
          "report": "The design is accepted after its check: one order of 36 entries over nine units in four repositories, with corrections to the needs between entries, the steps that hold one back, the values of the GitHub Project and the wording of the issues it amends.",
          "result": "accepted"
        },
        {
          "id": "report",
          "state": "current",
          "started": "2026-12-26T03:25:14Z"
        },
        {
          "id": "consequences",
          "state": "todo"
        }
      ]
    }
  },
  "milestones": [],
  "trail": [
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (Four decisions on the roadmap's scope and releases)"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Research started: `central-snapshot-repository`, `snapshot-automation`, `composite-with-the-build-framework`, `discord-before-going-live`, `dota-2-sources-today`, `later-game-and-weather-sources-today`, `project-over-several-repositories`"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Research returned: `central-snapshot-repository`",
      "ref": "research/central-snapshot-repository.md"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Research returned: `later-game-and-weather-sources-today`",
      "ref": "research/later-game-and-weather-sources-today.md"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Research returned: `dota-2-sources-today`",
      "ref": "research/dota-2-sources-today.md"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Research returned: `discord-before-going-live`",
      "ref": "research/discord-before-going-live.md"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Research returned: `project-over-several-repositories`",
      "ref": "research/project-over-several-repositories.md"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Research returned: `snapshot-automation`",
      "ref": "research/snapshot-automation.md"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Research returned: `composite-with-the-build-framework`",
      "ref": "research/composite-with-the-build-framework.md"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Verification started: 7 findings"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Research verified; the architecture next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-26",
      "column": "considered",
      "label": "Architecture stage: check/accept · write: done — The design is drafted: eight units and one order over 36 entries in four repositories, with every need marked as met by landing or by a published version, the releases with their tags, and the steps a person takes before an entry."
    },
    {
      "date": "2026-12-26",
      "column": "considered",
      "label": "Architecture stage: report · check/accept: accepted — The design is accepted after its check: one order of 36 entries over nine units in four repositories, with corrections to the needs between entries, the steps that hold one back, the values of the GitHub Project and the wording of the issues it amends."
    }
  ],
  "rows": [],
  "impact": null,
  "tests": null,
  "roadmap": null,
  "followUps": [],
  "documents": [],
  "notes": {},
  "spans": "repositories",
  "foundation": {
    "at": "2026-12-25T23:25:48Z",
    "function": "The library and its first consumer are planned together but tracked apart. #1 holds the library's phases and a roadmap for both; SpartanLaboratories/MagicBot#1 holds MagicBot's phases and has no plan in its own repository. Each side waits on the other: #16 needs MagicBot's first four phases, and those need the library's. What this run does is being written from the documents."
  },
  "issueBoards": {
    "1": "../1-bottools-consolidation/dashboard.html"
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html"
  }
}
);
