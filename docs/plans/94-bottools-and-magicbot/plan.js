/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 94,
  "slug": "94-bottools-and-magicbot",
  "folder": "docs/plans/94-bottools-and-magicbot",
  "kind": "tracking",
  "title": "bottools and MagicBot",
  "issueTitle": "Roadmap: bottools and MagicBot",
  "function": "KotlinBottools #94 puts the work on the `bottools` library and on MagicBot, the bot built on it, into one order over four repositories, to the `1.0.0` of each and through the releases planned after it. It waits on nine units: #1 and SpartanLaboratories/MagicBot#1, the two tracking issues, which keep their own phases, and seven issues beside them for the release process, the shared build, two corrections in the library and MagicBot's site. Walked one by one the order has 39 entries in nine stages: groundwork, the library's core, MagicBot's design and its needs, the bot's first start, statistics, plugins, the bot complete, the release of `1.0.0`, and what follows it. MagicBot is designed on the core as built, a person tries the bot in a test server before the library is released, and the predecessors' real data stays outside. The roadmap builds nothing itself and closes once its units have.",
  "status": "building",
  "sized": "2026-12-25T23:25:48Z",
  "parent": null,
  "fixOf": null,
  "branch": "docs/issue-94-bottools-and-magicbot",
  "baseline": {
    "ref": "main",
    "sha": "9af37daa20231e69b41b8e7ef01e8dfc0a0eaeee",
    "date": "2026-12-25"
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
      "slug": "text-codecs",
      "name": "Text parsing and codecs",
      "slot": 10,
      "top": "Text parsing and codecs",
      "status": "built",
      "board": "docs/dashboards/text-codecs/index.html"
    },
    {
      "slug": "another-repository",
      "name": "Another repository",
      "slot": 0,
      "top": "Another repository",
      "status": "built",
      "board": null
    }
  ],
  "wip": {
    "step": "implementation",
    "since": "2026-12-26T16:22:39Z",
    "updated": "2026-12-28T00:40:30Z",
    "detail": "4 of 9 units landed; #1 in progress; SpartanLaboratories/.github#47 up next.",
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
    "current": [],
    "questions": [],
    "research": null,
    "interview": [
      {
        "text": "What has to be tried live before the library's 1.0.0 goes out?",
        "options": [
          "In each of MagicBot's first four issues, as written",
          "In one live-check issue of its own that holds the library's release back",
          "After the library's release, before MagicBot's own 1.0.0"
        ],
        "answer": "one live-check issue of its own, which holds the library's `1.0.0` back",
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
        "answer": "after MagicBot `1.0.0`, in an issue of its own outside the roadmap",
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
        "answer": "everything both tracking issues hold, except the desktop manager",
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
        "answer": "yes, published automatically; the release process changes for that first",
        "asked": "2026-12-25T23:54:33Z",
        "answered": "2026-12-25T23:57:07Z"
      }
    ],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [],
    "event": {
      "name": "sub-issues-filed",
      "at": "2026-12-26T07:13:09Z",
      "note": "final: filing done"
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
              "answer": "one live-check issue of its own, which holds the library's `1.0.0` back",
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
              "answer": "after MagicBot `1.0.0`, in an issue of its own outside the roadmap",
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
              "answer": "everything both tracking issues hold, except the desktop manager",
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
              "answer": "yes, published automatically; the release process changes for that first",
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
              "answer": "one live-check issue of its own, which holds the library's `1.0.0` back",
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
              "answer": "after MagicBot `1.0.0`, in an issue of its own outside the roadmap",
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
              "answer": "everything both tracking issues hold, except the desktop manager",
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
              "answer": "yes, published automatically; the release process changes for that first",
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
      ],
      "architecture": [
        {
          "since": "2026-12-26T01:29:14Z",
          "ended": "2026-12-26T03:33:19Z",
          "endedBy": "halted",
          "to": "architecture",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-26T03:25:14Z"
          },
          "detail": "The design is accepted after its check: one order of 36 entries over nine units in four repositories, with corrections to the needs between entries, the steps that hold one back, the values of the GitHub Project and the wording of the issues it amends.",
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
          },
          "held": true,
          "asked": [
            {
              "text": "How are the last steps around the library's 1.0.0 cut?",
              "options": [
                "A separate change, then the live check, then a release that changes only the version",
                "One issue that does all of it"
              ],
              "answer": "as separate steps: a change, then the live check, then a release that changes only the version",
              "asked": "2026-12-26T03:33:19Z",
              "answered": "2026-12-26T04:23:56Z"
            },
            {
              "text": "Which tag does the first release get?",
              "options": [
                "1.0.0",
                "v1.0.0"
              ],
              "answer": "`1.0.0`",
              "asked": "2026-12-26T03:33:19Z",
              "answered": "2026-12-26T04:23:56Z"
            },
            {
              "text": "Do snapshots go on after 1.0.0?",
              "options": [
                "They rest until a snapshot version is set again",
                "They go on after each release"
              ],
              "answer": "they go on after each release",
              "asked": "2026-12-26T03:33:19Z",
              "answered": "2026-12-26T04:23:56Z"
            },
            {
              "text": "In which order do the later games follow, and what does Marvel Rivals show?",
              "options": [
                "Path of Exile 2, No More Room in Hell, then a smaller Marvel Rivals",
                "The same, with Marvel Rivals outside the order",
                "Marvel Rivals first with rank and matches"
              ],
              "answer": "Marvel Rivals last, and smaller",
              "asked": "2026-12-26T03:33:19Z",
              "answered": "2026-12-26T04:23:56Z"
            },
            {
              "text": "When is MagicBot designed?",
              "options": [
                "First of all, before the library's core",
                "After the library's core"
              ],
              "answer": "after the library's core: it uses what is built and states what is missing",
              "asked": "2026-12-26T03:33:19Z",
              "answered": "2026-12-26T04:23:56Z"
            },
            {
              "text": "Where does the move onto the build framework stand?",
              "options": [
                "Before the library's phases, without holding them back",
                "Before the library's phases, holding them back",
                "Just before 1.0.0"
              ],
              "answer": "early, before the library's phases, without holding them back",
              "asked": "2026-12-26T03:33:19Z",
              "answered": "2026-12-26T04:23:56Z"
            },
            {
              "text": "Which WebTools does the library build on?",
              "options": [
                "The released versions under strict pins",
                "Its source in a composite build"
              ],
              "answer": "the released versions",
              "asked": "2026-12-26T03:33:19Z",
              "answered": "2026-12-26T04:23:56Z"
            },
            {
              "text": "What are the roadmap's units?",
              "options": [
                "Nine, the two tracking issues whole",
                "Every phase a unit"
              ],
              "answer": "nine",
              "asked": "2026-12-26T03:33:19Z",
              "answered": "2026-12-26T04:23:56Z"
            },
            {
              "text": "What becomes of KotlinBottools#47?",
              "options": [
                "It is closed",
                "It stays open outside the order",
                "It gets a place in the order"
              ],
              "answer": "it is closed",
              "asked": "2026-12-26T03:33:19Z",
              "answered": "2026-12-26T04:23:56Z"
            },
            {
              "text": "Does the list of nine units stand?",
              "options": [
                "As proposed",
                "Changed first"
              ],
              "answer": "redrawn from the other answers first",
              "asked": "2026-12-26T03:33:19Z",
              "answered": "2026-12-26T04:23:56Z"
            },
            {
              "text": "Do the links between the issues stand?",
              "options": [
                "As proposed",
                "Changed first"
              ],
              "answer": "redrawn from the other answers first",
              "asked": "2026-12-26T03:33:19Z",
              "answered": "2026-12-26T04:23:56Z"
            }
          ]
        },
        {
          "since": "2026-12-26T04:23:56Z",
          "ended": "2026-12-26T05:49:29Z",
          "endedBy": "halted",
          "to": "architecture",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-26T05:46:17Z"
          },
          "detail": "The check walked the 39 entries and found no gap; it brought the places that still followed the first order in line, gave the texts of MagicBot#2 to #8 working links, and took in that SpartanLabsBuildFramework#23 has landed.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-26T01:29:14Z",
                    "finished": "2026-12-26T02:51:22Z",
                    "report": "The design is drafted: eight units and one order over 36 entries in four repositories, with every need marked as met by landing or by a published version, the releases with their tags, and the steps a person takes before an entry."
                  }
                ],
                "started": "2026-12-26T04:29:44Z",
                "finished": "2026-12-26T05:35:02Z",
                "report": "The redrawn design stands in full: 39 entries in nine stages, with MagicBot designed after the library's core, an entry for what it still needs of the library, and an issue of its own for each later release of the library."
              },
              {
                "id": "check",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-26T02:51:22Z",
                    "finished": "2026-12-26T03:25:14Z",
                    "report": "The design is accepted after its check: one order of 36 entries over nine units in four repositories, with corrections to the needs between entries, the steps that hold one back, the values of the GitHub Project and the wording of the issues it amends.",
                    "result": "accepted"
                  }
                ],
                "started": "2026-12-26T05:35:02Z",
                "finished": "2026-12-26T05:46:17Z",
                "report": "The check walked the 39 entries and found no gap; it brought the places that still followed the first order in line, gave the texts of MagicBot#2 to #8 working links, and took in that SpartanLabsBuildFramework#23 has landed.",
                "result": "accepted"
              },
              {
                "id": "report",
                "state": "current",
                "rounds": [
                  {
                    "started": "2026-12-26T03:25:14Z",
                    "finished": "2026-12-26T04:29:44Z",
                    "report": "The design's shape stands and two of its points turn round: MagicBot is designed once the library's core has landed, and development versions go on being published after each release, so the order, the units and their links are drawn again."
                  }
                ],
                "started": "2026-12-26T05:46:17Z"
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
              "text": "After the library's 1.0.0, what starts a release of it?",
              "options": [
                "A step of its own, once something waits for it",
                "Each landing that changes what is published",
                "One release at the end"
              ],
              "answer": "a step of its own",
              "asked": "2026-12-26T05:49:29Z",
              "answered": "2026-12-26T05:52:55Z"
            },
            {
              "text": "Who moves the default branch to the next snapshot version after a release?",
              "options": [
                "The release process, as its last step",
                "The next library change that lands"
              ],
              "answer": "the release process",
              "asked": "2026-12-26T05:49:29Z",
              "answered": "2026-12-26T05:52:55Z"
            },
            {
              "text": "How does what MagicBot's design finds missing reach the library and the roadmap?",
              "options": [
                "Through a tracking issue of its own under KotlinBottools#1",
                "MagicBot's design does it all itself",
                "KotlinBottools#1 is planned again as a whole"
              ],
              "answer": "through a tracking issue under #1",
              "asked": "2026-12-26T05:49:29Z",
              "answered": "2026-12-26T05:52:55Z"
            },
            {
              "text": "Does the redrawn list of issues stand?",
              "options": [
                "As proposed",
                "Changed first"
              ],
              "answer": "as proposed",
              "asked": "2026-12-26T05:49:29Z",
              "answered": "2026-12-26T05:52:55Z"
            },
            {
              "text": "Do the redrawn links stand?",
              "options": [
                "As proposed",
                "Changed first"
              ],
              "answer": "as proposed",
              "asked": "2026-12-26T05:49:29Z",
              "answered": "2026-12-26T05:52:55Z"
            }
          ]
        },
        {
          "since": "2026-12-26T05:52:55Z",
          "ended": "2026-12-26T06:25:06Z",
          "endedBy": "plan-accepted",
          "to": "document",
          "event": {
            "name": "architecture-signed-off",
            "at": "2026-12-26T05:52:55Z"
          },
          "detail": "The design stands: nine units and 39 entries in nine stages, MagicBot designed once the library's core is built, and each release after 1.0.0 a step of its own.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-26T01:29:14Z",
                    "finished": "2026-12-26T02:51:22Z",
                    "report": "The design is drafted: eight units and one order over 36 entries in four repositories, with every need marked as met by landing or by a published version, the releases with their tags, and the steps a person takes before an entry."
                  }
                ],
                "started": "2026-12-26T04:29:44Z",
                "finished": "2026-12-26T05:35:02Z",
                "report": "The redrawn design stands in full: 39 entries in nine stages, with MagicBot designed after the library's core, an entry for what it still needs of the library, and an issue of its own for each later release of the library."
              },
              {
                "id": "check",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-26T02:51:22Z",
                    "finished": "2026-12-26T03:25:14Z",
                    "report": "The design is accepted after its check: one order of 36 entries over nine units in four repositories, with corrections to the needs between entries, the steps that hold one back, the values of the GitHub Project and the wording of the issues it amends.",
                    "result": "accepted"
                  }
                ],
                "started": "2026-12-26T05:35:02Z",
                "finished": "2026-12-26T05:46:17Z",
                "report": "The check walked the 39 entries and found no gap; it brought the places that still followed the first order in line, gave the texts of MagicBot#2 to #8 working links, and took in that SpartanLabsBuildFramework#23 has landed.",
                "result": "accepted"
              },
              {
                "id": "report",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-26T03:25:14Z",
                    "finished": "2026-12-26T04:29:44Z",
                    "report": "The design's shape stands and two of its points turn round: MagicBot is designed once the library's core has landed, and development versions go on being published after each release, so the order, the units and their links are drawn again."
                  }
                ],
                "started": "2026-12-26T05:46:17Z",
                "finished": "2026-12-26T05:52:55Z",
                "report": "The design stands: nine units and 39 entries in nine stages, MagicBot designed once the library's core is built, and each release after 1.0.0 a step of its own."
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-26T05:52:55Z",
                "finished": "2026-12-26T06:25:06Z",
                "report": "The roadmap is final, with nine units and 39 entries in nine stages and eleven new issues to file, and its consequences record what changes on GitHub, the owner's thirteen steps and the dated notes in six older documents."
              }
            ]
          }
        }
      ],
      "document": [
        {
          "since": "2026-12-26T06:25:06Z",
          "ended": "2026-12-26T07:08:39Z",
          "endedBy": "landed",
          "to": "merge",
          "event": {
            "name": "document",
            "at": "2026-12-26T06:55:04Z",
            "note": "3 of 3 stages done"
          },
          "detail": "Document: 3 of 3 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "reconcile-plan",
                "name": "Reconcile the plan",
                "state": "done",
                "started": "2026-12-26T06:34:45Z",
                "finished": "2026-12-26T06:44:32Z",
                "report": "The design and its consequences are final, with no open point and every link resolving."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-26T06:47:30Z",
                "finished": "2026-12-26T06:53:48Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-26T06:53:48Z",
                "finished": "2026-12-26T06:55:04Z"
              }
            ]
          }
        }
      ],
      "merge": [
        {
          "since": "2026-12-26T07:08:39Z",
          "ended": "2026-12-26T07:13:09Z",
          "endedBy": "sub-issues-filed",
          "to": "sub-issues",
          "event": {
            "name": "landed",
            "at": "2026-12-26T07:08:39Z"
          },
          "detail": "The plan landed in PR #95; its units are filed next."
        }
      ],
      "sub-issues": [
        {
          "since": "2026-12-26T07:13:09Z",
          "ended": "2026-12-26T16:22:39Z",
          "endedBy": "landed",
          "to": "implementation",
          "event": {
            "name": "sub-issues-filed",
            "at": "2026-12-26T07:13:09Z",
            "note": "final: filing done"
          },
          "detail": "1 of 9 units filed, 3 kept, 5 amended; each unit's board appears when its run starts.",
          "units": {
            "done": 9,
            "total": 9
          }
        }
      ]
    },
    "next": "snapshots",
    "qa": [],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": {
      "pr": 95,
      "merge": "f4b27b021115f7510790822ab4f214bb96b22242"
    },
    "waits": [
      {
        "step": "interview",
        "since": "2026-12-25T23:54:33Z",
        "ended": "2026-12-25T23:57:07Z",
        "by": "halted"
      },
      {
        "step": "architecture",
        "since": "2026-12-26T03:33:19Z",
        "ended": "2026-12-26T04:23:56Z",
        "by": "halted"
      },
      {
        "step": "architecture",
        "since": "2026-12-26T05:49:29Z",
        "ended": "2026-12-26T05:52:55Z",
        "by": "halted"
      }
    ],
    "architecture": null,
    "asked": [
      {
        "step": "architecture",
        "text": "How are the last steps around the library's 1.0.0 cut?",
        "options": [
          "A separate change, then the live check, then a release that changes only the version",
          "One issue that does all of it"
        ],
        "answer": "as separate steps: a change, then the live check, then a release that changes only the version",
        "asked": "2026-12-26T03:33:19Z",
        "answered": "2026-12-26T04:23:56Z"
      },
      {
        "step": "architecture",
        "text": "Which tag does the first release get?",
        "options": [
          "1.0.0",
          "v1.0.0"
        ],
        "answer": "`1.0.0`",
        "asked": "2026-12-26T03:33:19Z",
        "answered": "2026-12-26T04:23:56Z"
      },
      {
        "step": "architecture",
        "text": "Do snapshots go on after 1.0.0?",
        "options": [
          "They rest until a snapshot version is set again",
          "They go on after each release"
        ],
        "answer": "they go on after each release",
        "asked": "2026-12-26T03:33:19Z",
        "answered": "2026-12-26T04:23:56Z"
      },
      {
        "step": "architecture",
        "text": "In which order do the later games follow, and what does Marvel Rivals show?",
        "options": [
          "Path of Exile 2, No More Room in Hell, then a smaller Marvel Rivals",
          "The same, with Marvel Rivals outside the order",
          "Marvel Rivals first with rank and matches"
        ],
        "answer": "Marvel Rivals last, and smaller",
        "asked": "2026-12-26T03:33:19Z",
        "answered": "2026-12-26T04:23:56Z"
      },
      {
        "step": "architecture",
        "text": "When is MagicBot designed?",
        "options": [
          "First of all, before the library's core",
          "After the library's core"
        ],
        "answer": "after the library's core: it uses what is built and states what is missing",
        "asked": "2026-12-26T03:33:19Z",
        "answered": "2026-12-26T04:23:56Z"
      },
      {
        "step": "architecture",
        "text": "Where does the move onto the build framework stand?",
        "options": [
          "Before the library's phases, without holding them back",
          "Before the library's phases, holding them back",
          "Just before 1.0.0"
        ],
        "answer": "early, before the library's phases, without holding them back",
        "asked": "2026-12-26T03:33:19Z",
        "answered": "2026-12-26T04:23:56Z"
      },
      {
        "step": "architecture",
        "text": "Which WebTools does the library build on?",
        "options": [
          "The released versions under strict pins",
          "Its source in a composite build"
        ],
        "answer": "the released versions",
        "asked": "2026-12-26T03:33:19Z",
        "answered": "2026-12-26T04:23:56Z"
      },
      {
        "step": "architecture",
        "text": "What are the roadmap's units?",
        "options": [
          "Nine, the two tracking issues whole",
          "Every phase a unit"
        ],
        "answer": "nine",
        "asked": "2026-12-26T03:33:19Z",
        "answered": "2026-12-26T04:23:56Z"
      },
      {
        "step": "architecture",
        "text": "What becomes of KotlinBottools#47?",
        "options": [
          "It is closed",
          "It stays open outside the order",
          "It gets a place in the order"
        ],
        "answer": "it is closed",
        "asked": "2026-12-26T03:33:19Z",
        "answered": "2026-12-26T04:23:56Z"
      },
      {
        "step": "architecture",
        "text": "Does the list of nine units stand?",
        "options": [
          "As proposed",
          "Changed first"
        ],
        "answer": "redrawn from the other answers first",
        "asked": "2026-12-26T03:33:19Z",
        "answered": "2026-12-26T04:23:56Z"
      },
      {
        "step": "architecture",
        "text": "Do the links between the issues stand?",
        "options": [
          "As proposed",
          "Changed first"
        ],
        "answer": "redrawn from the other answers first",
        "asked": "2026-12-26T03:33:19Z",
        "answered": "2026-12-26T04:23:56Z"
      },
      {
        "step": "architecture",
        "text": "After the library's 1.0.0, what starts a release of it?",
        "options": [
          "A step of its own, once something waits for it",
          "Each landing that changes what is published",
          "One release at the end"
        ],
        "answer": "a step of its own",
        "asked": "2026-12-26T05:49:29Z",
        "answered": "2026-12-26T05:52:55Z"
      },
      {
        "step": "architecture",
        "text": "Who moves the default branch to the next snapshot version after a release?",
        "options": [
          "The release process, as its last step",
          "The next library change that lands"
        ],
        "answer": "the release process",
        "asked": "2026-12-26T05:49:29Z",
        "answered": "2026-12-26T05:52:55Z"
      },
      {
        "step": "architecture",
        "text": "How does what MagicBot's design finds missing reach the library and the roadmap?",
        "options": [
          "Through a tracking issue of its own under KotlinBottools#1",
          "MagicBot's design does it all itself",
          "KotlinBottools#1 is planned again as a whole"
        ],
        "answer": "through a tracking issue under #1",
        "asked": "2026-12-26T05:49:29Z",
        "answered": "2026-12-26T05:52:55Z"
      },
      {
        "step": "architecture",
        "text": "Does the redrawn list of issues stand?",
        "options": [
          "As proposed",
          "Changed first"
        ],
        "answer": "as proposed",
        "asked": "2026-12-26T05:49:29Z",
        "answered": "2026-12-26T05:52:55Z"
      },
      {
        "step": "architecture",
        "text": "Do the redrawn links stand?",
        "options": [
          "As proposed",
          "Changed first"
        ],
        "answer": "as proposed",
        "asked": "2026-12-26T05:49:29Z",
        "answered": "2026-12-26T05:52:55Z"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "reconcile-plan",
          "name": "Reconcile the plan",
          "state": "done",
          "started": "2026-12-26T06:34:45Z",
          "finished": "2026-12-26T06:44:32Z",
          "report": "The design and its consequences are final, with no open point and every link resolving."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-26T06:47:30Z",
          "finished": "2026-12-26T06:53:48Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-26T06:53:48Z",
          "finished": "2026-12-26T06:55:04Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-26",
      "ref": "research/README.md",
      "note": "seven questions, each with its findings file; every claim they rest on was checked at its source, none fails, and four are unclear"
    },
    {
      "column": "considered",
      "label": "Alternatives weighed",
      "date": "2026-12-26",
      "ref": "architecture.md#9-alternatives-considered",
      "note": "the orders and scopes weighed for the nine units, each with what would make it win"
    },
    {
      "column": "verdict",
      "label": "Architecture final",
      "date": "2026-12-26",
      "ref": "architecture.md",
      "note": "what is decided for each of the nine units in four repositories, with what defends it and what it risks; the 39 entries stand in one order, and one unit, `snapshots`, has no issue yet"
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
    },
    {
      "date": "2026-12-26",
      "column": "considered",
      "label": "Halted at the architecture: waiting on you (Eleven decisions on the roadmap's order, releases and issue list)"
    },
    {
      "date": "2026-12-26",
      "column": "considered",
      "label": "Resumed at the architecture"
    },
    {
      "date": "2026-12-26",
      "column": "considered",
      "label": "Architecture stage: write, round 2 · report: done — The design's shape stands and two of its points turn round: MagicBot is designed once the library's core has landed, and development versions go on being published after each release, so the order, the units and their links are drawn again."
    },
    {
      "date": "2026-12-26",
      "column": "considered",
      "label": "Architecture stage: check/accept, round 2 · write: done — The redrawn design stands in full: 39 entries in nine stages, with MagicBot designed after the library's core, an entry for what it still needs of the library, and an issue of its own for each later release of the library."
    },
    {
      "date": "2026-12-26",
      "column": "considered",
      "label": "Architecture stage: report, round 2 · check/accept: accepted — The check walked the 39 entries and found no gap; it brought the places that still followed the first order in line, gave the texts of MagicBot#2 to #8 working links, and took in that SpartanLabsBuildFramework#23 has landed."
    },
    {
      "date": "2026-12-26",
      "column": "considered",
      "label": "Halted at the architecture: waiting on you (Five decisions on the redrawn issue list)"
    },
    {
      "date": "2026-12-26",
      "column": "considered",
      "label": "Architecture signed off",
      "ref": "architecture.md"
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Architecture final, with its units",
      "ref": "architecture.md"
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Planning branch `docs/issue-94-bottools-and-magicbot` confirmed"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Reconcile the plan current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: 1 of 3 stages done"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "The plan landed in PR #95, merge f4b27b0",
      "ref": "PR #95"
    },
    {
      "date": "2026-12-26",
      "column": "considered",
      "label": "1 of 9 units filed, 3 kept, 5 amended; filing done"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "SpartanLaboratories/.github#36 landed"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "#91 landed"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "#83 landed"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "#89 landed"
    }
  ],
  "rows": [
    {
      "id": "release-process",
      "group": "The release process",
      "name": "The release process and the publishing plugin",
      "system": "another-repository",
      "where": "SpartanLaboratories/.github · the organization's release process",
      "unit": {
        "n": 1,
        "slug": "release-process",
        "title": "The release process recognises a module the publishing plugin publishes",
        "issue": "SpartanLaboratories/.github#36",
        "blockedBy": [],
        "versions": "no artifact: the organization's release process",
        "prior": "open",
        "entry": "kept",
        "reading": {
          "status": "landed",
          "board": "https://github.com/SpartanLaboratories/.github/blob/main/docs/plans/36-release-process/dashboard.html",
          "asOf": "2026-12-26",
          "created": "2026-12-25",
          "landed": {
            "pr": 48,
            "merge": "e9cae6a21d5d1d2cc80e3f0516bba93794d95871",
            "date": "2026-12-26"
          }
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The organization's release process does not recognise a module the framework's publishing plugin publishes. The library's move onto the framework puts all six of its modules on that plugin, so none of them could be released after it.",
        "evidence": [
          "`architecture.md:369` — the process learns it before the library moves onto the plugin",
          "`architecture.md:116` — the library's move is blocked by it today"
        ],
        "source": "architecture.md §6",
        "link": "architecture.md#6-interactions"
      },
      "options": [
        {
          "id": "recognise-before-the-move",
          "name": "The process recognises the plugin's modules before the library moves onto it",
          "verdict": "accepted",
          "summary": "The issue stands as it is. It is a unit of the build framework's roadmap and of the roadmap of the game client's split too; it is worked once, and its closing frees what waits for it in each.",
          "source": "architecture.md §7.1",
          "link": "architecture.md#71-the-build-frameworks-roadmap"
        }
      ],
      "verdict": {
        "steps": [
          {
            "id": "Entry 1",
            "what": "Stage 1: SpartanLaboratories/.github#36. It needs nothing."
          }
        ],
        "source": "architecture.md §10.2; the risks §11",
        "link": "architecture.md#102-the-one-order-with-what-each-entry-needs",
        "kind": "build",
        "statements": [
          {
            "text": "SpartanLaboratories/.github#36 stands as it is: the release process recognises a module the publishing plugin publishes.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "\"Kept\" means the issue stands as it is; \"amended\" is explained in section 10.4. L unless marked.",
              "hash": "01cce1e7f5b7"
            }
          },
          {
            "text": "It lands before the library moves onto the plugin.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A thin arrow reads \"has to land before\" (L). A thick arrow reads \"has to be published before\" (P). A dotted arrow reads \"lands before\", an order that is no need. A rounded box is no entry of this roadmap. An arrow from or to a box of entries stands for each of them. An arrow that another path implies is left out; section 10.2 has every need.",
              "hash": "ce4021c6f020"
            }
          },
          {
            "text": "It is a unit of the build framework's roadmap and of the roadmap of the game client's split too.",
            "ref": "architecture.md#71-the-build-frameworks-roadmap",
            "excerpt": {
              "ref": "architecture.md#71-the-build-frameworks-roadmap",
              "heading": "7.1 The build framework's roadmap",
              "paragraph": "[The framework's roadmap][bf-roadmap] ([SpartanLabsBuildFramework#65][bf65]) orders the framework's open issues and each library's move.",
              "hash": "e0632c00adb0"
            }
          },
          {
            "text": "A shared unit is worked once, and its closing frees what waits for it in each roadmap.",
            "ref": "architecture.md#71-the-build-frameworks-roadmap",
            "excerpt": {
              "ref": "architecture.md#71-the-build-frameworks-roadmap",
              "heading": "7.1 The build framework's roadmap",
              "paragraph": "[The framework's roadmap][bf-roadmap] ([SpartanLabsBuildFramework#65][bf65]) orders the framework's open issues and each library's move.",
              "hash": "e0632c00adb0"
            }
          }
        ],
        "defense": "The organization's release process, in one issue that stands as it is. Nothing holds it back, and the library's move needs it: all six modules go onto the publishing plugin there. It stands first because the snapshot automation changes the same rehearsal and comes after it.",
        "risks": []
      },
      "asBuilt": {
        "state": "landed",
        "summary": "SpartanLaboratories/.github#36 landed through PR #48 as e9cae6a on 2026-12-26. The shared rehearsal now asks for the marker of each Gradle plugin id a module declares, at the module's version, and for a version catalog's `.toml`; one that is missing fails the rehearsal, and so the publish. No version moved.",
        "merge": "e9cae6a21d5d1d2cc80e3f0516bba93794d95871",
        "pr": 48
      }
    },
    {
      "id": "snapshots",
      "group": "The release process",
      "name": "A library's snapshots, published on a schedule",
      "system": "another-repository",
      "where": "SpartanLaboratories/.github · the shared rehearsal and a new scheduled workflow",
      "unit": {
        "n": 2,
        "slug": "snapshots",
        "blockedBy": [],
        "after": [
          "SpartanLaboratories/.github#36"
        ],
        "versions": "snapshots of `bottools` `1.0.0-SNAPSHOT` and of each later version under way; no release",
        "issue": "SpartanLaboratories/.github#47",
        "title": "Automatic snapshots of a library's default branch",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-26",
          "created": "2026-12-26"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "No build of the library reaches Maven Central ahead of a release. The release process excludes a `-SNAPSHOT` in its written rules, and its shared rehearsal refuses one in two places, so MagicBot cannot be checked against published files before `1.0.0` is out, nor between two later releases.",
        "evidence": [
          "`architecture.md:135` — the written rules exclude one, and the rehearsal refuses one twice",
          "`architecture.md:60` — snapshots before `1.0.0` and between the later releases, and the automation before #16",
          "`architecture.md:956` — neither the script nor the namespace's switch has been tried"
        ],
        "source": "architecture.md §2.3",
        "link": "architecture.md#23-outside-facts-the-order-rests-on"
      },
      "options": [
        {
          "id": "scheduled-in-one-place",
          "name": "A scheduled workflow in the organization's repository, early in the order, which goes on after each release",
          "verdict": "accepted",
          "summary": "Three jobs: one finds what is due and holds no secret, one builds the library in the read-only rehearsal, and one uploads the files and runs none of the library's code. KotlinBottools is the first on its list. Once Maven Central serves a release, the release process moves the default branch to the next `-SNAPSHOT` version, so what lands there is published again.",
          "source": "architecture.md §6",
          "link": "architecture.md#6-interactions"
        },
        {
          "id": "snapshots-rest-after-a-release",
          "name": "The snapshots resting after each release, with the default branch at the released version",
          "verdict": "declined",
          "why": "What lands between two releases would be published nowhere, MagicBot's check would have no current build to read, and the branch would name a version its content no longer is.",
          "wins": "If every landing after `1.0.0` is to be a release of its own.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "next-landing-sets-the-version",
          "name": "The next library landing setting the next version, with no landing for it",
          "verdict": "declined",
          "why": "From a release to that landing the snapshots would stop with no fault to see, and a landing that changes nothing published would have to move the version.",
          "wins": "If the organization's rules leave the version to each landing (assumption A6).",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "just-before-the-release",
          "name": "The snapshots just before #16, their first user",
          "verdict": "declined",
          "why": "They rest on settings and an upload nobody has tried. Early in the order a fault found there has time, and passing over the entry costs nothing.",
          "wins": "If the automation is not to run for months without a reader.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "each-library-publishes",
          "name": "A library that publishes its own snapshot on each landing",
          "verdict": "declined",
          "why": "The credentials would stand in the library's reach.",
          "wins": "If Maven Central offers publishing without a stored secret.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "library-asks-for-one",
          "name": "A library that asks the organization's repository to publish its snapshot",
          "verdict": "declined",
          "why": "It needs a permission that could also start a release or change that repository's default branch.",
          "source": "research/README.md, Summary",
          "link": "research/README.md#snapshots-before-100"
        },
        {
          "id": "maven-deploy-file",
          "name": "The upload by Maven's `deploy:deploy-file`",
          "verdict": "declined",
          "why": "It stamps each of the six artifacts with a time of its own.",
          "wins": "If the snapshot repository does not take the script's files as the findings describe (assumption A1).",
          "source": "research/README.md, Summary",
          "link": "research/README.md#snapshots-before-100"
        }
      ],
      "verdict": {
        "steps": [
          {
            "id": "Entry 2",
            "what": "Stage 1: `snapshots`, not filed yet. It needs nothing and comes after SpartanLaboratories/.github#36. The owner's steps H1 and H2 hold it back: the written rules on snapshots and on the version between two releases, then the namespace's switch, its token and a ruleset on `main`."
          }
        ],
        "risks": [
          "No snapshot has been uploaded yet: the first upload is the proof of the script and of the switch.",
          "The next version may not get set after a release. The snapshots then stop with no fault to see, until the next library entry sets it as it lands or MagicBot's check fails at 45 days.",
          "The workflow's schedule switches itself off after 60 quiet days in its repository. MagicBot's check, which fails on a build older than 45 days, is what notices.",
          "`main` of SpartanLaboratories/.github has no ruleset, and the environment that holds the credentials trusts that branch. The owner's step H2 guards it before the first scheduled upload."
        ],
        "source": "architecture.md §10.2; the risks §11",
        "link": "architecture.md#102-the-one-order-with-what-each-entry-needs",
        "kind": "build",
        "statements": [
          {
            "text": "What lands in the library is published as a snapshot, automatically, before `1.0.0` and between its later releases.",
            "ref": "architecture.md#1-requirements",
            "excerpt": {
              "ref": "architecture.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "One order over everything the two tracking issues hold: the library's open phases ([#5][kb5] to [#18][kb18]), MagicBot's ([MagicBot#2][mb2] to [MagicBot#8][mb8]), and what they need from the build framework and the release process. Every other open issue of the two repositories has a place in it or a stated reason to stay outside. · Both tracking issues stay. [#1][kb1] keeps its sub-issues and stays the home of the library's design, amended where this roadmap changes it. [MagicBot#1][mb1] gets a design in MagicBot's own repository before any of its sub-issues is taken up. The desktop manager …",
              "hash": "bf57e53859b9"
            }
          },
          {
            "text": "A scheduled workflow in SpartanLaboratories/.github publishes the snapshots of the libraries on its list, KotlinBottools the first.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A thin arrow reads \"has to land before\" (L). A thick arrow reads \"has to be published before\" (P). A dotted arrow reads \"lands before\", an order that is no need. A rounded box is no entry of this roadmap. An arrow from or to a box of entries stands for each of them. An arrow that another path implies is left out; section 10.2 has every need.",
              "hash": "ce4021c6f020"
            }
          },
          {
            "text": "The job that uploads runs none of the library's code.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A thin arrow reads \"has to land before\" (L). A thick arrow reads \"has to be published before\" (P). A dotted arrow reads \"lands before\", an order that is no need. A rounded box is no entry of this roadmap. An arrow from or to a box of entries stands for each of them. An arrow that another path implies is left out; section 10.2 has every need.",
              "hash": "ce4021c6f020"
            }
          },
          {
            "text": "All six artifacts of a snapshot get one timestamp and build number.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A thin arrow reads \"has to land before\" (L). A thick arrow reads \"has to be published before\" (P). A dotted arrow reads \"lands before\", an order that is no need. A rounded box is no entry of this roadmap. An arrow from or to a box of entries stands for each of them. An arrow that another path implies is left out; section 10.2 has every need.",
              "hash": "ce4021c6f020"
            }
          },
          {
            "text": "A snapshot is due when the default branch has moved or the last one is 30 days old, and only while the version on that branch ends in `-SNAPSHOT`.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A thin arrow reads \"has to land before\" (L). A thick arrow reads \"has to be published before\" (P). A dotted arrow reads \"lands before\", an order that is no need. A rounded box is no entry of this roadmap. An arrow from or to a box of entries stands for each of them. An arrow that another path implies is left out; section 10.2 has every need.",
              "hash": "ce4021c6f020"
            }
          },
          {
            "text": "Once Maven Central serves a release, the release process moves the default branch to the lowest next version with `-SNAPSHOT`, `1.0.1-SNAPSHOT` after `1.0.0`.",
            "ref": "architecture.md#105-the-releases-and-what-waits-for-each",
            "excerpt": {
              "ref": "architecture.md#105-the-releases-and-what-waits-for-each",
              "heading": "10.5 The releases, and what waits for each",
              "paragraph": "One version and one tag for each release. The tag is the bare version, as the release process tags a repository that has no tag yet and one version for all its modules.",
              "hash": "823f085ef455"
            }
          },
          {
            "text": "It stands early though #16 is the first to need it: it rests on settings and an upload nobody has tried, and a fault found in the first stage has time.",
            "ref": "architecture.md#102-the-one-order-with-what-each-entry-needs",
            "excerpt": {
              "ref": "architecture.md#102-the-one-order-with-what-each-entry-needs",
              "heading": "10.2 The one order, with what each entry needs",
              "paragraph": "A need without a mark is met by landing. The last column names the entry's rows in section 10.7: a step in bold holds the entry back until it is done, and any other does not. No sub-issue of MagicBot#1 is taken up before entry 12 has given it a design. Two values are the entry's in the Project (section 10.7): its `Initiative` is the tracking issue that owns it, \"The library\" for #1 and \"MagicBot\" for MagicBot#1, and none for an entry outside both; its `Phase` is its stage.",
              "hash": "67086e8be21f"
            }
          },
          {
            "text": "It is taken up once the organization's written rules take in a listed library's snapshots and its version between two releases, and the namespace's switch, its token and the ruleset on `main` of SpartanLaboratories/.github are in place.",
            "ref": "architecture.md#107-where-the-units-land-how-they-are-marked-and-what-a-person-does-first",
            "excerpt": {
              "ref": "architecture.md#107-where-the-units-land-how-they-are-marked-and-what-a-person-does-first",
              "heading": "10.7 Where the units land, how they are marked, and what a person does first",
              "paragraph": "Landing. Each unit lands in its own repository, so the units share no branch and this document gives them no common one. A unit that is a tracking issue says in its own design how its sub-issues reach the default branch.",
              "hash": "42b25e5cd85b"
            }
          }
        ],
        "defense": "One workflow in the organization's repository, where the release credentials already stand, so no library holds a token or can start a release. It stands in the first stage because it rests on settings and an upload nobody has tried, and a fault found there has time before #16 needs it."
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as SpartanLaboratories/.github#47; its run has not started. SpartanLaboratories/.github#36, which it comes after, has landed. Two of the owner's steps hold it back: the written rules on snapshots (H1), and the namespace, the token and the ruleset (H2)."
      }
    },
    {
      "id": "application-conventions",
      "group": "The shared build",
      "name": "The framework's plugin for a JVM application",
      "system": "another-repository",
      "where": "SpartanLabsBuildFramework · a new plugin beside `build-jvm-library`",
      "unit": {
        "n": 3,
        "slug": "application-conventions",
        "title": "Conventions for a JVM application",
        "issue": "SpartanLaboratories/SpartanLabsBuildFramework#67",
        "blockedBy": [],
        "versions": "the framework's line: a feature release, with the plugin's alias in `build-catalog`",
        "prior": "open",
        "entry": "kept",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-25"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The build framework has no plugin for an application. MagicBot is one, and its first code would write build conventions of its own.",
        "evidence": [
          "`architecture.md:100` — the released parts serve a library: base, JVM library, publishing, catalog and markers",
          "`architecture.md:118` — MagicBot's first code is blocked by it today"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repositories"
      },
      "options": [
        {
          "id": "early-in-the-order",
          "name": "The plugin early in the order, so that its release is served before MagicBot's first code",
          "verdict": "accepted",
          "summary": "The issue stands as it is. The framework's roadmap binds it to MagicBot's first code; here it stands in the first stage. SpartanLaboratories/MagicBot#2 needs it as a published version.",
          "source": "architecture.md §7.1",
          "link": "architecture.md#71-the-build-frameworks-roadmap"
        }
      ],
      "verdict": {
        "steps": [
          {
            "id": "Entry 3",
            "what": "Stage 1: SpartanLaboratories/SpartanLabsBuildFramework#67. It needs nothing."
          }
        ],
        "risks": [
          "A release that fails or is deferred holds SpartanLaboratories/MagicBot#2, which waits for the catalog's published version. The namespace's seven releases a month are shared with every other library published under it."
        ],
        "source": "architecture.md §10.2; the risks §11",
        "link": "architecture.md#102-the-one-order-with-what-each-entry-needs",
        "kind": "build",
        "statements": [
          {
            "text": "SpartanLaboratories/SpartanLabsBuildFramework#67 stands as it is.",
            "ref": "architecture.md#71-the-build-frameworks-roadmap",
            "excerpt": {
              "ref": "architecture.md#71-the-build-frameworks-roadmap",
              "heading": "7.1 The build framework's roadmap",
              "paragraph": "[The framework's roadmap][bf-roadmap] ([SpartanLabsBuildFramework#65][bf65]) orders the framework's open issues and each library's move.",
              "hash": "e0632c00adb0"
            }
          },
          {
            "text": "It stands early, so that its release is served before SpartanLaboratories/MagicBot#2 is reached.",
            "ref": "architecture.md#71-the-build-frameworks-roadmap",
            "excerpt": {
              "ref": "architecture.md#71-the-build-frameworks-roadmap",
              "heading": "7.1 The build framework's roadmap",
              "paragraph": "[The framework's roadmap][bf-roadmap] ([SpartanLabsBuildFramework#65][bf65]) orders the framework's open issues and each library's move.",
              "hash": "e0632c00adb0"
            }
          },
          {
            "text": "SpartanLaboratories/MagicBot#2 needs it as a published version of `io.github.spartanlaboratories:build-catalog`, with the application plugin's alias in the catalog.",
            "ref": "architecture.md#103-the-needs-that-only-a-published-version-meets",
            "excerpt": {
              "ref": "architecture.md#103-the-needs-that-only-a-published-version-meets",
              "heading": "10.3 The needs that only a published version meets",
              "paragraph": "Each of these landings gives the artifact named a released version, so each need can be met. Two more entries wait for work that is no unit here, #89 and #17 (section 7.1); #17 waits for that work's release.",
              "hash": "f3b391c5a9c1"
            }
          }
        ],
        "defense": "The build framework's own work, in one issue that stands as it is. MagicBot's first code takes the plugin from Maven Central, so a release has to be made and served before that code is reached. MagicBot then needs no build conventions of its own."
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Kept as SpartanLaboratories/SpartanLabsBuildFramework#67; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "list-codec",
      "group": "The library",
      "name": "`TextCodecs.list` and an item whose stored form is empty",
      "system": "text-codecs",
      "where": "`bottools-core` · `TextCodecs.list`",
      "unit": {
        "n": 4,
        "slug": "list-codec",
        "title": "TextCodecs.list: parse accepts an item whose stored form is empty, which encode then refuses",
        "issue": 91,
        "blockedBy": [],
        "versions": "none: the library stays at `1.0.0-SNAPSHOT`",
        "prior": "open",
        "dates": {
          "created": "2026-12-25",
          "landed": "2026-12-27"
        },
        "entry": "kept",
        "reading": {
          "status": "landed",
          "board": "https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/91-list-codec/dashboard.html",
          "asOf": "2026-12-29",
          "created": "2026-12-25",
          "landed": {
            "pr": 103,
            "merge": "14b0a0eecb8cff15ae8774fa3258577ebc136162",
            "date": "2026-12-27"
          }
        }
      },
      "gap": {
        "kind": "bug",
        "summary": "`TextCodecs.list` parses a value it cannot store. `parse` accepts an item whose stored form is empty, and `encode` then throws for it, so a setting typed by a person can fail on the write instead of being refused.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/ListCodec.kt:59` — `parse` reads each item with the element's `parse` and does not look at its stored form",
          "#91 — found by reading the code, not by running it; no supplied element codec is known to reach it",
          "`architecture.md:843` — the admin plugin's commands over a list setting would meet it"
        ],
        "source": "architecture.md §10.1",
        "link": "architecture.md#101-the-units-in-order"
      },
      "options": [
        {
          "id": "before-more-is-built",
          "name": "Corrected in the first stage, before more is built on it",
          "verdict": "accepted",
          "summary": "The issue stands as it is. No entry needs it; #13, the admin plugin, comes after it.",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "verdict": {
        "steps": [
          {
            "id": "Entry 4",
            "what": "Stage 1: #91. It needs nothing."
          }
        ],
        "source": "architecture.md §10.2; the risks §11",
        "link": "architecture.md#102-the-one-order-with-what-each-entry-needs",
        "kind": "build",
        "statements": [
          {
            "text": "`parse` of `TextCodecs.list` refuses an item whose stored form is empty, as `encode` does.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "\"Kept\" means the issue stands as it is; \"amended\" is explained in section 10.4. L unless marked.",
              "hash": "01cce1e7f5b7"
            }
          },
          {
            "text": "It stands in the first stage though nothing needs it yet: a defect is cheapest to correct before more is built on it.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "\"Kept\" means the issue stands as it is; \"amended\" is explained in section 10.4. L unless marked.",
              "hash": "01cce1e7f5b7"
            }
          },
          {
            "text": "#13 comes after it, since its commands over a list setting would meet the defect.",
            "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
            "excerpt": {
              "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
              "heading": "10.4 What changes in the issues that exist",
              "paragraph": "Links added or removed:",
              "hash": "7e712671301c"
            }
          }
        ],
        "defense": "A bug fix to one codec of the library's core. No entry needs it, and it is cheapest now, before the admin plugin (#13) builds commands on a setting that holds a list.",
        "risks": []
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#91 landed through PR #103 as 14b0a0e on 2026-12-27. A list's `parse` now fails an item that its `encode` would refuse, so every list it returns can be stored. The public API, the ABI dump and the stored form are unchanged, and the library stays at `1.0.0-SNAPSHOT`.",
        "merge": "14b0a0eecb8cff15ae8774fa3258577ebc136162",
        "pr": 103
      }
    },
    {
      "id": "site-headers",
      "group": "The library",
      "name": "The logo and the version row on the site's dark headers",
      "system": "build-and-ci-skeleton",
      "where": "`website/assets/styles.css` · `docs/dokka/styles/dokka-styles.css`",
      "unit": {
        "n": 5,
        "slug": "site-headers",
        "title": "The word \"SPARTAN\" in the current logo cannot be read on the site's and the API reference's dark headers",
        "issue": 83,
        "blockedBy": [],
        "versions": "none: the library stays at `1.0.0-SNAPSHOT`",
        "prior": "open",
        "dates": {
          "created": "2026-12-24",
          "landed": "2026-12-27"
        },
        "entry": "amended",
        "reading": {
          "status": "landed",
          "board": "https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/1-bottools-consolidation/3-phase-1-build-skeleton/29-dokka-and-project-site/83-site-headers/dashboard.html",
          "asOf": "2026-12-29",
          "created": "2026-12-24",
          "landed": {
            "pr": 105,
            "merge": "576a1bda22baf54300d46401f62c2e2deb00a9df",
            "date": "2026-12-27"
          }
        }
      },
      "gap": {
        "kind": "bug",
        "summary": "The logo's word cannot be read on the site's two dark headers. On narrow screens the API reference's version row also stands as a black block beside the navy header (#85). MagicBot's site is to copy this theme.",
        "evidence": [
          "`website/assets/styles.css:144` — the landing page's logo has a glow behind it and no outline",
          "`docs/dokka/styles/dokka-styles.css:228` — the API reference's logo, the same; the file has no rule for the version row",
          "`architecture.md:700` — MagicBot's site copies the theme this unit corrects"
        ],
        "source": "architecture.md §10.1",
        "link": "architecture.md#101-the-units-in-order"
      },
      "options": [
        {
          "id": "one-change-with-85",
          "name": "Both corrected in one change, before MagicBot's site copies the theme",
          "verdict": "accepted",
          "summary": "#83 also brings the rule of #85 and closes it. MagicBot's site comes after it and does not need it.",
          "source": "architecture.md §10.4",
          "link": "architecture.md#104-what-changes-in-the-issues-that-exist"
        }
      ],
      "verdict": {
        "steps": [
          {
            "id": "Entry 5",
            "what": "Stage 1: #83 with #85. It needs nothing."
          }
        ],
        "source": "architecture.md §10.2; the risks §11",
        "link": "architecture.md#102-the-one-order-with-what-each-entry-needs",
        "kind": "build",
        "statements": [
          {
            "text": "The logo becomes readable on both dark headers.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "\"Kept\" means the issue stands as it is; \"amended\" is explained in section 10.4. L unless marked.",
              "hash": "01cce1e7f5b7"
            }
          },
          {
            "text": "#83 also corrects the version row of #85 and closes #85.",
            "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
            "excerpt": {
              "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
              "heading": "10.4 What changes in the issues that exist",
              "paragraph": "Links added or removed:",
              "hash": "7e712671301c"
            }
          },
          {
            "text": "It stands in the first stage, since MagicBot's site copies the theme it corrects.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "\"Kept\" means the issue stands as it is; \"amended\" is explained in section 10.4. L unless marked.",
              "hash": "01cce1e7f5b7"
            }
          }
        ],
        "defense": "A bug fix to the site's styles. Both defects stand in the same dark headers, so one change takes both, and MagicBot's site then copies a theme that is right.",
        "risks": []
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#83 landed through PR #105 as 576a1bd on 2026-12-27, and #85 closed with it. The logo has a cream outline on the landing page's and the API reference's dark headers, so \"SPARTAN\" can be read, and below 900 px the reference's version and buttons no longer stand on flat blocks. Two older layout faults of that narrow header are left to #104. The library stays at `1.0.0-SNAPSHOT`.",
        "merge": "576a1bda22baf54300d46401f62c2e2deb00a9df",
        "pr": 105
      }
    },
    {
      "id": "library-on-the-framework",
      "group": "The shared build",
      "name": "The library's build on the framework",
      "system": "build-and-ci-skeleton",
      "where": "`build-logic` · the six modules · `release.yml`",
      "unit": {
        "n": 6,
        "slug": "library-on-the-framework",
        "title": "Move the build onto the organization's JVM build framework (SpartanLabsBuildFramework 1.0.0)",
        "issue": 89,
        "blockedBy": [
          "SpartanLaboratories/.github#36"
        ],
        "versions": "none: the library stays at `1.0.0-SNAPSHOT`",
        "prior": "open",
        "dates": {
          "created": "2026-12-24",
          "landed": "2026-12-28"
        },
        "entry": "amended",
        "reading": {
          "status": "landed",
          "board": "https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/89-library-on-the-framework/dashboard.html",
          "asOf": "2026-12-29",
          "created": "2026-12-24",
          "landed": {
            "pr": 106,
            "merge": "92bb51decd1e8f04283b8542684d6207888ef5f5",
            "date": "2026-12-28"
          }
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "The library builds on conventions of its own and on a Kotlin release candidate. The organization's framework now gives the same conventions as published plugins, `release.yml` checks a pushed tag and creates nothing, and `CONTRIBUTING.md` still tells a person to publish by hand.",
        "evidence": [
          "`settings.gradle.kts:6` — Kotlin 2.5.0-RC",
          "`CONTRIBUTING.md:111` — releases published by hand from the merged default branch",
          "`architecture.md:98` — its own `build-logic`; `release.yml` checks a pushed tag and creates nothing",
          "`architecture.md:153` — the first roadmap has the library publish by hand with conventions of its own"
        ],
        "source": "architecture.md §2.4",
        "link": "architecture.md#24-what-has-changed-since-the-first-roadmap"
      },
      "options": [
        {
          "id": "before-the-phases",
          "name": "The move before the library's phases, none of which waits for it; each repository takes a framework release when it likes",
          "verdict": "accepted",
          "summary": "It replaces the library's extension marker with the one of `markers-core` and brings the released Kotlin, both of which `1.0.0` fixes. `ready-for-1-0-0` and #16 need it. It comes after the framework's first fix release, which stays that roadmap's work.",
          "source": "architecture.md §6",
          "link": "architecture.md#6-interactions"
        },
        {
          "id": "framework-units-here",
          "name": "The framework's first units as units of this roadmap",
          "verdict": "declined",
          "why": "They would include a unit of three issues, one of which stays open for a long time.",
          "wins": "If the framework's roadmap stops being worked.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "one-framework-version",
          "name": "One common framework version for the library and MagicBot",
          "verdict": "declined",
          "why": "Every framework release would become an order across two repositories.",
          "wins": "If a composite build does not work with two framework versions (assumption A4).",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "existing-project",
          "name": "The roadmap as a value in an existing GitHub Project",
          "verdict": "declined",
          "why": "An issue has one item per Project, and three units, this one among them, stand in the framework's.",
          "wins": "If no unit is shared.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "steps": [
          {
            "id": "Entry 6",
            "what": "Stage 1: #89. It needs SpartanLaboratories/.github#36. It comes after the framework's first fix release, which holds SpartanLaboratories/SpartanLabsBuildFramework#63, SpartanLaboratories/SpartanLabsBuildFramework#73 and half of SpartanLaboratories/SpartanLabsBuildFramework#37, and itself comes after SpartanLaboratories/SpartanLabsBuildFramework#57. SpartanLaboratories/SpartanLabsBuildFramework#23, which it comes after too, has landed. The owner's step H3 is due before it lands only if it renames or drops a required check."
          }
        ],
        "risks": [
          "The library's release waits on another roadmap: this unit comes after the framework's first fix release, and #16 needs it. Every entry up to 24 is free of it; when nothing else is free, what is left of that release is worked in the framework's repository.",
          "The library is built by a release candidate of Kotlin until this lands. #16's need of it keeps a release from being cut on the candidate.",
          "The library's skip of its test-fixtures variants has to work on top of the publishing plugin (assumption A3)."
        ],
        "source": "architecture.md §10.2; the risks §11",
        "link": "architecture.md#102-the-one-order-with-what-each-entry-needs",
        "kind": "build",
        "statements": [
          {
            "text": "The six modules build on the framework's plugins.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "\"Kept\" means the issue stands as it is; \"amended\" is explained in section 10.4. L unless marked.",
              "hash": "01cce1e7f5b7"
            }
          },
          {
            "text": "The marker `@SupportedExtension` comes from `markers-core`.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "\"Kept\" means the issue stands as it is; \"amended\" is explained in section 10.4. L unless marked.",
              "hash": "01cce1e7f5b7"
            }
          },
          {
            "text": "The library's releases go through the shared release workflow.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "\"Kept\" means the issue stands as it is; \"amended\" is explained in section 10.4. L unless marked.",
              "hash": "01cce1e7f5b7"
            }
          },
          {
            "text": "It lands before the library's public surface is settled.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A thin arrow reads \"has to land before\" (L). A thick arrow reads \"has to be published before\" (P). A dotted arrow reads \"lands before\", an order that is no need. A rounded box is no entry of this roadmap. An arrow from or to a box of entries stands for each of them. An arrow that another path implies is left out; section 10.2 has every need.",
              "hash": "ce4021c6f020"
            }
          },
          {
            "text": "Nothing before `ready-for-1-0-0` waits for it.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A thin arrow reads \"has to land before\" (L). A thick arrow reads \"has to be published before\" (P). A dotted arrow reads \"lands before\", an order that is no need. A rounded box is no entry of this roadmap. An arrow from or to a box of entries stands for each of them. An arrow that another path implies is left out; section 10.2 has every need.",
              "hash": "ce4021c6f020"
            }
          },
          {
            "text": "It comes after the framework's first fix release: it is taken up once SpartanLaboratories/.github#36, SpartanLaboratories/SpartanLabsBuildFramework#63 and SpartanLaboratories/SpartanLabsBuildFramework#73 are closed, and passed over until then.",
            "ref": "architecture.md#71-the-build-frameworks-roadmap",
            "excerpt": {
              "ref": "architecture.md#71-the-build-frameworks-roadmap",
              "heading": "7.1 The build framework's roadmap",
              "paragraph": "[The framework's roadmap][bf-roadmap] ([SpartanLabsBuildFramework#65][bf65]) orders the framework's open issues and each library's move.",
              "hash": "e0632c00adb0"
            }
          },
          {
            "text": "Each repository takes a framework release when it likes, under two conditions: MagicBot's Gradle is not older than the library needs, and its Kotlin reads what the library's compiler wrote.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A thin arrow reads \"has to land before\" (L). A thick arrow reads \"has to be published before\" (P). A dotted arrow reads \"lands before\", an order that is no need. A rounded box is no entry of this roadmap. An arrow from or to a box of entries stands for each of them. An arrow that another path implies is left out; section 10.2 has every need.",
              "hash": "ce4021c6f020"
            }
          },
          {
            "text": "The library keeps a smaller `build-logic` of its own.",
            "ref": "architecture.md#71-the-build-frameworks-roadmap",
            "excerpt": {
              "ref": "architecture.md#71-the-build-frameworks-roadmap",
              "heading": "7.1 The build framework's roadmap",
              "paragraph": "[The framework's roadmap][bf-roadmap] ([SpartanLabsBuildFramework#65][bf65]) orders the framework's open issues and each library's move.",
              "hash": "e0632c00adb0"
            }
          },
          {
            "text": "The skip of the test-fixtures variants, with its check, stays in the library until #17.",
            "ref": "architecture.md#71-the-build-frameworks-roadmap",
            "excerpt": {
              "ref": "architecture.md#71-the-build-frameworks-roadmap",
              "heading": "7.1 The build framework's roadmap",
              "paragraph": "[The framework's roadmap][bf-roadmap] ([SpartanLabsBuildFramework#65][bf65]) orders the framework's open issues and each library's move.",
              "hash": "e0632c00adb0"
            }
          },
          {
            "text": "It closes #79.",
            "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
            "excerpt": {
              "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
              "heading": "10.4 What changes in the issues that exist",
              "paragraph": "Links added or removed:",
              "hash": "7e712671301c"
            }
          },
          {
            "text": "It rewrites \"Publishing\" in `CONTRIBUTING.md` for the release process.",
            "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
            "excerpt": {
              "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
              "heading": "10.4 What changes in the issues that exist",
              "paragraph": "Links added or removed:",
              "hash": "7e712671301c"
            }
          }
        ],
        "defense": "The library's build, moved before its first release. The move changes the package of the extension marker and the compiler, and `1.0.0` fixes both: while nothing is released, no consumer sees either change. No phase waits for it, so the framework's first fix release has until `ready-for-1-0-0`."
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#89 landed through PR #106 as 92bb51d on 2026-12-28, and #79 and #102 closed with it. The six modules build on the organization's framework `1.0.1` and Kotlin 2.5.0, `@SupportedExtension` comes from `markers-core`, and `release.yml` calls the shared release workflow. The skip of the test fixtures works on top of the publishing plugin and stays the library's own until #17. The library stays at `1.0.0-SNAPSHOT`.",
        "merge": "92bb51decd1e8f04283b8542684d6207888ef5f5",
        "pr": 106
      }
    },
    {
      "id": "bottools",
      "group": "The library",
      "name": "The library: `bottools` to `1.0.0` and after",
      "system": "kotlinbottools",
      "where": "the six modules, `bottools-core` to `bottools`",
      "unit": {
        "n": 7,
        "slug": "bottools",
        "title": "BotTools consolidation & MagicBot (tracking)",
        "issue": 1,
        "blockedBy": [],
        "prior": "in-progress",
        "versions": "`bottools` `1.0.0`, its first release, then two feature releases: the test fixtures, and the poker plugin with the two settled capabilities",
        "dates": {
          "created": "2026-10-20",
          "landed": null
        },
        "entry": "amended",
        "reading": {
          "status": "building",
          "step": "implementation",
          "board": "https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/1-bottools-consolidation/dashboard.html",
          "asOf": "2026-12-29",
          "created": "2026-10-20",
          "chain": {
            "landed": 3,
            "total": 23,
            "started": true
          }
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "The library's open phases follow a plan the work around it has overtaken. Phases 0 to 2 have landed, with code in `bottools-core` alone. #9 still builds for an unreleased WebTools, and #16 settles the tiers and removes the old code inside the release itself. Nothing holds the release for a bot that has run, and no issue takes up what MagicBot will find missing in the library.",
        "evidence": [
          "`build-logic/src/main/kotlin/BotToolsBuild.kt:45` — six modules at `1.0.0-SNAPSHOT`, never released",
          "`architecture.md:150` — what #9 was to build for an unreleased WebTools has no purpose left",
          "`architecture.md:113` — #16 is blocked by the phases alone: no live check, no snapshot, no build move",
          "`architecture.md:51` — `1.0.0` waits for a person to have gone through the bot in a test server",
          "`architecture.md:49` — the library's plan is to answer each need of MagicBot's design in an entry of its own"
        ],
        "source": "architecture.md §2.4",
        "link": "architecture.md#24-what-has-changed-since-the-first-roadmap"
      },
      "options": [
        {
          "id": "phases-stay-sub-issues",
          "name": "The phases stay sub-issues of #1, a tracking issue beside them takes up what MagicBot still needs, and each release is a step of its own",
          "verdict": "accepted",
          "summary": "`library-additions` answers what MagicBot's design finds missing, before all that a need could still change. `ready-for-1-0-0` lands the last changes to what is published, the live check runs on that state, and #16 changes the version alone. After `1.0.0`, `fixtures-released` and `poker-released` release what has landed since. #1 and MagicBot's tracking issue carry no link between them as wholes.",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        },
        {
          "id": "every-phase-a-unit",
          "name": "Every phase a unit of this roadmap",
          "verdict": "declined",
          "why": "It repeats two hierarchies that exist, gives the roadmap some forty links, and has MagicBot's phases taken up under a tracking issue with no design.",
          "wins": "If the two tracking issues are closed and replaced.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "phases-beside-the-design",
          "name": "#10 to #15 beside MagicBot's design",
          "verdict": "declined",
          "why": "A need the design states on one of them would meet built code, and cost a second change to it instead of a change to its text.",
          "wins": "If the two designs take long enough that waiting costs more than those second changes.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "additions-filed-by-magicbot",
          "name": "The library's issues filed by MagicBot's design itself",
          "verdict": "declined",
          "why": "That design lands in MagicBot's repository, and a landing spans one repository. The library's seams and tiers are the library's to design.",
          "wins": "If every need fits an open library issue as a change of its text.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "additions-loose",
          "name": "The additions as loose sub-issues of #1",
          "verdict": "declined",
          "why": "`ready-for-1-0-0` would wait for issues nobody can name today, link by link, and nothing in the order would say when MagicBot's needs are all answered.",
          "wins": "If MagicBot's design states one need or none.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "library-planned-anew",
          "name": "#1 planned anew as a whole",
          "verdict": "declined",
          "why": "Its design would stop being in force while it is redone, and the phases no need touches would wait for it.",
          "wins": "If MagicBot's design overturns the library's module layout or the seams of its core.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "release-in-one-landing",
          "name": "#16 as one landing that also settles the tiers and deletes `legacy/`",
          "verdict": "declined",
          "why": "The check against a snapshot would then prove a state the release changes again.",
          "wins": "If a snapshot could be made of a branch.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "every-landing-a-release",
          "name": "Every landing after `1.0.0` a release of its own",
          "verdict": "declined",
          "why": "MagicBot's check could not show a release beforehand, and each landing would take one of the namespace's seven releases a month.",
          "wins": "If a consumer outside the organization needs each change as a release at once.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "one-release-at-the-end",
          "name": "One release at the end, after #18",
          "verdict": "declined",
          "why": "`fixtures-adopted`, and with it the later games' tests on the library's fixtures, would wait for the poker plugin.",
          "wins": "If nothing in MagicBot is to use the published fixtures before the poker plugin exists.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "capabilities-release-alone",
          "name": "A release for the two capabilities alone",
          "verdict": "declined",
          "why": "One more of the seven monthly releases and one more entry, for a change nothing waits for.",
          "wins": "If the poker plugin is wanted in MagicBot before both later games have shipped.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "webtools-composite",
          "name": "#9 with the nested composite, `webtools.ref` and three lanes",
          "verdict": "declined",
          "why": "They served an unreleased WebTools, and WebTools has released what the library needs.",
          "wins": "If the library comes to need WebTools code ahead of a WebTools release; Gradle's `--include-build` then covers a trial.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "settle-ladder-here",
          "name": "`LadderCapability` and the `UserOAuth` scheme settled in the roadmap",
          "verdict": "declined",
          "why": "No game of this roadmap uses either, and the design in force has both as Experimental, a tier that binds nobody. #10 says when it is planned whether `1.0.0` holds them.",
          "wins": "If another entry comes to depend on the answer.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "tag-with-v",
          "name": "The tag `v1.0.0`, as the first roadmap and #16 say",
          "verdict": "declined",
          "why": "The release process tags a repository that has no tag yet, and one version for all its modules, with the bare version.",
          "wins": "If that rule changes for this repository first; `release.yml` takes both forms today.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "steps": [
          {
            "id": "Entry 7",
            "what": "Stage 2: #5, the command model. It needs nothing."
          },
          {
            "id": "Entry 8",
            "what": "Stage 2: #6, the SQLite storage. It needs nothing."
          },
          {
            "id": "Entry 9",
            "what": "Stage 2: #7, the bot runtime. It needs #5."
          },
          {
            "id": "Entry 10",
            "what": "Stage 2: #8, the HTTP call surface. It needs nothing."
          },
          {
            "id": "Entry 11",
            "what": "Stage 2: #9, the WebTools adapter. It needs #8."
          },
          {
            "id": "Entry 13",
            "what": "Stage 3: `library-additions`, not filed yet: its design. It needs #5 to #9 and comes after SpartanLaboratories/MagicBot#1's design. Its sub-issues then stand in its place."
          },
          {
            "id": "Entry 16",
            "what": "Stage 5: #10, the stats provider framework. It needs #7, #8 and #9, and comes after `library-additions`' design."
          },
          {
            "id": "Entry 18",
            "what": "Stage 6: #11, reaction roles. It needs #7 and comes after `library-additions`' design."
          },
          {
            "id": "Entry 19",
            "what": "Stage 6: #12, math. It needs #7 and comes after `library-additions`' design."
          },
          {
            "id": "Entry 20",
            "what": "Stage 6: #13, admin. It needs #7 and comes after `library-additions`' design and #91."
          },
          {
            "id": "Entry 21",
            "what": "Stage 6: #14, weather. It needs #7, #8 and #9, and comes after `library-additions`' design."
          },
          {
            "id": "Entry 22",
            "what": "Stage 6: #15, feeds. It needs #7, #8 and #9, and comes after `library-additions`' design."
          },
          {
            "id": "Entry 25",
            "what": "Stage 8: `ready-for-1-0-0`, not filed yet. It needs #5 to #15, #89, `library-additions` and SpartanLaboratories/MagicBot#2 to SpartanLaboratories/MagicBot#5."
          },
          {
            "id": "Entry 27",
            "what": "Stage 8: #16, the library's release. It needs `live-check`, `ready-for-1-0-0`, `snapshots`, #89, #5 to #15 and SpartanLaboratories/MagicBot#2 to SpartanLaboratories/MagicBot#5."
          },
          {
            "id": "Entry 29",
            "what": "Stage 8: `predecessors-archived`, not filed yet. It needs `magicbot-1-0-0`. The writes in the predecessors are the owner's step H11."
          },
          {
            "id": "Entry 30",
            "what": "Stage 9: #17, the published test fixtures. It needs #16 and comes after the release of SpartanLaboratories/SpartanLabsBuildFramework#69."
          },
          {
            "id": "Entry 31",
            "what": "Stage 9: `fixtures-released`, not filed yet: the library's release of #17. It needs #17."
          },
          {
            "id": "Entry 35",
            "what": "Stage 9: `capabilities-graduate`, not filed yet. It needs SpartanLaboratories/MagicBot#7 and SpartanLaboratories/MagicBot#8."
          },
          {
            "id": "Entry 37",
            "what": "Stage 9: #18, the poker plugin. It needs #16."
          },
          {
            "id": "Entry 38",
            "what": "Stage 9: `poker-released`, not filed yet: the library's release of #18 and of the two capabilities. It needs #18 and `capabilities-graduate`."
          }
        ],
        "risks": [
          "A need MagicBot's design states can reach landed code, in #5 to #9. That is a second change to it, planned in `library-additions`, and `1.0.0` waits for it.",
          "`bottools` `1.0.0` may be the first upload that Maven Central validates through the framework's publishing plugin, in a release that cannot be taken back. The shared rehearsal checks its files on #16's pull request, and the snapshot has shown the same build's files beforehand.",
          "A release that fails or is deferred holds what waits for its published version: `magicbot-1-0-0` after #16, and with it most of the last stage.",
          "A lettered WebTools version sorts below the plain one. #9's strict pins and their assertion hold `1.0.0a`.",
          "Nothing here breaks a consumer: the library has released nothing, and the marker's package, the tag's form and the tiers all change before `1.0.0`."
        ],
        "source": "architecture.md §10.2; the risks §11",
        "link": "architecture.md#102-the-one-order-with-what-each-entry-needs",
        "kind": "build",
        "statements": [
          {
            "text": "#1 keeps its sub-issues and stays the home of the library's design, amended where this roadmap changes it.",
            "ref": "architecture.md#1-requirements",
            "excerpt": {
              "ref": "architecture.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "One order over everything the two tracking issues hold: the library's open phases ([#5][kb5] to [#18][kb18]), MagicBot's ([MagicBot#2][mb2] to [MagicBot#8][mb8]), and what they need from the build framework and the release process. Every other open issue of the two repositories has a place in it or a stated reason to stay outside. · Both tracking issues stay. [#1][kb1] keeps its sub-issues and stays the home of the library's design, amended where this roadmap changes it. [MagicBot#1][mb1] gets a design in MagicBot's own repository before any of its sub-issues is taken up. The desktop manager …",
              "hash": "bf57e53859b9"
            }
          },
          {
            "text": "#19 leaves #1 and stays open by itself.",
            "ref": "architecture.md#1-requirements",
            "excerpt": {
              "ref": "architecture.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "One order over everything the two tracking issues hold: the library's open phases ([#5][kb5] to [#18][kb18]), MagicBot's ([MagicBot#2][mb2] to [MagicBot#8][mb8]), and what they need from the build framework and the release process. Every other open issue of the two repositories has a place in it or a stated reason to stay outside. · Both tracking issues stay. [#1][kb1] keeps its sub-issues and stays the home of the library's design, amended where this roadmap changes it. [MagicBot#1][mb1] gets a design in MagicBot's own repository before any of its sub-issues is taken up. The desktop manager …",
              "hash": "bf57e53859b9"
            }
          },
          {
            "text": "#1 and SpartanLaboratories/MagicBot#1 carry no link between them as wholes: their sub-issues carry the needs, and MagicBot's tracking issue those of its own design.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "\"Kept\" means the issue stands as it is; \"amended\" is explained in section 10.4. L unless marked.",
              "hash": "01cce1e7f5b7"
            }
          },
          {
            "text": "`library-additions`, a tracking issue under #1, answers each need MagicBot's design states: an open library issue takes it, a new one takes it, or it is declined with the reason.",
            "ref": "architecture.md#75-what-follows-magicbots-design",
            "excerpt": {
              "ref": "architecture.md#75-what-follows-magicbots-design",
              "heading": "7.5 What follows MagicBot's design",
              "paragraph": "`library-additions` is a tracking issue in this repository, a sub-issue of #1 with no sub-issue of its own until it is designed. Its design is the entry after MagicBot's, and does three things:",
              "hash": "215378a80328"
            }
          },
          {
            "text": "The design of `library-additions` also goes over #1 and this roadmap again.",
            "ref": "architecture.md#75-what-follows-magicbots-design",
            "excerpt": {
              "ref": "architecture.md#75-what-follows-magicbots-design",
              "heading": "7.5 What follows MagicBot's design",
              "paragraph": "`library-additions` is a tracking issue in this repository, a sub-issue of #1 with no sub-issue of its own until it is designed. Its design is the entry after MagicBot's, and does three things:",
              "hash": "215378a80328"
            }
          },
          {
            "text": "The design of `library-additions` comes before all that a need could still change: MagicBot's first start, #10 and the plugins.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A thin arrow reads \"has to land before\" (L). A thick arrow reads \"has to be published before\" (P). A dotted arrow reads \"lands before\", an order that is no need. A rounded box is no entry of this roadmap. An arrow from or to a box of entries stands for each of them. An arrow that another path implies is left out; section 10.2 has every need.",
              "hash": "ce4021c6f020"
            }
          },
          {
            "text": "`ready-for-1-0-0` lands the last changes to what is published, the live check runs on that state, and #16's landing turns it into a release.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A thin arrow reads \"has to land before\" (L). A thick arrow reads \"has to be published before\" (P). A dotted arrow reads \"lands before\", an order that is no need. A rounded box is no entry of this roadmap. An arrow from or to a box of entries stands for each of them. An arrow that another path implies is left out; section 10.2 has every need.",
              "hash": "ce4021c6f020"
            }
          },
          {
            "text": "#16 is blocked by #89, `snapshots`, `ready-for-1-0-0` and `live-check` as well.",
            "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
            "excerpt": {
              "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
              "heading": "10.4 What changes in the issues that exist",
              "paragraph": "Links added or removed:",
              "hash": "7e712671301c"
            }
          },
          {
            "text": "#9 takes the released WebTools under strict pins: no nested composite, no `webtools.ref`, no lanes, no drift build.",
            "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
            "excerpt": {
              "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
              "heading": "10.4 What changes in the issues that exist",
              "paragraph": "Links added or removed:",
              "hash": "7e712671301c"
            }
          },
          {
            "text": "`bottools` `1.0.0` is released with its six artifacts under the tag `1.0.0`.",
            "ref": "architecture.md#105-the-releases-and-what-waits-for-each",
            "excerpt": {
              "ref": "architecture.md#105-the-releases-and-what-waits-for-each",
              "heading": "10.5 The releases, and what waits for each",
              "paragraph": "One version and one tag for each release. The tag is the bare version, as the release process tags a repository that has no tag yet and one version for all its modules.",
              "hash": "823f085ef455"
            }
          },
          {
            "text": "After `1.0.0` a release is an entry of its own, whose landing takes `-SNAPSHOT` off and carries whatever has landed since the last release: `fixtures-released`, then `poker-released`.",
            "ref": "architecture.md#105-the-releases-and-what-waits-for-each",
            "excerpt": {
              "ref": "architecture.md#105-the-releases-and-what-waits-for-each",
              "heading": "10.5 The releases, and what waits for each",
              "paragraph": "One version and one tag for each release. The tag is the bare version, as the release process tags a repository that has no tag yet and one version for all its modules.",
              "hash": "823f085ef455"
            }
          },
          {
            "text": "The economy and achievements capabilities leave Experimental together, in `capabilities-graduate`, after Path of Exile 2 and No More Room in Hell.",
            "ref": "architecture.md#8-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#8-extension-and-stability",
              "heading": "8. Extension and stability",
              "paragraph": "The library's seams and their tiers are the library's design ([`architecture.md`][first-design], section 12). This order decides when each can change ([stability tiers][pol-tiers]):",
              "hash": "7b0a606f4931"
            }
          },
          {
            "text": "`poker-released` releases that change.",
            "ref": "architecture.md#8-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#8-extension-and-stability",
              "heading": "8. Extension and stability",
              "paragraph": "The library's seams and their tiers are the library's design ([`architecture.md`][first-design], section 12). This order decides when each can change ([stability tiers][pol-tiers]):",
              "hash": "7b0a606f4931"
            }
          },
          {
            "text": "`library-additions`, `ready-for-1-0-0`, `predecessors-archived`, `fixtures-released`, `capabilities-graduate` and `poker-released` become sub-issues of #1.",
            "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
            "excerpt": {
              "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
              "heading": "10.4 What changes in the issues that exist",
              "paragraph": "Links added or removed:",
              "hash": "7e712671301c"
            }
          }
        ],
        "defense": "The library's design stands, so #1 is kept and amended, not planned anew. Three things come ahead of a release that cannot be taken back: what MagicBot's design finds missing, the last changes to what is published, and a bot a person has tried on that state. After it each release is an issue of its own, so MagicBot waits for one it can name."
      },
      "asBuilt": {
        "state": "in-progress",
        "summary": "#1 is a tracking issue, and it lands with its last sub-issue. Its design is on `main`, and 3 of its 23 sub-issues have landed: #2, #3 and #4. The filing of this roadmap gave it #96 to #101 and took #19 out."
      }
    },
    {
      "id": "magicbot",
      "group": "MagicBot",
      "name": "MagicBot: its design, its phases and its `1.0.0`",
      "system": "another-repository",
      "where": "MagicBot · the whole repository",
      "unit": {
        "n": 8,
        "slug": "magicbot",
        "title": "MagicBot: a public game-stats bot on bottools (tracking)",
        "issue": "SpartanLaboratories/MagicBot#1",
        "blockedBy": [
          5,
          6,
          7,
          8,
          9
        ],
        "versions": "MagicBot `1.0.0`, then a release for each later game and one for the poker plugin",
        "prior": "open",
        "entry": "amended",
        "reading": {
          "unread": true
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "MagicBot has no code and no design. Its repository holds three files. Its phases are described in the library's roadmap and in its own issues, SpartanLaboratories/MagicBot#2 to SpartanLaboratories/MagicBot#8, which each carry a scope, and a sub-issue of a tracking issue without a design is not taken up. Its issues also ask for what no longer holds: a public application from the start, the real import before `1.0.0`, and Marvel Rivals as the first of the later games.",
        "evidence": [
          "`architecture.md:99` — no code, no workflow, no ruleset, no milestone and no tag",
          "`architecture.md:360` — without a design none of its sub-issues is taken up",
          "`architecture.md:144` — Marvel Rivals has no permitted source of rank or matches",
          "`architecture.md:123` — Path of Exile 2 waits for Marvel Rivals today, and No More Room in Hell for Path of Exile 2"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repositories"
      },
      "options": [
        {
          "id": "design-on-the-core-as-built",
          "name": "Its design on the library's core as built, then its sub-issues, the live check and its release among them",
          "verdict": "accepted",
          "summary": "The design follows #5 to #9: it uses what is built and states what it still needs of the library. SpartanLaboratories/MagicBot#2 to SpartanLaboratories/MagicBot#5 end at code that builds and tests prove, and one live check follows them. The later games come after `1.0.0`: Path of Exile 2, No More Room in Hell, then Marvel Rivals in a smaller shape.",
          "source": "architecture.md §6",
          "link": "architecture.md#6-interactions"
        },
        {
          "id": "design-before-the-core",
          "name": "Its design first of all, before the library's core",
          "verdict": "declined",
          "why": "It would rest on the library's design alone and guess at what the built core gives and lacks. What it took from that design it would take back wherever the core came out otherwise.",
          "wins": "If MagicBot's needs have to shape #5 to #9 before they are built, more than its design has to rest on them as built.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "release-without-parent",
          "name": "The live check and MagicBot `1.0.0` as units with no parent",
          "verdict": "declined",
          "why": "The links that guard the release exist from the first day either way. As sub-issues they stand where MagicBot's own list of stages already has its release, and the tracking issue closes when its \"Done when\" holds.",
          "wins": "If the tracking issue is to close before its release.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "marvel-rivals-first",
          "name": "Marvel Rivals first of the later games, as first planned",
          "verdict": "declined",
          "why": "It has no permitted source of matches, and it would hold two releases that can be built.",
          "wins": "If such a source appears before MagicBot `1.0.0`.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "marvel-rivals-outside",
          "name": "Marvel Rivals out of the order, open by itself",
          "verdict": "declined",
          "why": "Its smaller shape costs little and needs no new key.",
          "wins": "If patch notes and Steam figures alone are not worth a phase; entry 36 then goes and nothing else moves.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "snapshots-without-composite",
          "name": "MagicBot built on snapshots of the library alone, with no composite build",
          "verdict": "declined",
          "why": "A publication and hours would stand between a change in the library and its use.",
          "source": "research/README.md, Summary",
          "link": "research/README.md#magicbot-and-the-library-in-one-build"
        }
      ],
      "verdict": {
        "steps": [
          {
            "id": "Entry 12",
            "what": "Stage 3: SpartanLaboratories/MagicBot#1's own design. It needs #5 to #9."
          },
          {
            "id": "Entry 14",
            "what": "Stage 4: SpartanLaboratories/MagicBot#2, the first start. It needs #6, #7, #8 and #9, and SpartanLaboratories/SpartanLabsBuildFramework#67 by a published version of `io.github.spartanlaboratories:build-catalog`. It comes after `library-additions`' design. Of the owner's steps, H4, the Discord application, is useful by then, and H5, a ruleset, comes before it lands."
          },
          {
            "id": "Entry 17",
            "what": "Stage 5: SpartanLaboratories/MagicBot#3, Dota 2. It needs SpartanLaboratories/MagicBot#2, #9 and #10."
          },
          {
            "id": "Entry 23",
            "what": "Stage 7: SpartanLaboratories/MagicBot#4, the importer. It needs SpartanLaboratories/MagicBot#2, SpartanLaboratories/MagicBot#3, #6, #10 and #11."
          },
          {
            "id": "Entry 24",
            "what": "Stage 7: SpartanLaboratories/MagicBot#5, the public-bot obligations. It needs SpartanLaboratories/MagicBot#2, SpartanLaboratories/MagicBot#3, SpartanLaboratories/MagicBot#9, #6, #7 and #11 to #15. The owner's step H7, a contact address for the policy, holds it back."
          },
          {
            "id": "Entry 26",
            "what": "Stage 8: `live-check`, not filed yet. It needs SpartanLaboratories/MagicBot#2 to SpartanLaboratories/MagicBot#5, SpartanLaboratories/MagicBot#9 and `ready-for-1-0-0`. The owner's steps H4 and H9, the Discord application and what the check is gone through with, hold it back; H8, a Steam key, is recommended."
          },
          {
            "id": "Entry 28",
            "what": "Stage 8: `magicbot-1-0-0`, not filed yet. It needs #16 by a published version of `io.github.spartanlaboratories:bottools`. The owner starts its release workflow after it (H10), as for each later version."
          },
          {
            "id": "Entry 32",
            "what": "Stage 9: `fixtures-adopted`, not filed yet. It needs `fixtures-released` by a published version of `io.github.spartanlaboratories:bottools`, and `magicbot-1-0-0`."
          },
          {
            "id": "Entry 33",
            "what": "Stage 9: SpartanLaboratories/MagicBot#7, Path of Exile 2. It needs #10 and `magicbot-1-0-0`. A public contact for its calls (H12) is due before it runs."
          },
          {
            "id": "Entry 34",
            "what": "Stage 9: SpartanLaboratories/MagicBot#8, No More Room in Hell. It needs #10 and `magicbot-1-0-0`. The Steam key (H8) is due before it is tried live."
          },
          {
            "id": "Entry 36",
            "what": "Stage 9: SpartanLaboratories/MagicBot#6, Marvel Rivals. It needs #10, #16 and SpartanLaboratories/MagicBot#8."
          },
          {
            "id": "Entry 39",
            "what": "Stage 9: `poker-installed`, not filed yet. It needs `poker-released` by a published version of `io.github.spartanlaboratories:bottools`, and `magicbot-1-0-0`."
          }
        ],
        "risks": [
          "All of MagicBot waits for its design, and the design for the library's core. While the two designs are written, only what is left of the groundwork goes on.",
          "The owner's steps hold entries 24 and 26 back, and the library's `1.0.0` waits for both. Each step can be done at any time before its entry, save one part of H9: the addresses of the policy and the terms, which exist once SpartanLaboratories/MagicBot#9's site is served.",
          "The services are not the organization's: OpenDota was under load in November 2026, Discord may suspend a token unused for 30 days, and Marvel Rivals' sources may change again (assumption A9).",
          "The copies of the predecessors' data hold personal data. No entry reads them, and the tests of SpartanLaboratories/MagicBot#4 use made-up data alone."
        ],
        "source": "architecture.md §10.2; the risks §11",
        "link": "architecture.md#102-the-one-order-with-what-each-entry-needs",
        "kind": "build",
        "statements": [
          {
            "text": "SpartanLaboratories/MagicBot#1's design is written in MagicBot's repository once #5 to #9 have landed.",
            "ref": "architecture.md#73-magicbot-what-binds-its-design-what-it-starts-from-and-what-it-reuses",
            "excerpt": {
              "ref": "architecture.md#73-magicbot-what-binds-its-design-what-it-starts-from-and-what-it-reuses",
              "heading": "7.3 MagicBot: what binds its design, what it starts from, and what it reuses",
              "paragraph": "MagicBot#1's design is written in MagicBot's repository once #5 to #9 have landed. It uses the library as built and states what it still needs of it. What is written about MagicBot before it is its material, and binds it only here:",
              "hash": "aa2a70270e78"
            }
          },
          {
            "text": "MagicBot's design uses the library as built and states what it still needs of it.",
            "ref": "architecture.md#73-magicbot-what-binds-its-design-what-it-starts-from-and-what-it-reuses",
            "excerpt": {
              "ref": "architecture.md#73-magicbot-what-binds-its-design-what-it-starts-from-and-what-it-reuses",
              "heading": "7.3 MagicBot: what binds its design, what it starts from, and what it reuses",
              "paragraph": "MagicBot#1's design is written in MagicBot's repository once #5 to #9 have landed. It uses the library as built and states what it still needs of it. What is written about MagicBot before it is its material, and binds it only here:",
              "hash": "aa2a70270e78"
            }
          },
          {
            "text": "No sub-issue of SpartanLaboratories/MagicBot#1 is taken up before its design.",
            "ref": "architecture.md#102-the-one-order-with-what-each-entry-needs",
            "excerpt": {
              "ref": "architecture.md#102-the-one-order-with-what-each-entry-needs",
              "heading": "10.2 The one order, with what each entry needs",
              "paragraph": "A need without a mark is met by landing. The last column names the entry's rows in section 10.7: a step in bold holds the entry back until it is done, and any other does not. No sub-issue of MagicBot#1 is taken up before entry 12 has given it a design. Two values are the entry's in the Project (section 10.7): its `Initiative` is the tracking issue that owns it, \"The library\" for #1 and \"MagicBot\" for MagicBot#1, and none for an entry outside both; its `Phase` is its stage.",
              "hash": "67086e8be21f"
            }
          },
          {
            "text": "What is written about MagicBot before that design is its material, and binds it only where this roadmap says so: the order's fixed points, what crosses the boundary, the build, Discord, the predecessors' data, and what the design delivers besides its document.",
            "ref": "architecture.md#73-magicbot-what-binds-its-design-what-it-starts-from-and-what-it-reuses",
            "excerpt": {
              "ref": "architecture.md#73-magicbot-what-binds-its-design-what-it-starts-from-and-what-it-reuses",
              "heading": "7.3 MagicBot: what binds its design, what it starts from, and what it reuses",
              "paragraph": "MagicBot#1's design is written in MagicBot's repository once #5 to #9 have landed. It uses the library as built and states what it still needs of it. What is written about MagicBot before it is its material, and binds it only here:",
              "hash": "aa2a70270e78"
            }
          },
          {
            "text": "SpartanLaboratories/MagicBot#2 to SpartanLaboratories/MagicBot#5 end at code that builds and tests prove.",
            "ref": "architecture.md#1-requirements",
            "excerpt": {
              "ref": "architecture.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "One order over everything the two tracking issues hold: the library's open phases ([#5][kb5] to [#18][kb18]), MagicBot's ([MagicBot#2][mb2] to [MagicBot#8][mb8]), and what they need from the build framework and the release process. Every other open issue of the two repositories has a place in it or a stated reason to stay outside. · Both tracking issues stay. [#1][kb1] keeps its sub-issues and stays the home of the library's design, amended where this roadmap changes it. [MagicBot#1][mb1] gets a design in MagicBot's own repository before any of its sub-issues is taken up. The desktop manager …",
              "hash": "bf57e53859b9"
            }
          },
          {
            "text": "One issue, `live-check`, has the owner start the bot and go through a short list in a test server.",
            "ref": "architecture.md#1-requirements",
            "excerpt": {
              "ref": "architecture.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "One order over everything the two tracking issues hold: the library's open phases ([#5][kb5] to [#18][kb18]), MagicBot's ([MagicBot#2][mb2] to [MagicBot#8][mb8]), and what they need from the build framework and the release process. Every other open issue of the two repositories has a place in it or a stated reason to stay outside. · Both tracking issues stay. [#1][kb1] keeps its sub-issues and stays the home of the library's design, amended where this roadmap changes it. [MagicBot#1][mb1] gets a design in MagicBot's own repository before any of its sub-issues is taken up. The desktop manager …",
              "hash": "bf57e53859b9"
            }
          },
          {
            "text": "The library's `1.0.0` waits for the closing of `live-check`.",
            "ref": "architecture.md#1-requirements",
            "excerpt": {
              "ref": "architecture.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "One order over everything the two tracking issues hold: the library's open phases ([#5][kb5] to [#18][kb18]), MagicBot's ([MagicBot#2][mb2] to [MagicBot#8][mb8]), and what they need from the build framework and the release process. Every other open issue of the two repositories has a place in it or a stated reason to stay outside. · Both tracking issues stay. [#1][kb1] keeps its sub-issues and stays the home of the library's design, amended where this roadmap changes it. [MagicBot#1][mb1] gets a design in MagicBot's own repository before any of its sub-issues is taken up. The desktop manager …",
              "hash": "bf57e53859b9"
            }
          },
          {
            "text": "SpartanLaboratories/MagicBot#4 ends at an importer proven on made-up data.",
            "ref": "architecture.md#1-requirements",
            "excerpt": {
              "ref": "architecture.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "One order over everything the two tracking issues hold: the library's open phases ([#5][kb5] to [#18][kb18]), MagicBot's ([MagicBot#2][mb2] to [MagicBot#8][mb8]), and what they need from the build framework and the release process. Every other open issue of the two repositories has a place in it or a stated reason to stay outside. · Both tracking issues stay. [#1][kb1] keeps its sub-issues and stays the home of the library's design, amended where this roadmap changes it. [MagicBot#1][mb1] gets a design in MagicBot's own repository before any of its sub-issues is taken up. The desktop manager …",
              "hash": "bf57e53859b9"
            }
          },
          {
            "text": "The import of the real data follows MagicBot `1.0.0`, in an issue of its own that is no part of this roadmap.",
            "ref": "architecture.md#1-requirements",
            "excerpt": {
              "ref": "architecture.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "One order over everything the two tracking issues hold: the library's open phases ([#5][kb5] to [#18][kb18]), MagicBot's ([MagicBot#2][mb2] to [MagicBot#8][mb8]), and what they need from the build framework and the release process. Every other open issue of the two repositories has a place in it or a stated reason to stay outside. · Both tracking issues stay. [#1][kb1] keeps its sub-issues and stays the home of the library's design, amended where this roadmap changes it. [MagicBot#1][mb1] gets a design in MagicBot's own repository before any of its sub-issues is taken up. The desktop manager …",
              "hash": "bf57e53859b9"
            }
          },
          {
            "text": "MagicBot `1.0.0` needs the library as published, and proves it: its build passes from Maven Central alone.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A thin arrow reads \"has to land before\" (L). A thick arrow reads \"has to be published before\" (P). A dotted arrow reads \"lands before\", an order that is no need. A rounded box is no entry of this roadmap. An arrow from or to a box of entries stands for each of them. An arrow that another path implies is left out; section 10.2 has every need.",
              "hash": "ce4021c6f020"
            }
          },
          {
            "text": "Each later game follows MagicBot `1.0.0`.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A thin arrow reads \"has to land before\" (L). A thick arrow reads \"has to be published before\" (P). A dotted arrow reads \"lands before\", an order that is no need. A rounded box is no entry of this roadmap. An arrow from or to a box of entries stands for each of them. An arrow that another path implies is left out; section 10.2 has every need.",
              "hash": "ce4021c6f020"
            }
          },
          {
            "text": "Marvel Rivals follows No More Room in Hell, whose Steam provider it reuses.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A thin arrow reads \"has to land before\" (L). A thick arrow reads \"has to be published before\" (P). A dotted arrow reads \"lands before\", an order that is no need. A rounded box is no entry of this roadmap. An arrow from or to a box of entries stands for each of them. An arrow that another path implies is left out; section 10.2 has every need.",
              "hash": "ce4021c6f020"
            }
          },
          {
            "text": "`live-check`, `magicbot-1-0-0`, `fixtures-adopted` and `poker-installed` become sub-issues of SpartanLaboratories/MagicBot#1.",
            "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
            "excerpt": {
              "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
              "heading": "10.4 What changes in the issues that exist",
              "paragraph": "Links added or removed:",
              "hash": "7e712671301c"
            }
          }
        ],
        "defense": "One application, designed on a library core that exists: its design uses what is built and names what is missing, where an earlier one would guess at both. Builds and tests prove its first four phases, and one live check covers what only a person in Discord can. The predecessors' personal data stays out of all of it."
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Amended as SpartanLaboratories/MagicBot#1; its run has not started. It starts once #5, #6, #7, #8 and #9 have landed."
      }
    },
    {
      "id": "magicbot-site",
      "group": "MagicBot",
      "name": "MagicBot's one site",
      "system": "another-repository",
      "where": "MagicBot · its landing page, its API reference, the policy and the terms",
      "unit": {
        "n": 9,
        "slug": "magicbot-site",
        "title": "Adopt the organization's Dokka and project site standard",
        "issue": "SpartanLaboratories/MagicBot#9",
        "blockedBy": [
          "SpartanLaboratories/MagicBot#2"
        ],
        "after": [
          83
        ],
        "versions": "none",
        "prior": "open",
        "entry": "amended",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-11-08"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "MagicBot has no site, and two of its issues ask for one. Nothing is served from its repository, its own site issue has no parent and no links, and its first phase was to bring skeletons of the site as well. The privacy policy and the terms need an address before the live check.",
        "evidence": [
          "`architecture.md:99` — nothing is served as a site",
          "`architecture.md:124` — no parent and no links today",
          "`architecture.md:653` — two entries would build the one site"
        ],
        "source": "architecture.md §2.2",
        "link": "architecture.md#22-the-links-that-exist-today"
      },
      "options": [
        {
          "id": "one-site-after-the-first-start",
          "name": "One site of its own, after the bot's first start and before the public-bot obligations",
          "verdict": "accepted",
          "summary": "It needs SpartanLaboratories/MagicBot#2, for a build and a source to document, and SpartanLaboratories/MagicBot#5 needs it for the policy and the terms. It comes after #83, whose theme it copies.",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        },
        {
          "id": "sub-issue-of-magicbot",
          "name": "The site as a sub-issue of MagicBot's tracking issue",
          "verdict": "declined",
          "why": "It meets a standard of the organization, as #83 does here, and the link of the public-bot obligations holds it in its place with a parent or without one.",
          "wins": "If MagicBot's design is to own the site.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "page-skeletons-first",
          "name": "Skeletons of the site in MagicBot's first phase",
          "verdict": "declined",
          "why": "Two entries would build the one site.",
          "wins": "If the site's own issue is dropped.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "steps": [
          {
            "id": "Entry 15",
            "what": "Stage 4: SpartanLaboratories/MagicBot#9. It needs SpartanLaboratories/MagicBot#2 and comes after #83. Its first deployment waits for the owner's step H6, the source of its pages."
          }
        ],
        "source": "architecture.md §10.2; the risks §11",
        "link": "architecture.md#102-the-one-order-with-what-each-entry-needs",
        "kind": "build",
        "statements": [
          {
            "text": "SpartanLaboratories/MagicBot#9 is MagicBot's one site.",
            "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
            "excerpt": {
              "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
              "heading": "10.4 What changes in the issues that exist",
              "paragraph": "Links added or removed:",
              "hash": "7e712671301c"
            }
          },
          {
            "text": "From its first deployment the site says, truly and shortly, what the bot stores while it runs in a test server.",
            "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
            "excerpt": {
              "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
              "heading": "10.4 What changes in the issues that exist",
              "paragraph": "Links added or removed:",
              "hash": "7e712671301c"
            }
          },
          {
            "text": "It stands inside MagicBot's phases without being one of them: it needs SpartanLaboratories/MagicBot#2, for a build and a source to document, and SpartanLaboratories/MagicBot#5 needs it.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "\"Kept\" means the issue stands as it is; \"amended\" is explained in section 10.4. L unless marked.",
              "hash": "01cce1e7f5b7"
            }
          },
          {
            "text": "It comes after #83, which corrects the theme it copies.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "\"Kept\" means the issue stands as it is; \"amended\" is explained in section 10.4. L unless marked.",
              "hash": "01cce1e7f5b7"
            }
          }
        ],
        "defense": "One site for the repository, in one issue. It needs a build and a source to document, so it follows the bot's first start. The privacy policy and the terms stand on it, so it comes before the public-bot obligations.",
        "risks": []
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Amended as SpartanLaboratories/MagicBot#9; its run has not started. It starts once SpartanLaboratories/MagicBot#2 has landed."
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "The roadmap is documents: by being written it changes no module, no published file and no version. What follows is its filing, twelve new issues and the links and texts of those that exist, and then its units. No consumer is broken, since the library has released nothing and MagicBot is its first consumer. Of the owner's thirteen steps, H3 is no longer needed and twelve are open; five of those hold an entry back.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "nothingPublished": true,
      "note": "documents alone; the releases the order leads to are each an entry's own (`architecture.md` §10.5)"
    },
    "downstream": [
      {
        "who": "Consumers of `bottools`",
        "kind": "consumer",
        "system": "kotlinbottools",
        "effect": "none",
        "summary": "Nothing breaks for anyone. What changes in the library's public surface before `1.0.0`, the marker's package and the tiers among it, reaches no released version. From `1.0.0` on a consumer needs Kotlin 2.4.0 or later and Java 21.",
        "link": "consequences.md#4-downstream-consumers"
      },
      {
        "who": "The issues of the repositories",
        "kind": "repository",
        "system": null,
        "effect": "additive",
        "summary": "The filing opens twelve issues in three repositories, eleven of them in the order, and gives twenty-three a new text. The links between the entries are set, #47 is closed, #19 leaves #1, and a private Project holds the order.",
        "link": "consequences.md#22-on-github"
      },
      {
        "who": "The library's first roadmap and its design",
        "kind": "system",
        "system": "kotlinbottools",
        "effect": "none",
        "summary": "Six documents of #1 and its landed phases get dated notes and keep their own text. They stay the library's design; the order, the links and the releases are kept here.",
        "link": "consequences.md#21-in-this-repository"
      },
      {
        "who": "The roadmaps that share units",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "SpartanLaboratories/SpartanLabsBuildFramework#65 shares units 1, 3 and 6 with this one, and SpartanLaboratories/SpartanGraphics#22 shares unit 1. Each is worked once, and its closing counts in every one of them.",
        "link": "consequences.md#6-neighbouring-issues"
      },
      {
        "who": "The predecessors' repositories",
        "kind": "repository",
        "system": null,
        "effect": "behaviour",
        "summary": "Their open issues are closed, each README gets a pointer, and each repository is then archived, in `predecessors-archived`, after MagicBot `1.0.0`.",
        "link": "consequences.md#23-in-other-repositories"
      }
    ],
    "adaptation": [
      {
        "who": "KotlinBottools",
        "system": "kotlinbottools",
        "need": "required",
        "summary": "Its build takes the framework's plugins, `markers-core` and the shared release workflow with #89, automatic snapshots with `snapshots`, and the framework's setting for test fixtures with #17.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "MagicBot",
        "system": null,
        "need": "required",
        "summary": "Its first code, SpartanLaboratories/MagicBot#2, takes the framework's application plugin, the composite with the library and the library's secret scan. It takes the released library with `magicbot-1-0-0` and the published test fixtures with `fixtures-adopted`.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "The organization's release process",
        "system": null,
        "need": "required",
        "summary": "It recognises the publishing plugin's modules with SpartanLaboratories/.github#36, and publishes snapshots of a listed library with `snapshots`. Every other library keeps the way it releases today.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "The owner, before `snapshots`",
        "system": null,
        "need": "required",
        "summary": "H1: the organization's written rules take in a listed library's snapshots and its version between two releases. H2: snapshots switched on for the namespace, a valid token for the upload, and a ruleset on `main` of `SpartanLaboratories/.github`. Both hold the entry back, and both can be done now.",
        "link": "consequences.md#72-the-owners-steps"
      },
      {
        "who": "The owner, before MagicBot's obligations and the live check",
        "system": null,
        "need": "required",
        "summary": "H7, a contact address for the privacy policy, holds SpartanLaboratories/MagicBot#5 back. H4, the Discord application with its test server, and H9, what the check is gone through with, hold `live-check` back. All can be done now but one part of H9: the addresses of the policy and the terms, which exist once the site is served.",
        "link": "consequences.md#72-the-owners-steps"
      },
      {
        "who": "The owner, as an entry lands or first runs",
        "system": null,
        "need": "required",
        "summary": "None of these holds an entry back. H3 is no longer needed: #89 kept the names of the four required checks. What is left: H5, a ruleset, before SpartanLaboratories/MagicBot#2 lands; H6, the source of the site's pages; H12, a public contact, before SpartanLaboratories/MagicBot#7 runs; H10, each MagicBot release started by hand; H11, the writes in the predecessors' repositories.",
        "link": "consequences.md#72-the-owners-steps"
      },
      {
        "who": "The owner, at any time",
        "system": null,
        "need": "optional",
        "summary": "H8, a Steam key, is recommended before `live-check` and needed before SpartanLaboratories/MagicBot#8 is tried live. H13, where the bot runs, is settled before the bot goes into service and before the import of the real data. No entry of the order waits for either.",
        "link": "consequences.md#72-the-owners-steps"
      }
    ],
    "api": [],
    "conversion": [],
    "units": [
      {
        "unit": "release-process",
        "basis": "as-built",
        "summary": "Every library that calls the shared rehearsal gets the two demands from the merge on, since each calls the workflow from `main`. A build that passed fails only where a plugin's marker or a catalog's file is missing. The published `1.0.0` files of SpartanLabsBuildFramework pass, and its rehearsal of 2026-12-26 ran the check on GitHub and passed. No version moved.",
        "release": {
          "bump": "none",
          "nothingPublished": true,
          "note": "the workflow is called from `main`; no version moves"
        },
        "source": "the consequences of .github#36, §1 and §4, and the framework's release run of 2026-12-26",
        "link": "https://github.com/SpartanLaboratories/.github/blob/main/docs/plans/36-release-process/consequences.md#1-what-the-change-reaches",
        "changes": []
      },
      {
        "unit": "list-codec",
        "basis": "as-built",
        "summary": "Only a list over an element codec of a consumer's own can see the difference: its `parse` returns the usual failure for an item the list could not store. `writeParsed` of such a list setting then fails where it threw, and the configuration reader reports a problem where it took the value. The public API does not change.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "`bottools-core` has never been released: the corrected `parse` reaches consumers with its first release"
        },
        "source": "#91's plan.md, Risks, and final-implementation.md",
        "link": "../1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/91-list-codec/plan.md#risks",
        "changes": []
      },
      {
        "unit": "site-headers",
        "basis": "as-built",
        "summary": "Readers of the project site and the API reference see the corrected headers, and each module's own API pages take the same stylesheet. The smaller word \"LABORATORIES\" has less contrast than before, as the plan foresaw. SpartanLaboratories/MagicBot#9 takes its theme from these stylesheets, so the corrections reach MagicBot's site with it. The public API does not change.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "no module has been released: the corrected API pages reach consumers in the javadoc jars of the first release"
        },
        "source": "#83's plan.md, Risks, and final-implementation.md; the consequences of Phase 1, §5 and §6",
        "link": "../1-bottools-consolidation/3-phase-1-build-skeleton/29-dokka-and-project-site/83-site-headers/final-implementation.md#acceptance-and-measurements",
        "changes": []
      },
      {
        "unit": "library-on-the-framework",
        "basis": "as-built",
        "summary": "What a consumer gets hardly changes. `bottools-core` brings one more dependency, `markers-core`, its two text seams carry the organization's marker, and the library's own marker is gone; no released version had it. The POMs ask for `kotlin-stdlib` 2.5.0 in place of the release candidate, and their SCM address is `https`. #97 and #16 no longer wait for this move.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "none of the six artifacts has been released: the changes reach consumers with the first release"
        },
        "source": "#89's consequences.md, §1 and §4, and final-implementation.md",
        "link": "../89-library-on-the-framework/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "The sources jars, the API pages and the line numbers of two classes differ in small places that the planned consequences did not name.",
            "why": "The plan's own changes to comments, the newer Dokka and a hash that changes from run to run cause them. None changes what the library does.",
            "when": "Quality Review 1 fixes",
            "ref": "../89-library-on-the-framework/consequences.md#1-published-artifacts"
          }
        ]
      }
    ],
    "changes": [
      {
        "unit": "release-process",
        "when": "SpartanLaboratories/.github#36 landing",
        "none": true,
        "why": "The release process recognises the publishing plugin's modules, as the plan has it."
      },
      {
        "unit": "list-codec",
        "when": "#91 landing",
        "none": true,
        "why": "The fix changes no consumer of a released version, as the plan has it."
      },
      {
        "unit": "site-headers",
        "when": "#83 landing",
        "none": true,
        "why": "Both headers are corrected and #85 is closed with #83, as the plan has it; no version moves."
      },
      {
        "unit": "library-on-the-framework",
        "entry": "adaptation.5",
        "when": "#89 landing",
        "what": "The owner's step H3, the check names in the ruleset of `main`, is not needed.",
        "why": "The roadmap expected #89 to change a required check's name. All four keep theirs, so the ruleset stays as it is.",
        "ref": "consequences.md#72-the-owners-steps"
      }
    ],
    "source": "consequences.md",
    "link": "consequences.md#2-blast-radius"
  },
  "tests": null,
  "roadmap": null,
  "followUps": [
    {
      "issue": 19,
      "title": "Phase 23 — Desktop manager on SpartanUI and SpartanGraphics (unscheduled)",
      "note": "leaves #1 and stays open, with no place in this order"
    },
    {
      "issue": 47,
      "title": "Workspace clone tools: the deletion and move-back requests carry the replacement's check sentences",
      "note": "closed when this roadmap is filed: the finished history rewrite used those tools once, and no later work uses them"
    },
    {
      "issue": 60,
      "title": "Planning documents name commits from before the history rewrite",
      "note": "outside, at any time; it changes no entry"
    },
    {
      "issue": 74,
      "title": "Record the system type and adoption state of each system",
      "note": "outside, at any time; #89 changes what it records of the build"
    },
    {
      "issue": 56,
      "title": "Log through kotlin-logging instead of slf4j directly",
      "note": "ends with `legacy/`, in `ready-for-1-0-0`"
    },
    {
      "issue": 58,
      "title": "Group imports as the Commenting page sets out",
      "note": "ends with `legacy/`, in `ready-for-1-0-0`"
    },
    {
      "issue": 76,
      "title": "The failure message of verifyNoPublishedTestFixtures credits java-test-fixtures with all three variants",
      "note": "ends with #17, which replaces the check"
    },
    {
      "issue": 79,
      "title": "The published POM's SCM connection uses git://, which GitHub no longer serves",
      "note": "ends with #89: the publishing plugin writes the `https` address"
    },
    {
      "issue": 85,
      "title": "The Dokka theme leaves the version row black in the API reference's header on narrow screens",
      "note": "ends with #83, in the same stylesheet"
    },
    {
      "issue": 58,
      "repo": "SpartanLaboratories/WebTools",
      "title": "Repository practices: CI, CONTRIBUTING.md, CHANGELOG.md, release tags, and the foojay resolver for Gradle 9",
      "note": "what is left of it stays WebTools' own; the library takes two released versions and asks nothing more"
    },
    {
      "name": "The import of the predecessors' real data",
      "note": "`real-import`, an issue of MagicBot outside this roadmap: after `magicbot-1-0-0`, on the machine that will host the bot; the copies are deleted once its report has been checked"
    },
    {
      "name": "MagicBot going into service",
      "note": "the public switch, the install link, a new token, name, icon and description, and where the bot runs; no issue holds it, and settling the host opens that work"
    },
    {
      "name": "App Verification and the application for the privileged intent",
      "note": "steps of a bot in service, the first at 75 servers"
    },
    {
      "name": "The library's root on the framework's conventions",
      "note": "`roots-adopt`, the last unit of SpartanLaboratories/SpartanLabsBuildFramework#65, which gets an issue in each moved library; no entry waits for it"
    },
    {
      "name": "The published test fixtures and the poker plugin out of Experimental",
      "note": "each in a later feature release of the library than its first, once MagicBot has built against the first and a full game has been played on the second; no issue holds either yet"
    },
    {
      "name": "A second Discord application",
      "note": "for work after the bot is in service"
    },
    {
      "name": "An OpenDota key",
      "note": "worth getting only near the keyless budget"
    },
    {
      "name": "The follow-ups of the landed phases",
      "note": "each has a carrier among the entries or stays outside with its reason, in `architecture.md` §4: the Kotlin, detekt and Dokka pins with #89, the tiers with `ready-for-1-0-0`, what the bot takes from the core with SpartanLaboratories/MagicBot#1's design, the importer's rules with SpartanLaboratories/MagicBot#4"
    },
    {
      "name": "A warning for an ignored `Result`, Mermaid in the API reference, and the theme's storage key shared by two sites",
      "note": "outside: no issue holds them, and each can come in a later release without a break"
    },
    {
      "name": "The rule for working several entries at once",
      "note": "it lets an entry start once the one it comes after is closed. An entry that comes after a design has to start once that design is done, since its tracking issue stays open. Worked one entry at a time, the order holds either way"
    }
  ],
  "documents": [
    {
      "label": "Issue #94",
      "path": "https://github.com/SpartanLaboratories/KotlinBottools/issues/94",
      "note": "what the roadmap was asked to order and settle"
    },
    {
      "label": "Architecture",
      "path": "architecture.md",
      "note": "the order itself: the units (§10.1), the 39 entries (§10.2), what waits for a published version (§10.3), the releases (§10.5), the owner's steps (§10.7), what follows MagicBot's design (§7.5), the alternatives weighed (§9) and the risks (§11)"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "what the roadmap changes by being written, the filing that follows it (§7.1), the owner's thirteen steps (§7.2), what the written rules have to say of snapshots (§7.3), the known gaps (§8) and where each assumption stands (§9)"
    },
    {
      "label": "The issues it amends",
      "path": "architecture.md#104-what-changes-in-the-issues-that-exist",
      "note": "the links and texts that change: #1, #7, #9 to #18, #83 and #89; SpartanLaboratories/MagicBot#1 to SpartanLaboratories/MagicBot#9; #19, which leaves #1; #47, which is closed; and a comment on SpartanLaboratories/SpartanLabsBuildFramework#65"
    },
    {
      "label": "What is new",
      "path": "architecture.md#106-what-is-new",
      "note": "the twelve issues still to be filed: `snapshots` as unit 2, six under #1, four under MagicBot's tracking issue, and the real import outside the order"
    },
    {
      "label": "Research",
      "path": "research/README.md",
      "note": "the seven questions, the check of their claims and the summary"
    },
    {
      "label": "Findings: the snapshot repository",
      "path": "research/central-snapshot-repository.md",
      "note": "what Maven Central's snapshot repository asks of an upload, and what it keeps"
    },
    {
      "label": "Findings: publishing snapshots",
      "path": "research/snapshot-automation.md",
      "note": "what publishes them, what starts it, and where the credentials stand"
    },
    {
      "label": "Findings: the composite build",
      "path": "research/composite-with-the-build-framework.md",
      "note": "MagicBot and the library in one build, each on the framework's plugins"
    },
    {
      "label": "Findings: Discord",
      "path": "research/discord-before-going-live.md",
      "note": "what Discord asks at each step, and the live check's nine points"
    },
    {
      "label": "Findings: Dota 2",
      "path": "research/dota-2-sources-today.md",
      "note": "what OpenDota and Steam give today"
    },
    {
      "label": "Findings: the later games and the weather",
      "path": "research/later-game-and-weather-sources-today.md",
      "note": "why Path of Exile 2 comes first and Marvel Rivals last"
    },
    {
      "label": "Findings: one GitHub Project",
      "path": "research/project-over-several-repositories.md",
      "note": "what a Project over several repositories keeps current by itself"
    },
    {
      "label": "The library's first roadmap",
      "path": "../1-bottools-consolidation/roadmap.md",
      "note": "its text stays; a dated note under each place this roadmap changes points here"
    },
    {
      "label": "The library's design",
      "path": "../1-bottools-consolidation/architecture.md",
      "note": "stays the design of `bottools`, noted the same way"
    },
    {
      "label": "The first roadmap's consequences",
      "path": "../1-bottools-consolidation/consequences.md",
      "note": "the follow-ups this order gives a place or a carrier; its three landed phases' own documents are noted the same way"
    },
    {
      "label": "The build framework's roadmap",
      "path": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/65-roadmap-after-1-0-0/architecture.md",
      "note": "three units are shared with it: units 1, 3 and 6"
    },
    {
      "label": "The roadmap of the game client's split",
      "path": "https://github.com/SpartanLaboratories/SpartanGraphics/blob/main/docs/plans/22-split-game-client/architecture.md",
      "note": "shares unit 1"
    }
  ],
  "notes": {
    "paths": "A path with no repository named is in this repository. A Row's number is its unit's in `architecture.md` §10.1; a step of a Row is an entry of the one order in §10.2, by that entry's number, and says what it needs first. A need is met by a landing unless the step names a published version.",
    "corrections": [
      {
        "what": "The magicbot Row's risk on the owner's steps said each can be done at any time before. One part of H9 cannot: the addresses of the policy and the terms exist once SpartanLaboratories/MagicBot#9's site is served (`architecture.md` §11).",
        "when": "2026-12-26"
      },
      {
        "what": "The magicbot Row's gap said MagicBot's phases are described in the library's repository alone. SpartanLaboratories/MagicBot#2 to SpartanLaboratories/MagicBot#8 each carry a scope of their own, as read on GitHub.",
        "when": "2026-12-26"
      },
      {
        "what": "Three texts written from the issue's folder name and the links alone were put right: the board's title; #89's start, which also waits for SpartanLaboratories/SpartanLabsBuildFramework#63 and SpartanLaboratories/SpartanLabsBuildFramework#73 (`architecture.md` §7.1); and #1's state, a tracking issue with 3 of its 18 sub-issues landed, where the board spoke of one run not merged yet.",
        "when": "2026-12-26"
      }
    ]
  },
  "spans": "repositories",
  "issueBoards": {
    "1": "../1-bottools-consolidation/dashboard.html",
    "2": "../1-bottools-consolidation/2-phase-0-history-rewrite/dashboard.html",
    "3": "../1-bottools-consolidation/3-phase-1-build-skeleton/dashboard.html",
    "4": "../1-bottools-consolidation/4-phase-2-core-foundation/dashboard.html",
    "5": "../1-bottools-consolidation/5-phase-3-command-model/dashboard.html",
    "83": "../1-bottools-consolidation/3-phase-1-build-skeleton/29-dokka-and-project-site/83-site-headers/dashboard.html",
    "89": "../89-library-on-the-framework/dashboard.html",
    "91": "../1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/91-list-codec/dashboard.html"
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "kotlinbottools": "../../dashboards/index.html",
      "text-codecs": "../../dashboards/text-codecs/index.html"
    }
  }
}
);
