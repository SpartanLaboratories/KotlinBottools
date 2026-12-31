/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 1,
  "slug": "1-bottools-consolidation",
  "folder": "docs/plans/1-bottools-consolidation",
  "kind": "tracking",
  "title": "BotTools consolidation",
  "issueTitle": "BotTools consolidation & MagicBot (tracking)",
  "function": "KotlinBottools #1 consolidates the organisation's bot code into one modern Discord-bot library, published to Maven Central as `io.github.spartanlaboratories:bottools-*`, with MagicBot, a public game-stats bot in its own repository, as its first consumer. The work is twenty-three units, each a sub-issue planned and landed on its own: the history rewrite of the six bot repositories first, then the build skeleton, the core foundation, the command model, SQLite storage, the bot runtime, outbound HTTP in two halves, what MagicBot's design still needs, the stats framework and five plugins, the last settling before the `1.0.0` release, the release itself and the archiving of the predecessor repositories, and after it published test fixtures, a poker plugin, two capabilities out of Experimental and the two feature releases that carry them. MagicBot's own units are planned and tracked in its repository. The order of the units still open, what each waits for and the releases are kept in the roadmap of #94.",
  "status": "building",
  "sized": null,
  "parent": null,
  "fixOf": null,
  "branch": "docs/issue-1-bottools-consolidation",
  "baseline": {
    "ref": "main",
    "sha": "ffddfc7",
    "date": "2026-09-03"
  },
  "asBuilt": null,
  "systems": [],
  "wip": {
    "step": "implementation",
    "since": "2026-11-07T07:05:00Z",
    "updated": "2026-12-28T23:24:28Z",
    "detail": "3 of 23 units landed; #5 in progress; #6 up next.",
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
      "command-model.built"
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
      "at": "2026-12-26T07:16:15Z"
    },
    "history": {},
    "next": "storage-sqlite",
    "qa": [],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-10-20",
      "ref": "research/README.md",
      "note": "411 claims opened at their sources on 2026-10-20: 408 hold, 2 unclear, 1 fails in part"
    },
    {
      "column": "considered",
      "label": "Systems design",
      "date": "2026-10-20",
      "ref": "architecture.md",
      "note": "the systems, the alternatives weighed (§13) and the decomposition into units (§14)"
    },
    {
      "column": "verdict",
      "label": "Roadmap",
      "date": "2026-10-20",
      "ref": "roadmap.md",
      "note": "one phase per unit, in landing order, each with what it waits for and the version it targets"
    }
  ],
  "trail": [
    {
      "date": "2026-11-07",
      "column": "built",
      "label": "#2 started"
    },
    {
      "date": "2026-11-17",
      "column": "built",
      "label": "#2 landed"
    },
    {
      "date": "2026-11-18",
      "column": "built",
      "label": "#3 started"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "#3 landed"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "#4 started"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "#4's first unit, #64, started"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "#4 landed"
    },
    {
      "date": "2026-12-26",
      "column": "considered",
      "label": "18 of 18 units filed as sub-issues"
    },
    {
      "date": "2026-12-26",
      "column": "considered",
      "label": "24 of 24 units filed as sub-issues"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "#5 started"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "#5's plan landed"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "#5's first unit, #110, started"
    }
  ],
  "rows": [
    {
      "id": "history-rewrite",
      "group": "History",
      "name": "History rewrite",
      "system": "internal-tooling",
      "where": "the six bot repositories · KotlinBottools' hygiene files",
      "unit": {
        "n": 1,
        "slug": "history-rewrite",
        "title": "Phase 0 — History rewrite: purge secrets and data from the six bot repositories",
        "blockedBy": [],
        "issue": 2,
        "board": "2-phase-0-history-rewrite/dashboard.html",
        "folder": "2-phase-0-history-rewrite/",
        "dates": {
          "created": "2026-10-20",
          "landed": "2026-11-17"
        },
        "runs": [
          {
            "issue": 21,
            "run": {
              "visits": [
                {
                  "step": "plan",
                  "label": "Plan",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-11-08T21:15:43Z",
                  "to": "2026-11-08T22:05:48Z",
                  "ms": 3005000
                },
                {
                  "step": "branch",
                  "label": "Branch",
                  "family": "build",
                  "shade": 0,
                  "from": "2026-11-08T22:05:48Z",
                  "to": "2026-11-08T22:06:10Z",
                  "ms": 22000
                },
                {
                  "step": "implementation",
                  "label": "Implementation",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-11-08T22:06:10Z",
                  "to": "2026-11-08T22:12:20Z",
                  "ms": 370000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 1",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-11-08T22:12:20Z",
                  "to": "2026-11-08T22:40:00Z",
                  "ms": 1660000
                },
                {
                  "step": "remediation",
                  "label": "Resolution",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-11-08T22:40:00Z",
                  "to": "2026-11-08T22:40:31Z",
                  "ms": 31000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 2",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-11-08T22:40:31Z",
                  "to": "2026-11-08T22:57:17Z",
                  "ms": 1006000
                },
                {
                  "step": "remediation",
                  "label": "Correction of Quality Review 3",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-11-08T22:57:17Z",
                  "to": "2026-11-08T22:59:18Z",
                  "ms": 121000
                },
                {
                  "step": "document",
                  "label": "Document",
                  "family": "landing",
                  "shade": 0,
                  "from": "2026-11-08T22:59:18Z",
                  "to": "2026-11-08T23:21:08Z",
                  "ms": 1310000
                },
                {
                  "step": "landing",
                  "label": "Landing",
                  "family": "landing",
                  "shade": 50,
                  "from": "2026-11-08T23:21:08Z",
                  "to": "2026-11-08T23:22:55Z",
                  "ms": 107000
                },
                {
                  "step": "merge",
                  "label": "Merge",
                  "family": "landing",
                  "shade": 100,
                  "from": "2026-11-08T23:22:55Z",
                  "to": "2026-11-08T23:23:04Z",
                  "ms": 9000
                }
              ],
              "activeMs": 7641000,
              "untimed": 2,
              "rows": 14,
              "asBuilt": {
                "as-planned": 14
              },
              "qa": [
                {
                  "pass": 1,
                  "verdict": "changes-requested",
                  "at": "2026-11-08T22:40:00Z",
                  "findings": {
                    "test": 6,
                    "code": 5
                  },
                  "route": "re-plan-then-remediation"
                },
                {
                  "pass": 2,
                  "verdict": "running",
                  "at": "2026-11-08T22:40:31Z",
                  "findings": {},
                  "route": null
                },
                {
                  "pass": 3,
                  "verdict": "changes-requested",
                  "at": "2026-11-08T22:57:17Z",
                  "findings": {
                    "test": 0,
                    "code": 3
                  },
                  "route": "on-the-spot"
                }
              ],
              "sized": "2026-11-08T21:15:43Z",
              "merged": "2026-11-08T23:23:04Z"
            }
          },
          {
            "issue": 22,
            "run": {
              "visits": [
                {
                  "step": "interview",
                  "label": "Interview · visit 1",
                  "family": "planning",
                  "shade": 33,
                  "from": "2026-11-08T23:59:00Z",
                  "to": "2026-11-09T00:15:00Z",
                  "ms": 960000
                },
                {
                  "step": "interview",
                  "label": "Interview · visit 2",
                  "family": "planning",
                  "shade": 33,
                  "from": "2026-11-09T01:08:58Z",
                  "to": "2026-11-09T01:12:00Z",
                  "ms": 182000
                },
                {
                  "step": "research",
                  "label": "Research",
                  "family": "planning",
                  "shade": 67,
                  "from": "2026-11-09T01:12:00Z",
                  "to": "2026-11-09T02:29:56Z",
                  "ms": 4676000
                },
                {
                  "step": "plan",
                  "label": "Plan",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-11-09T02:29:56Z",
                  "to": "2026-11-09T02:29:56Z",
                  "ms": 0
                },
                {
                  "step": "branch",
                  "label": "Branch",
                  "family": "build",
                  "shade": 0,
                  "from": "2026-11-09T02:29:56Z",
                  "to": "2026-11-09T02:29:56Z",
                  "ms": 0
                },
                {
                  "step": "implementation",
                  "label": "Implementation · visit 1",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-11-09T02:29:56Z",
                  "to": "2026-11-09T04:35:07Z",
                  "ms": 7511000
                },
                {
                  "step": "implementation",
                  "label": "Implementation · visit 2",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-11-09T04:40:00Z",
                  "to": "2026-11-09T05:00:57Z",
                  "ms": 1257000
                },
                {
                  "step": "implementation",
                  "label": "Implementation · visit 3",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-11-09T05:05:00Z",
                  "to": "2026-11-09T05:43:56Z",
                  "ms": 2336000
                },
                {
                  "step": "implementation",
                  "label": "Implementation · visit 4",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-11-09T05:46:00Z",
                  "to": "2026-11-09T07:01:18Z",
                  "ms": 4518000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 1",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-11-09T07:01:18Z",
                  "to": "2026-11-09T07:17:29Z",
                  "ms": 971000
                },
                {
                  "step": "remediation",
                  "label": "Correction",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-11-09T07:17:29Z",
                  "to": "2026-11-09T07:41:39Z",
                  "ms": 1450000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 2",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-11-09T07:41:39Z",
                  "to": "2026-11-09T07:47:51Z",
                  "ms": 372000
                },
                {
                  "step": "remediation",
                  "label": "Correction of Quality Review 2",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-11-09T07:47:51Z",
                  "to": "2026-11-09T07:48:46Z",
                  "ms": 55000
                },
                {
                  "step": "document",
                  "label": "Document · visit 1",
                  "family": "landing",
                  "shade": 0,
                  "from": "2026-11-09T07:48:46Z",
                  "to": "2026-11-09T07:49:14Z",
                  "ms": 28000
                },
                {
                  "step": "document",
                  "label": "Document · visit 2",
                  "family": "landing",
                  "shade": 0,
                  "from": "2026-11-09T23:16:07Z",
                  "to": "2026-11-10T00:14:07Z",
                  "ms": 3480000
                },
                {
                  "step": "landing",
                  "label": "Landing",
                  "family": "landing",
                  "shade": 50,
                  "from": "2026-11-10T00:14:07Z",
                  "to": "2026-11-10T00:15:00Z",
                  "ms": 53000
                },
                {
                  "step": "merge",
                  "label": "Merge",
                  "family": "landing",
                  "shade": 100,
                  "from": "2026-11-10T00:15:00Z",
                  "to": "2026-11-10T00:15:12Z",
                  "ms": 12000
                }
              ],
              "activeMs": 27861000,
              "untimed": 1,
              "rows": 14,
              "asBuilt": {
                "as-planned": 11,
                "amended": 3
              },
              "qa": [
                {
                  "pass": 1,
                  "verdict": "changes-requested",
                  "at": "2026-11-09T07:17:29Z",
                  "findings": {},
                  "route": null
                },
                {
                  "pass": 2,
                  "verdict": "changes-requested",
                  "at": "2026-11-09T07:47:51Z",
                  "findings": {},
                  "route": "on-the-spot"
                }
              ],
              "sized": "2026-11-08T23:59:00Z",
              "merged": "2026-11-10T00:15:12Z"
            }
          },
          {
            "issue": 23,
            "run": {
              "visits": [
                {
                  "step": "plan",
                  "label": "Plan · visit 1",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-11-10T01:12:41Z",
                  "to": "2026-11-10T02:00:00Z",
                  "ms": 2839000
                },
                {
                  "step": "plan",
                  "label": "Plan · visit 2",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-11-10T02:00:00Z",
                  "to": "2026-11-10T02:04:54Z",
                  "ms": 294000
                },
                {
                  "step": "research",
                  "label": "Research",
                  "family": "planning",
                  "shade": 50,
                  "from": "2026-11-10T02:04:54Z",
                  "to": "2026-11-10T02:27:49Z",
                  "ms": 1375000
                },
                {
                  "step": "plan",
                  "label": "Plan · visit 3",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-11-10T19:27:15Z",
                  "to": "2026-11-10T19:27:15Z",
                  "ms": 0
                },
                {
                  "step": "plan",
                  "label": "Plan · visit 4",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-11-10T19:46:35Z",
                  "to": "2026-11-10T20:01:04Z",
                  "ms": 869000
                },
                {
                  "step": "branch",
                  "label": "Branch",
                  "family": "build",
                  "shade": 0,
                  "from": "2026-11-10T20:01:04Z",
                  "to": "2026-11-10T20:02:19Z",
                  "ms": 75000
                },
                {
                  "step": "implementation",
                  "label": "Implementation",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-11-10T20:02:19Z",
                  "to": "2026-11-11T06:48:43Z",
                  "ms": 38784000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 1 · visit 1",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-11-11T06:48:43Z",
                  "to": "2026-11-11T06:59:11Z",
                  "ms": 628000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 1 · visit 2",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-11-11T13:54:02Z",
                  "to": "2026-11-11T14:08:08Z",
                  "ms": 846000
                },
                {
                  "step": "remediation",
                  "label": "Correction",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-11-11T14:08:08Z",
                  "to": "2026-11-11T14:25:49Z",
                  "ms": 1061000
                },
                {
                  "step": "document",
                  "label": "Document · visit 1",
                  "family": "landing",
                  "shade": 0,
                  "from": "2026-11-11T14:25:49Z",
                  "to": "2026-11-11T15:07:48Z",
                  "ms": 2519000
                },
                {
                  "step": "document",
                  "label": "Document · visit 2",
                  "family": "landing",
                  "shade": 0,
                  "from": "2026-11-11T16:03:43Z",
                  "to": "2026-11-11T16:04:54Z",
                  "ms": 71000
                },
                {
                  "step": "landing",
                  "label": "Landing",
                  "family": "landing",
                  "shade": 50,
                  "from": "2026-11-11T16:04:54Z",
                  "to": "2026-11-11T16:05:38Z",
                  "ms": 44000
                },
                {
                  "step": "merge",
                  "label": "Merge",
                  "family": "landing",
                  "shade": 100,
                  "from": "2026-11-11T16:05:38Z",
                  "to": "2026-11-11T16:05:44Z",
                  "ms": 6000
                }
              ],
              "activeMs": 49411000,
              "untimed": 1,
              "rows": 18,
              "asBuilt": {
                "as-planned": 4,
                "amended": 13,
                "deviated": 1
              },
              "qa": [
                {
                  "pass": 1,
                  "verdict": "changes-requested",
                  "at": "2026-11-11T14:08:08Z",
                  "findings": {
                    "test": 2,
                    "code": 3
                  },
                  "route": "on-the-spot"
                }
              ],
              "sized": "2026-11-10T01:12:41Z",
              "merged": "2026-11-11T16:05:44Z"
            }
          },
          {
            "issue": 24,
            "run": {
              "visits": [
                {
                  "step": "plan",
                  "label": "Plan · visit 1",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-11-11T18:54:18Z",
                  "to": "2026-11-11T19:12:25Z",
                  "ms": 1087000
                },
                {
                  "step": "plan",
                  "label": "Plan · visit 2",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-11-11T19:20:17Z",
                  "to": "2026-11-11T19:21:34Z",
                  "ms": 77000
                },
                {
                  "step": "research",
                  "label": "Research",
                  "family": "planning",
                  "shade": 50,
                  "from": "2026-11-11T19:21:34Z",
                  "to": "2026-11-11T19:42:46Z",
                  "ms": 1272000
                },
                {
                  "step": "plan",
                  "label": "Plan · visit 3",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-11-11T19:42:46Z",
                  "to": "2026-11-11T20:17:03Z",
                  "ms": 2057000
                },
                {
                  "step": "branch",
                  "label": "Branch",
                  "family": "build",
                  "shade": 0,
                  "from": "2026-11-11T20:17:03Z",
                  "to": "2026-11-11T20:20:36Z",
                  "ms": 213000
                },
                {
                  "step": "implementation",
                  "label": "Implementation",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-11-11T20:20:36Z",
                  "to": "2026-11-11T20:27:00Z",
                  "ms": 384000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 1",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-11-11T20:27:00Z",
                  "to": "2026-11-11T20:46:16Z",
                  "ms": 1156000
                },
                {
                  "step": "remediation",
                  "label": "Resolution · visit 1",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-11-11T20:46:16Z",
                  "to": "2026-11-11T20:52:29Z",
                  "ms": 373000
                },
                {
                  "step": "remediation",
                  "label": "Resolution · visit 2",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-11-11T21:21:39Z",
                  "to": "2026-11-11T21:55:23Z",
                  "ms": 2024000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 2",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-11-11T21:55:23Z",
                  "to": "2026-11-11T22:22:42Z",
                  "ms": 1639000
                },
                {
                  "step": "remediation",
                  "label": "Resolution of Quality Review 2",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-11-11T22:22:42Z",
                  "to": "2026-11-12T00:00:17Z",
                  "ms": 5855000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 3",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-11-12T00:00:17Z",
                  "to": "2026-11-12T00:38:33Z",
                  "ms": 2296000
                },
                {
                  "step": "remediation",
                  "label": "Correction of Quality Review 3",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-11-12T00:38:33Z",
                  "to": "2026-11-12T01:45:29Z",
                  "ms": 4016000
                },
                {
                  "step": "document",
                  "label": "Document · visit 1",
                  "family": "landing",
                  "shade": 0,
                  "from": "2026-11-12T01:45:29Z",
                  "to": "2026-11-12T01:59:34Z",
                  "ms": 845000
                },
                {
                  "step": "document",
                  "label": "Document · visit 2",
                  "family": "landing",
                  "shade": 0,
                  "from": "2026-11-12T02:10:54Z",
                  "to": "2026-11-12T04:03:24Z",
                  "ms": 6750000
                },
                {
                  "step": "landing",
                  "label": "Landing",
                  "family": "landing",
                  "shade": 50,
                  "from": "2026-11-12T04:03:24Z",
                  "to": "2026-11-12T04:04:33Z",
                  "ms": 69000
                },
                {
                  "step": "merge",
                  "label": "Merge",
                  "family": "landing",
                  "shade": 100,
                  "from": "2026-11-12T04:04:33Z",
                  "to": "2026-11-12T04:10:02Z",
                  "ms": 329000
                }
              ],
              "activeMs": 30442000,
              "untimed": 1,
              "rows": 9,
              "asBuilt": {
                "as-planned": 9
              },
              "qa": [
                {
                  "pass": 1,
                  "verdict": "changes-requested",
                  "at": "2026-11-11T20:46:16Z",
                  "findings": {
                    "test": 11,
                    "code": 0
                  },
                  "route": "re-plan-then-remediation"
                },
                {
                  "pass": 2,
                  "verdict": "changes-requested",
                  "at": "2026-11-11T22:22:42Z",
                  "findings": {
                    "test": 14,
                    "code": 1
                  },
                  "route": "re-plan-then-remediation"
                },
                {
                  "pass": 3,
                  "verdict": "changes-requested",
                  "at": "2026-11-12T00:38:33Z",
                  "findings": {
                    "test": 7,
                    "code": 0
                  },
                  "route": "on-the-spot"
                }
              ],
              "sized": "2026-11-11T18:54:18Z",
              "merged": "2026-11-12T04:10:02Z"
            }
          },
          {
            "issue": 25,
            "run": {
              "visits": [
                {
                  "step": "plan",
                  "label": "Plan · visit 1",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-11-12T04:44:41Z",
                  "to": "2026-11-12T05:15:36Z",
                  "ms": 1855000
                },
                {
                  "step": "plan",
                  "label": "Plan · visit 2",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-11-12T05:19:24Z",
                  "to": "2026-11-12T05:22:33Z",
                  "ms": 189000
                },
                {
                  "step": "research",
                  "label": "Research · visit 1",
                  "family": "planning",
                  "shade": 50,
                  "from": "2026-11-12T05:22:33Z",
                  "to": "2026-11-12T05:36:00Z",
                  "ms": 807000
                },
                {
                  "step": "research",
                  "label": "Research · visit 2",
                  "family": "planning",
                  "shade": 50,
                  "from": "2026-11-12T17:46:25Z",
                  "to": "2026-11-12T18:13:42Z",
                  "ms": 1637000
                },
                {
                  "step": "plan",
                  "label": "Plan · visit 3",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-11-12T18:13:42Z",
                  "to": "2026-11-12T19:27:03Z",
                  "ms": 4401000
                },
                {
                  "step": "plan",
                  "label": "Plan · visit 4",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-11-12T19:47:48Z",
                  "to": "2026-11-12T19:48:01Z",
                  "ms": 13000
                },
                {
                  "step": "branch",
                  "label": "Branch",
                  "family": "build",
                  "shade": 0,
                  "from": "2026-11-12T19:48:01Z",
                  "to": "2026-11-12T19:49:25Z",
                  "ms": 84000
                },
                {
                  "step": "implementation",
                  "label": "Implementation · visit 1",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-11-12T19:49:25Z",
                  "to": "2026-11-12T19:49:56Z",
                  "ms": 31000
                },
                {
                  "step": "implementation",
                  "label": "Implementation · visit 2",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-11-12T21:03:35Z",
                  "to": "2026-11-12T21:50:23Z",
                  "ms": 2808000
                },
                {
                  "step": "implementation",
                  "label": "Implementation · visit 3",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-11-12T22:11:51Z",
                  "to": "2026-11-12T23:29:39Z",
                  "ms": 4668000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 1",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-11-12T23:29:39Z",
                  "to": "2026-11-12T23:59:25Z",
                  "ms": 1786000
                },
                {
                  "step": "remediation",
                  "label": "Resolution",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-11-12T23:59:25Z",
                  "to": "2026-11-13T00:12:56Z",
                  "ms": 811000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 2",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-11-13T00:12:56Z",
                  "to": "2026-11-13T00:43:53Z",
                  "ms": 1857000
                },
                {
                  "step": "remediation",
                  "label": "Correction of Quality Review 2",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-11-13T00:43:53Z",
                  "to": "2026-11-13T00:47:57Z",
                  "ms": 244000
                },
                {
                  "step": "document",
                  "label": "Document · visit 1",
                  "family": "landing",
                  "shade": 0,
                  "from": "2026-11-13T00:47:57Z",
                  "to": "2026-11-13T01:00:52Z",
                  "ms": 775000
                },
                {
                  "step": "document",
                  "label": "Document · visit 2",
                  "family": "landing",
                  "shade": 0,
                  "from": "2026-11-13T01:05:02Z",
                  "to": "2026-11-13T02:32:22Z",
                  "ms": 5240000
                },
                {
                  "step": "landing",
                  "label": "Landing",
                  "family": "landing",
                  "shade": 50,
                  "from": "2026-11-13T02:32:22Z",
                  "to": "2026-11-13T02:32:58Z",
                  "ms": 36000
                },
                {
                  "step": "merge",
                  "label": "Merge",
                  "family": "landing",
                  "shade": 100,
                  "from": "2026-11-13T02:32:58Z",
                  "to": "2026-11-13T02:36:14Z",
                  "ms": 196000
                }
              ],
              "activeMs": 27438000,
              "untimed": 1,
              "rows": 10,
              "asBuilt": {
                "as-planned": 6,
                "amended": 4
              },
              "qa": [
                {
                  "pass": 1,
                  "verdict": "changes-requested",
                  "at": "2026-11-12T23:59:25Z",
                  "findings": {
                    "test": 12,
                    "code": 5
                  },
                  "route": "re-plan-then-remediation"
                },
                {
                  "pass": 2,
                  "verdict": "changes-requested",
                  "at": "2026-11-13T00:43:53Z",
                  "findings": {
                    "test": 9,
                    "code": 3
                  },
                  "route": "on-the-spot"
                }
              ],
              "sized": "2026-11-12T04:44:41Z",
              "merged": "2026-11-13T02:36:14Z"
            }
          },
          {
            "issue": 26,
            "run": {
              "visits": [
                {
                  "step": "plan",
                  "label": "Plan · visit 1",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-11-13T02:57:18Z",
                  "to": "2026-11-13T03:14:37Z",
                  "ms": 1039000
                },
                {
                  "step": "research",
                  "label": "Research",
                  "family": "planning",
                  "shade": 50,
                  "from": "2026-11-13T03:14:37Z",
                  "to": "2026-11-13T03:39:56Z",
                  "ms": 1519000
                },
                {
                  "step": "plan",
                  "label": "Plan · visit 2",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-11-13T03:39:56Z",
                  "to": "2026-11-13T05:18:52Z",
                  "ms": 5936000
                },
                {
                  "step": "branch",
                  "label": "Branch",
                  "family": "build",
                  "shade": 0,
                  "from": "2026-11-13T05:18:52Z",
                  "to": "2026-11-13T05:21:49Z",
                  "ms": 177000
                },
                {
                  "step": "implementation",
                  "label": "Implementation · visit 1",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-11-13T05:42:28Z",
                  "to": "2026-11-13T06:01:41Z",
                  "ms": 1153000
                },
                {
                  "step": "implementation",
                  "label": "Implementation · visit 2",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-11-13T06:13:26Z",
                  "to": "2026-11-13T06:16:20Z",
                  "ms": 174000
                },
                {
                  "step": "implementation",
                  "label": "Implementation · visit 3",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-11-13T06:16:48Z",
                  "to": "2026-11-13T06:37:05Z",
                  "ms": 1217000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 1",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-11-13T06:37:05Z",
                  "to": "2026-11-13T07:10:24Z",
                  "ms": 1999000
                },
                {
                  "step": "remediation",
                  "label": "Correction",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-11-13T07:26:38Z",
                  "to": "2026-11-13T07:37:48Z",
                  "ms": 670000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 2",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-11-13T07:37:48Z",
                  "to": "2026-11-13T08:10:40Z",
                  "ms": 1972000
                },
                {
                  "step": "remediation",
                  "label": "Correction of Quality Review 2",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-11-13T08:10:40Z",
                  "to": "2026-11-13T08:15:08Z",
                  "ms": 268000
                },
                {
                  "step": "document",
                  "label": "Document",
                  "family": "landing",
                  "shade": 0,
                  "from": "2026-11-13T08:15:08Z",
                  "to": "2026-11-13T09:37:00Z",
                  "ms": 4912000
                },
                {
                  "step": "landing",
                  "label": "Landing",
                  "family": "landing",
                  "shade": 50,
                  "from": "2026-11-13T09:37:00Z",
                  "to": "2026-11-13T09:37:54Z",
                  "ms": 54000
                },
                {
                  "step": "merge",
                  "label": "Merge",
                  "family": "landing",
                  "shade": 100,
                  "from": "2026-11-13T09:37:54Z",
                  "to": "2026-11-13T09:38:29Z",
                  "ms": 35000
                }
              ],
              "activeMs": 21125000,
              "untimed": 1,
              "rows": 10,
              "asBuilt": {
                "amended": 3,
                "as-planned": 7
              },
              "qa": [
                {
                  "pass": 1,
                  "verdict": "changes-requested",
                  "at": "2026-11-13T07:10:24Z",
                  "findings": {
                    "test": 19,
                    "code": 4
                  },
                  "route": "remediation"
                },
                {
                  "pass": 2,
                  "verdict": "changes-requested",
                  "at": "2026-11-13T08:10:40Z",
                  "findings": {
                    "test": 8,
                    "code": 4
                  },
                  "route": "on-the-spot"
                }
              ],
              "sized": "2026-11-13T02:57:18Z",
              "merged": "2026-11-13T09:38:29Z"
            }
          },
          {
            "issue": 28,
            "run": {
              "visits": [
                {
                  "step": "plan",
                  "label": "Plan",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-11-16T20:48:25Z",
                  "to": "2026-11-16T22:32:16Z",
                  "ms": 6231000
                },
                {
                  "step": "branch",
                  "label": "Branch",
                  "family": "build",
                  "shade": 0,
                  "from": "2026-11-16T22:32:16Z",
                  "to": "2026-11-16T22:37:16Z",
                  "ms": 300000
                },
                {
                  "step": "implementation",
                  "label": "Implementation · visit 1",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-11-16T22:37:16Z",
                  "to": "2026-11-16T22:43:24Z",
                  "ms": 368000
                },
                {
                  "step": "implementation",
                  "label": "Implementation · visit 2",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-11-16T22:57:50Z",
                  "to": "2026-11-16T23:28:55Z",
                  "ms": 1865000
                },
                {
                  "step": "implementation",
                  "label": "Implementation · visit 3",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-11-16T23:37:37Z",
                  "to": "2026-11-16T23:38:00Z",
                  "ms": 23000
                },
                {
                  "step": "implementation",
                  "label": "Implementation · visit 4",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-11-16T23:46:42Z",
                  "to": "2026-11-16T23:51:28Z",
                  "ms": 286000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 1",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-11-16T23:51:28Z",
                  "to": "2026-11-17T00:05:45Z",
                  "ms": 857000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 2",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-11-17T00:07:08Z",
                  "to": "2026-11-17T00:40:17Z",
                  "ms": 1989000
                },
                {
                  "step": "remediation",
                  "label": "Correction of Quality Review 2",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-11-17T00:40:17Z",
                  "to": "2026-11-17T00:50:00Z",
                  "ms": 583000
                },
                {
                  "step": "document",
                  "label": "Document",
                  "family": "landing",
                  "shade": 0,
                  "from": "2026-11-17T00:50:00Z",
                  "to": "2026-11-17T01:12:18Z",
                  "ms": 1338000
                },
                {
                  "step": "landing",
                  "label": "Landing",
                  "family": "landing",
                  "shade": 50,
                  "from": "2026-11-17T01:12:18Z",
                  "to": "2026-11-17T01:13:03Z",
                  "ms": 45000
                },
                {
                  "step": "merge",
                  "label": "Merge",
                  "family": "landing",
                  "shade": 100,
                  "from": "2026-11-17T01:13:03Z",
                  "to": "2026-11-17T01:13:11Z",
                  "ms": 8000
                }
              ],
              "activeMs": 13893000,
              "untimed": 2,
              "rows": 7,
              "asBuilt": {
                "amended": 4,
                "deviated": 1,
                "as-planned": 2
              },
              "qa": [
                {
                  "pass": 1,
                  "verdict": "changes-requested",
                  "at": "2026-11-17T00:05:45Z",
                  "findings": {
                    "test": 7,
                    "code": 9
                  },
                  "route": "re-plan-then-remediation"
                },
                {
                  "pass": 2,
                  "verdict": "changes-requested",
                  "at": "2026-11-17T00:40:17Z",
                  "findings": {
                    "test": 5,
                    "code": 3
                  },
                  "route": "on-the-spot"
                }
              ],
              "sized": "2026-11-16T20:48:25Z",
              "merged": "2026-11-17T01:13:11Z"
            }
          }
        ],
        "landing": {
          "pr": 49,
          "merge": "3625163c1a1177afca20488e421a5f44778724e0"
        }
      },
      "gap": {
        "kind": "risk",
        "summary": "Secrets and legacy data sit in the histories of the six bot repositories, so none of them can be made public or archived as it is. The secrets are confined to whole files, and pull-request refs survive a force-push.",
        "evidence": [
          "`architecture.md:286` — the secrets are whole files, and pull-request refs survive a force-push",
          "`architecture.md:1636` — the purge comes first, and KotlinBottools' step is the only part later units wait for"
        ],
        "source": "architecture.md §2.2, §11",
        "link": "architecture.md#11-the-history-rewrite-as-a-system-boundary"
      },
      "options": [
        {
          "id": "filter-repo-in-mirrors",
          "name": "Purge each repository with git filter-repo in a mirror clone, in a fixed order, each proven by its exit tests",
          "verdict": "accepted",
          "source": "architecture.md §11",
          "link": "architecture.md#11-the-history-rewrite-as-a-system-boundary"
        },
        {
          "id": "bfg",
          "name": "BFG for the purge",
          "verdict": "declined",
          "why": "It matches names anywhere, deleting the `services` source packages, and protects the current commit.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "The gate for everything public: KotlinBottools' own rewrite comes first and is the only part later units wait for, while the other five purges finish inside the unit.",
        "statements": [
          {
            "text": "Copy the legacy data out, then purge and force-push the six repositories in the order of §11, each passing its exit tests on a fresh mirror.",
            "ref": "architecture.md#14-decomposition",
            "excerpt": {
              "ref": "architecture.md#14-decomposition",
              "heading": "14. Decomposition",
              "paragraph": "Each unit is one system or one coherent cluster that can be planned and implemented on its own. The roadmap turns this list into phases, sub-issues and target versions; the landing order below is a dependency order, not a schedule.",
              "hash": "aeeab3c65e53"
            }
          },
          {
            "text": "Give KotlinBottools a root-anchored `.gitignore` and a gitleaks CI job, and make it public with secret scanning and push protection once its exit tests pass.",
            "ref": "roadmap.md#phase-0--history-rewrite",
            "excerpt": {
              "ref": "roadmap.md#phase-0--history-rewrite",
              "heading": "Phase 0 — History rewrite",
              "paragraph": "Dated note, 2026-11-07 — Phase 0 as designed (`2-phase-0-history-rewrite/architecture.md`).",
              "hash": "b8d1b1d06980"
            }
          },
          {
            "text": "Run as eight units of its own, under its own tracking board.",
            "ref": "architecture.md#14-decomposition",
            "excerpt": {
              "ref": "architecture.md#14-decomposition",
              "heading": "14. Decomposition",
              "paragraph": "Each unit is one system or one coherent cluster that can be planned and implemented on its own. The roadmap turns this list into phases, sub-issues and target versions; the landing order below is a dependency order, not a schedule.",
              "hash": "aeeab3c65e53"
            }
          }
        ],
        "source": "architecture.md §14 unit 0",
        "link": "architecture.md#14-decomposition"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "The history rewrite landed through PR #49 as 3625163 on 2026-11-17, with its eight units landed. Every commit id changed in all six repositories and ten commits were pruned: KotlinBottools became public as a fresh repository with every number reproduced and secret scanning and push protection on, its pre-rewrite repository private and archived under its legacy name, and GKB2, GKB, BotTools and the private repositories were force-pushed in place. GitHub still serves the old objects by id and through GKB2's and BotTools' pull-request refs, as the residual-exposure report states. No module was published and no version moved."
      }
    },
    {
      "id": "build-skeleton",
      "group": "Foundation",
      "name": "Build skeleton",
      "system": "build-and-ci-skeleton",
      "where": "build-logic, the root build, .github/workflows, the repository files",
      "unit": {
        "n": 2,
        "slug": "build-skeleton",
        "title": "Phase 1 — Build skeleton: multi-module build, conventions, CI and repository scaffolding",
        "blockedBy": [
          2
        ],
        "issue": 3,
        "board": "3-phase-1-build-skeleton/dashboard.html",
        "folder": "3-phase-1-build-skeleton/",
        "tests": {
          "base": "main",
          "updated": "2026-12-05T14:32:53Z",
          "added": [
            {
              "class": "com.spartanlabs.testing.component.bottools.annotation.ExperimentalBotToolsApiTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/ExperimentalBotToolsApiTest.kt",
              "tests": 7,
              "rows": [
                "stability-markers"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-05T14:24:52Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.annotation.SupportedExtensionTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/SupportedExtensionTest.kt",
              "tests": 6,
              "rows": [
                "stability-markers"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-05T14:24:52Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.bottools.linkage.JdaKtxLinkageTest",
              "module": "bottools-core",
              "testSet": "integration",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/JdaKtxLinkageTest.kt",
              "tests": 4,
              "rows": [
                "walking-skeleton"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-05T14:24:52Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.bottools.linkage.SerializationLinkageTest",
              "module": "bottools-stats",
              "testSet": "integration",
              "path": "bottools-stats/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/SerializationLinkageTest.kt",
              "tests": 1,
              "rows": [
                "walking-skeleton"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-05T14:24:52Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.buildlogic.BotToolsBuildComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/BotToolsBuildComponentTest.kt",
              "tests": 8,
              "rows": [
                "test-tasks"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.buildlogic.JarClassesComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/JarClassesComponentTest.kt",
              "tests": 5,
              "rows": [
                "test-tasks"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.buildlogic.JavaFloorScanComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/JavaFloorScanComponentTest.kt",
              "tests": 18,
              "rows": [
                "toolchain"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 18,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.buildlogic.LoggingBackendScanComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/LoggingBackendScanComponentTest.kt",
              "tests": 16,
              "rows": [
                "quality-gates"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.buildlogic.ModuleMetadataComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/ModuleMetadataComponentTest.kt",
              "tests": 10,
              "rows": [
                "test-tasks"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.buildlogic.NestedBuildEnvironmentComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/NestedBuildEnvironmentComponentTest.kt",
              "tests": 3,
              "rows": [
                "test-tasks"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.buildlogic.ReleasableMetadataScanComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/ReleasableMetadataScanComponentTest.kt",
              "tests": 17,
              "rows": [
                "umbrella"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 17,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.buildlogic.TestReportsComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/TestReportsComponentTest.kt",
              "tests": 7,
              "rows": [
                "test-tasks"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.buildlogic.UmbrellaJarScanComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/UmbrellaJarScanComponentTest.kt",
              "tests": 15,
              "rows": [
                "umbrella"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.buildlogic.VerifyJavaFloorComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/VerifyJavaFloorComponentTest.kt",
              "tests": 14,
              "rows": [
                "toolchain"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.buildlogic.VerifyNoLoggingBackendComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/VerifyNoLoggingBackendComponentTest.kt",
              "tests": 9,
              "rows": [
                "quality-gates"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.buildlogic.VerifyReleasableMetadataComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/VerifyReleasableMetadataComponentTest.kt",
              "tests": 16,
              "rows": [
                "umbrella"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 16,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.buildlogic.VerifyUmbrellaJarsComponentTest",
              "module": "build-logic",
              "testSet": "component",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/VerifyUmbrellaJarsComponentTest.kt",
              "tests": 12,
              "rows": [
                "umbrella"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.deterministic.bottools.buildlogic.BotToolsBuildDeterministicTest",
              "module": "build-logic",
              "testSet": "deterministic",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/buildlogic/BotToolsBuildDeterministicTest.kt",
              "tests": 7,
              "rows": [
                "test-tasks",
                "toolchain",
                "quality-gates"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.e2e.bottools.buildlogic.DokkaAggregationEndToEndTest",
              "module": "build-logic",
              "testSet": "e2e",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/DokkaAggregationEndToEndTest.kt",
              "tests": 3,
              "rows": [
                "project-site"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.e2e.bottools.buildlogic.IncludedBuildEndToEndTest",
              "module": "build-logic",
              "testSet": "e2e",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/IncludedBuildEndToEndTest.kt",
              "tests": 2,
              "rows": [
                "multi-module-build"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.e2e.bottools.buildlogic.PublishToMavenLocalEndToEndTest",
              "module": "build-logic",
              "testSet": "e2e",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/PublishToMavenLocalEndToEndTest.kt",
              "tests": 4,
              "rows": [
                "walking-skeleton",
                "quality-gates"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.e2e.bottools.buildlogic.StrictPinConsumerEndToEndTest",
              "module": "build-logic",
              "testSet": "e2e",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/StrictPinConsumerEndToEndTest.kt",
              "tests": 6,
              "rows": [
                "umbrella"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.gating.bottools.buildlogic.BuildLogicPluginsGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/BuildLogicPluginsGatingTest.kt",
              "tests": 3,
              "rows": [
                "multi-module-build",
                "test-tasks",
                "quality-gates"
              ],
              "stage": "S7",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.gating.bottools.buildlogic.RootScriptsAgreementGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt",
              "tests": 8,
              "rows": [
                "multi-module-build",
                "test-tasks",
                "quality-gates"
              ],
              "stage": "S7",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.bottools.buildlogic.ApiValidationIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/ApiValidationIntegrationTest.kt",
              "tests": 7,
              "rows": [
                "quality-gates"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.bottools.buildlogic.DetektSuspendFunSwallowedCancellationIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt",
              "tests": 8,
              "rows": [
                "quality-gates"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.bottools.buildlogic.DokkaConventionIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DokkaConventionIntegrationTest.kt",
              "tests": 8,
              "rows": [
                "quality-gates",
                "project-site"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.bottools.buildlogic.KotlinLibraryConventionIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/KotlinLibraryConventionIntegrationTest.kt",
              "tests": 9,
              "rows": [
                "toolchain",
                "quality-gates"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.bottools.buildlogic.LoggingBackendCheckIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/LoggingBackendCheckIntegrationTest.kt",
              "tests": 5,
              "rows": [
                "quality-gates"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.bottools.buildlogic.PublishedJvmVersionAttributeIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/PublishedJvmVersionAttributeIntegrationTest.kt",
              "tests": 2,
              "rows": [
                "toolchain"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.bottools.buildlogic.ReleasableMetadataIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/ReleasableMetadataIntegrationTest.kt",
              "tests": 7,
              "rows": [
                "umbrella"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.bottools.buildlogic.TestSetSelectionIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/TestSetSelectionIntegrationTest.kt",
              "tests": 6,
              "rows": [
                "test-tasks"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.integration.bottools.buildlogic.UmbrellaJarsIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/UmbrellaJarsIntegrationTest.kt",
              "tests": 4,
              "rows": [
                "umbrella"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.nonfunctional.bottools.buildlogic.ConfigurationCacheReuseNonFunctionalTest",
              "module": "build-logic",
              "testSet": "nonfunctional",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/ConfigurationCacheReuseNonFunctionalTest.kt",
              "tests": 4,
              "rows": [
                "walking-skeleton",
                "quality-gates"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-05T13:50:14Z"
              }
            },
            {
              "class": "com.spartanlabs.testing.gating.bottools.buildlogic.WorkflowsAgreementGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/WorkflowsAgreementGatingTest.kt",
              "tests": 7,
              "rows": [
                "workflows"
              ],
              "stage": "S10",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-05T12:27:51Z"
              }
            },
            {
              "class": "JavaFloorCheckIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/JavaFloorCheckIntegrationTest.kt",
              "tests": 5,
              "rows": [
                "quality-gates"
              ],
              "stage": "Quality Review 1 fixes"
            },
            {
              "class": "VerifyNoLoggingBackendRegistrationIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/VerifyNoLoggingBackendRegistrationIntegrationTest.kt",
              "tests": 5,
              "rows": [
                "quality-gates"
              ],
              "stage": "Quality Review 1 fixes"
            },
            {
              "class": "ReleasableMetadataScanDeterministicTest",
              "module": "build-logic",
              "testSet": "deterministic",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/buildlogic/ReleasableMetadataScanDeterministicTest.kt",
              "tests": 7,
              "rows": [
                "quality-gates"
              ],
              "stage": "Quality Review 1 fixes"
            },
            {
              "class": "UmbrellaJarScanDeterministicTest",
              "module": "build-logic",
              "testSet": "deterministic",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/buildlogic/UmbrellaJarScanDeterministicTest.kt",
              "tests": 17,
              "rows": [
                "quality-gates"
              ],
              "stage": "Quality Review 1 fixes"
            },
            {
              "class": "JavaFloorScanDeterministicTest",
              "module": "build-logic",
              "testSet": "deterministic",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/buildlogic/JavaFloorScanDeterministicTest.kt",
              "tests": 3,
              "rows": [
                "quality-gates"
              ],
              "stage": "Quality Review 1 fixes"
            },
            {
              "class": "ProjectSiteAccessibilityNonFunctionalTest",
              "module": "build-logic",
              "testSet": "nonfunctional",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/ProjectSiteAccessibilityNonFunctionalTest.kt",
              "tests": 7,
              "rows": [
                "project-site"
              ],
              "stage": "Quality Review 2 fixes"
            }
          ],
          "amended": [],
          "relevant": [
            {
              "class": "the build-logic gating tests (3 classes)",
              "module": "build-logic",
              "tests": 17,
              "result": {
                "state": "passed",
                "passed": 17,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-05T14:24:52Z"
              }
            },
            {
              "class": "the build-logic component tests (13 classes)",
              "module": "build-logic",
              "tests": 150,
              "result": {
                "state": "passed",
                "passed": 150,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-05T14:24:52Z"
              }
            },
            {
              "class": "the build-logic integration tests (11 classes)",
              "module": "build-logic",
              "tests": 66,
              "result": {
                "state": "passed",
                "passed": 66,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-05T14:24:52Z"
              }
            },
            {
              "class": "the build-logic deterministic tests (4 classes)",
              "module": "build-logic",
              "tests": 34,
              "result": {
                "state": "passed",
                "passed": 34,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-05T14:24:52Z"
              }
            },
            {
              "class": "the build-logic e2e tests (4 classes)",
              "module": "build-logic",
              "tests": 14,
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-05T14:24:52Z"
              }
            },
            {
              "class": "the build-logic nonfunctional tests (2 classes)",
              "module": "build-logic",
              "tests": 9,
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-05T14:24:52Z"
              }
            }
          ],
          "rowNames": {
            "multi-module-build": "The multi-module build",
            "toolchain": "Toolchain: JDK 21, Kotlin 2.2.x, Gradle 9.7.1",
            "quality-gates": "Documentation, ABI and static-analysis gates",
            "stability-markers": "The stability markers",
            "test-tasks": "One test task per test set",
            "walking-skeleton": "The walking skeleton's compile-level checks",
            "project-site": "The Dokka and project site standard (#29)",
            "workflows": "CI, GitHub Pages and release workflows",
            "umbrella": "The bottools umbrella and its strict pins"
          }
        },
        "dates": {
          "created": "2026-10-20",
          "landed": "2026-12-05"
        },
        "dump": {
          "merge": "24d579d",
          "dumps": 6,
          "changed": true,
          "lines": [
            0,
            6
          ],
          "classes": [
            0,
            2
          ],
          "members": [
            0,
            0
          ],
          "added": {
            "classes": 2,
            "members": 0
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
              "from": "2026-11-18T02:31:30Z",
              "to": "2026-11-18T03:02:00Z",
              "ms": 1830000
            },
            {
              "step": "plan",
              "label": "Plan · visit 2",
              "family": "planning",
              "shade": 100,
              "from": "2026-11-18T03:28:13Z",
              "to": "2026-11-18T03:34:46Z",
              "ms": 393000
            },
            {
              "step": "research",
              "label": "Research · visit 1",
              "family": "planning",
              "shade": 50,
              "from": "2026-11-18T03:34:46Z",
              "to": "2026-11-18T04:21:37Z",
              "ms": 2811000
            },
            {
              "step": "plan",
              "label": "Plan · visit 3",
              "family": "planning",
              "shade": 100,
              "from": "2026-11-18T04:21:37Z",
              "to": "2026-11-18T05:06:26Z",
              "ms": 2689000
            },
            {
              "step": "plan",
              "label": "Plan · visit 4",
              "family": "planning",
              "shade": 100,
              "from": "2026-11-18T15:15:05Z",
              "to": "2026-11-18T15:21:02Z",
              "ms": 357000
            },
            {
              "step": "branch",
              "label": "Branch · visit 1",
              "family": "build",
              "shade": 0,
              "from": "2026-11-18T15:21:02Z",
              "to": "2026-11-18T15:24:51Z",
              "ms": 229000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 1",
              "family": "build",
              "shade": 100,
              "from": "2026-11-18T15:24:51Z",
              "to": "2026-11-18T15:25:19Z",
              "ms": 28000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 2",
              "family": "build",
              "shade": 100,
              "from": "2026-11-20T01:31:02Z",
              "to": "2026-11-20T01:34:18Z",
              "ms": 196000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 3",
              "family": "build",
              "shade": 100,
              "from": "2026-11-20T01:49:36Z",
              "to": "2026-11-20T01:53:20Z",
              "ms": 224000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 4",
              "family": "build",
              "shade": 100,
              "from": "2026-11-20T02:11:55Z",
              "to": "2026-11-20T02:12:24Z",
              "ms": 29000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 5",
              "family": "build",
              "shade": 100,
              "from": "2026-11-20T02:55:10Z",
              "to": "2026-11-20T02:57:27Z",
              "ms": 137000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 6",
              "family": "build",
              "shade": 100,
              "from": "2026-11-20T20:26:44Z",
              "to": "2026-11-20T20:27:19Z",
              "ms": 35000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 7",
              "family": "build",
              "shade": 100,
              "from": "2026-11-20T20:43:34Z",
              "to": "2026-11-20T20:44:04Z",
              "ms": 30000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 8",
              "family": "build",
              "shade": 100,
              "from": "2026-11-20T20:51:30Z",
              "to": "2026-11-20T20:52:04Z",
              "ms": 34000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 9",
              "family": "build",
              "shade": 100,
              "from": "2026-11-22T23:41:29Z",
              "to": "2026-11-22T23:55:53Z",
              "ms": 864000
            },
            {
              "step": "research",
              "label": "Research · visit 2",
              "family": "planning",
              "shade": 50,
              "from": "2026-11-22T23:55:53Z",
              "to": "2026-11-23T00:47:14Z",
              "ms": 3081000
            },
            {
              "step": "research",
              "label": "Research · visit 3",
              "family": "planning",
              "shade": 50,
              "from": "2026-11-23T01:02:18Z",
              "to": "2026-11-23T01:07:32Z",
              "ms": 314000
            },
            {
              "step": "plan",
              "label": "Plan · visit 5",
              "family": "planning",
              "shade": 100,
              "from": "2026-11-23T01:07:32Z",
              "to": "2026-11-23T01:37:34Z",
              "ms": 1802000
            },
            {
              "step": "branch",
              "label": "Branch · visit 2",
              "family": "build",
              "shade": 0,
              "from": "2026-11-23T01:37:34Z",
              "to": "2026-11-23T01:38:35Z",
              "ms": 61000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 10",
              "family": "build",
              "shade": 100,
              "from": "2026-11-23T02:07:20Z",
              "to": "2026-11-25T17:17:27Z",
              "ms": 227407000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 11",
              "family": "build",
              "shade": 100,
              "from": "2026-11-25T17:25:12Z",
              "to": "2026-11-25T17:25:56Z",
              "ms": 44000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 12",
              "family": "build",
              "shade": 100,
              "from": "2026-11-25T17:26:46Z",
              "to": "2026-11-25T17:27:48Z",
              "ms": 62000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 13",
              "family": "build",
              "shade": 100,
              "from": "2026-11-25T17:43:05Z",
              "to": "2026-11-25T17:43:40Z",
              "ms": 35000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 14",
              "family": "build",
              "shade": 100,
              "from": "2026-11-25T17:44:42Z",
              "to": "2026-11-25T17:45:11Z",
              "ms": 29000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 15",
              "family": "build",
              "shade": 100,
              "from": "2026-11-27T04:01:58Z",
              "to": "2026-11-27T04:02:53Z",
              "ms": 55000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 16",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T19:34:53Z",
              "to": "2026-11-29T19:35:39Z",
              "ms": 46000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 17",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T19:37:44Z",
              "to": "2026-11-29T19:38:17Z",
              "ms": 33000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 18",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T19:41:03Z",
              "to": "2026-11-29T19:41:35Z",
              "ms": 32000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 19",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T19:54:07Z",
              "to": "2026-11-29T19:54:34Z",
              "ms": 27000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 20",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T19:57:14Z",
              "to": "2026-11-29T19:57:48Z",
              "ms": 34000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 21",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T19:58:27Z",
              "to": "2026-11-29T20:00:47Z",
              "ms": 140000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 22",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T20:10:20Z",
              "to": "2026-11-29T20:11:04Z",
              "ms": 44000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 23",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T20:12:36Z",
              "to": "2026-11-29T20:13:13Z",
              "ms": 37000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 24",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T20:14:45Z",
              "to": "2026-11-29T20:15:20Z",
              "ms": 35000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 25",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T20:17:14Z",
              "to": "2026-11-29T20:17:42Z",
              "ms": 28000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 26",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T20:20:27Z",
              "to": "2026-11-29T20:20:53Z",
              "ms": 26000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 27",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T20:21:58Z",
              "to": "2026-11-29T20:22:49Z",
              "ms": 51000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 28",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T20:32:41Z",
              "to": "2026-11-29T20:33:11Z",
              "ms": 30000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 29",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T20:35:15Z",
              "to": "2026-11-29T20:37:42Z",
              "ms": 147000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 30",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T20:47:03Z",
              "to": "2026-11-29T20:47:55Z",
              "ms": 52000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 31",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T21:43:12Z",
              "to": "2026-11-29T21:43:57Z",
              "ms": 45000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 32",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T22:03:33Z",
              "to": "2026-11-29T22:03:58Z",
              "ms": 25000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 33",
              "family": "build",
              "shade": 100,
              "from": "2026-11-29T22:10:29Z",
              "to": "2026-11-29T22:11:07Z",
              "ms": 38000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 34",
              "family": "build",
              "shade": 100,
              "from": "2026-11-30T00:45:22Z",
              "to": "2026-11-30T00:47:10Z",
              "ms": 108000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 35",
              "family": "build",
              "shade": 100,
              "from": "2026-11-30T01:02:14Z",
              "to": "2026-11-30T01:03:38Z",
              "ms": 84000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 36",
              "family": "build",
              "shade": 100,
              "from": "2026-11-30T01:59:53Z",
              "to": "2026-11-30T02:00:33Z",
              "ms": 40000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 37",
              "family": "build",
              "shade": 100,
              "from": "2026-11-30T02:33:04Z",
              "to": "2026-11-30T02:36:23Z",
              "ms": 199000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 38",
              "family": "build",
              "shade": 100,
              "from": "2026-11-30T02:50:49Z",
              "to": "2026-11-30T02:53:55Z",
              "ms": 186000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 39",
              "family": "build",
              "shade": 100,
              "from": "2026-11-30T03:05:40Z",
              "to": "2026-11-30T03:06:41Z",
              "ms": 61000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 40",
              "family": "build",
              "shade": 100,
              "from": "2026-11-30T03:07:21Z",
              "to": "2026-11-30T03:09:02Z",
              "ms": 101000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 41",
              "family": "build",
              "shade": 100,
              "from": "2026-11-30T23:31:02Z",
              "to": "2026-11-30T23:36:26Z",
              "ms": 324000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 42",
              "family": "build",
              "shade": 100,
              "from": "2026-12-02T00:26:32Z",
              "to": "2026-12-02T00:27:52Z",
              "ms": 80000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 43",
              "family": "build",
              "shade": 100,
              "from": "2026-12-02T03:01:10Z",
              "to": "2026-12-02T03:03:08Z",
              "ms": 118000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 44",
              "family": "build",
              "shade": 100,
              "from": "2026-12-02T03:07:19Z",
              "to": "2026-12-02T03:09:40Z",
              "ms": 141000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 45",
              "family": "build",
              "shade": 100,
              "from": "2026-12-02T03:14:41Z",
              "to": "2026-12-02T03:16:33Z",
              "ms": 112000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 46",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T02:04:55Z",
              "to": "2026-12-04T02:07:44Z",
              "ms": 169000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 47",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T02:44:43Z",
              "to": "2026-12-04T02:48:58Z",
              "ms": 255000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 48",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T02:50:23Z",
              "to": "2026-12-04T02:53:34Z",
              "ms": 191000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 49",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T02:54:15Z",
              "to": "2026-12-04T03:02:39Z",
              "ms": 504000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 50",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T03:04:00Z",
              "to": "2026-12-04T03:04:15Z",
              "ms": 15000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 51",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T03:11:46Z",
              "to": "2026-12-04T03:18:04Z",
              "ms": 378000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 52",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T03:26:30Z",
              "to": "2026-12-04T03:28:31Z",
              "ms": 121000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 53",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T03:31:00Z",
              "to": "2026-12-04T03:33:04Z",
              "ms": 124000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 54",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T03:33:49Z",
              "to": "2026-12-04T03:41:11Z",
              "ms": 442000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 55",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T03:58:30Z",
              "to": "2026-12-04T03:59:50Z",
              "ms": 80000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 56",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T04:06:32Z",
              "to": "2026-12-04T04:12:29Z",
              "ms": 357000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 57",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T04:25:15Z",
              "to": "2026-12-04T04:25:35Z",
              "ms": 20000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 58",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T04:40:51Z",
              "to": "2026-12-04T04:41:12Z",
              "ms": 21000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 59",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T04:48:50Z",
              "to": "2026-12-04T04:52:40Z",
              "ms": 230000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 60",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T04:58:57Z",
              "to": "2026-12-04T04:59:12Z",
              "ms": 15000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 61",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T05:40:12Z",
              "to": "2026-12-04T05:40:23Z",
              "ms": 11000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 62",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T05:41:29Z",
              "to": "2026-12-04T05:41:45Z",
              "ms": 16000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 63",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T05:42:48Z",
              "to": "2026-12-04T05:43:40Z",
              "ms": 52000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 64",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T05:45:11Z",
              "to": "2026-12-04T05:48:01Z",
              "ms": 170000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 65",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T05:50:25Z",
              "to": "2026-12-04T05:55:10Z",
              "ms": 285000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 66",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T05:56:48Z",
              "to": "2026-12-04T05:58:24Z",
              "ms": 96000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 67",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T05:58:54Z",
              "to": "2026-12-04T05:59:10Z",
              "ms": 16000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 68",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T06:00:05Z",
              "to": "2026-12-04T06:00:25Z",
              "ms": 20000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 69",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T06:01:26Z",
              "to": "2026-12-04T06:01:48Z",
              "ms": 22000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 70",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T06:03:10Z",
              "to": "2026-12-04T06:03:29Z",
              "ms": 19000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 71",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T18:26:41Z",
              "to": "2026-12-04T18:27:31Z",
              "ms": 50000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 72",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T18:31:37Z",
              "to": "2026-12-04T18:33:59Z",
              "ms": 142000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 73",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T18:35:01Z",
              "to": "2026-12-04T18:37:48Z",
              "ms": 167000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 74",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T19:02:48Z",
              "to": "2026-12-04T19:10:21Z",
              "ms": 453000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 75",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T19:15:36Z",
              "to": "2026-12-04T19:16:36Z",
              "ms": 60000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 76",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T19:53:11Z",
              "to": "2026-12-04T19:55:27Z",
              "ms": 136000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 77",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T19:56:47Z",
              "to": "2026-12-04T19:58:10Z",
              "ms": 83000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 78",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T22:16:37Z",
              "to": "2026-12-04T22:21:09Z",
              "ms": 272000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 79",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T22:22:18Z",
              "to": "2026-12-04T22:24:05Z",
              "ms": 107000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 80",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T22:27:57Z",
              "to": "2026-12-04T22:30:22Z",
              "ms": 145000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 81",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T23:13:07Z",
              "to": "2026-12-04T23:14:32Z",
              "ms": 85000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 82",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T23:19:16Z",
              "to": "2026-12-04T23:23:30Z",
              "ms": 254000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 83",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T23:33:14Z",
              "to": "2026-12-04T23:34:50Z",
              "ms": 96000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 84",
              "family": "build",
              "shade": 100,
              "from": "2026-12-04T23:36:55Z",
              "to": "2026-12-04T23:51:28Z",
              "ms": 873000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 85",
              "family": "build",
              "shade": 100,
              "from": "2026-12-05T12:02:21Z",
              "to": "2026-12-05T12:04:08Z",
              "ms": 107000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 86",
              "family": "build",
              "shade": 100,
              "from": "2026-12-05T12:06:00Z",
              "to": "2026-12-05T12:07:26Z",
              "ms": 86000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-05T12:12:21Z",
              "to": "2026-12-05T12:27:51Z",
              "ms": 930000
            },
            {
              "step": "remediation",
              "label": "Correction · visit 1",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-05T12:27:51Z",
              "to": "2026-12-05T12:37:08Z",
              "ms": 557000
            },
            {
              "step": "remediation",
              "label": "Correction · visit 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-05T12:39:39Z",
              "to": "2026-12-05T13:34:03Z",
              "ms": 3264000
            },
            {
              "step": "qa",
              "label": "Quality Review 2",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-05T13:34:03Z",
              "to": "2026-12-05T13:50:14Z",
              "ms": 971000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-05T13:50:14Z",
              "to": "2026-12-05T13:58:18Z",
              "ms": 484000
            },
            {
              "step": "qa",
              "label": "Quality Review 3",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-05T13:58:18Z",
              "to": "2026-12-05T14:24:52Z",
              "ms": 1594000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 3",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-05T14:24:52Z",
              "to": "2026-12-05T14:34:33Z",
              "ms": 581000
            },
            {
              "step": "document",
              "label": "Document · visit 1",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-05T14:34:33Z",
              "to": "2026-12-05T15:59:03Z",
              "ms": 5070000
            },
            {
              "step": "document",
              "label": "Document · visit 2",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-05T16:52:56Z",
              "to": "2026-12-06T05:10:06Z",
              "ms": 44230000
            },
            {
              "step": "landing",
              "label": "Landing",
              "family": "landing",
              "shade": 50,
              "from": "2026-12-06T05:10:06Z",
              "to": "2026-12-06T05:10:06Z",
              "ms": 0
            },
            {
              "step": "merge",
              "label": "Merge",
              "family": "landing",
              "shade": 100,
              "from": "2026-12-06T05:10:06Z",
              "to": "2026-12-06T05:18:03Z",
              "ms": 477000
            }
          ],
          "activeMs": 310103000,
          "untimed": 1,
          "rows": 11,
          "asBuilt": {
            "deviated": 4,
            "as-planned": 2,
            "amended": 5
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "at": "2026-12-05T12:27:51Z",
              "findings": {
                "test": 8,
                "code": 2
              },
              "route": "remediation"
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "at": "2026-12-05T13:50:14Z",
              "findings": {
                "test": 3,
                "code": 2
              },
              "route": "remediation"
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "at": "2026-12-05T14:24:52Z",
              "findings": {
                "test": 7,
                "code": 2
              },
              "route": "on-the-spot"
            }
          ],
          "sized": "2026-11-18T02:31:30Z",
          "merged": "2026-12-05T17:18:49Z"
        },
        "landing": {
          "pr": 61,
          "merge": "24d579d73e4191c581b318b95338f71532ab3ea0"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "There is no build a library can be published from. Today's build is one module on `jvmToolchain(23)` with `application`, `jcenter()`, a local repository and unused `api` dependencies.",
        "evidence": [
          "`architecture.md:242` — one module, a JDK 23 toolchain, `jcenter()`, a local repository, unused `api` dependencies"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-what-exists-today-by-symbol"
      },
      "options": [
        {
          "id": "multi-module-build",
          "name": "A multi-module build with `build-logic` convention plugins, a JDK 21 toolchain, KGP 2.2.x on Gradle 9.7.1, and the documentation, ABI and release-metadata gates",
          "verdict": "accepted",
          "source": "architecture.md §5, §14 unit 1",
          "link": "architecture.md#14-decomposition"
        },
        {
          "id": "ci-snapshots",
          "name": "CI publishing of snapshots",
          "verdict": "declined",
          "why": "It needs a Portal token in CI with no scope narrower than the account.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        },
        {
          "id": "packages-or-source-deps",
          "name": "GitHub Packages, or Gradle source dependencies",
          "verdict": "declined",
          "why": "A token even for public reads; source dependencies assume `master` and lack a current user-guide chapter.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "One build for the six artifacts, set up once so every later unit lands into it with its checks already running.",
        "statements": [
          {
            "text": "Replace the single-module build with the multi-module one: `build-logic` with `bottools.kotlin-library` and `bottools.published-library`, a JDK 21 toolchain, KGP 2.2.x on the Gradle 9.7.1 wrapper, Dokka, the binary-compatibility validator, detekt and one test task per test set.",
            "ref": "roadmap.md#phase-1--build-skeleton",
            "excerpt": {
              "ref": "roadmap.md#phase-1--build-skeleton",
              "heading": "Phase 1 — Build skeleton",
              "paragraph": "Scope (architecture §5, §9, §10.6, §14 unit 1): · The multi-module build, in place of the single-module one: · `build-logic` with `bottools.kotlin-library` and `bottools.published-library`, which sets `group` and `version`; · a JDK 21 toolchain; · Kotlin 2.5 at language and API version 2.5 (the Kotlin Gradle plugin 2.5.0-RC, then 2.5.0) on the Gradle 9.7.1 wrapper, for consumers on Kotlin 2.4.0 or newer; · Dokka, the binary-compatibility validator and detekt; · one test task per level. · Workflows: `ci.yml`, `pages.yml` and `release.yml`. · Repository files: · `CONTRIBUTING.md`, covering …",
              "hash": "9640eebba153"
            }
          },
          {
            "text": "Add `ci.yml`, `pages.yml` and `release.yml`, and `CONTRIBUTING.md`, `CHANGELOG.md`, `LICENSE` and the README stub.",
            "ref": "roadmap.md#phase-1--build-skeleton",
            "excerpt": {
              "ref": "roadmap.md#phase-1--build-skeleton",
              "heading": "Phase 1 — Build skeleton",
              "paragraph": "Scope (architecture §5, §9, §10.6, §14 unit 1): · The multi-module build, in place of the single-module one: · `build-logic` with `bottools.kotlin-library` and `bottools.published-library`, which sets `group` and `version`; · a JDK 21 toolchain; · Kotlin 2.5 at language and API version 2.5 (the Kotlin Gradle plugin 2.5.0-RC, then 2.5.0) on the Gradle 9.7.1 wrapper, for consumers on Kotlin 2.4.0 or newer; · Dokka, the binary-compatibility validator and detekt; · one test task per level. · Workflows: `ci.yml`, `pages.yml` and `release.yml`. · Repository files: · `CONTRIBUTING.md`, covering …",
              "hash": "9640eebba153"
            }
          },
          {
            "text": "Add the `bottools` umbrella with its jar guards and its `strictly` pins on the five modules, asserted by `verifyReleasableMetadata`, and the stability markers.",
            "ref": "roadmap.md#phase-1--build-skeleton",
            "excerpt": {
              "ref": "roadmap.md#phase-1--build-skeleton",
              "heading": "Phase 1 — Build skeleton",
              "paragraph": "Scope (architecture §5, §9, §10.6, §14 unit 1): · The multi-module build, in place of the single-module one: · `build-logic` with `bottools.kotlin-library` and `bottools.published-library`, which sets `group` and `version`; · a JDK 21 toolchain; · Kotlin 2.5 at language and API version 2.5 (the Kotlin Gradle plugin 2.5.0-RC, then 2.5.0) on the Gradle 9.7.1 wrapper, for consumers on Kotlin 2.4.0 or newer; · Dokka, the binary-compatibility validator and detekt; · one test task per level. · Workflows: `ci.yml`, `pages.yml` and `release.yml`. · Repository files: · `CONTRIBUTING.md`, covering …",
              "hash": "9640eebba153"
            }
          },
          {
            "text": "Done when `./gradlew build` passes on CI from a clean clone and the build publishes to Maven Local.",
            "ref": "roadmap.md#phase-1--build-skeleton",
            "excerpt": {
              "ref": "roadmap.md#phase-1--build-skeleton",
              "heading": "Phase 1 — Build skeleton",
              "paragraph": "Scope (architecture §5, §9, §10.6, §14 unit 1): · The multi-module build, in place of the single-module one: · `build-logic` with `bottools.kotlin-library` and `bottools.published-library`, which sets `group` and `version`; · a JDK 21 toolchain; · Kotlin 2.5 at language and API version 2.5 (the Kotlin Gradle plugin 2.5.0-RC, then 2.5.0) on the Gradle 9.7.1 wrapper, for consumers on Kotlin 2.4.0 or newer; · Dokka, the binary-compatibility validator and detekt; · one test task per level. · Workflows: `ci.yml`, `pages.yml` and `release.yml`. · Repository files: · `CONTRIBUTING.md`, covering …",
              "hash": "9640eebba153"
            }
          }
        ],
        "source": "architecture.md §14 unit 1",
        "link": "architecture.md#14-decomposition"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#3 landed through PR #61 as 24d579d on 2026-12-05. The single-module build is replaced by a six-module build at `1.0.0-SNAPSHOT` under `io.github.spartanlaboratories`, on the Gradle 9.7.1 wrapper and Kotlin 2.5 (the Kotlin Gradle plugin 2.5.0-RC) with a JDK 21 toolchain: `build-logic`'s two convention plugins apply explicit API mode, Dokka, the ABI check, detekt and the Java floor, logging-backend and release-metadata checks, and the umbrella pins its five modules strictly. `CI`, `GitHub Pages` and `Release` run beside the secret scan, and the project site, first deployed by the merge, serves the API reference under `/api/`. The 7.x sources moved unbuilt to `legacy/`. #29, #33 and #57 closed with it. Nothing is published and no version moved. After the merge, in its stage S16 on 2026-12-06, the ruleset `main` put every change to `main` through a pull request whose four checks pass, merging was limited to merge commits, and the issue texts of #3 and #1 were brought to Kotlin 2.5."
      }
    },
    {
      "id": "core-foundation",
      "group": "Foundation",
      "name": "Core foundation",
      "system": "kotlinbottools",
      "where": "bottools-core",
      "unit": {
        "n": 3,
        "slug": "core-foundation",
        "title": "Phase 2 — Core foundation: ids, failures, settings, storage ports and configuration",
        "blockedBy": [
          3
        ],
        "issue": 4,
        "dates": {
          "created": "2026-10-20",
          "landed": "2026-12-25"
        },
        "board": "4-phase-2-core-foundation/dashboard.html",
        "folder": "4-phase-2-core-foundation/",
        "runs": [
          {
            "issue": 64,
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
            }
          },
          {
            "issue": 65,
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
            }
          },
          {
            "issue": 66,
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
            }
          },
          {
            "issue": 67,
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
            }
          },
          {
            "issue": 68,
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
            }
          },
          {
            "issue": 69,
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
            }
          },
          {
            "issue": 70,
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
            }
          },
          {
            "issue": 71,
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
            }
          },
          {
            "issue": 72,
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
                },
                {
                  "step": "document",
                  "label": "Document",
                  "family": "landing",
                  "shade": 0,
                  "from": "2026-12-25T19:11:17Z",
                  "to": "2026-12-25T20:33:40Z",
                  "ms": 4943000
                },
                {
                  "step": "landing",
                  "label": "Landing",
                  "family": "landing",
                  "shade": 50,
                  "from": "2026-12-25T20:33:40Z",
                  "to": "2026-12-25T20:34:51Z",
                  "ms": 71000
                },
                {
                  "step": "merge",
                  "label": "Merge",
                  "family": "landing",
                  "shade": 100,
                  "from": "2026-12-25T20:34:51Z",
                  "to": "2026-12-25T20:43:57Z",
                  "ms": 546000
                }
              ],
              "activeMs": 14405000,
              "untimed": 1,
              "rows": 13,
              "asBuilt": {
                "as-planned": 11,
                "amended": 2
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
              "merged": "2026-12-25T20:43:57Z"
            }
          }
        ],
        "landing": {
          "pr": 93,
          "merge": "9af37daa20231e69b41b8e7ef01e8dfc0a0eaeee"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing a library can stand on exists: no storage port, configuration or failure model. Today's state is held on singletons, and only GKB2's `Database` returns a `Result`.",
        "evidence": [
          "`architecture.md:238` — XML readers and parsers, and GKB2's `Database`, the only port with `Result` returns",
          "`architecture.md:246` — every defect that decides a verdict comes from state held on singletons"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-what-exists-today-by-symbol"
      },
      "options": [
        {
          "id": "core-foundation",
          "name": "Ids, the failure kinds, the `Result` helpers, `Setting<T>`, the storage ports with `InMemoryStorage` and its contract suite, and `BotConfig` with `Secret`",
          "verdict": "accepted",
          "source": "architecture.md §7.3, §9, §14 unit 2",
          "link": "architecture.md#14-decomposition"
        },
        {
          "id": "hoplite-config",
          "name": "Hoplite or Lightbend Config in core",
          "verdict": "declined",
          "why": "`kotlin-reflect` and an old coroutines on every consumer; home-directory sources change a public bot's behaviour.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "What every later module of the library builds on, with no Discord behaviour of its own.",
        "statements": [
          {
            "text": "Build the ids, `BotToolsException` and its failure kinds, the `Result` helpers and `suspendCatching`, and `Setting<T>` with its codecs.",
            "ref": "roadmap.md#phase-2--core-foundation",
            "excerpt": {
              "ref": "roadmap.md#phase-2--core-foundation",
              "heading": "Phase 2 — Core foundation",
              "paragraph": "Dated note, 2026-12-06 — Phase 2 as designed (`4-phase-2-core-foundation/architecture.md`).",
              "hash": "6219ef771b5c"
            }
          },
          {
            "text": "Define the storage ports and `InMemoryStorage`, proven by the port contract suite.",
            "ref": "architecture.md#73-storage",
            "excerpt": {
              "ref": "architecture.md#73-storage",
              "heading": "7.3 Storage",
              "paragraph": "Owns (core). The ports and their shape: `AccountLinkStore` (global per user), `SubscriptionStore` (per guild channel, with a `SubscriptionKind` namespace — `MatchFeed(game, userId)`, `GameNews(game)`, `Feed(url)` — each row carrying its own cursor and health), `GuildSettingStore` (encoded text under `Setting<T>` keys), `JobStateStore`, `PluginKvStore` (owner columns `guildId` and `userId`, 0 when absent; paged scan per plugin and per guild), `UserDataEraser` (`eraseUser`, `eraseGuild` as single atomic operations returning per-table counts), and `InMemoryStorage`, the pure-Kotlin reference …",
              "hash": "51c73c390882"
            }
          },
          {
            "text": "Add `BotConfig` and `Secret`, `BotConfig.load` returning every configuration problem in one `Result`, and the closed list of logging events.",
            "ref": "roadmap.md#phase-2--core-foundation",
            "excerpt": {
              "ref": "roadmap.md#phase-2--core-foundation",
              "heading": "Phase 2 — Core foundation",
              "paragraph": "Dated note, 2026-12-06 — Phase 2 as designed (`4-phase-2-core-foundation/architecture.md`).",
              "hash": "6219ef771b5c"
            }
          }
        ],
        "source": "architecture.md §14 unit 2",
        "link": "architecture.md#14-decomposition"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#4 landed through PR #93 as 9af37da on 2026-12-25, with its nine units landed and both its acceptance criteria met. `bottools-core` holds the foundation the later modules compile against: the failure model and its `Result` helpers, the ids and names, the text codecs, typed settings, the six storage ports with `InMemoryStorage` over all of them, and `BotConfig` with `Secret`. An open catalogue of logging events takes the place of the closed list, and an application reads its own configuration keys through the same reader; both are Experimental, and so is implementing a port. The port contract suite sits in unpublished test fixtures and passes over `InMemoryStorage`. Nothing is published and no version moved. The command model, the SQLite storage and the HTTP call surface have all they need from it; the bot runtime still waits for the command model."
      }
    },
    {
      "id": "command-model",
      "group": "Foundation",
      "name": "Command model",
      "system": "command-model",
      "where": "bottools-core, com.spartanlabs.bottools.command",
      "unit": {
        "n": 4,
        "slug": "command-model",
        "title": "Phase 3 — Command model: definitions, validation, typed invocation, dispatch and help",
        "blockedBy": [
          4
        ],
        "issue": 5,
        "dates": {
          "created": "2026-10-20",
          "landed": null
        },
        "board": "5-phase-3-command-model/dashboard.html",
        "folder": "5-phase-3-command-model/",
        "live": {
          "step": "implementation",
          "since": "2026-12-28T23:24:28Z",
          "updated": "2026-12-31T15:28:33Z",
          "detail": "4 of 21 units landed; #114 complete, awaiting its landing; #115 up next.",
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
          "waitingOn": null,
          "resume": null,
          "qa": [],
          "qaMax": 3,
          "status": "building",
          "branch": "docs/issue-5-command-model",
          "event": {
            "name": "sub-issues-filed",
            "at": "2026-12-28T23:21:25Z",
            "note": "final: filing done"
          },
          "interview": [
            {
              "text": "A plugin author adds a setting for a server, such as the default role, and says nothing about who may use its commands. Who may read it, and who may change it?",
              "options": [
                "Administrators only, for both, until the definition opens one or both.",
                "Everyone may read it and only administrators change it, until the definition says otherwise.",
                "There is no default, and every definition must state both.",
                "Everyone may do both, as in the old code, until the definition restricts it."
              ],
              "answer": "Administrators only; a plugin author may only restrict a setting further.",
              "asked": "2026-12-28T01:49:14Z",
              "answered": "2026-12-28T02:31:54Z"
            },
            {
              "text": "May someone who has Discord's \"Manage Server\" permission, but not \"Administrator\", run an administrator-only command such as `/feeds subscribe`? Either way, whoever builds a bot can name another permission for the whole bot.",
              "options": [
                "Yes. \"Administrator-only\" means Manage Server, and Administrator passes too. A command that needs more checks that as well: one that has the bot give out roles also checks Manage Roles.",
                "No. It means Discord's Administrator permission."
              ],
              "answer": "Administrator is Discord's Administrator permission, and Manager is Manage Server.",
              "asked": "2026-12-28T01:49:14Z",
              "answered": "2026-12-28T02:31:54Z"
            },
            {
              "text": "Some settings belong to one person, such as the units their weather is shown in. What may you do with someone else's: `/weather units get @Alex`, `/weather units set metric @Alex`?",
              "options": [
                "See anyone's; change only your own.",
                "Only your own, unless the definition lets others see it; nobody changes another person's.",
                "See anyone's and change your own; administrators may also change a member's setting for their server.",
                "See and change anyone's, as in the old code."
              ],
              "answer": "Everyone sees another person's setting unless the definition hides it; an administrator changes only values that belong to their own server.",
              "asked": "2026-12-28T01:49:14Z",
              "answered": "2026-12-28T02:31:54Z"
            },
            {
              "text": "What does an administrator type to set the default role?",
              "options": [
                "`/reactionroles defaultrole set @Member`, and `… defaultrole get`.",
                "`/reactionroles setdefaultrole @Member`, and `… getdefaultrole`.",
                "Each definition picks one of the two, with the first as the default."
              ],
              "answer": "`defaultrole set` and `defaultrole get`.",
              "asked": "2026-12-28T01:49:14Z",
              "answered": "2026-12-28T02:31:54Z"
            },
            {
              "text": "After setting a default role, how does an administrator stop it being given?",
              "options": [
                "Every generated set of commands also has `clear`, which returns the setting to its default or to \"not configured\".",
                "`clear` exists only where the definition asks for it.",
                "There is no way to take a value back; the administrator turns the whole plugin off."
              ],
              "answer": "Any command can add `clear`.",
              "asked": "2026-12-28T01:49:14Z",
              "answered": "2026-12-28T02:31:54Z"
            },
            {
              "text": "Should this issue let commands offer suggestions as a person types? For example, `/feeds unsubscribe` would list this server's feeds instead of asking for an id.",
              "options": [
                "Yes. An option can supply suggestions, the command model answers Discord's requests for them, and the test fake covers it.",
                "No. People type ids and names, and suggestions can be added later."
              ],
              "answer": "Yes, suggestions while typing are part of this issue.",
              "asked": "2026-12-28T01:49:14Z",
              "answered": "2026-12-28T02:31:54Z"
            },
            {
              "text": "The library provides `/dota` with `profile`, `link` and so on. May MagicBot, or another plugin, add a subcommand of its own under the same name, such as `/dota patch`?",
              "options": [
                "Yes, automatically. Two declarations of `dota` are joined, and only the same subcommand twice is an error.",
                "No. Each top-level name has one owner, and MagicBot's own commands go under another name.",
                "Yes, when the second declaration says that it extends `dota`; a plain second declaration of the name is an error.",
                "No, except that the part that builds the game commands accepts extra subcommands from the application."
              ],
              "answer": "The application declares its own game command and puts the library's ready-made subcommands in it.",
              "asked": "2026-12-28T01:49:14Z",
              "answered": "2026-12-28T02:31:54Z"
            }
          ],
          "asked": [
            {
              "step": "architecture",
              "text": "At 1.0.0, which promise do the open command classes carry?",
              "options": [
                "Stable Core, with their set of members closed at 1.0.0; Experimental if none of the library's own plugins is written on them by then",
                "Experimental until a consumer outside the library has built on them"
              ],
              "answer": "Stable Core, with their set of members closed at 1.0.0; Experimental there if none of the library's own plugins is written on them by then.",
              "asked": "2026-12-28T05:10:45Z",
              "answered": "2026-12-28T20:03:10Z"
            },
            {
              "step": "architecture",
              "text": "Which promise do the routes for buttons and select menus carry?",
              "options": [
                "@SupportedExtension from the day they land, as the parent design has it",
                "Experimental until a shipped plugin is built on a route, then @SupportedExtension"
              ],
              "answer": "Experimental until a shipped plugin is built on a route, then `@SupportedExtension`.",
              "asked": "2026-12-28T05:10:45Z",
              "answered": "2026-12-28T20:03:10Z"
            },
            {
              "step": "architecture",
              "text": "Which stability tier does OnlineCommand carry?",
              "options": [
                "Stable Core, like the other command classes",
                "Supported Extension: the same promise, marked as an extra beside what bottools-http is for"
              ],
              "answer": "Supported Extension, with its set of members closed at 1.0.0; Experimental there if no command is written on it by then.",
              "asked": "2026-12-28T20:49:30Z",
              "answered": "2026-12-28T21:02:40Z"
            },
            {
              "step": "architecture",
              "text": "Which stability tier does GameStatsCommand carry?",
              "options": [
                "Stable Core, with its set of members closed at 1.0.0; Experimental if no command is written on it by then",
                "Experimental until a second game's command is written on it"
              ],
              "answer": "The tier of `OnlineCommand` and never a higher one: a Supported Extension, with its set of members closed at 1.0.0; Experimental there where `OnlineCommand` is, or if no command is written on it by then.",
              "asked": "2026-12-28T20:49:30Z",
              "answered": "2026-12-28T21:02:40Z"
            },
            {
              "step": "document",
              "text": "Do the library's own profile and lastmatch commands count as proof of OnlineCommand?",
              "options": [
                "Yes: they or the weather command prove it",
                "No: only a command outside the stats framework, such as weather, proves it"
              ],
              "answer": null,
              "asked": "2026-12-28T21:57:10Z",
              "answered": "2026-12-28T22:39:40Z"
            }
          ],
          "document": {
            "tasks": [
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-28T21:18:50Z",
                "finished": "2026-12-28T22:39:45Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-28T22:39:45Z",
                "finished": "2026-12-28T22:52:14Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-28T22:52:14Z",
                "finished": "2026-12-28T22:57:10Z"
              }
            ]
          },
          "open": [
            {
              "text": "The approved design of the library says that no command is a class, names a setting's commands `get<name>` and `set<name>`, has the stats framework install a game's whole command group, and leaves reserving a channel to a later release. The design of the command model changes all four and proposes the dated notes for sections 7.1, 7.5, 10.1 and 13 of that document.",
              "raised": "research-planning",
              "ref": "../architecture.md#71-command-model",
              "shownOpen": "2026-12-28T03:07:28Z",
              "resolved": "2026-12-28T21:16:00Z"
            }
          ],
          "history": {
            "sizing": [
              {
                "since": null,
                "ended": "2026-12-28T01:23:02Z",
                "endedBy": "sized",
                "to": "interview"
              }
            ],
            "interview": [
              {
                "since": "2026-12-28T01:23:02Z",
                "ended": "2026-12-28T01:49:14Z",
                "endedBy": "halted",
                "to": "interview",
                "event": {
                  "name": "sized",
                  "at": "2026-12-28T01:23:02Z"
                },
                "detail": "Sized; the interview starts.",
                "interview": [
                  {
                    "text": "A plugin author adds a setting for a server, such as the default role, and says nothing about who may use its commands. Who may read it, and who may change it?",
                    "options": [
                      "Administrators only, for both, until the definition opens one or both.",
                      "Everyone may read it and only administrators change it, until the definition says otherwise.",
                      "There is no default, and every definition must state both.",
                      "Everyone may do both, as in the old code, until the definition restricts it."
                    ],
                    "answer": "Administrators only; a plugin author may only restrict a setting further.",
                    "asked": "2026-12-28T01:49:14Z",
                    "answered": "2026-12-28T02:31:54Z"
                  },
                  {
                    "text": "May someone who has Discord's \"Manage Server\" permission, but not \"Administrator\", run an administrator-only command such as `/feeds subscribe`? Either way, whoever builds a bot can name another permission for the whole bot.",
                    "options": [
                      "Yes. \"Administrator-only\" means Manage Server, and Administrator passes too. A command that needs more checks that as well: one that has the bot give out roles also checks Manage Roles.",
                      "No. It means Discord's Administrator permission."
                    ],
                    "answer": "Administrator is Discord's Administrator permission, and Manager is Manage Server.",
                    "asked": "2026-12-28T01:49:14Z",
                    "answered": "2026-12-28T02:31:54Z"
                  },
                  {
                    "text": "Some settings belong to one person, such as the units their weather is shown in. What may you do with someone else's: `/weather units get @Alex`, `/weather units set metric @Alex`?",
                    "options": [
                      "See anyone's; change only your own.",
                      "Only your own, unless the definition lets others see it; nobody changes another person's.",
                      "See anyone's and change your own; administrators may also change a member's setting for their server.",
                      "See and change anyone's, as in the old code."
                    ],
                    "answer": "Everyone sees another person's setting unless the definition hides it; an administrator changes only values that belong to their own server.",
                    "asked": "2026-12-28T01:49:14Z",
                    "answered": "2026-12-28T02:31:54Z"
                  },
                  {
                    "text": "What does an administrator type to set the default role?",
                    "options": [
                      "`/reactionroles defaultrole set @Member`, and `… defaultrole get`.",
                      "`/reactionroles setdefaultrole @Member`, and `… getdefaultrole`.",
                      "Each definition picks one of the two, with the first as the default."
                    ],
                    "answer": "`defaultrole set` and `defaultrole get`.",
                    "asked": "2026-12-28T01:49:14Z",
                    "answered": "2026-12-28T02:31:54Z"
                  },
                  {
                    "text": "After setting a default role, how does an administrator stop it being given?",
                    "options": [
                      "Every generated set of commands also has `clear`, which returns the setting to its default or to \"not configured\".",
                      "`clear` exists only where the definition asks for it.",
                      "There is no way to take a value back; the administrator turns the whole plugin off."
                    ],
                    "answer": "Any command can add `clear`.",
                    "asked": "2026-12-28T01:49:14Z",
                    "answered": "2026-12-28T02:31:54Z"
                  },
                  {
                    "text": "Should this issue let commands offer suggestions as a person types? For example, `/feeds unsubscribe` would list this server's feeds instead of asking for an id.",
                    "options": [
                      "Yes. An option can supply suggestions, the command model answers Discord's requests for them, and the test fake covers it.",
                      "No. People type ids and names, and suggestions can be added later."
                    ],
                    "answer": "Yes, suggestions while typing are part of this issue.",
                    "asked": "2026-12-28T01:49:14Z",
                    "answered": "2026-12-28T02:31:54Z"
                  },
                  {
                    "text": "The library provides `/dota` with `profile`, `link` and so on. May MagicBot, or another plugin, add a subcommand of its own under the same name, such as `/dota patch`?",
                    "options": [
                      "Yes, automatically. Two declarations of `dota` are joined, and only the same subcommand twice is an error.",
                      "No. Each top-level name has one owner, and MagicBot's own commands go under another name.",
                      "Yes, when the second declaration says that it extends `dota`; a plain second declaration of the name is an error.",
                      "No, except that the part that builds the game commands accepts extra subcommands from the application."
                    ],
                    "answer": "The application declares its own game command and puts the library's ready-made subcommands in it.",
                    "asked": "2026-12-28T01:49:14Z",
                    "answered": "2026-12-28T02:31:54Z"
                  }
                ],
                "held": true
              },
              {
                "since": "2026-12-28T02:31:54Z",
                "ended": "2026-12-28T03:07:27Z",
                "endedBy": "research-planning",
                "to": "research",
                "event": {
                  "name": "resumed",
                  "at": "2026-12-28T02:31:54Z"
                },
                "detail": "Server settings are for administrators, and a plugin author may only restrict them further. Administrator is Discord's Administrator permission and Manager is Manage Server. Everyone sees another person's personal setting unless the definition hides it, and an administrator changes only values that belong to their own server. A setting reads as `defaultrole set` and `defaultrole get`, and any command can add `clear`. Suggestions while typing are part of this issue. An application declares its own game command and puts the library's ready-made subcommands in it. Commands are defined by classes or by the builder, and the command kinds of the old library carry over.",
                "interview": [
                  {
                    "text": "A plugin author adds a setting for a server, such as the default role, and says nothing about who may use its commands. Who may read it, and who may change it?",
                    "options": [
                      "Administrators only, for both, until the definition opens one or both.",
                      "Everyone may read it and only administrators change it, until the definition says otherwise.",
                      "There is no default, and every definition must state both.",
                      "Everyone may do both, as in the old code, until the definition restricts it."
                    ],
                    "answer": "Administrators only; a plugin author may only restrict a setting further.",
                    "asked": "2026-12-28T01:49:14Z",
                    "answered": "2026-12-28T02:31:54Z"
                  },
                  {
                    "text": "May someone who has Discord's \"Manage Server\" permission, but not \"Administrator\", run an administrator-only command such as `/feeds subscribe`? Either way, whoever builds a bot can name another permission for the whole bot.",
                    "options": [
                      "Yes. \"Administrator-only\" means Manage Server, and Administrator passes too. A command that needs more checks that as well: one that has the bot give out roles also checks Manage Roles.",
                      "No. It means Discord's Administrator permission."
                    ],
                    "answer": "Administrator is Discord's Administrator permission, and Manager is Manage Server.",
                    "asked": "2026-12-28T01:49:14Z",
                    "answered": "2026-12-28T02:31:54Z"
                  },
                  {
                    "text": "Some settings belong to one person, such as the units their weather is shown in. What may you do with someone else's: `/weather units get @Alex`, `/weather units set metric @Alex`?",
                    "options": [
                      "See anyone's; change only your own.",
                      "Only your own, unless the definition lets others see it; nobody changes another person's.",
                      "See anyone's and change your own; administrators may also change a member's setting for their server.",
                      "See and change anyone's, as in the old code."
                    ],
                    "answer": "Everyone sees another person's setting unless the definition hides it; an administrator changes only values that belong to their own server.",
                    "asked": "2026-12-28T01:49:14Z",
                    "answered": "2026-12-28T02:31:54Z"
                  },
                  {
                    "text": "What does an administrator type to set the default role?",
                    "options": [
                      "`/reactionroles defaultrole set @Member`, and `… defaultrole get`.",
                      "`/reactionroles setdefaultrole @Member`, and `… getdefaultrole`.",
                      "Each definition picks one of the two, with the first as the default."
                    ],
                    "answer": "`defaultrole set` and `defaultrole get`.",
                    "asked": "2026-12-28T01:49:14Z",
                    "answered": "2026-12-28T02:31:54Z"
                  },
                  {
                    "text": "After setting a default role, how does an administrator stop it being given?",
                    "options": [
                      "Every generated set of commands also has `clear`, which returns the setting to its default or to \"not configured\".",
                      "`clear` exists only where the definition asks for it.",
                      "There is no way to take a value back; the administrator turns the whole plugin off."
                    ],
                    "answer": "Any command can add `clear`.",
                    "asked": "2026-12-28T01:49:14Z",
                    "answered": "2026-12-28T02:31:54Z"
                  },
                  {
                    "text": "Should this issue let commands offer suggestions as a person types? For example, `/feeds unsubscribe` would list this server's feeds instead of asking for an id.",
                    "options": [
                      "Yes. An option can supply suggestions, the command model answers Discord's requests for them, and the test fake covers it.",
                      "No. People type ids and names, and suggestions can be added later."
                    ],
                    "answer": "Yes, suggestions while typing are part of this issue.",
                    "asked": "2026-12-28T01:49:14Z",
                    "answered": "2026-12-28T02:31:54Z"
                  },
                  {
                    "text": "The library provides `/dota` with `profile`, `link` and so on. May MagicBot, or another plugin, add a subcommand of its own under the same name, such as `/dota patch`?",
                    "options": [
                      "Yes, automatically. Two declarations of `dota` are joined, and only the same subcommand twice is an error.",
                      "No. Each top-level name has one owner, and MagicBot's own commands go under another name.",
                      "Yes, when the second declaration says that it extends `dota`; a plain second declaration of the name is an error.",
                      "No, except that the part that builds the game commands accepts extra subcommands from the application."
                    ],
                    "answer": "The application declares its own game command and puts the library's ready-made subcommands in it.",
                    "asked": "2026-12-28T01:49:14Z",
                    "answered": "2026-12-28T02:31:54Z"
                  }
                ]
              }
            ],
            "research": [
              {
                "since": "2026-12-28T03:07:27Z",
                "ended": "2026-12-28T04:07:06Z",
                "endedBy": "researched",
                "to": "architecture",
                "event": {
                  "name": "verification-started",
                  "at": "2026-12-28T03:37:01Z"
                },
                "detail": "Research: verifying 9 findings.",
                "open": [
                  {
                    "text": "The approved design of the library says that no command is a class, names a setting's commands `get<name>` and `set<name>`, has the stats framework install a game's whole command group, and leaves reserving a channel to a later release. The design of the command model changes all four and proposes the dated notes for sections 7.1, 7.5, 10.1 and 13 of that document.",
                    "raised": "research-planning",
                    "ref": "../architecture.md#71-command-model",
                    "shownOpen": "2026-12-28T03:07:28Z"
                  }
                ],
                "research": {
                  "phase": "complete",
                  "drafted": 9,
                  "since": {
                    "planning": "2026-12-28T03:07:27Z",
                    "research": "2026-12-28T03:07:15Z",
                    "verification": "2026-12-28T03:37:01Z",
                    "complete": "2026-12-28T04:07:06Z"
                  }
                },
                "questions": [
                  {
                    "question": "two-definition-styles",
                    "rows": [],
                    "findings": "research/two-definition-styles.md",
                    "state": "complete",
                    "started": "2026-12-28T03:07:15Z",
                    "returned": "2026-12-28T03:15:34Z"
                  },
                  {
                    "question": "open-command-classes-in-kotlin",
                    "rows": [],
                    "findings": "research/open-command-classes-in-kotlin.md",
                    "state": "complete",
                    "started": "2026-12-28T03:07:15Z",
                    "returned": "2026-12-28T03:23:49Z"
                  },
                  {
                    "question": "suggestions-while-typing",
                    "rows": [],
                    "findings": "research/suggestions-while-typing.md",
                    "state": "complete",
                    "started": "2026-12-28T03:07:15Z",
                    "returned": "2026-12-28T03:14:12Z"
                  },
                  {
                    "question": "command-access",
                    "rows": [],
                    "findings": "research/command-access.md",
                    "state": "complete",
                    "started": "2026-12-28T03:07:15Z",
                    "returned": "2026-12-28T03:15:22Z"
                  },
                  {
                    "question": "acknowledgement-on-a-deadline",
                    "rows": [],
                    "findings": "research/acknowledgement-on-a-deadline.md",
                    "state": "complete",
                    "started": "2026-12-28T03:07:15Z",
                    "returned": "2026-12-28T03:16:16Z"
                  },
                  {
                    "question": "component-routes",
                    "rows": [],
                    "findings": "research/component-routes.md",
                    "state": "complete",
                    "started": "2026-12-28T03:07:15Z",
                    "returned": "2026-12-28T03:16:30Z"
                  },
                  {
                    "question": "channel-reservation",
                    "rows": [],
                    "findings": "research/channel-reservation.md",
                    "state": "complete",
                    "started": "2026-12-28T03:07:15Z",
                    "returned": "2026-12-28T03:13:36Z"
                  },
                  {
                    "question": "testing-without-discord",
                    "rows": [],
                    "findings": "research/testing-without-discord.md",
                    "state": "complete",
                    "started": "2026-12-28T03:07:15Z",
                    "returned": "2026-12-28T03:14:51Z"
                  },
                  {
                    "question": "old-archetypes-and-blast-radius",
                    "rows": [],
                    "findings": "research/old-archetypes-and-blast-radius.md",
                    "state": "complete",
                    "started": "2026-12-28T03:07:15Z",
                    "returned": "2026-12-28T03:15:38Z"
                  }
                ]
              }
            ],
            "architecture": [
              {
                "since": "2026-12-28T04:07:06Z",
                "ended": "2026-12-28T05:10:45Z",
                "endedBy": "halted",
                "to": "architecture",
                "event": {
                  "name": "plan-stage",
                  "at": "2026-12-28T05:09:11Z"
                },
                "detail": "The review found the design sound; one unit's dependency was corrected and the property command's ready-made verbs redrawn, and eight questions on the class style, two tiers, option values and what is carried of the old library go to the maintainer.",
                "open": [
                  {
                    "text": "The approved design of the library says that no command is a class, names a setting's commands `get<name>` and `set<name>`, has the stats framework install a game's whole command group, and leaves reserving a channel to a later release. The design of the command model changes all four and proposes the dated notes for sections 7.1, 7.5, 10.1 and 13 of that document.",
                    "raised": "research-planning",
                    "ref": "../architecture.md#71-command-model",
                    "shownOpen": "2026-12-28T03:07:28Z"
                  }
                ],
                "architecture": {
                  "stages": [
                    {
                      "id": "write",
                      "state": "done",
                      "started": "2026-12-28T04:07:06Z",
                      "finished": "2026-12-28T04:54:43Z",
                      "report": "The design draws seventeen systems around one description of a command and splits the work into twenty-one units, with ten considerations left open."
                    },
                    {
                      "id": "check",
                      "state": "done",
                      "started": "2026-12-28T04:54:43Z",
                      "finished": "2026-12-28T05:09:11Z",
                      "report": "The review found the design sound; one unit's dependency was corrected and the property command's ready-made verbs redrawn, and eight questions on the class style, two tiers, option values and what is carried of the old library go to the maintainer.",
                      "result": "accepted"
                    },
                    {
                      "id": "report",
                      "state": "current",
                      "started": "2026-12-28T05:09:11Z"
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
                    "text": "At 1.0.0, which promise do the open command classes carry?",
                    "options": [
                      "Stable Core, with their set of members closed at 1.0.0; Experimental if none of the library's own plugins is written on them by then",
                      "Experimental until a consumer outside the library has built on them"
                    ],
                    "answer": "Stable Core, with their set of members closed at 1.0.0; Experimental there if none of the library's own plugins is written on them by then.",
                    "asked": "2026-12-28T05:10:45Z",
                    "answered": "2026-12-28T20:03:10Z"
                  },
                  {
                    "text": "Which promise do the routes for buttons and select menus carry?",
                    "options": [
                      "@SupportedExtension from the day they land, as the parent design has it",
                      "Experimental until a shipped plugin is built on a route, then @SupportedExtension"
                    ],
                    "answer": "Experimental until a shipped plugin is built on a route, then `@SupportedExtension`.",
                    "asked": "2026-12-28T05:10:45Z",
                    "answered": "2026-12-28T20:03:10Z"
                  }
                ]
              },
              {
                "since": "2026-12-28T20:03:10Z",
                "ended": "2026-12-28T20:49:30Z",
                "endedBy": "halted",
                "to": "architecture",
                "event": {
                  "name": "resumed",
                  "at": "2026-12-28T20:03:10Z"
                },
                "detail": "Resumed at the architecture.",
                "open": [
                  {
                    "text": "The approved design of the library says that no command is a class, names a setting's commands `get<name>` and `set<name>`, has the stats framework install a game's whole command group, and leaves reserving a channel to a later release. The design of the command model changes all four and proposes the dated notes for sections 7.1, 7.5, 10.1 and 13 of that document.",
                    "raised": "research-planning",
                    "ref": "../architecture.md#71-command-model",
                    "shownOpen": "2026-12-28T03:07:28Z"
                  }
                ],
                "architecture": {
                  "stages": [
                    {
                      "id": "write",
                      "state": "done",
                      "started": "2026-12-28T04:07:06Z",
                      "finished": "2026-12-28T04:54:43Z",
                      "report": "The design draws seventeen systems around one description of a command and splits the work into twenty-one units, with ten considerations left open."
                    },
                    {
                      "id": "check",
                      "state": "done",
                      "started": "2026-12-28T04:54:43Z",
                      "finished": "2026-12-28T05:09:11Z",
                      "report": "The review found the design sound; one unit's dependency was corrected and the property command's ready-made verbs redrawn, and eight questions on the class style, two tiers, option values and what is carried of the old library go to the maintainer.",
                      "result": "accepted"
                    },
                    {
                      "id": "report",
                      "state": "current",
                      "started": "2026-12-28T05:09:11Z"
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
                    "text": "Which stability tier does OnlineCommand carry?",
                    "options": [
                      "Stable Core, like the other command classes",
                      "Supported Extension: the same promise, marked as an extra beside what bottools-http is for"
                    ],
                    "answer": "Supported Extension, with its set of members closed at 1.0.0; Experimental there if no command is written on it by then.",
                    "asked": "2026-12-28T20:49:30Z",
                    "answered": "2026-12-28T21:02:40Z"
                  },
                  {
                    "text": "Which stability tier does GameStatsCommand carry?",
                    "options": [
                      "Stable Core, with its set of members closed at 1.0.0; Experimental if no command is written on it by then",
                      "Experimental until a second game's command is written on it"
                    ],
                    "answer": "The tier of `OnlineCommand` and never a higher one: a Supported Extension, with its set of members closed at 1.0.0; Experimental there where `OnlineCommand` is, or if no command is written on it by then.",
                    "asked": "2026-12-28T20:49:30Z",
                    "answered": "2026-12-28T21:02:40Z"
                  }
                ]
              },
              {
                "since": "2026-12-28T21:02:40Z",
                "ended": "2026-12-28T21:17:00Z",
                "endedBy": "plan-accepted",
                "to": "document",
                "event": {
                  "name": "architecture-signed-off",
                  "at": "2026-12-28T21:03:20Z"
                },
                "detail": "The design is approved with its 21 units: commands are written as classes or with the builder over one description, and the online, game stats and property commands have their places and tiers.",
                "open": [
                  {
                    "text": "The approved design of the library says that no command is a class, names a setting's commands `get<name>` and `set<name>`, has the stats framework install a game's whole command group, and leaves reserving a channel to a later release. The design of the command model changes all four and proposes the dated notes for sections 7.1, 7.5, 10.1 and 13 of that document.",
                    "raised": "research-planning",
                    "ref": "../architecture.md#71-command-model",
                    "shownOpen": "2026-12-28T03:07:28Z"
                  }
                ],
                "architecture": {
                  "stages": [
                    {
                      "id": "write",
                      "state": "done",
                      "started": "2026-12-28T04:07:06Z",
                      "finished": "2026-12-28T04:54:43Z",
                      "report": "The design draws seventeen systems around one description of a command and splits the work into twenty-one units, with ten considerations left open."
                    },
                    {
                      "id": "check",
                      "state": "done",
                      "started": "2026-12-28T04:54:43Z",
                      "finished": "2026-12-28T05:09:11Z",
                      "report": "The review found the design sound; one unit's dependency was corrected and the property command's ready-made verbs redrawn, and eight questions on the class style, two tiers, option values and what is carried of the old library go to the maintainer.",
                      "result": "accepted"
                    },
                    {
                      "id": "report",
                      "state": "done",
                      "started": "2026-12-28T05:09:11Z",
                      "finished": "2026-12-28T21:03:20Z",
                      "report": "The design is approved with its 21 units: commands are written as classes or with the builder over one description, and the online, game stats and property commands have their places and tiers."
                    },
                    {
                      "id": "consequences",
                      "state": "done",
                      "started": "2026-12-28T21:03:20Z",
                      "finished": "2026-12-28T21:17:00Z",
                      "report": "What the command model changes for the other phases is written down, and the earlier documents carry dated notes where this design changes them."
                    }
                  ]
                }
              }
            ],
            "document": [
              {
                "since": "2026-12-28T21:17:00Z",
                "ended": "2026-12-28T21:57:10Z",
                "endedBy": "halted",
                "to": "document",
                "event": {
                  "name": "document",
                  "at": "2026-12-28T21:18:50Z",
                  "note": "0 of 3 stages done"
                },
                "detail": "Document: 0 of 3 stages done; Reconcile plan current.",
                "document": {
                  "tasks": [
                    {
                      "id": "reconcile-plan",
                      "name": "Reconcile plan",
                      "state": "current",
                      "started": "2026-12-28T21:18:50Z"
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
                "held": true,
                "asked": [
                  {
                    "text": "Do the library's own profile and lastmatch commands count as proof of OnlineCommand?",
                    "options": [
                      "Yes: they or the weather command prove it",
                      "No: only a command outside the stats framework, such as weather, proves it"
                    ],
                    "answer": null,
                    "asked": "2026-12-28T21:57:10Z",
                    "answered": "2026-12-28T22:39:40Z"
                  }
                ]
              },
              {
                "since": "2026-12-28T22:39:40Z",
                "ended": "2026-12-28T22:59:29Z",
                "endedBy": "landing",
                "to": "landing",
                "event": {
                  "name": "document",
                  "at": "2026-12-28T22:57:10Z",
                  "note": "3 of 3 stages done"
                },
                "detail": "Document: 3 of 3 stages done; every stage done.",
                "document": {
                  "tasks": [
                    {
                      "id": "reconcile-plan",
                      "name": "Reconcile plan",
                      "state": "done",
                      "started": "2026-12-28T21:18:50Z",
                      "finished": "2026-12-28T22:39:45Z"
                    },
                    {
                      "id": "state-boards",
                      "name": "State boards",
                      "state": "done",
                      "started": "2026-12-28T22:39:45Z",
                      "finished": "2026-12-28T22:52:14Z"
                    },
                    {
                      "id": "document-landing",
                      "name": "Document commit",
                      "state": "done",
                      "started": "2026-12-28T22:52:14Z",
                      "finished": "2026-12-28T22:57:10Z"
                    }
                  ]
                }
              }
            ],
            "landing": [
              {
                "since": "2026-12-28T22:59:29Z",
                "ended": "2026-12-28T23:00:52Z",
                "endedBy": "merge",
                "to": "merge",
                "event": {
                  "name": "landing",
                  "at": "2026-12-28T22:59:29Z",
                  "note": "land accepted"
                },
                "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
              }
            ],
            "merge": [
              {
                "since": "2026-12-28T23:00:52Z",
                "ended": "2026-12-28T23:21:25Z",
                "endedBy": "sub-issues-filed",
                "to": "sub-issues",
                "event": {
                  "name": "landed",
                  "at": "2026-12-28T23:11:17Z"
                },
                "detail": "The plan landed in PR #109; its units are filed next."
              }
            ],
            "sub-issues": [
              {
                "since": "2026-12-28T23:21:25Z",
                "ended": "2026-12-28T23:24:28Z",
                "endedBy": "sized",
                "to": "implementation",
                "event": {
                  "name": "sub-issues-filed",
                  "at": "2026-12-28T23:21:25Z",
                  "note": "final: filing done"
                },
                "detail": "21 of 21 units filed as sub-issues; each unit's board appears when its run starts.",
                "units": {
                  "done": 21,
                  "total": 21
                }
              }
            ]
          },
          "deviations": 1
        },
        "runs": [
          {
            "issue": 110,
            "run": {
              "visits": [
                {
                  "step": "plan",
                  "label": "Plan · visit 1",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-12-28T23:24:28Z",
                  "to": "2026-12-29T00:13:45Z",
                  "ms": 2957000
                },
                {
                  "step": "plan",
                  "label": "Plan · visit 2",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-12-29T01:34:19Z",
                  "to": "2026-12-29T03:04:41Z",
                  "ms": 5422000
                },
                {
                  "step": "branch",
                  "label": "Branch",
                  "family": "build",
                  "shade": 0,
                  "from": "2026-12-29T03:04:41Z",
                  "to": "2026-12-29T03:05:43Z",
                  "ms": 62000
                },
                {
                  "step": "implementation",
                  "label": "Implementation",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-12-29T03:05:43Z",
                  "to": "2026-12-29T03:16:40Z",
                  "ms": 657000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 1",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-12-29T03:16:40Z",
                  "to": "2026-12-29T03:19:57Z",
                  "ms": 197000
                },
                {
                  "step": "remediation",
                  "label": "Correction",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-12-29T03:19:57Z",
                  "to": "2026-12-29T03:21:57Z",
                  "ms": 120000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 2",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-12-29T03:21:57Z",
                  "to": "2026-12-29T03:27:34Z",
                  "ms": 337000
                },
                {
                  "step": "document",
                  "label": "Document · visit 1",
                  "family": "landing",
                  "shade": 0,
                  "from": "2026-12-29T03:27:34Z",
                  "to": "2026-12-29T04:26:19Z",
                  "ms": 3525000
                },
                {
                  "step": "document",
                  "label": "Document · visit 2",
                  "family": "landing",
                  "shade": 0,
                  "from": "2026-12-29T04:31:40Z",
                  "to": "2026-12-29T04:51:25Z",
                  "ms": 1185000
                },
                {
                  "step": "landing",
                  "label": "Landing",
                  "family": "landing",
                  "shade": 50,
                  "from": "2026-12-29T04:51:25Z",
                  "to": "2026-12-29T04:52:21Z",
                  "ms": 56000
                },
                {
                  "step": "merge",
                  "label": "Merge",
                  "family": "landing",
                  "shade": 100,
                  "from": "2026-12-29T04:52:21Z",
                  "to": "2026-12-29T04:59:07Z",
                  "ms": 406000
                }
              ],
              "activeMs": 14924000,
              "untimed": 2,
              "rows": 11,
              "asBuilt": {
                "as-planned": 10,
                "amended": 1
              },
              "qa": [
                {
                  "pass": 1,
                  "verdict": "changes-requested",
                  "at": "2026-12-29T03:19:57Z",
                  "findings": {
                    "test": 5,
                    "code": 0
                  },
                  "route": "remediation"
                },
                {
                  "pass": 2,
                  "verdict": "approved",
                  "at": "2026-12-29T03:27:34Z",
                  "findings": {
                    "test": 0,
                    "code": 0
                  },
                  "route": null
                }
              ],
              "sized": "2026-12-28T23:24:28Z",
              "merged": "2026-12-29T04:59:07Z"
            }
          },
          {
            "issue": 111,
            "run": {
              "visits": [
                {
                  "step": "interview",
                  "label": "Interview · visit 1",
                  "family": "planning",
                  "shade": 33,
                  "from": "2026-12-29T05:34:03Z",
                  "to": "2026-12-29T06:07:52Z",
                  "ms": 2029000
                },
                {
                  "step": "interview",
                  "label": "Interview · visit 2",
                  "family": "planning",
                  "shade": 33,
                  "from": "2026-12-29T16:06:35Z",
                  "to": "2026-12-29T17:13:04Z",
                  "ms": 3989000
                },
                {
                  "step": "research",
                  "label": "Research",
                  "family": "planning",
                  "shade": 67,
                  "from": "2026-12-29T17:13:04Z",
                  "to": "2026-12-29T17:13:04Z",
                  "ms": 0
                },
                {
                  "step": "plan",
                  "label": "Plan",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-12-29T17:13:04Z",
                  "to": "2026-12-29T18:01:00Z",
                  "ms": 2876000
                },
                {
                  "step": "branch",
                  "label": "Branch",
                  "family": "build",
                  "shade": 0,
                  "from": "2026-12-29T18:01:00Z",
                  "to": "2026-12-29T18:04:00Z",
                  "ms": 180000
                },
                {
                  "step": "implementation",
                  "label": "Implementation · visit 1",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-12-29T18:04:00Z",
                  "to": "2026-12-29T18:04:05Z",
                  "ms": 5000
                },
                {
                  "step": "implementation",
                  "label": "Implementation · visit 2",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-12-29T20:25:00Z",
                  "to": "2026-12-29T20:49:30Z",
                  "ms": 1470000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 1",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-12-29T20:49:30Z",
                  "to": "2026-12-29T20:55:30Z",
                  "ms": 360000
                },
                {
                  "step": "remediation",
                  "label": "Correction",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-12-29T20:55:30Z",
                  "to": "2026-12-29T21:02:30Z",
                  "ms": 420000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 2",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-12-29T21:02:30Z",
                  "to": "2026-12-29T21:06:08Z",
                  "ms": 218000
                },
                {
                  "step": "remediation",
                  "label": "Correction of Quality Review 2",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-12-29T21:06:08Z",
                  "to": "2026-12-29T21:17:14Z",
                  "ms": 666000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 3",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-12-29T21:17:14Z",
                  "to": "2026-12-29T21:18:53Z",
                  "ms": 99000
                },
                {
                  "step": "document",
                  "label": "Document",
                  "family": "landing",
                  "shade": 0,
                  "from": "2026-12-29T21:18:53Z",
                  "to": "2026-12-29T22:38:49Z",
                  "ms": 4796000
                },
                {
                  "step": "landing",
                  "label": "Landing",
                  "family": "landing",
                  "shade": 50,
                  "from": "2026-12-29T22:38:49Z",
                  "to": "2026-12-29T22:39:43Z",
                  "ms": 54000
                },
                {
                  "step": "merge",
                  "label": "Merge",
                  "family": "landing",
                  "shade": 100,
                  "from": "2026-12-29T22:39:43Z",
                  "to": "2026-12-29T22:45:49Z",
                  "ms": 366000
                }
              ],
              "activeMs": 17528000,
              "untimed": 1,
              "rows": 12,
              "asBuilt": {
                "as-planned": 11,
                "amended": 1
              },
              "qa": [
                {
                  "pass": 1,
                  "verdict": "changes-requested",
                  "at": "2026-12-29T20:55:30Z",
                  "findings": {
                    "test": 11,
                    "code": 0
                  },
                  "route": "remediation"
                },
                {
                  "pass": 2,
                  "verdict": "changes-requested",
                  "at": "2026-12-29T21:06:08Z",
                  "findings": {
                    "test": 0,
                    "code": 2
                  },
                  "route": "remediation"
                },
                {
                  "pass": 3,
                  "verdict": "approved",
                  "at": "2026-12-29T21:18:53Z",
                  "findings": {
                    "test": 0,
                    "code": 0
                  },
                  "route": null
                }
              ],
              "sized": "2026-12-29T05:34:03Z",
              "merged": "2026-12-29T22:45:49Z"
            }
          },
          {
            "issue": 112,
            "run": {
              "visits": [
                {
                  "step": "interview",
                  "label": "Interview",
                  "family": "planning",
                  "shade": 33,
                  "from": "2026-12-29T23:09:42Z",
                  "to": "2026-12-30T00:01:40Z",
                  "ms": 3118000
                },
                {
                  "step": "research",
                  "label": "Research",
                  "family": "planning",
                  "shade": 67,
                  "from": "2026-12-30T00:01:40Z",
                  "to": "2026-12-30T00:01:40Z",
                  "ms": 0
                },
                {
                  "step": "plan",
                  "label": "Plan · visit 1",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-12-30T00:01:40Z",
                  "to": "2026-12-30T00:48:51Z",
                  "ms": 2831000
                },
                {
                  "step": "plan",
                  "label": "Plan · visit 2",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-12-30T20:23:07Z",
                  "to": "2026-12-30T20:28:19Z",
                  "ms": 312000
                },
                {
                  "step": "branch",
                  "label": "Branch",
                  "family": "build",
                  "shade": 0,
                  "from": "2026-12-30T20:28:19Z",
                  "to": "2026-12-30T20:30:40Z",
                  "ms": 141000
                },
                {
                  "step": "implementation",
                  "label": "Implementation",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-12-30T20:30:40Z",
                  "to": "2026-12-30T20:52:05Z",
                  "ms": 1285000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 1",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-12-30T20:52:05Z",
                  "to": "2026-12-30T20:57:49Z",
                  "ms": 344000
                },
                {
                  "step": "remediation",
                  "label": "Resolution",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-12-30T20:57:49Z",
                  "to": "2026-12-30T21:09:21Z",
                  "ms": 692000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 2",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-12-30T21:09:21Z",
                  "to": "2026-12-30T21:12:36Z",
                  "ms": 195000
                },
                {
                  "step": "document",
                  "label": "Document",
                  "family": "landing",
                  "shade": 0,
                  "from": "2026-12-30T21:12:36Z",
                  "to": "2026-12-30T23:40:10Z",
                  "ms": 8854000
                },
                {
                  "step": "landing",
                  "label": "Landing",
                  "family": "landing",
                  "shade": 50,
                  "from": "2026-12-30T23:40:10Z",
                  "to": "2026-12-30T23:41:32Z",
                  "ms": 82000
                },
                {
                  "step": "merge",
                  "label": "Merge",
                  "family": "landing",
                  "shade": 100,
                  "from": "2026-12-30T23:41:32Z",
                  "to": "2026-12-30T23:50:48Z",
                  "ms": 556000
                }
              ],
              "activeMs": 18410000,
              "untimed": 1,
              "rows": 13,
              "asBuilt": {
                "as-planned": 13
              },
              "qa": [
                {
                  "pass": 1,
                  "verdict": "changes-requested",
                  "at": "2026-12-30T20:57:49Z",
                  "findings": {
                    "test": 5,
                    "code": 0
                  },
                  "route": "re-plan-then-remediation"
                },
                {
                  "pass": 2,
                  "verdict": "approved",
                  "at": "2026-12-30T21:12:36Z",
                  "findings": {
                    "test": 0,
                    "code": 0
                  },
                  "route": null
                }
              ],
              "sized": "2026-12-29T23:09:42Z",
              "merged": "2026-12-30T23:50:48Z"
            }
          },
          {
            "issue": 113,
            "run": {
              "visits": [
                {
                  "step": "interview",
                  "label": "Interview · visit 1",
                  "family": "planning",
                  "shade": 33,
                  "from": "2026-12-31T00:13:28Z",
                  "to": "2026-12-31T00:15:36Z",
                  "ms": 128000
                },
                {
                  "step": "interview",
                  "label": "Interview · visit 2",
                  "family": "planning",
                  "shade": 33,
                  "from": "2026-12-31T01:57:55Z",
                  "to": "2026-12-31T02:48:08Z",
                  "ms": 3013000
                },
                {
                  "step": "research",
                  "label": "Research",
                  "family": "planning",
                  "shade": 67,
                  "from": "2026-12-31T02:48:08Z",
                  "to": "2026-12-31T02:48:08Z",
                  "ms": 0
                },
                {
                  "step": "plan",
                  "label": "Plan",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-12-31T02:48:08Z",
                  "to": "2026-12-31T03:50:32Z",
                  "ms": 3744000
                },
                {
                  "step": "branch",
                  "label": "Branch",
                  "family": "build",
                  "shade": 0,
                  "from": "2026-12-31T03:50:32Z",
                  "to": "2026-12-31T03:52:25Z",
                  "ms": 113000
                },
                {
                  "step": "implementation",
                  "label": "Implementation",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-12-31T03:52:25Z",
                  "to": "2026-12-31T04:16:12Z",
                  "ms": 1427000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 1",
                  "family": "checking",
                  "shade": 0,
                  "from": "2026-12-31T04:16:12Z",
                  "to": "2026-12-31T04:19:55Z",
                  "ms": 223000
                },
                {
                  "step": "remediation",
                  "label": "Correction",
                  "family": "checking",
                  "shade": 100,
                  "from": "2026-12-31T04:19:55Z",
                  "to": "2026-12-31T04:23:09Z",
                  "ms": 194000
                },
                {
                  "step": "document",
                  "label": "Document",
                  "family": "landing",
                  "shade": 0,
                  "from": "2026-12-31T04:23:09Z",
                  "to": "2026-12-31T05:33:53Z",
                  "ms": 4244000
                },
                {
                  "step": "landing",
                  "label": "Landing",
                  "family": "landing",
                  "shade": 50,
                  "from": "2026-12-31T05:33:53Z",
                  "to": "2026-12-31T05:34:51Z",
                  "ms": 58000
                },
                {
                  "step": "merge",
                  "label": "Merge",
                  "family": "landing",
                  "shade": 100,
                  "from": "2026-12-31T05:34:51Z",
                  "to": "2026-12-31T05:42:35Z",
                  "ms": 464000
                }
              ],
              "activeMs": 13608000,
              "untimed": 1,
              "rows": 10,
              "asBuilt": {
                "as-planned": 9,
                "amended": 1
              },
              "qa": [
                {
                  "pass": 1,
                  "verdict": "changes-requested",
                  "at": "2026-12-31T04:19:55Z",
                  "findings": {
                    "documentation": 0,
                    "test": 3,
                    "code": 0
                  },
                  "route": "on-the-spot"
                }
              ],
              "sized": "2026-12-31T00:13:28Z",
              "merged": "2026-12-31T05:42:35Z"
            }
          },
          {
            "issue": 114,
            "run": {
              "visits": [
                {
                  "step": "interview",
                  "label": "Interview · visit 1",
                  "family": "planning",
                  "shade": 33,
                  "from": "2026-12-31T06:03:01Z",
                  "to": "2026-12-31T06:25:38Z",
                  "ms": 1357000
                },
                {
                  "step": "interview",
                  "label": "Interview · visit 2",
                  "family": "planning",
                  "shade": 33,
                  "from": "2026-12-31T13:57:47Z",
                  "to": "2026-12-31T14:01:26Z",
                  "ms": 219000
                },
                {
                  "step": "research",
                  "label": "Research",
                  "family": "planning",
                  "shade": 67,
                  "from": "2026-12-31T14:01:26Z",
                  "to": "2026-12-31T14:01:26Z",
                  "ms": 0
                },
                {
                  "step": "plan",
                  "label": "Plan",
                  "family": "planning",
                  "shade": 100,
                  "from": "2026-12-31T14:01:26Z",
                  "to": "2026-12-31T15:04:57Z",
                  "ms": 3811000
                },
                {
                  "step": "branch",
                  "label": "Branch",
                  "family": "build",
                  "shade": 0,
                  "from": "2026-12-31T15:04:57Z",
                  "to": "2026-12-31T15:08:15Z",
                  "ms": 198000
                },
                {
                  "step": "implementation",
                  "label": "Implementation",
                  "family": "build",
                  "shade": 100,
                  "from": "2026-12-31T15:08:15Z",
                  "to": "2026-12-31T15:22:06Z",
                  "ms": 831000
                },
                {
                  "step": "qa",
                  "label": "Quality Review 1",
                  "family": "checking",
                  "shade": 50,
                  "from": "2026-12-31T15:22:06Z",
                  "to": "2026-12-31T15:28:33Z",
                  "ms": 387000
                },
                {
                  "step": "document",
                  "label": "Document · visit 1",
                  "family": "landing",
                  "shade": 50,
                  "from": "2026-12-31T15:28:33Z",
                  "to": "2026-12-31T16:16:19Z",
                  "ms": 2866000
                }
              ],
              "activeMs": 9669000,
              "untimed": 1,
              "rows": 9,
              "asBuilt": {
                "as-planned": 8,
                "amended": 1
              },
              "qa": [
                {
                  "pass": 1,
                  "verdict": "approved",
                  "at": "2026-12-31T15:28:33Z",
                  "findings": {
                    "test": 0,
                    "code": 0
                  },
                  "route": null
                }
              ],
              "sized": "2026-12-31T06:03:01Z",
              "merged": null
            }
          }
        ]
      },
      "gap": {
        "kind": "debt",
        "summary": "The command surface is worth keeping and its code is not. Invocation state is held on `Command` and `Parser` singletons, context menus have plumbing and no command, and GKB2's typed path and `HelpCommand` are dead.",
        "evidence": [
          "`architecture.md:236` — two copies of the command family, each better in different parts",
          "`architecture.md:253` — context menus without a command; GKB2's typed path, `HelpCommand` and `admin` dead"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-what-exists-today-by-symbol"
      },
      "options": [
        {
          "id": "one-definition",
          "name": "One immutable definition projected to slash, typed and context-menu invocations, run through one handler and one context",
          "verdict": "accepted",
          "source": "architecture.md §7.1",
          "link": "architecture.md#71-command-model"
        },
        {
          "id": "two-handlers",
          "name": "Two handlers per command, slash and typed",
          "verdict": "declined",
          "why": "Every plugin command is written twice and the two pipelines drift.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        },
        {
          "id": "typed-as-slash-subset",
          "name": "The typed form as the slash subset",
          "verdict": "declined",
          "why": "MagicBot's mention mode is a real path and keeps greedy strings and named arguments.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        },
        {
          "id": "annotations",
          "name": "Kotlin annotations or a class per command",
          "verdict": "declined",
          "why": "Reflection on consumers' API and binding by name at start-up; the class-per-command shape is today's shared-state defect.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "One system of the library, the one every plugin and consumer writes against.",
        "statements": [
          {
            "text": "Build the command model in full: the tree and its DSL, the validator and slash projection, the alias table, the typed parser and prefix policy, and the context with its three acknowledgement modes.",
            "ref": "architecture.md#71-command-model",
            "excerpt": {
              "ref": "architecture.md#71-command-model",
              "heading": "7.1 Command model",
              "paragraph": "Owns. The definition language and the immutable tree; the platform validator; the alias table; the typed parser and prefix policy; the per-invocation context with its reply surface and acknowledgement state; the dispatcher (path resolution, binding, preconditions, handler, error presentation, automatic deferral); help; the component route registry.",
              "hash": "c19aa7ade80d"
            }
          },
          {
            "text": "Add the dispatcher with automatic deferral, preconditions, `CommandMessages`, help, components and `FakeCommandContext`.",
            "ref": "roadmap.md#phase-3--command-model",
            "excerpt": {
              "ref": "roadmap.md#phase-3--command-model",
              "heading": "Phase 3 — Command model",
              "paragraph": "Scope (architecture §7.1, §14 unit 3): · the tree and its DSL; · the validator and the slash projection; · the alias table; · the typed parser and the prefix policy; · the context, with its three acknowledgement modes: `Automatic`, `Manual` and `Immediate`; · the dispatcher and automatic deferral; · preconditions, `CommandMessages`, help and components; · `FakeCommandContext`. · Depends on: Phase 2. · Version: `1.0.0-SNAPSHOT`. · Done when: · Level 2: · the parser, alias resolution, the validator and help pass as pure functions; · the deferral timer passes on a controllable clock. · Level 4a: …",
              "hash": "f02251bde061"
            }
          }
        ],
        "source": "architecture.md §14 unit 3",
        "link": "architecture.md#14-decomposition"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "#5's first unit, #110, has started; #5 lands with its last unit.",
        "changes": [
          {
            "what": "A class for each command is offered beside the builder. Both styles write one description, and one `build()` returns the tree or every violation. Binding by Kotlin annotations stays declined.",
            "why": "The defect the declined option names, an invocation kept in a shared object's fields, is ruled out by the context, which carries everything of one invocation.",
            "when": "2026-12-28, the design of #5",
            "link": "5-phase-3-command-model/architecture.md#111-the-parent-architecture"
          },
          {
            "what": "The unit also brings the access decision, suggestions while a person types, the commands of a setting and channel reservation. It is carried out as twenty-one units of #5's own.",
            "why": "Each of the old command kinds has a home in the command model or in the issue that owns what it needs, and the bot itself decides who may run a command, since a typed message passes Discord's own permissions by.",
            "when": "2026-12-28, the design of #5",
            "link": "5-phase-3-command-model/architecture.md#112-the-roadmap-and-the-consequences"
          }
        ]
      }
    },
    {
      "id": "storage-sqlite",
      "group": "Foundation",
      "name": "SQLite storage",
      "system": "storage",
      "where": "bottools-data-sqlite",
      "unit": {
        "n": 5,
        "slug": "storage-sqlite",
        "title": "Phase 4 — SQLite storage: migrations, erasure and backups",
        "blockedBy": [
          4
        ],
        "issue": 6,
        "dates": {
          "created": "2026-10-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing stores a bot's data durably. Data lives in XML files read through readers that share one document, and `GuildDataParser` is commented out.",
        "evidence": [
          "`architecture.md:238` — the XML readers, `GuildDataParser` commented out whole",
          "`architecture.md:248` — the shared `doc` and `currentNode` of `BaseXMLReader`"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-what-exists-today-by-symbol"
      },
      "options": [
        {
          "id": "sqlite-handwritten",
          "name": "`SqliteStorage` on sqlite-jdbc with hand-written, forward-only migrations keyed by `user_version`, `VACUUM INTO` backups and atomic erasure",
          "verdict": "accepted",
          "source": "architecture.md §7.3",
          "link": "architecture.md#73-storage"
        },
        {
          "id": "orm-or-migration-tool",
          "name": "Exposed, SQLDelight, jOOQ, Flyway or Liquibase",
          "verdict": "declined",
          "why": "Six tables and a few dozen statements; Exposed 1.3+ raises the Kotlin and coroutines floor on every consumer; Liquibase 5 is FSL-licensed.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "The durable half of one system, storage, behind the ports the core foundation defines.",
        "statements": [
          {
            "text": "Build `SqliteStorage` and its connections, the schema with migrations keyed by `user_version`, atomic erasure, `VACUUM INTO` backups and `BackupJob` with a 14-day retention by default.",
            "ref": "roadmap.md#phase-4--sqlite-storage",
            "excerpt": {
              "ref": "roadmap.md#phase-4--sqlite-storage",
              "heading": "Phase 4 — SQLite storage",
              "paragraph": "Scope (architecture §7.3, the `bottools-data-sqlite` half, §14 unit 4): · `SqliteStorage` and its connections; · the schema, with migrations keyed by `user_version`; · atomic erasure; · `VACUUM INTO` backups; · `BackupJob`, with a 14-day retention by default. · Depends on: Phase 2, alongside Phase 3. · Version: `1.0.0-SNAPSHOT`. · Done when: · Level 3, on temporary files: · the port contract suite; · the migration fixtures; · the drift, concurrency, erasure, backup-and-prune and `sqlite_version()` floor tests. · Level 4c: storage under parallel writers.",
              "hash": "20d664d51571"
            }
          },
          {
            "text": "Prove it on temporary files with the port contract suite, the migration fixtures and the drift, concurrency, erasure and backup tests.",
            "ref": "roadmap.md#phase-4--sqlite-storage",
            "excerpt": {
              "ref": "roadmap.md#phase-4--sqlite-storage",
              "heading": "Phase 4 — SQLite storage",
              "paragraph": "Scope (architecture §7.3, the `bottools-data-sqlite` half, §14 unit 4): · `SqliteStorage` and its connections; · the schema, with migrations keyed by `user_version`; · atomic erasure; · `VACUUM INTO` backups; · `BackupJob`, with a 14-day retention by default. · Depends on: Phase 2, alongside Phase 3. · Version: `1.0.0-SNAPSHOT`. · Done when: · Level 3, on temporary files: · the port contract suite; · the migration fixtures; · the drift, concurrency, erasure, backup-and-prune and `sqlite_version()` floor tests. · Level 4c: storage under parallel writers.",
              "hash": "20d664d51571"
            }
          }
        ],
        "source": "architecture.md §14 unit 4",
        "link": "architecture.md#14-decomposition"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #6; its run has not started. It starts next."
      }
    },
    {
      "id": "bot-runtime",
      "group": "Foundation",
      "name": "Bot runtime",
      "system": "bot-runtime",
      "where": "bottools-core, com.spartanlabs.bottools.runtime",
      "unit": {
        "n": 6,
        "slug": "bot-runtime",
        "title": "Phase 5 — Bot runtime: plugins, events, gateway, jobs, registration and built-in commands",
        "blockedBy": [
          4,
          5
        ],
        "issue": 7,
        "dates": {
          "created": "2026-10-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "The runtime is tied to global state, so no two bots can share it. `Bot` reads `key.txt` and turns on every intent, `Responder` scans the classpath for event classes, and GKB2's `Bot` companion is coupled to Compose state.",
        "evidence": [
          "`architecture.md:237` — the runtime of both codebases, held on singletons"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-what-exists-today-by-symbol"
      },
      "options": [
        {
          "id": "plugin-host-runtime",
          "name": "A plugin host with an event registry and router, gateway resolution and a shard manager, lifecycle, registrar, jobs and messenger over the jda-ktx bridge",
          "verdict": "accepted",
          "source": "architecture.md §7.2",
          "link": "architecture.md#72-bot-runtime"
        },
        {
          "id": "sharedflow-events",
          "name": "A `SharedFlow` per event type",
          "verdict": "declined",
          "why": "A slow collector suspends the emitter, drop policies lose events, and a throwing collector stops listening silently.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        },
        {
          "id": "serviceloader-plugins",
          "name": "`ServiceLoader` plugin discovery",
          "verdict": "declined",
          "why": "The umbrella puts every plugin on the classpath, so discovery would widen intents by adding a dependency; fat jars need merged service files.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        },
        {
          "id": "job-libraries",
          "name": "Quartz, krontab or cron-utils for jobs",
          "verdict": "declined",
          "why": "Thread-based with its own JDBC schema and misfire replay; the others only compute times.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "One system of the library: what runs a bot, which every plugin installs into.",
        "statements": [
          {
            "text": "Build the plugin host, the event registry and router, gateway resolution and the shard manager, the lifecycle, the registrar, jobs and the channel messenger, over the jda-ktx bridge.",
            "ref": "architecture.md#72-bot-runtime",
            "excerpt": {
              "ref": "architecture.md#72-bot-runtime",
              "heading": "7.2 Bot runtime",
              "paragraph": "Owns. `BotConfig` and `Secret`; the plugin host; the frozen event registry and the single router; gateway resolution (intents, cache flags, member policy, chunking) and the `DefaultShardManagerBuilder`; the lifecycle and its order; the registrar; jobs; the channel messenger; the built-in `help` and `privacy` commands; the jda-ktx bridge.",
              "hash": "cbfd22947a86"
            }
          },
          {
            "text": "Add the built-in `help` and `privacy` commands and the fake `Gateway`; done when one definition answers a slash, a typed and a context-menu invocation through one handler.",
            "ref": "roadmap.md#phase-5--bot-runtime",
            "excerpt": {
              "ref": "roadmap.md#phase-5--bot-runtime",
              "heading": "Phase 5 — Bot runtime",
              "paragraph": "Scope (architecture §7.2, §14 unit 5): · the plugin host; · the event registry and router; · gateway resolution and the shard manager; · the lifecycle; · the registrar; · jobs and the channel messenger; · the jda-ktx bridge; · the built-in `help` and `privacy` commands; · the fake `Gateway`. · Depends on: Phases 2 and 3. · Version: `1.0.0-SNAPSHOT`. · Done when: · against the fake `Gateway`, the runtime starts, answers a command, ticks a job and stops within its timeouts (Level 4b); · one definition answers a slash, a typed and a context-menu invocation through one handler (acceptance …",
              "hash": "fbf73684f8d5"
            }
          }
        ],
        "source": "architecture.md §14 unit 5",
        "link": "architecture.md#14-decomposition"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #7; its run has not started. It starts once #5 has landed.",
        "changes": [
          {
            "what": "The runtime also routes requests for suggestions and clicks, implements the command model's two ports, for what is sent outside an event and for who owns the bot, and takes the application's own `PluginId`. A game's registration brings no command.",
            "why": "The command model is built first and never connects, so what needs the gateway is left to the runtime.",
            "when": "2026-12-28, the design of #5",
            "link": "5-phase-3-command-model/architecture.md#83-the-seam-to-the-bot-runtime"
          }
        ]
      }
    },
    {
      "id": "http-call-surface",
      "group": "Outbound HTTP",
      "name": "HTTP call surface",
      "system": "outbound-http",
      "where": "bottools-http, its public half",
      "unit": {
        "n": 7,
        "slug": "http-call-surface",
        "title": "Phase 6a — HTTP call surface: the bottools-http API, endpoint vocabulary, failures and test fake",
        "blockedBy": [
          4
        ],
        "issue": 8,
        "dates": {
          "created": "2026-10-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "No HTTP surface owned by the library exists. Online access today is `Connector`, `OnlineAction` and the services family, with page cutting and cookie capture, and GKB2 delegates its `Connector` to WebTools.",
        "evidence": [
          "`architecture.md:239` — the online and services family of both codebases"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-what-exists-today-by-symbol"
      },
      "options": [
        {
          "id": "own-call-surface",
          "name": "`bottools-http`'s public half — `ApiClient`, endpoint descriptors, lanes, typed failures, the `Trusted` and `Untrusted` choice and `FakeApiClient` — buildable with no WebTools checkout",
          "verdict": "accepted",
          "source": "architecture.md §7.4",
          "link": "architecture.md#74-outbound-http-bottools-http"
        },
        {
          "id": "surface-in-core",
          "name": "The call surface in `bottools-core`",
          "verdict": "declined",
          "why": "Every bot would carry WebTools and the stack on its runtime classpath, including one that makes no HTTP call; the runtime must not own HTTP.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        },
        {
          "id": "surface-in-stats",
          "name": "The call surface in `bottools-stats`",
          "verdict": "declined",
          "why": "The plugins would depend on the stats module for HTTP, and the provider framework's changes would couple to every plugin release.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        },
        {
          "id": "expose-webtools-types",
          "name": "WebTools' types exposed to providers and plugins",
          "verdict": "declined",
          "why": "WebTools' tiers and majors would become the library's, and every consumer would pin two coordinates.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "The public half of one system, outbound HTTP, so the stats framework and the plugins can be written against it before WebTools' stack exists.",
        "statements": [
          {
            "text": "Build `ApiClient` and `ApiClientFactory`, `ApiClientSpec` and `HttpConfig`, `Endpoint<T>`, `Lane` and `UrlTrust`, the `RateSignals` reader, `HttpFailure` and the request and response views.",
            "ref": "roadmap.md#phase-6a--http-call-surface",
            "excerpt": {
              "ref": "roadmap.md#phase-6a--http-call-surface",
              "heading": "Phase 6a — HTTP call surface",
              "paragraph": "Scope (architecture §5.2, §7.4, §12, §14 unit 6a). The public half of `bottools-http`: · `ApiClient` and `ApiClientFactory`; · `ApiClientSpec` and `HttpConfig`; · `Endpoint<T>`, `Lane` and `UrlTrust`; · `RateSignalsReader` and `RateSignals`; · `HttpFailure`; · the request and response views; · `FakeApiClient`, in the module's test-fixtures source set. That source set is unpublished and is consumed by the sibling modules' tests inside the build; · the module's Dokka and ABI dump, and the check that the dump names no WebTools package. · Depends on: Phase 2. It needs no WebTools checkout. · …",
              "hash": "3e0a59c6cc63"
            }
          },
          {
            "text": "Add `FakeApiClient` in the module's unpublished test-fixtures source set, and the check that the ABI dump names no WebTools package.",
            "ref": "roadmap.md#phase-6a--http-call-surface",
            "excerpt": {
              "ref": "roadmap.md#phase-6a--http-call-surface",
              "heading": "Phase 6a — HTTP call surface",
              "paragraph": "Scope (architecture §5.2, §7.4, §12, §14 unit 6a). The public half of `bottools-http`: · `ApiClient` and `ApiClientFactory`; · `ApiClientSpec` and `HttpConfig`; · `Endpoint<T>`, `Lane` and `UrlTrust`; · `RateSignalsReader` and `RateSignals`; · `HttpFailure`; · the request and response views; · `FakeApiClient`, in the module's test-fixtures source set. That source set is unpublished and is consumed by the sibling modules' tests inside the build; · the module's Dokka and ABI dump, and the check that the dump names no WebTools package. · Depends on: Phase 2. It needs no WebTools checkout. · …",
              "hash": "3e0a59c6cc63"
            }
          }
        ],
        "source": "architecture.md §14 unit 6a",
        "link": "architecture.md#14-decomposition"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #8; its run has not started. No other unit blocks it.",
        "changes": [
          {
            "what": "#8 is carried out as two units: `http-call-surface`, as it stands, and `online-command`, which brings `OnlineCommand<T>`, the base of a command that fetches and shows, in a package of its own. The second waits for the first and for #5's unit `fake-context`; the first waits for nothing of #5.",
            "why": "The base has to know an `HttpFailure`, which core cannot name, and without it each online command words its source's failures itself.",
            "when": "2026-12-28, the design of #5",
            "link": "5-phase-3-command-model/architecture.md#95-what-changes-outside-this-work"
          }
        ]
      }
    },
    {
      "id": "webtools-adapter",
      "group": "Outbound HTTP",
      "name": "WebTools adapter",
      "system": "kotlinbottools",
      "where": "bottools-http, its internal half · the build that consumes WebTools · CI lanes",
      "unit": {
        "n": 8,
        "slug": "webtools-adapter",
        "title": "Phase 6b — WebTools adapter: the internal adapter, strict pins and alignment checks",
        "blockedBy": [
          8
        ],
        "issue": 9,
        "dates": {
          "created": "2026-10-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing puts WebTools' stack behind the call surface, and no build consumes WebTools. WebTools' published artifacts are Java 23 bytecode and it publishes no snapshots, so the library builds against a sibling checkout until WebTools releases its stack.",
        "evidence": [
          "`architecture.md:279` — Java 23 bytecode, no CI, changelog or tags",
          "`architecture.md:281` — WebTools publishes no snapshots"
        ],
        "source": "architecture.md §2.2",
        "link": "architecture.md#22-verified-outside-world-facts-the-design-rests-on"
      },
      "options": [
        {
          "id": "internal-adapter-composite",
          "name": "An internal adapter onto WebTools' facade, transport, cache and budget, built through the nested composite with an exact `strictly` pin",
          "verdict": "accepted",
          "source": "architecture.md §5.2, §7.4",
          "link": "architecture.md#74-outbound-http-bottools-http"
        },
        {
          "id": "own-http-stack",
          "name": "Owning the HTTP stack in the library",
          "verdict": "declined",
          "why": "HTTP is WebTools' domain, and a bot also using `webtools-scraping` would carry two transports and two budgets on one classpath.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        },
        {
          "id": "webtools-snapshot",
          "name": "A WebTools `-SNAPSHOT` from Central as the development route",
          "verdict": "declined",
          "why": "WebTools publishes none, and Central cleans snapshots up after about 90 days.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        },
        {
          "id": "version-ranges",
          "name": "Version ranges or a shorthand floor for the WebTools pin",
          "verdict": "declined",
          "why": "Unreproducible POMs; Gradle may raise a floor through conflict resolution.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "The internal half of outbound HTTP and the build and CI that consume WebTools, provisional where WebTools#55's open questions reach it.",
        "statements": [
          {
            "text": "Build the internal adapter onto WebTools' facade, transport, cache and budget, with the bridge from the library's clock and the mapping of WebTools' failures to `HttpFailure`.",
            "ref": "roadmap.md#phase-6b--webtools-adapter",
            "excerpt": {
              "ref": "roadmap.md#phase-6b--webtools-adapter",
              "heading": "Phase 6b — WebTools adapter",
              "paragraph": "Scope (architecture §5.2, §5.4, §7.4, §9, §10.7, §14 unit 6b): · The adapter, which is internal. It puts WebTools' facade, transport, cache and budget behind the call surface, with: · the bridge from the library's clock; · the mapping of WebTools' failures to `HttpFailure`. · The build that consumes WebTools: · the nested composite include, with its `-D` switches; · `webtools.ref`; · the exact `strictly` pin, and its assertion in `verifyReleasableMetadata`; · the `build-logic` constraints, and `verifyClasspathAlignment`. · CI: the composite lane, the published lane and the drift build. · …",
              "hash": "c046eeea3242"
            }
          },
          {
            "text": "Consume WebTools through the nested composite include with its `-D` switches, `webtools.ref` and an exact `strictly` pin, with `verifyClasspathAlignment`, the composite and published CI lanes and the drift build.",
            "ref": "roadmap.md#phase-6b--webtools-adapter",
            "excerpt": {
              "ref": "roadmap.md#phase-6b--webtools-adapter",
              "heading": "Phase 6b — WebTools adapter",
              "paragraph": "Scope (architecture §5.2, §5.4, §7.4, §9, §10.7, §14 unit 6b): · The adapter, which is internal. It puts WebTools' facade, transport, cache and budget behind the call surface, with: · the bridge from the library's clock; · the mapping of WebTools' failures to `HttpFailure`. · The build that consumes WebTools: · the nested composite include, with its `-D` switches; · `webtools.ref`; · the exact `strictly` pin, and its assertion in `verifyReleasableMetadata`; · the `build-logic` constraints, and `verifyClasspathAlignment`. · CI: the composite lane, the published lane and the drift build. · …",
              "hash": "c046eeea3242"
            }
          },
          {
            "text": "Starts once the call surface has landed and WebTools' code from WebTools#55 is in a sibling checkout.",
            "ref": "architecture.md#14-decomposition",
            "excerpt": {
              "ref": "architecture.md#14-decomposition",
              "heading": "14. Decomposition",
              "paragraph": "Each unit is one system or one coherent cluster that can be planned and implemented on its own. The roadmap turns this list into phases, sub-issues and target versions; the landing order below is a dependency order, not a schedule.",
              "hash": "aeeab3c65e53"
            }
          }
        ],
        "source": "architecture.md §14 unit 6b",
        "link": "architecture.md#14-decomposition"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #9; its run has not started. It starts once #8 has landed.",
        "changes": [
          {
            "what": "The adapter is built on the released WebTools: `webtools-http` `1.0.0a` and `webtools-feeds` `1.0.0` from Maven Central, under exact `strictly` pins. There is no nested composite, no `-D` switch, no `webtools.ref`, no CI lane and no drift build, and its start waits for no sibling checkout.",
            "why": "WebTools has released what the library needs, so what was to serve an unreleased WebTools has no purpose left.",
            "when": "2026-12-26, the roadmap of #94",
            "link": "../94-bottools-and-magicbot/architecture.md#104-what-changes-in-the-issues-that-exist"
          }
        ]
      }
    },
    {
      "id": "library-additions",
      "group": "MagicBot's needs",
      "name": "What MagicBot's design still needs",
      "system": "kotlinbottools",
      "where": "the library's phases still open · the documents of #1 and #94",
      "unit": {
        "n": 9,
        "slug": "library-additions",
        "title": "What MagicBot's design still needs from the library",
        "issue": 96,
        "blockedBy": [
          5,
          6,
          7,
          8,
          9
        ],
        "dates": {
          "created": "2026-12-26",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "MagicBot is designed once the library's core stands, and what it then finds missing in the library has no place in this plan.",
        "evidence": [
          "`docs/plans/94-bottools-and-magicbot/architecture.md:573` — `library-additions` answers the needs MagicBot's design states (at `14b0a0e`)"
        ],
        "source": "the roadmap of #94, §10.6",
        "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
      },
      "options": [
        {
          "id": "library-additions-own-issue",
          "name": "A tracking issue of its own, designed after MagicBot's design, whose sub-issues are what the library adds",
          "verdict": "accepted",
          "source": "the roadmap of #94, §10.6",
          "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
        },
        {
          "id": "filed-by-magicbots-design",
          "name": "The library's issues filed by MagicBot's design itself",
          "verdict": "declined",
          "why": "That design lands in MagicBot's repository, and a landing spans one repository; the library's seams and tiers are the library's to design.",
          "source": "the roadmap of #94, §9",
          "link": "../94-bottools-and-magicbot/architecture.md#9-alternatives-considered"
        },
        {
          "id": "loose-sub-issues",
          "name": "The additions as loose sub-issues of #1",
          "verdict": "declined",
          "why": "`ready-for-1-0-0` would wait for issues nobody can name today, and nothing in the order would say when MagicBot's needs are all answered.",
          "source": "the roadmap of #94, §9",
          "link": "../94-bottools-and-magicbot/architecture.md#9-alternatives-considered"
        },
        {
          "id": "plan-anew",
          "name": "#1 planned anew as a whole",
          "verdict": "declined",
          "why": "Its design would stop being in force while it is redone, and the phases no need touches would wait for it.",
          "source": "the roadmap of #94, §9",
          "link": "../94-bottools-and-magicbot/architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "The first consumer shows what is missing before the phases a need could still change are built.",
        "statements": [
          {
            "text": "Answer each need MagicBot's design states: an open issue takes it, a new sub-issue takes it, or it is declined with the reason.",
            "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
            "excerpt": {
              "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
              "heading": "10.6 What is new",
              "paragraph": "Each row is work with no issue. This document files none.",
              "hash": "0330c32e58e1"
            }
          },
          {
            "text": "Go over the plans of #1 and of #94 again, and close with the last sub-issue.",
            "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
            "excerpt": {
              "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
              "heading": "10.6 What is new",
              "paragraph": "Each row is work with no issue. This document files none.",
              "hash": "0330c32e58e1"
            }
          }
        ],
        "source": "the roadmap of #94, §10.6",
        "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #96, a tracking issue; its run has not started. It starts once #5, #6, #7, #8 and #9 have landed, and comes after MagicBot's design."
      }
    },
    {
      "id": "stats-provider-framework",
      "group": "Stats and plugins",
      "name": "Stats provider framework",
      "system": "stats-framework",
      "where": "bottools-stats",
      "unit": {
        "n": 10,
        "slug": "stats-provider-framework",
        "title": "Phase 7 — Stats provider framework: provider SPI, account links, match tracker and game news",
        "blockedBy": [
          7,
          8,
          9
        ],
        "issue": 10,
        "dates": {
          "created": "2026-10-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Game statistics exist only as scrape-based test code. Dota 2 lives in test scope with `showStats` a stub, and GKB2's Path of Exile code takes screenshots of poe.ninja.",
        "evidence": [
          "`architecture.md:241` — Dota 2 in test scope, scrape-based, with `showStats` a stub"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-what-exists-today-by-symbol"
      },
      "options": [
        {
          "id": "capability-spi",
          "name": "A capability-based provider SPI, `AccountRef`, the link service, `MatchTracker` with `PollingPolicy` and `GameNewsSource`, every call through an `ApiClient`",
          "verdict": "accepted",
          "source": "architecture.md §7.5",
          "link": "architecture.md#75-stats-framework"
        },
        {
          "id": "sealed-accountref",
          "name": "A sealed `AccountRef`",
          "verdict": "declined",
          "why": "The library would have to know every game's identity scheme, and MagicBot's later games live outside it.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        },
        {
          "id": "tracking-table",
          "name": "A dedicated `tracking_subscription` table plus ad-hoc feed storage",
          "verdict": "declined",
          "why": "Match feeds, game news and RSS feeds share one shape, served by one `SubscriptionStore` with a kind namespace and erased in one place.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "One system of the library: what every game provider, MagicBot's first among them, is written against.",
        "statements": [
          {
            "text": "Build the provider SPI and its capabilities, `AccountRef`, the link service, `GameRegistration` and `GameCommands`, `MatchTracker` with its `PollingPolicy`, `GameNewsSource` with `SteamNewsSource`, and `NewsJob`.",
            "ref": "roadmap.md#phase-7--stats-provider-framework",
            "excerpt": {
              "ref": "roadmap.md#phase-7--stats-provider-framework",
              "heading": "Phase 7 — Stats provider framework",
              "paragraph": "Scope (architecture §7.5, §14 unit 7): · the provider SPI and its capabilities; · `AccountRef`; · the link service; · `GameRegistration` and `GameCommands`; · `MatchTracker`, with its `PollingPolicy`; · `GameNewsSource`, with `SteamNewsSource`; · `NewsJob`.",
              "hash": "7018dce1c695"
            }
          },
          {
            "text": "Every call goes through an `ApiClient`, tested on `FakeApiClient` until the adapter exists.",
            "ref": "architecture.md#75-stats-framework",
            "excerpt": {
              "ref": "architecture.md#75-stats-framework",
              "heading": "7.5 Stats framework",
              "paragraph": "Consumes. `ApiClient` from `bottools-http` (§7.4); no WebTools type. Per provider the framework or the provider supplies the `ApiClientSpec` (budget windows from the published limits, lanes' shares), the `Endpoint<T>` descriptors, the `UrlTrust` (always `Trusted` for a game API), the `RateSignalsReader`, and the decode functions over the provider's own `internal` wire types.",
              "hash": "7b8ece20e315"
            }
          }
        ],
        "source": "architecture.md §14 unit 7",
        "link": "architecture.md#14-decomposition"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #10; its run has not started. It starts once #7, #8 and #9 have landed.",
        "changes": [
          {
            "what": "The plan of #10 says whether `1.0.0` holds `LadderCapability` and the `UserOAuth` scheme, and a news item carries its tags, its title and its full text.",
            "why": "No game of the roadmap of #94 uses either of the two, and both are Experimental.",
            "when": "2026-12-26, the roadmap of #94",
            "link": "../94-bottools-and-magicbot/architecture.md#104-what-changes-in-the-issues-that-exist"
          },
          {
            "what": "The framework publishes each standard subcommand as a ready-made part, and `GameStatsCommand`, an open group built from them, in place of `GameCommands`. The application declares its game's top-level command on either, and the installation of a game brings jobs and settings alone.",
            "why": "A game's command inherits the standard subcommands, and the application adds its own beside them.",
            "when": "2026-12-28, the design of #5",
            "link": "5-phase-3-command-model/architecture.md#95-what-changes-outside-this-work"
          }
        ]
      }
    },
    {
      "id": "plugin-reaction-roles",
      "group": "Stats and plugins",
      "name": "Reaction-roles plugin",
      "system": "plugins",
      "where": "bottools-plugins, reactionroles",
      "unit": {
        "n": 11,
        "slug": "plugin-reaction-roles",
        "title": "Phase 8 — Reaction-roles plugin, with the default role and welcome message on join",
        "blockedBy": [
          7
        ],
        "issue": 11,
        "dates": {
          "created": "2026-10-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Reaction roles exist in both codebases and in neither as a plugin. GKB2's welcome-message record is broken, and KotlinBottools keeps its records in `ReactionRoles.xml`.",
        "evidence": [
          "`architecture.md:240` — reaction roles in both codebases, GKB2's welcome-message record broken"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-what-exists-today-by-symbol"
      },
      "options": [
        {
          "id": "reaction-roles-plugin",
          "name": "A reaction-roles plugin, with the default role and welcome message as an optional feature that needs `GUILD_MEMBERS`",
          "verdict": "accepted",
          "source": "architecture.md §7.6",
          "link": "architecture.md#76-plugins"
        },
        {
          "id": "full-jda-wrapper",
          "name": "A full wrapper over JDA",
          "verdict": "declined",
          "why": "A second API to maintain for every JDA feature; the lighter line is JDA-visible in three documented places.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "One plugin over the runtime's contracts, carrying over the behaviour of both codebases and none of their code.",
        "statements": [
          {
            "text": "Build the reaction-roles plugin, with its join features — the default role and the welcome message — as an optional feature that needs `GUILD_MEMBERS`.",
            "ref": "roadmap.md#phase-8--reaction-roles-plugin",
            "excerpt": {
              "ref": "roadmap.md#phase-8--reaction-roles-plugin",
              "heading": "Phase 8 — Reaction-roles plugin",
              "paragraph": "Scope (architecture §7.6, §14 unit 8): · the plugin; · its join features (the default role and the welcome message), as an optional feature that needs `GUILD_MEMBERS`. · Depends on: Phase 5. · Version: `1.0.0-SNAPSHOT`. · Done when (Levels 2 and 4b): · roles are granted and revoked on recorded welcome messages only; · nothing acts on join until both settings are configured; · a role the bot cannot assign is reported, never thrown.",
              "hash": "efae378f1ab2"
            }
          },
          {
            "text": "Grant and revoke roles on recorded welcome messages only, act on join only once both settings are configured, and report a role the bot cannot assign, never throw.",
            "ref": "roadmap.md#phase-8--reaction-roles-plugin",
            "excerpt": {
              "ref": "roadmap.md#phase-8--reaction-roles-plugin",
              "heading": "Phase 8 — Reaction-roles plugin",
              "paragraph": "Scope (architecture §7.6, §14 unit 8): · the plugin; · its join features (the default role and the welcome message), as an optional feature that needs `GUILD_MEMBERS`. · Depends on: Phase 5. · Version: `1.0.0-SNAPSHOT`. · Done when (Levels 2 and 4b): · roles are granted and revoked on recorded welcome messages only; · nothing acts on join until both settings are configured; · a role the bot cannot assign is reported, never thrown.",
              "hash": "efae378f1ab2"
            }
          }
        ],
        "source": "architecture.md §14 unit 8",
        "link": "architecture.md#14-decomposition"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #11; its run has not started. It starts once #7 has landed."
      }
    },
    {
      "id": "plugin-math",
      "group": "Stats and plugins",
      "name": "Math plugin",
      "system": "plugins",
      "where": "bottools-plugins, math",
      "unit": {
        "n": 12,
        "slug": "plugin-math",
        "title": "Phase 9 — Math plugin",
        "blockedBy": [
          7
        ],
        "issue": 12,
        "dates": {
          "created": "2026-10-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Math exists only as GKB2's `MathCommand`, on the old command family.",
        "evidence": [
          "`architecture.md:240` — GKB2's `plugins/math/MathCommand`"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-what-exists-today-by-symbol"
      },
      "options": [
        {
          "id": "math-plugin",
          "name": "`ExpressionEvaluator`, a precedence-correct parser with bounded evaluation, and the `math` command as a plugin",
          "verdict": "accepted",
          "source": "architecture.md §7.6",
          "link": "architecture.md#76-plugins"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "One small plugin over the runtime's contracts.",
        "statements": [
          {
            "text": "Build `ExpressionEvaluator` and the `math` command.",
            "ref": "roadmap.md#phase-9--math-plugin",
            "excerpt": {
              "ref": "roadmap.md#phase-9--math-plugin",
              "heading": "Phase 9 — Math plugin",
              "paragraph": "Scope (architecture §7.6, §14 unit 9): `ExpressionEvaluator` and the `math` command. · Depends on: Phase 5. · Version: `1.0.0-SNAPSHOT`. · Done when: · these pass as tables (Level 4a): · precedence; · right-associative `^`; · radians, with degree variants; · the depth and length caps; · a parse error names its position.",
              "hash": "db31d045d926"
            }
          },
          {
            "text": "Precedence, right-associative `^`, radians with degree variants and the depth and length caps pass as tables, and a parse error names its position.",
            "ref": "roadmap.md#phase-9--math-plugin",
            "excerpt": {
              "ref": "roadmap.md#phase-9--math-plugin",
              "heading": "Phase 9 — Math plugin",
              "paragraph": "Scope (architecture §7.6, §14 unit 9): `ExpressionEvaluator` and the `math` command. · Depends on: Phase 5. · Version: `1.0.0-SNAPSHOT`. · Done when: · these pass as tables (Level 4a): · precedence; · right-associative `^`; · radians, with degree variants; · the depth and length caps; · a parse error names its position.",
              "hash": "db31d045d926"
            }
          }
        ],
        "source": "architecture.md §14 unit 9",
        "link": "architecture.md#14-decomposition"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #12; its run has not started. It starts once #7 has landed."
      }
    },
    {
      "id": "plugin-admin",
      "group": "Stats and plugins",
      "name": "Admin plugin",
      "system": "plugins",
      "where": "bottools-plugins, admin",
      "unit": {
        "n": 13,
        "slug": "plugin-admin",
        "title": "Phase 10 — Admin plugin: typed get and set over guild settings",
        "blockedBy": [
          7
        ],
        "issue": 13,
        "dates": {
          "created": "2026-10-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "A guild's administrators cannot read or change its settings. GKB2's `admin` command is dead.",
        "evidence": [
          "`architecture.md:253` — GKB2's `admin` is dead"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-what-exists-today-by-symbol"
      },
      "options": [
        {
          "id": "admin-plugin",
          "name": "Typed get and set over the settings registry the plugins contribute, and plugins enabled or disabled per guild, for administrators only",
          "verdict": "accepted",
          "source": "architecture.md §7.6",
          "link": "architecture.md#76-plugins"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "One plugin over the runtime's contracts and the settings port.",
        "statements": [
          {
            "text": "Build typed get and set over the settings registry the plugins contribute, and enabling and disabling plugins per guild, for administrators only.",
            "ref": "roadmap.md#phase-10--admin-plugin",
            "excerpt": {
              "ref": "roadmap.md#phase-10--admin-plugin",
              "heading": "Phase 10 — Admin plugin",
              "paragraph": "Scope (architecture §7.6, §14 unit 10): · typed get and set over the settings registry the plugins contribute; · enabling and disabling plugins per guild; · available to administrators only. · Depends on: Phase 5. · Version: `1.0.0-SNAPSHOT`. · Done when (Levels 2 and 4b): · every registered setting reads and writes through its codec; · a non-administrator is denied.",
              "hash": "9e2de22e7af7"
            }
          },
          {
            "text": "Every registered setting reads and writes through its codec, and a non-administrator is denied.",
            "ref": "roadmap.md#phase-10--admin-plugin",
            "excerpt": {
              "ref": "roadmap.md#phase-10--admin-plugin",
              "heading": "Phase 10 — Admin plugin",
              "paragraph": "Scope (architecture §7.6, §14 unit 10): · typed get and set over the settings registry the plugins contribute; · enabling and disabling plugins per guild; · available to administrators only. · Depends on: Phase 5. · Version: `1.0.0-SNAPSHOT`. · Done when (Levels 2 and 4b): · every registered setting reads and writes through its codec; · a non-administrator is denied.",
              "hash": "9e2de22e7af7"
            }
          }
        ],
        "source": "architecture.md §14 unit 10",
        "link": "architecture.md#14-decomposition"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #13; its run has not started. It starts once #7 has landed."
      }
    },
    {
      "id": "plugin-weather",
      "group": "Stats and plugins",
      "name": "Weather plugin",
      "system": "plugins",
      "where": "bottools-plugins, weather",
      "unit": {
        "n": 14,
        "slug": "plugin-weather",
        "title": "Phase 11 — Weather plugin: conditions and forecast from Open-Meteo",
        "blockedBy": [
          7,
          8,
          9
        ],
        "issue": 14,
        "dates": {
          "created": "2026-10-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Weather exists only as GKB2's `WeatherCommand`, with a zip-code lookup alone.",
        "evidence": [
          "`architecture.md:240` — GKB2's `plugins/weather/WeatherCommand` with a zip-code lookup only"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-what-exists-today-by-symbol"
      },
      "options": [
        {
          "id": "weather-plugin",
          "name": "`Geocoder` and `WeatherProvider` ports with Open-Meteo and Zippopotam over `Trusted` `ApiClient`s, the `weather` command and its aliases",
          "verdict": "accepted",
          "source": "architecture.md §7.6",
          "link": "architecture.md#76-plugins"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "One plugin over the runtime's contracts and the call surface.",
        "statements": [
          {
            "text": "Build the `Geocoder` and `WeatherProvider` ports, the Open-Meteo and Zippopotam implementations over `Trusted` `ApiClient`s, and the `weather` command and its aliases, with attribution in every reply.",
            "ref": "roadmap.md#phase-11--weather-plugin",
            "excerpt": {
              "ref": "roadmap.md#phase-11--weather-plugin",
              "heading": "Phase 11 — Weather plugin",
              "paragraph": "Scope (architecture §7.6, §14 unit 11): · the `Geocoder` and `WeatherProvider` ports; · the Open-Meteo and Zippopotam implementations, each over a `Trusted` `ApiClient`; · the `weather` command and its aliases; · attribution in every reply. · Depends on: Phases 5 and 6a. Its Level 3 tests wait for Phase 6b. · Version: `1.0.0-SNAPSHOT`. · Done when: · both sources pass against `mockwebserver3` (Level 3); · an ambiguous name or a bare postal code asks the user to choose; · an unknown weather code is kept, not dropped.",
              "hash": "2be3c8b1401f"
            }
          },
          {
            "text": "An ambiguous name or a bare postal code asks the user to choose, and an unknown weather code is kept, not dropped.",
            "ref": "roadmap.md#phase-11--weather-plugin",
            "excerpt": {
              "ref": "roadmap.md#phase-11--weather-plugin",
              "heading": "Phase 11 — Weather plugin",
              "paragraph": "Scope (architecture §7.6, §14 unit 11): · the `Geocoder` and `WeatherProvider` ports; · the Open-Meteo and Zippopotam implementations, each over a `Trusted` `ApiClient`; · the `weather` command and its aliases; · attribution in every reply. · Depends on: Phases 5 and 6a. Its Level 3 tests wait for Phase 6b. · Version: `1.0.0-SNAPSHOT`. · Done when: · both sources pass against `mockwebserver3` (Level 3); · an ambiguous name or a bare postal code asks the user to choose; · an unknown weather code is kept, not dropped.",
              "hash": "2be3c8b1401f"
            }
          }
        ],
        "source": "architecture.md §14 unit 11",
        "link": "architecture.md#14-decomposition"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #14; its run has not started. It starts once #7, #8 and #9 have landed."
      }
    },
    {
      "id": "plugin-feeds",
      "group": "Stats and plugins",
      "name": "Feeds plugin",
      "system": "plugins",
      "where": "bottools-plugins, feeds",
      "unit": {
        "n": 15,
        "slug": "plugin-feeds",
        "title": "Phase 12 — Feeds plugin: RSS and Atom subscriptions with content safeguards",
        "blockedBy": [
          7,
          8,
          9
        ],
        "issue": 15,
        "dates": {
          "created": "2026-10-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Feeds exist only as `RssService` on the old services family, built on Rome 1.18.0.",
        "evidence": [
          "`architecture.md:239` — `RssService` on the services family"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-what-exists-today-by-symbol"
      },
      "options": [
        {
          "id": "feeds-plugin",
          "name": "`FeedParser` with Rome, `FeedUrlPolicy`, the subscription commands and `FeedPollJob` over an `Untrusted` `ApiClient`, with the content safeguards",
          "verdict": "accepted",
          "source": "architecture.md §7.6, §8.4",
          "link": "architecture.md#76-plugins"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "One plugin over the runtime's contracts and the call surface; where `FeedParser` lives is provisional on WebTools#55.",
        "statements": [
          {
            "text": "Build `FeedParser` with Rome behind it, `FeedUrlPolicy`, the subscription commands and `FeedPollJob` over an `Untrusted` `ApiClient`.",
            "ref": "roadmap.md#phase-12--feeds-plugin",
            "excerpt": {
              "ref": "roadmap.md#phase-12--feeds-plugin",
              "heading": "Phase 12 — Feeds plugin",
              "paragraph": "Scope (architecture §7.6, §8.4, §14 unit 12): · `FeedParser`, with Rome behind it. Where it lives is *provisional* (#55). · `FeedUrlPolicy`. · The subscription commands. · `FeedPollJob`, over an `Untrusted` `ApiClient`. · The content safeguards: · only administrators subscribe; · every post names its source host and carries no media; · any administrator can remove a subscription; · the report route covers feed content. · Depends on: Phases 5 and 6a. Its Level 3 tests wait for Phase 6b. · Version: `1.0.0-SNAPSHOT`. · Done when: · these pass against `mockwebserver3` (Level 3): · the `Untrusted` …",
              "hash": "62acbea08c86"
            }
          },
          {
            "text": "Only administrators subscribe, every post names its source host and carries no media, any administrator can remove a subscription, and the report route covers feed content.",
            "ref": "roadmap.md#phase-12--feeds-plugin",
            "excerpt": {
              "ref": "roadmap.md#phase-12--feeds-plugin",
              "heading": "Phase 12 — Feeds plugin",
              "paragraph": "Scope (architecture §7.6, §8.4, §14 unit 12): · `FeedParser`, with Rome behind it. Where it lives is *provisional* (#55). · `FeedUrlPolicy`. · The subscription commands. · `FeedPollJob`, over an `Untrusted` `ApiClient`. · The content safeguards: · only administrators subscribe; · every post names its source host and carries no media; · any administrator can remove a subscription; · the report route covers feed content. · Depends on: Phases 5 and 6a. Its Level 3 tests wait for Phase 6b. · Version: `1.0.0-SNAPSHOT`. · Done when: · these pass against `mockwebserver3` (Level 3): · the `Untrusted` …",
              "hash": "62acbea08c86"
            }
          }
        ],
        "source": "architecture.md §14 unit 12",
        "link": "architecture.md#14-decomposition"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #15; its run has not started. It starts once #7, #8 and #9 have landed.",
        "changes": [
          {
            "what": "`FeedParser` and its default, an adapter over `webtools-feeds`, are in `bottools-http`, and Rome is not used by the library.",
            "why": "WebTools parses RSS and Atom in a module it has released.",
            "when": "2026-12-26, the roadmap of #94",
            "link": "../94-bottools-and-magicbot/architecture.md#104-what-changes-in-the-issues-that-exist"
          }
        ]
      }
    },
    {
      "id": "ready-for-1-0-0",
      "group": "Release",
      "name": "Ready for 1.0.0",
      "system": "kotlinbottools",
      "where": "the tiers · `legacy/` · the README and the project site",
      "unit": {
        "n": 16,
        "slug": "ready-for-1-0-0",
        "title": "Ready for 1.0.0: the tiers settled and `legacy/` removed",
        "issue": 97,
        "blockedBy": [
          5,
          6,
          7,
          8,
          9,
          96,
          10,
          11,
          12,
          13,
          14,
          15,
          89,
          "SpartanLaboratories/MagicBot#2",
          "SpartanLaboratories/MagicBot#3",
          "SpartanLaboratories/MagicBot#4",
          "SpartanLaboratories/MagicBot#5"
        ],
        "dates": {
          "created": "2026-12-26",
          "landed": null
        },
        "closedOutside": [
          89
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "Several seams are Experimental until something has built against them, `legacy/` still stands in the repository, and the README is not written in full.",
        "evidence": [
          "`README.md:163` — the old framework in `legacy/`, not built, tested or documented (at `14b0a0e`)",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/ExperimentalForInheritanceBotToolsApi.kt:27` — the marker that keeps implementing the storage interfaces Experimental (at `14b0a0e`)"
        ],
        "source": "the roadmap of #94, §10.6",
        "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
      },
      "options": [
        {
          "id": "ready-for-1-0-0-own-issue",
          "name": "The last change to what is published, landed before the live check and the release",
          "verdict": "accepted",
          "source": "the roadmap of #94, §10.6",
          "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
        },
        {
          "id": "one-landing-with-the-release",
          "name": "The release as one landing that also settles the tiers and deletes `legacy/`",
          "verdict": "declined",
          "why": "The check against a snapshot would then prove a state the release changes again.",
          "source": "the roadmap of #94, §9",
          "link": "../94-bottools-and-magicbot/architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "The live check and the release then rest on the state that is released.",
        "statements": [
          {
            "text": "Settle the tiers, each change recorded in the changelog and in the API dump.",
            "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
            "excerpt": {
              "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
              "heading": "10.6 What is new",
              "paragraph": "Each row is work with no issue. This document files none.",
              "hash": "0330c32e58e1"
            }
          },
          {
            "text": "Delete `legacy/`, which closes #56 and #58, and write the README and the project site in full.",
            "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
            "excerpt": {
              "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
              "heading": "10.6 What is new",
              "paragraph": "Each row is work with no issue. This document files none.",
              "hash": "0330c32e58e1"
            }
          },
          {
            "text": "Leave the version at `1.0.0-SNAPSHOT`.",
            "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
            "excerpt": {
              "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
              "heading": "10.6 What is new",
              "paragraph": "Each row is work with no issue. This document files none.",
              "hash": "0330c32e58e1"
            }
          }
        ],
        "source": "the roadmap of #94, §10.6",
        "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #97; its run has not started. It starts once #5 to #15, #89 and #96 have landed, and SpartanLaboratories/MagicBot#2 to SpartanLaboratories/MagicBot#5 with them."
      }
    },
    {
      "id": "release-1-0-0-and-archive",
      "group": "Release",
      "name": "Release 1.0.0",
      "system": "kotlinbottools",
      "where": "the release · Maven Central · the predecessor repositories",
      "unit": {
        "n": 17,
        "slug": "release-1.0.0-and-archive",
        "title": "Phase 17 — Release 1.0.0 to Maven Central",
        "blockedBy": [
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          97,
          89,
          "SpartanLaboratories/.github#47",
          "SpartanLaboratories/MagicBot#2",
          "SpartanLaboratories/MagicBot#3",
          "SpartanLaboratories/MagicBot#4",
          "SpartanLaboratories/MagicBot#5",
          "SpartanLaboratories/MagicBot#10"
        ],
        "issue": 16,
        "dates": {
          "created": "2026-10-20",
          "landed": null
        },
        "closedOutside": [
          89
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing of the library is released, and the predecessor repositories stay open. The library's `1.0.0` waits on WebTools' release of WebTools#55, and the predecessors' open issues are still open.",
        "evidence": [
          "`architecture.md:1655` — the release order, the predecessors' open issues closed, then the archiving",
          "`architecture.md:301` — the library's `1.0.0` waits for WebTools' release"
        ],
        "source": "architecture.md §3, §14 unit 17",
        "link": "architecture.md#14-decomposition"
      },
      "options": [
        {
          "id": "release-in-order",
          "name": "Release in order — WebTools first, then the published lane, then `bottools` `1.0.0` by hand — and archive the predecessors once their open issues are closed",
          "verdict": "accepted",
          "source": "architecture.md §14 unit 17",
          "link": "architecture.md#14-decomposition"
        },
        {
          "id": "plain-require-pins",
          "name": "A plain `require` on the pins the library controls",
          "verdict": "declined",
          "why": "A lettered bug fix sorts below its plain version in Gradle and would be dropped silently by conflict resolution; `strictly` is what the organisation's guide prescribes.",
          "source": "architecture.md §13",
          "link": "architecture.md#13-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "The release of the whole library and the end of its predecessors: complete when MagicBot `1.0.0` runs on the published `bottools` `1.0.0`.",
        "statements": [
          {
            "text": "Wait for WebTools' release of WebTools#55 to resolve from Maven Central, then pass the published lane with `verifyReleasableMetadata` confirming the `strictly` pins and no `-SNAPSHOT`.",
            "ref": "roadmap.md#phase-17--release-100-and-archive-the-predecessors",
            "excerpt": {
              "ref": "roadmap.md#phase-17--release-100-and-archive-the-predecessors",
              "heading": "Phase 17 — Release 1.0.0 and archive the predecessors",
              "paragraph": "Scope (architecture §10.7, §11, §14 unit 17), in this order: · The WebTools release. WebTools releases #55's stack: · tagged, with a changelog entry (WebTools#58); · meeting the three conditions recorded on #55: · a JVM target of 21 or lower (WebTools#47); · Kotlin metadata a Kotlin 2.5 compiler reads, 2.6.0 or older (the comment on #55 asks for the stricter 2.2.x); · no `-SNAPSHOT`.",
              "hash": "e5952607f6a4"
            }
          },
          {
            "text": "Finish the release documents, publish `bottools` `1.0.0` by hand and tag it `v1.0.0`.",
            "ref": "roadmap.md#phase-17--release-100-and-archive-the-predecessors",
            "excerpt": {
              "ref": "roadmap.md#phase-17--release-100-and-archive-the-predecessors",
              "heading": "Phase 17 — Release 1.0.0 and archive the predecessors",
              "paragraph": "Scope (architecture §10.7, §11, §14 unit 17), in this order: · The WebTools release. WebTools releases #55's stack: · tagged, with a changelog entry (WebTools#58); · meeting the three conditions recorded on #55: · a JVM target of 21 or lower (WebTools#47); · Kotlin metadata a Kotlin 2.5 compiler reads, 2.6.0 or older (the comment on #55 asks for the stricter 2.2.x); · no `-SNAPSHOT`.",
              "hash": "e5952607f6a4"
            }
          },
          {
            "text": "Close the predecessors' open issues, each pointing to what replaces it, commit a README pointer in each, then archive GKB2, GKB, BotTools and the private repositories.",
            "ref": "roadmap.md#phase-17--release-100-and-archive-the-predecessors",
            "excerpt": {
              "ref": "roadmap.md#phase-17--release-100-and-archive-the-predecessors",
              "heading": "Phase 17 — Release 1.0.0 and archive the predecessors",
              "paragraph": "Scope (architecture §10.7, §11, §14 unit 17), in this order: · The WebTools release. WebTools releases #55's stack: · tagged, with a changelog entry (WebTools#58); · meeting the three conditions recorded on #55: · a JVM target of 21 or lower (WebTools#47); · Kotlin metadata a Kotlin 2.5 compiler reads, 2.6.0 or older (the comment on #55 asks for the stricter 2.2.x); · no `-SNAPSHOT`.",
              "hash": "e5952607f6a4"
            }
          },
          {
            "text": "Starts once every earlier unit, MagicBot's units 13 to 16 and WebTools' release have landed.",
            "ref": "architecture.md#14-decomposition",
            "excerpt": {
              "ref": "architecture.md#14-decomposition",
              "heading": "14. Decomposition",
              "paragraph": "Each unit is one system or one coherent cluster that can be planned and implemented on its own. The roadmap turns this list into phases, sub-issues and target versions; the landing order below is a dependency order, not a schedule.",
              "hash": "aeeab3c65e53"
            }
          }
        ],
        "source": "architecture.md §14 unit 17",
        "link": "architecture.md#14-decomposition"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #16; its run has not started. It starts once #97 has landed with everything it waits for, and SpartanLaboratories/.github#47 and SpartanLaboratories/MagicBot#10, the live check, have landed.",
        "changes": [
          {
            "what": "#16 is the release alone, made by the organization's release process and tagged `1.0.0`. What else the unit held stands in issues of its own: #97 and SpartanLaboratories/MagicBot#10, the live check, before it; SpartanLaboratories/MagicBot#11, MagicBot `1.0.0`, and #98, the archiving, after it.",
            "why": "The check of a bot by a person and the check against a snapshot have to run on the state that is released, so nothing else may change in the release itself.",
            "when": "2026-12-26, the roadmap of #94",
            "link": "../94-bottools-and-magicbot/architecture.md#104-what-changes-in-the-issues-that-exist"
          }
        ]
      }
    },
    {
      "id": "predecessors-archived",
      "group": "Release",
      "name": "The predecessors archived",
      "system": "kotlinbottools",
      "where": "the predecessor repositories",
      "unit": {
        "n": 18,
        "slug": "predecessors-archived",
        "title": "Archive the predecessor repositories",
        "issue": 98,
        "blockedBy": [
          "SpartanLaboratories/MagicBot#11"
        ],
        "dates": {
          "created": "2026-12-26",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The predecessor repositories stay open, with open issues and no pointer to what replaces them.",
        "evidence": [
          "`docs/plans/1-bottools-consolidation/architecture.md:1766` — the predecessors are archived after MagicBot `1.0.0` (at `14b0a0e`)"
        ],
        "source": "the roadmap of #94, §10.6",
        "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
      },
      "options": [
        {
          "id": "predecessors-archived-own-issue",
          "name": "An issue of its own after MagicBot `1.0.0`, in place of a part of the release",
          "verdict": "accepted",
          "source": "the roadmap of #94, §10.6",
          "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "An archived repository takes no edit, so the switch comes last, once what replaces it is released.",
        "statements": [
          {
            "text": "Close the predecessors' open issues, each with a pointer to what replaces it, commit a README pointer in each, then archive each.",
            "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
            "excerpt": {
              "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
              "heading": "10.6 What is new",
              "paragraph": "Each row is work with no issue. This document files none.",
              "hash": "0330c32e58e1"
            }
          },
          {
            "text": "Keep the record of it in this repository.",
            "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
            "excerpt": {
              "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
              "heading": "10.6 What is new",
              "paragraph": "Each row is work with no issue. This document files none.",
              "hash": "0330c32e58e1"
            }
          }
        ],
        "source": "the roadmap of #94, §10.6",
        "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #98; its run has not started. It starts once SpartanLaboratories/MagicBot#11, MagicBot `1.0.0`, has landed."
      }
    },
    {
      "id": "test-fixtures-artifact",
      "group": "After 1.0.0",
      "name": "Published test fixtures",
      "system": "kotlinbottools",
      "where": "the test fixtures of bottools-http, bottools-core and bottools-stats",
      "unit": {
        "n": 19,
        "slug": "test-fixtures-artifact",
        "title": "Phase 18 — Published test fixtures for plugin and provider authors (Experimental)",
        "blockedBy": [
          16
        ],
        "issue": 17,
        "dates": {
          "created": "2026-10-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Plugin and provider authors outside the library have no published fakes. `FakeApiClient`, `FakeCommandContext` and the fake `Gateway` stay unpublished in test sources until the decision on publishing them is made after `1.0.0`.",
        "evidence": [
          "`architecture.md:1656` — every fake stays unpublished in test sources until then"
        ],
        "source": "architecture.md §14 unit 18, §17",
        "link": "architecture.md#14-decomposition"
      },
      "options": [
        {
          "id": "publish-fixtures",
          "name": "Publish the test fixtures of `bottools-http`, `bottools-core` and `bottools-stats`, Experimental",
          "verdict": "accepted",
          "source": "architecture.md §14 unit 18",
          "link": "architecture.md#14-decomposition"
        },
        {
          "id": "scripted-transport-factory",
          "name": "A scripted-transport `ApiClientFactory` that runs the real adapter over WebTools' fake transport",
          "verdict": "deferred",
          "why": "It ships under one of the two options of the decision on publishing the fakes and is left out under the other; that decision is taken after `1.0.0`.",
          "source": "architecture.md §17",
          "link": "architecture.md#17-considerations"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "A feature release after `1.0.0`, blocked until the decision on publishing the fakes is made.",
        "statements": [
          {
            "text": "Publish `FakeApiClient`, `FakeCommandContext` with the fake `Gateway`, and the provider test helpers as Experimental test fixtures, with MagicBot as their first consumer.",
            "ref": "roadmap.md#phase-18--published-test-fixtures",
            "excerpt": {
              "ref": "roadmap.md#phase-18--published-test-fixtures",
              "heading": "Phase 18 — Published test fixtures",
              "paragraph": "Scope (architecture §14 unit 18, §17 C1): · Publish the test fixtures, Experimental: · `FakeApiClient`, from `bottools-http`; · `FakeCommandContext` and the fake `Gateway`, from `bottools-core`; · the provider test helpers, from `bottools-stats`. · A scripted-transport `ApiClientFactory`. It runs the real adapter over WebTools' fake transport. Under C1 option (a) it ships; under (b) it is left out. · The first consumer is MagicBot, which proves the seam. · Depends on: · Phase 17; · architecture §17 C1, which is deferred until after `1.0.0`. It blocks this phase until it is decided. · Version: …",
              "hash": "b8734e2a1e63"
            }
          },
          {
            "text": "Starts after the `1.0.0` release, once the decision on publishing the fakes is made.",
            "ref": "roadmap.md#phase-18--published-test-fixtures",
            "excerpt": {
              "ref": "roadmap.md#phase-18--published-test-fixtures",
              "heading": "Phase 18 — Published test fixtures",
              "paragraph": "Scope (architecture §14 unit 18, §17 C1): · Publish the test fixtures, Experimental: · `FakeApiClient`, from `bottools-http`; · `FakeCommandContext` and the fake `Gateway`, from `bottools-core`; · the provider test helpers, from `bottools-stats`. · A scripted-transport `ApiClientFactory`. It runs the real adapter over WebTools' fake transport. Under C1 option (a) it ships; under (b) it is left out. · The first consumer is MagicBot, which proves the seam. · Depends on: · Phase 17; · architecture §17 C1, which is deferred until after `1.0.0`. It blocks this phase until it is decided. · Version: …",
              "hash": "b8734e2a1e63"
            }
          }
        ],
        "source": "architecture.md §14 unit 18",
        "link": "architecture.md#14-decomposition"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #17; its run has not started. It starts once #16 has landed.",
        "changes": [
          {
            "what": "The unit comes after SpartanLaboratories/SpartanLabsBuildFramework#69 and publishes through the setting it brings. Its landing is no release: `fixtures-released` releases the fixtures.",
            "why": "The build framework gives a setting for published test fixtures, and after `1.0.0` a release is an issue of its own.",
            "when": "2026-12-26, the roadmap of #94",
            "link": "../94-bottools-and-magicbot/architecture.md#104-what-changes-in-the-issues-that-exist"
          }
        ]
      }
    },
    {
      "id": "fixtures-released",
      "group": "After 1.0.0",
      "name": "The test fixtures released",
      "system": "kotlinbottools",
      "where": "Maven Central, the six artifacts",
      "unit": {
        "n": 20,
        "slug": "fixtures-released",
        "title": "Release the published test fixtures to Maven Central",
        "issue": 99,
        "blockedBy": [
          17
        ],
        "dates": {
          "created": "2026-12-26",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "After `1.0.0` a landing is no release, so the test fixtures of #17 reach no consumer with their landing.",
        "evidence": [
          "`docs/plans/94-bottools-and-magicbot/architecture.md:504` — between two releases a later phase's landing is no release (at `14b0a0e`)"
        ],
        "source": "the roadmap of #94, §10.6",
        "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
      },
      "options": [
        {
          "id": "fixtures-released-own-issue",
          "name": "A feature release of its own, before the poker plugin's",
          "verdict": "accepted",
          "source": "the roadmap of #94, §10.6",
          "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
        },
        {
          "id": "one-release-at-the-end",
          "name": "One release at the end, after the poker plugin",
          "verdict": "declined",
          "why": "The later games' tests on the library's fixtures would wait for the poker plugin.",
          "source": "the roadmap of #94, §9",
          "link": "../94-bottools-and-magicbot/architecture.md#9-alternatives-considered"
        },
        {
          "id": "every-landing-a-release",
          "name": "Every landing after `1.0.0` a release of its own",
          "verdict": "declined",
          "why": "MagicBot's check could not show a release beforehand, and each landing would take one of the namespace's seven releases a month.",
          "source": "the roadmap of #94, §9",
          "link": "../94-bottools-and-magicbot/architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "MagicBot takes the fixtures from the published library, and they do not wait there for the poker plugin.",
        "statements": [
          {
            "text": "Check a snapshot of the default branch in MagicBot first, then take `-SNAPSHOT` off as a feature release.",
            "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
            "excerpt": {
              "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
              "heading": "10.6 What is new",
              "paragraph": "Each row is work with no issue. This document files none.",
              "hash": "0330c32e58e1"
            }
          }
        ],
        "source": "the roadmap of #94, §10.6",
        "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #99; its run has not started. It starts once #17 has landed."
      }
    },
    {
      "id": "capabilities-graduate",
      "group": "After 1.0.0",
      "name": "Two capabilities out of Experimental",
      "system": "stats-framework",
      "where": "bottools-stats, `EconomyCapability` and `AchievementsCapability`",
      "unit": {
        "n": 21,
        "slug": "capabilities-graduate",
        "title": "The economy and achievements capabilities leave Experimental",
        "issue": 100,
        "blockedBy": [
          "SpartanLaboratories/MagicBot#7",
          "SpartanLaboratories/MagicBot#8"
        ],
        "dates": {
          "created": "2026-12-26",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The two capabilities stay Experimental in `1.0.0`, since no game has shipped against either.",
        "evidence": [
          "`docs/plans/1-bottools-consolidation/architecture.md:1863` — no `1.0.0` provider implements them (at `14b0a0e`)"
        ],
        "source": "the roadmap of #94, §10.6",
        "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
      },
      "options": [
        {
          "id": "capabilities-graduate-own-issue",
          "name": "Both to Stable Core once the first game on each has landed",
          "verdict": "accepted",
          "source": "the roadmap of #94, §10.6",
          "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "A capability is proven by the first game that uses it.",
        "statements": [
          {
            "text": "Take both capabilities to Stable Core, recorded in the changelog and in the API dump.",
            "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
            "excerpt": {
              "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
              "heading": "10.6 What is new",
              "paragraph": "Each row is work with no issue. This document files none.",
              "hash": "0330c32e58e1"
            }
          },
          {
            "text": "Raise the version by a feature, which `poker-released` releases.",
            "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
            "excerpt": {
              "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
              "heading": "10.6 What is new",
              "paragraph": "Each row is work with no issue. This document files none.",
              "hash": "0330c32e58e1"
            }
          }
        ],
        "source": "the roadmap of #94, §10.6",
        "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #100; its run has not started. It starts once SpartanLaboratories/MagicBot#7 and SpartanLaboratories/MagicBot#8 have landed."
      }
    },
    {
      "id": "poker",
      "group": "After 1.0.0",
      "name": "Poker plugin",
      "system": "plugins",
      "where": "bottools-plugins, poker",
      "unit": {
        "n": 22,
        "slug": "poker",
        "title": "Phase 19 — Poker plugin: playable Texas hold 'em (Experimental)",
        "blockedBy": [
          16
        ],
        "issue": 18,
        "dates": {
          "created": "2026-10-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Poker is only a table-and-seat skeleton in GKB2.",
        "evidence": [
          "`architecture.md:240` — GKB2's `plugins/poker/*`, a table and seat skeleton"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-what-exists-today-by-symbol"
      },
      "options": [
        {
          "id": "poker-plugin",
          "name": "Playable Texas hold 'em as a plugin, Experimental until one full game has been played",
          "verdict": "accepted",
          "source": "architecture.md §10.5, §14 unit 19",
          "link": "architecture.md#105-plugins"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "A feature release after `1.0.0`: one plugin, its systems named and not designed.",
        "statements": [
          {
            "text": "Build playable Texas hold 'em as a plugin, Experimental until one full game has been played, with GKB2's table, seat and button flow as the idea carried over.",
            "ref": "roadmap.md#phase-19--poker-plugin",
            "excerpt": {
              "ref": "roadmap.md#phase-19--poker-plugin",
              "heading": "Phase 19 — Poker plugin",
              "paragraph": "Scope (architecture §10.5, §14 unit 19): · playable Texas hold 'em as a plugin; · Experimental until one full game has been played; · GKB2's table, seat and button flow is the idea carried over.",
              "hash": "82adc80c903f"
            }
          },
          {
            "text": "Starts after the `1.0.0` release, on the command model's component routes.",
            "ref": "roadmap.md#phase-19--poker-plugin",
            "excerpt": {
              "ref": "roadmap.md#phase-19--poker-plugin",
              "heading": "Phase 19 — Poker plugin",
              "paragraph": "Scope (architecture §10.5, §14 unit 19): · playable Texas hold 'em as a plugin; · Experimental until one full game has been played; · GKB2's table, seat and button flow is the idea carried over.",
              "hash": "82adc80c903f"
            }
          }
        ],
        "source": "architecture.md §14 unit 19",
        "link": "architecture.md#14-decomposition"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #18; its run has not started. It starts once #16 has landed.",
        "changes": [
          {
            "what": "The landing is no release: `poker-released` releases the plugin, with the two capabilities that leave Experimental together.",
            "why": "After `1.0.0` a release is an issue of its own, which carries whatever has landed since the last one.",
            "when": "2026-12-26, the roadmap of #94",
            "link": "../94-bottools-and-magicbot/architecture.md#105-the-releases-and-what-waits-for-each"
          }
        ]
      }
    },
    {
      "id": "poker-released",
      "group": "After 1.0.0",
      "name": "The poker plugin released",
      "system": "kotlinbottools",
      "where": "Maven Central, the six artifacts",
      "unit": {
        "n": 23,
        "slug": "poker-released",
        "title": "Release the poker plugin and the two settled capabilities to Maven Central",
        "issue": 101,
        "blockedBy": [
          100,
          18
        ],
        "dates": {
          "created": "2026-12-26",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "After `1.0.0` a landing is no release, so neither the poker plugin nor the two settled capabilities reach a consumer with their landing.",
        "evidence": [
          "`docs/plans/94-bottools-and-magicbot/architecture.md:504` — between two releases a later phase's landing is no release (at `14b0a0e`)"
        ],
        "source": "the roadmap of #94, §10.6",
        "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
      },
      "options": [
        {
          "id": "poker-released-own-issue",
          "name": "One feature release for the plugin and the two capabilities",
          "verdict": "accepted",
          "source": "the roadmap of #94, §10.6",
          "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
        },
        {
          "id": "capabilities-alone",
          "name": "A release for the two capabilities alone",
          "verdict": "declined",
          "why": "One more of the seven monthly releases and one more entry, for a change nothing waits for.",
          "source": "the roadmap of #94, §9",
          "link": "../94-bottools-and-magicbot/architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "MagicBot installs the plugin from the published library, so it waits for this release.",
        "statements": [
          {
            "text": "Check a snapshot of the default branch in MagicBot first, then take `-SNAPSHOT` off as a feature release of #18 and #100.",
            "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
            "excerpt": {
              "ref": "../94-bottools-and-magicbot/architecture.md#106-what-is-new",
              "heading": "10.6 What is new",
              "paragraph": "Each row is work with no issue. This document files none.",
              "hash": "0330c32e58e1"
            }
          }
        ],
        "source": "the roadmap of #94, §10.6",
        "link": "../94-bottools-and-magicbot/architecture.md#106-what-is-new"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #101; its run has not started. It starts once #100 and #18 have landed."
      }
    },
    {
      "id": "desktop-manager",
      "group": "After 1.0.0",
      "name": "Desktop manager",
      "system": "kotlinbottools",
      "where": "SpartanUI and SpartanGraphics · not designed",
      "unit": {
        "n": 24,
        "slug": "desktop-manager",
        "title": "Phase 23 — Desktop manager on SpartanUI and SpartanGraphics (unscheduled)",
        "blockedBy": [],
        "issue": 19,
        "dates": {
          "created": "2026-10-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "No management interface exists, and none is designed. No management seam is promised at `1.0.0`.",
        "evidence": [
          "`architecture.md:312` — a desktop manager is an unscheduled last phase, not designed"
        ],
        "source": "architecture.md §4",
        "link": "architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "unscheduled-last-phase",
          "name": "An unscheduled last phase, designed once SpartanUI and SpartanGraphics hold something usable",
          "verdict": "accepted",
          "source": "architecture.md §4",
          "link": "architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "defense": "Unscheduled: it waits on two other repositories holding something usable, and moves no version.",
        "statements": [
          {
            "text": "Build a desktop manager on SpartanUI and SpartanGraphics once both hold something usable; it is not designed here.",
            "ref": "roadmap.md#phase-23--desktop-manager",
            "excerpt": {
              "ref": "roadmap.md#phase-23--desktop-manager",
              "heading": "Phase 23 — Desktop manager",
              "paragraph": "Scope: · a desktop manager on SpartanUI and SpartanGraphics; · not designed (architecture §4); · no management seam is promised before it. · Depends on: SpartanUI and SpartanGraphics holding something usable. Today both hold documents only. · Version: none; it is unscheduled.",
              "hash": "da83445849f6"
            }
          }
        ],
        "source": "roadmap.md §4",
        "link": "roadmap.md#phase-23--desktop-manager"
      },
      "asBuilt": {
        "state": "deferred",
        "summary": "#19 is no part of #1 any more: it was taken out on 2026-12-26 and stays open by itself, with no place in the order. It waits on SpartanUI and SpartanGraphics holding something usable.",
        "changes": [
          {
            "what": "#19 left #1 on 2026-12-26. It stays open by itself, with no place in the order.",
            "why": "It waits on two other repositories, and left here it would be an open part of #1 with no place in the order.",
            "when": "2026-12-26, the filing of the roadmap of #94",
            "link": "../94-bottools-and-magicbot/architecture.md#4-non-goals-and-follow-ups"
          }
        ],
        "issue": 19
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "The library is new: six artifacts under `io.github.spartanlaboratories:bottools-*` and the packages `com.spartanlabs.bottools.*`, released as `1.0.0` by the release unit, with nothing but snapshots published before it. Both codebases are superseded whole and the `7.x` line ends without a release, which breaks no consumer, as none exists outside the bot repositories. The history rewrite changes every commit id in the six bot repositories, and the five predecessors are archived once their open issues are closed.",
    "release": {
      "bump": "none",
      "version": null,
      "note": "the tracking issue moves no version itself: the release unit publishes `1.0.0`, every build before it is `1.0.0-SNAPSHOT`, and what lands later is released by issues of their own"
    },
    "none": null,
    "downstream": [
      {
        "who": "The six bot repositories' histories",
        "kind": "repository",
        "system": null,
        "effect": "breaking",
        "summary": "Every commit id changes in all six. KotlinBottools becomes public as a fresh repository with every number reproduced, its pre-rewrite repository private and archived under its legacy name; GKB2's and BotTools' pull-request refs and every cached view stay, measured and reported.",
        "link": "consequences.md#21-the-six-repositories-and-their-history"
      },
      {
        "who": "The predecessor repositories",
        "kind": "repository",
        "system": null,
        "effect": "breaking",
        "summary": "GKB2, GKB, BotTools and the private repositories are archived in an issue of its own, `predecessors-archived`, after MagicBot `1.0.0`: read-only, after their open issues are closed, each with a README pointer to `bottools`.",
        "link": "consequences.md#21-the-six-repositories-and-their-history"
      },
      {
        "who": "The `7.x` line of KotlinBottools",
        "kind": "artifact",
        "system": null,
        "effect": "none",
        "summary": "Both codebases are superseded whole and no class carries over, but neither has ever been published or is referenced outside the bot repositories, so ending the line without a release breaks no consumer.",
        "link": "consequences.md#22-consumers"
      },
      {
        "who": "Maven Central",
        "kind": "artifact",
        "system": null,
        "effect": "additive",
        "summary": "New artifact ids, `io.github.spartanlaboratories:bottools-*`, six sharing one version. Snapshots come once they are enabled on the namespace, from a scheduled workflow of the organization's release process; releases are made by that process and signed. None of either is made by hand.",
        "link": "consequences.md#24-outside-github"
      }
    ],
    "adaptation": [
      {
        "who": "WebTools",
        "system": null,
        "need": "none",
        "summary": "Nothing more is asked of it: WebTools has released the stack. The library consumes `webtools-http` `1.0.0a` and `webtools-feeds` `1.0.0` from Maven Central as `implementation` dependencies of `bottools-http` alone, pinned exactly with `strictly`.",
        "link": "consequences.md#23-other-repositories-in-the-organisation"
      },
      {
        "who": "MagicBot",
        "system": null,
        "need": "required",
        "summary": "New, and public from creation: the first consumer, coding against `bottools` alone, with its own tracking issue and plans in its repository. It compiles with Kotlin 2.4.0 or newer, the library's consumer floor, and takes `kotlin-stdlib` 2.5. It declares its own keys with the library's Experimental configuration reader and reads them with the library's in one pass, and its legacy import settles what it does with an account, a target or a text the stores refuse.",
        "link": "consequences.md#22-consumers"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#2-blast-radius",
    "units": [
      {
        "unit": "history-rewrite",
        "basis": "as-built",
        "summary": "No module was published and no version moved. Every commit id changed in all six repositories, ten commits pruned: GKB2, GKB, BotTools and the private repositories were force-pushed in place, and KotlinBottools became public as a fresh repository with every number reproduced, the pre-rewrite repository private and archived under its legacy name. On `main`, the path scrub replaced the machine-local paths in two KotlinBottools source files, and the rest is repository infrastructure. GitHub still serves the old objects by id, as the residual-exposure report states.",
        "release": {
          "bump": "none",
          "version": null,
          "note": "no module was published and no version moved",
          "nothingPublished": true
        },
        "source": "2-phase-0-history-rewrite/consequences.md §1, §2",
        "link": "2-phase-0-history-rewrite/consequences.md#2-blast-radius",
        "changes": [
          {
            "what": "KotlinBottools' pre-rewrite objects were anonymously readable from 2026-11-08 until the swap made the pre-rewrite repository private on 2026-11-11.",
            "why": "KotlinBottools was public before the swap, and the window cannot be undone, so the residual-exposure report states it.",
            "when": "#22 landing",
            "ref": "2-phase-0-history-rewrite/consequences.md#21-the-six-repositories"
          },
          {
            "what": "Every number was reproduced, 1 to 31, and the transfers kept all 91 links; the moved texts, and other repositories' references to moved issues, name `KotlinBottools-next`.",
            "why": "No transfer dropped a link, and a transfer rewrites references to full names, as the rehearsal and the walk measured.",
            "when": "#23 landing",
            "ref": "2-phase-0-history-rewrite/consequences.md#23-issue-numbers-and-links"
          },
          {
            "what": "The 17 planning-branch links in MagicBot's and WebTools' issues are not repointed yet, and remain a follow-up.",
            "why": "The publication unit edited KotlinBottools' issue bodies only.",
            "when": "#25 landing",
            "ref": "2-phase-0-history-rewrite/25-kotlinbottools-publish/consequences.md#6-follow-ups"
          }
        ]
      },
      {
        "unit": "build-skeleton",
        "basis": "as-built",
        "summary": "No module was published and no version moved: the six artifacts exist as build outputs at `1.0.0-SNAPSHOT` under `io.github.spartanlaboratories`, compiled at Kotlin language and API version 2.5, so a consumer compiles with Kotlin 2.4.0 or newer and takes `kotlin-stdlib` 2.5, `2.5.0-RC` while the Kotlin pin is the release candidate. The project site became public, with the API reference at `/api/`, deployed on each push to `main`. `CI`, `GitHub Pages` and `Release` run beside the secret scan; the ruleset that puts every change to `main` through a pull request whose four checks pass, and merge commits only, follow the landing. The 7.x sources moved unbuilt to `legacy/`, and `7.5-SNAPSHOT` ends with no further release.",
        "release": {
          "bump": "none",
          "version": null,
          "unreleased": true,
          "note": "the six artifacts build as `1.0.0-SNAPSHOT`; nothing was published and no version moved"
        },
        "source": "3-phase-1-build-skeleton/consequences.md §1, §2, §3",
        "link": "3-phase-1-build-skeleton/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "The artifacts are compiled at Kotlin language and API version 2.5, so a consumer compiles with Kotlin 2.4.0 or newer and takes `kotlin-stdlib` 2.5.",
            "why": "The phase's plan was revised for Kotlin 2.5, accepted on 2026-11-23, and the parent design and roadmap were rewritten for it.",
            "when": "#3 landing",
            "ref": "3-phase-1-build-skeleton/consequences.md#1-published-artifacts"
          }
        ]
      },
      {
        "unit": "core-foundation",
        "basis": "as-built",
        "summary": "Nothing was published and no version moved: `bottools-core` gained the foundation every later module compiles against, in nine units, at `1.0.0-SNAPSHOT`. Its public API grew with the units, and its ABI dump where a unit added a declaration the dump records, which leaves the Experimental ones out. It gained kotlin-logging 8.0.7 and slf4j-api 2.0.19 as `implementation` dependencies, with no logging backend published. Names that later versions and operators read are set before any release: the ids' packages, the six stored names and their grammar, the setting keys, the dataset names and `BotConfig`'s twelve configuration keys. The test fixtures stay unpublished, and the later phases that waited on units of this one have all they need from it.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "nothing is published and no version moved; the units grew `bottools-core`'s public API, and its ABI dump where they added a declaration it records"
        },
        "source": "4-phase-2-core-foundation/consequences.md §1, §2, §4",
        "link": "4-phase-2-core-foundation/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "`foldFailure` throws a captured cancellation as the cause of an `IllegalStateException`, so the coroutine that folds it fails instead of ending as if it had been cancelled.",
            "why": "The design had it rethrow every failure outside the base, a cancellation among them.",
            "when": "#64 landing",
            "ref": "4-phase-2-core-foundation/architecture.md#72-failure-model-and-result-helpers"
          },
          {
            "what": "An id is never `0`: each id's constructor refuses it, so code that reads ids from text or stored data maps a `0` to the absence it stands for first.",
            "why": "The design had only the id codecs reject `0`, which JDA and the stored data use for an absent id.",
            "when": "#66 landing",
            "ref": "4-phase-2-core-foundation/architecture.md#73-ids-and-names"
          },
          {
            "what": "The ABI dump grows only with a unit that adds a declaration it records; the logging events, all Experimental, left it unchanged.",
            "why": "The design had every unit leave a larger dump.",
            "when": "#68 landing",
            "ref": "4-phase-2-core-foundation/architecture.md#131-the-units"
          },
          {
            "what": "The test that event names are unique across catalogues comes with the second catalogue, in the SQLite storage (#6) or the WebTools adapter (#9).",
            "why": "This phase has one catalogue, core's, so there is nothing yet to compare it with.",
            "when": "#68 landing",
            "ref": "4-phase-2-core-foundation/68-logging-events/plan.md#no-check-that-names-are-unique-across-catalogues"
          },
          {
            "what": "Stored texts have fixed limits: a key-value key's text and an account hold 1 to 256 characters, a subscription's target 1 to 2048, and no stored text holds U+0000 or a broken surrogate pair.",
            "why": "The design called these texts bounded and gave no bound, and no rule for the characters.",
            "when": "#69 and #71 landings",
            "ref": "4-phase-2-core-foundation/architecture.md#76-storage-ports"
          },
          {
            "what": "Every typed write of a setting, and every default, is checked by decoding the encoded value again, and one that fails is refused before anything is stored.",
            "why": "The design had a write encode and store. A supplied list can hold a consumer's own codec, so one rule covers every codec.",
            "when": "#70 landing",
            "ref": "4-phase-2-core-foundation/architecture.md#75-settings"
          },
          {
            "what": "The configuration settles what the design left open: each of the four timeouts is from 1 ms to 1 day, the prefix has a fixed form, and a secret key may have a default.",
            "why": "The design asked only for finite, positive timeouts, gave the prefix no form, and had a key be required, defaulted or secret.",
            "when": "#72 landing",
            "ref": "4-phase-2-core-foundation/architecture.md#79-configuration"
          }
        ]
      },
      {
        "unit": "command-model",
        "basis": "plan",
        "summary": "Nothing is published and no version moves: `bottools-core` gains the command model in twenty-one units, each landing by itself and each only adding, at `1.0.0-SNAPSHOT`. Its public API grows with every unit, and its ABI dump with it, save for what stays Experimental: the component routes and their state, the grants seam, channel reservation and the accessor of JDA's event. The configuration keys, the setting keys and the mark of a component's id are fixed before any release. #8 is carried out as two units, the second waiting for this phase's fake context; #10 publishes ready-made parts and an open `GameStatsCommand` in place of a game's whole command group; and the later permission system becomes a new issue.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "nothing is published and no version moves; the units grow `bottools-core`'s public API, and its ABI dump where they add a declaration it records"
        },
        "source": "5-phase-3-command-model/consequences.md §1, §2, §4",
        "link": "5-phase-3-command-model/consequences.md#1-published-artifacts",
        "changes": []
      }
    ],
    "changes": [
      {
        "unit": "history-rewrite",
        "when": "#2 landing",
        "entry": "downstream.0",
        "what": "KotlinBottools was not force-pushed in place: it became public as a fresh repository with every number reproduced, its pre-rewrite repository private and archived under its legacy name.",
        "why": "Phase 0's design replaced the in-place force-push with a fresh repository holding the rewritten history, and #2's landing carried it out.",
        "ref": "2-phase-0-history-rewrite/consequences.md#22-kotlinbottools-the-public-repository-and-the-legacy-repository"
      },
      {
        "unit": "history-rewrite",
        "when": "#2 landing",
        "entry": "downstream.0",
        "what": "No Support ticket was filed: GKB2's and BotTools' pull-request refs keep old history fetchable, and GitHub still serves the old objects by id.",
        "why": "Phase 0's design dropped the Support ticket and measures the residual instead, which the residual-exposure report on #2 states.",
        "ref": "2-phase-0-history-rewrite/consequences.md#21-the-six-repositories"
      },
      {
        "unit": "history-rewrite",
        "when": "#2 landing",
        "what": "The rewrite also replaced machine-local paths in KotlinBottools' history: on `main`, a line of `build.gradle.kts` and a commented-out line of `GuildDataParser.kt` changed.",
        "why": "Phase 0's design added the path scrub to KotlinBottools' rewrite.",
        "ref": "2-phase-0-history-rewrite/consequences.md#1-published-artifacts"
      },
      {
        "unit": "build-skeleton",
        "when": "#3 landing",
        "entry": "adaptation.1",
        "what": "MagicBot compiles with Kotlin 2.4.0 or newer and takes `kotlin-stdlib` 2.5, the library's consumer floor.",
        "why": "The consolidation moved to Kotlin 2.5 in this phase: its artifacts are compiled at language and API version 2.5, which MagicBot reads through the composite as through a published artifact.",
        "ref": "3-phase-1-build-skeleton/consequences.md#3-adoption"
      },
      {
        "unit": "core-foundation",
        "when": "#4 landing",
        "entry": "adaptation.1",
        "what": "MagicBot declares its own configuration keys with the library's reader and reads them with the library's in one pass, under the prefix `MAGICBOT`, with one list of problems.",
        "why": "The parent design had MagicBot load `BotConfig` and read its other values itself. The core foundation made the reader public, Experimental until an application has built against it.",
        "ref": "4-phase-2-core-foundation/consequences.md#3-adoption"
      },
      {
        "unit": "core-foundation",
        "when": "#4 landing",
        "entry": "adaptation.1",
        "what": "MagicBot's legacy import settles what it does with an account, a subscription's target or a text the stores refuse.",
        "why": "The ports as built give stored texts limits, and refuse a text with U+0000 or a broken surrogate pair, so a write of one throws.",
        "ref": "4-phase-2-core-foundation/consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "entry": "downstream.3",
        "what": "Snapshots are published by a scheduled workflow and releases by the organization's release process. Neither is made by hand.",
        "why": "The organization has a release process since this plan was written, and the roadmap of #94 takes the library onto it.",
        "when": "2026-12-26, the roadmap of #94",
        "ref": "consequences.md#24-outside-github"
      },
      {
        "entry": "downstream.1",
        "what": "The predecessors are archived in an issue of its own after MagicBot `1.0.0`, not by the release unit.",
        "why": "The release unit keeps the release alone.",
        "when": "2026-12-26, the roadmap of #94",
        "ref": "../94-bottools-and-magicbot/architecture.md#104-what-changes-in-the-issues-that-exist"
      },
      {
        "entry": "adaptation.0",
        "what": "WebTools has nothing left to do for the library: its stack is released, and no sibling checkout is built.",
        "why": "SpartanLaboratories/WebTools#55 is closed, and its two modules are on Maven Central.",
        "when": "2026-12-26, the roadmap of #94",
        "ref": "../94-bottools-and-magicbot/architecture.md#24-what-has-changed-since-the-first-roadmap"
      }
    ]
  },
  "tests": null,
  "roadmap": null,
  "followUps": [],
  "documents": [
    {
      "label": "Issue #1",
      "path": "https://github.com/SpartanLaboratories/KotlinBottools/issues/1",
      "note": "the consolidation's scope and when it is done"
    },
    {
      "label": "Research",
      "path": "research/README.md",
      "note": "the questions, the verification of their claims at source, and the summary the design is built from"
    },
    {
      "label": "Architecture",
      "path": "architecture.md",
      "note": "the systems design: requirements, the systems and their boundaries, the alternatives weighed (§13) and the units (§14)"
    },
    {
      "label": "Roadmap",
      "path": "roadmap.md",
      "note": "the phases, one per unit, with their dependencies and target versions"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "adoption, blast radius and follow-ups"
    },
    {
      "label": "The roadmap of #94",
      "path": "../94-bottools-and-magicbot/architecture.md",
      "note": "the order of the units still open, what each waits for and the releases; a dated note stands under each place it changes in this folder's documents"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "#2's start at 2026-11-07T07:05:00Z recorded on 2026-11-20, after the fact: this board was laid after the unit's run started; its landing at 2026-11-17T01:13:11Z (merge 3625163, PR #49) recorded with it, as its own board records it.",
        "when": "2026-11-20",
        "backfill": {
          "event": "sized",
          "unit": 2,
          "at": "2026-11-07T07:05:00Z",
          "landed": "2026-11-17T01:13:11Z"
        }
      },
      {
        "what": "#3's start at 2026-11-18T02:31:30Z recorded on 2026-11-20, after the fact: this board was laid after the unit's run started.",
        "when": "2026-11-20",
        "backfill": {
          "event": "sized",
          "unit": 3,
          "at": "2026-11-18T02:31:30Z"
        }
      },
      {
        "what": "The command-model Row's declined option is named \"Kotlin annotations or a class per command\": the option weighed Kotlin annotations (architecture.md §13), and its earlier name read as a board term it does not mean.",
        "when": "2026-12-06"
      },
      {
        "what": "What #10, #14, #15 and #18 wait for reads as their issues' links have it: #10, #14 and #15 wait for #9 as well, and #18 waits for #16 alone.",
        "when": "2026-12-26"
      },
      {
        "what": "The units read as #1's sub-issues on GitHub: #96 to #101, filed on 2026-12-26, have their Rows, #19 is out of #1, and #9 and #16 carry their amended titles, the #16 Row named for the release alone. The units are numbered anew in their landing order, as #1 lists them. The #16 Row's change named four issues as not filed yet; they are named by their numbers.",
        "when": "2026-12-27"
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html"
  },
  "issueBoards": {
    "64": "4-phase-2-core-foundation/64-failure-foundations/dashboard.html",
    "89": "../89-library-on-the-framework/dashboard.html",
    "94": "../94-bottools-and-magicbot/dashboard.html",
    "110": "5-phase-3-command-model/110-command-options/dashboard.html",
    "114": "5-phase-3-command-model/114-command-access/dashboard.html"
  }
}
);
