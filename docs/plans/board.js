/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "generated": "2026-12-31T19:15:22Z",
  "asOf": "2026-12-31",
  "tree": {
    "ref": "main",
    "sha": "652777d"
  },
  "links": {
    "repoBoard": "../dashboards/index.html"
  },
  "systems": [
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
      "slug": "outbound-http",
      "name": "Outbound HTTP",
      "slot": 4,
      "top": "Outbound HTTP",
      "status": "planned",
      "board": null
    },
    {
      "slug": "kotlinbottools",
      "name": "KotlinBottools",
      "slot": 0,
      "top": "KotlinBottools",
      "status": "built",
      "board": "docs/dashboards/index.html"
    },
    {
      "slug": "stats-framework",
      "name": "Stats framework",
      "slot": 5,
      "top": "Stats framework",
      "status": "planned",
      "board": null
    },
    {
      "slug": "plugins",
      "name": "Plugins",
      "slot": 6,
      "top": "Plugins",
      "status": "planned",
      "board": null
    },
    {
      "slug": "command-model",
      "name": "Command model",
      "slot": 1,
      "top": "Command model",
      "status": "built",
      "board": "docs/dashboards/command-model/index.html"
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
      "slug": "repository-swap",
      "name": "Repository swap",
      "slot": 0,
      "top": "Internal Tooling",
      "status": "planned",
      "board": null,
      "plain": true
    },
    {
      "slug": "repository-hygiene",
      "name": "Repository hygiene",
      "slot": 0,
      "top": "Internal Tooling",
      "status": "built",
      "board": null,
      "plain": true
    },
    {
      "slug": "rewrite-pipeline",
      "name": "Rewrite pipeline",
      "slot": 0,
      "top": "Internal Tooling",
      "status": "planned",
      "board": null,
      "plain": true
    },
    {
      "slug": "residual-exposure",
      "name": "Residual-exposure measurement",
      "slot": 0,
      "top": "Internal Tooling",
      "status": "planned",
      "board": null,
      "plain": true
    },
    {
      "slug": "toolchain",
      "name": "Toolchain",
      "slot": 0,
      "top": "Internal Tooling",
      "status": "planned",
      "board": null,
      "plain": true
    },
    {
      "slug": "clone-realignment",
      "name": "Clone realignment",
      "slot": 0,
      "top": "Internal Tooling",
      "status": "planned",
      "board": null,
      "plain": true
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
      "slug": "logging-events",
      "name": "Logging events",
      "slot": 12,
      "top": "Logging events",
      "status": "built",
      "board": "docs/dashboards/logging-events/index.html"
    }
  ],
  "groups": [
    {
      "key": "1",
      "issue": 1,
      "title": "BotTools consolidation & MagicBot (tracking)",
      "board": "1-bottools-consolidation/dashboard.html"
    },
    {
      "key": "5",
      "issue": 5,
      "title": "Phase 3 — Command model: definitions, validation, typed invocation, dispatch and help",
      "board": "1-bottools-consolidation/5-phase-3-command-model/dashboard.html"
    },
    {
      "key": "94",
      "issue": 94,
      "title": "Roadmap: bottools and MagicBot",
      "board": "94-bottools-and-magicbot/dashboard.html"
    },
    {
      "key": "other",
      "issue": null,
      "title": "Other runs, oldest first",
      "board": null
    }
  ],
  "rows": [
    {
      "issue": 1,
      "title": "BotTools consolidation & MagicBot (tracking)",
      "state": "OPEN",
      "created": "2026-10-20",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 94,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": "1-bottools-consolidation/dashboard.html",
      "folder": "1-bottools-consolidation/",
      "branch": null,
      "system": null,
      "step": "implementation",
      "detail": "3 of 23 units landed; #5 in progress; #6 up next.",
      "since": "2026-11-07T07:05:00Z",
      "updated": "2026-12-28T23:24:28Z",
      "qa": [],
      "qaMax": 3,
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "partial",
        "landed": 3,
        "total": 23
      },
      "active": false,
      "chain": {
        "total": 23,
        "landed": 3,
        "dropped": 0,
        "deferred": 1,
        "left": 0,
        "planned": false,
        "done": false,
        "current": [
          {
            "issue": 5,
            "slug": "command-model",
            "step": "implementation"
          }
        ],
        "next": {
          "issue": 6,
          "slug": "storage-sqlite",
          "blockedBy": []
        },
        "units": [
          {
            "n": 1,
            "issue": 2,
            "name": "History rewrite",
            "state": "done"
          },
          {
            "n": 2,
            "issue": 3,
            "name": "Build skeleton",
            "state": "done"
          },
          {
            "n": 3,
            "issue": 4,
            "name": "Core foundation",
            "state": "done"
          },
          {
            "n": 4,
            "issue": 5,
            "name": "Command model",
            "state": "current"
          },
          {
            "n": 5,
            "issue": 6,
            "name": "SQLite storage",
            "state": "todo"
          },
          {
            "n": 6,
            "issue": 7,
            "name": "Bot runtime",
            "state": "todo"
          },
          {
            "n": 7,
            "issue": 8,
            "name": "HTTP call surface",
            "state": "todo"
          },
          {
            "n": 8,
            "issue": 9,
            "name": "WebTools adapter",
            "state": "todo"
          },
          {
            "n": 9,
            "issue": 96,
            "name": "What MagicBot's design still needs",
            "state": "todo"
          },
          {
            "n": 10,
            "issue": 10,
            "name": "Stats provider framework",
            "state": "todo"
          },
          {
            "n": 11,
            "issue": 11,
            "name": "Reaction-roles plugin",
            "state": "todo"
          },
          {
            "n": 12,
            "issue": 12,
            "name": "Math plugin",
            "state": "todo"
          },
          {
            "n": 13,
            "issue": 13,
            "name": "Admin plugin",
            "state": "todo"
          },
          {
            "n": 14,
            "issue": 14,
            "name": "Weather plugin",
            "state": "todo"
          },
          {
            "n": 15,
            "issue": 15,
            "name": "Feeds plugin",
            "state": "todo"
          },
          {
            "n": 16,
            "issue": 97,
            "name": "Ready for 1.0.0",
            "state": "todo"
          },
          {
            "n": 17,
            "issue": 16,
            "name": "Release 1.0.0",
            "state": "todo"
          },
          {
            "n": 18,
            "issue": 98,
            "name": "The predecessors archived",
            "state": "todo"
          },
          {
            "n": 19,
            "issue": 17,
            "name": "Published test fixtures",
            "state": "todo"
          },
          {
            "n": 20,
            "issue": 99,
            "name": "The test fixtures released",
            "state": "todo"
          },
          {
            "n": 21,
            "issue": 100,
            "name": "Two capabilities out of Experimental",
            "state": "todo"
          },
          {
            "n": 22,
            "issue": 18,
            "name": "Poker plugin",
            "state": "todo"
          },
          {
            "n": 23,
            "issue": 101,
            "name": "The poker plugin released",
            "state": "todo"
          }
        ]
      },
      "systemName": "",
      "run": null,
      "group": "1",
      "order": 0
    },
    {
      "issue": 2,
      "title": "Phase 0 — History rewrite: purge secrets and data from the six bot repositories",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 2,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 3,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-05T17:18:51Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/2-phase-0-history-rewrite/dashboard.html",
      "folder": "1-bottools-consolidation/2-phase-0-history-rewrite/",
      "branch": null,
      "system": null,
      "step": "landed",
      "detail": "Landed: 8 of 8 units, the last #28 in PR #49.",
      "since": "2026-11-17T01:13:11Z",
      "updated": "2026-11-17T01:13:11Z",
      "qa": [],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 49,
        "merge": "3625163c1a1177afca20488e421a5f44778724e0",
        "version": null,
        "date": "2026-11-17"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": 8,
        "total": 8
      },
      "active": false,
      "chain": {
        "total": 8,
        "landed": 8,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": false,
        "done": true,
        "current": [],
        "next": null,
        "units": [
          {
            "n": 1,
            "issue": 21,
            "name": "Preparation",
            "state": "done"
          },
          {
            "n": 2,
            "issue": 22,
            "name": "Transfer rehearsal",
            "state": "done"
          },
          {
            "n": 3,
            "issue": 23,
            "name": "KotlinBottools rewrite and swap",
            "state": "done"
          },
          {
            "n": 4,
            "issue": 24,
            "name": "Repository hygiene",
            "state": "done"
          },
          {
            "n": 5,
            "issue": 25,
            "name": "Make KotlinBottools public",
            "state": "done"
          },
          {
            "n": 6,
            "issue": 26,
            "name": "Rewrite GKB2 and GKB",
            "state": "done"
          },
          {
            "n": 7,
            "issue": 27,
            "name": "Rewrite BotTools and the private repositories",
            "state": "done"
          },
          {
            "n": 8,
            "issue": 28,
            "name": "Residual report and cleanup",
            "state": "done"
          }
        ]
      },
      "systemName": "",
      "run": null,
      "group": "1",
      "order": 1
    },
    {
      "issue": 3,
      "title": "Phase 1 — Build skeleton: multi-module build, conventions, CI and repository scaffolding",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 2,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-17T02:36:57Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 4,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-25T20:43:58Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/3-phase-1-build-skeleton/dashboard.html",
      "folder": "1-bottools-consolidation/3-phase-1-build-skeleton/",
      "branch": null,
      "system": "build-and-ci-skeleton",
      "step": "landed",
      "detail": "Landed in PR #61.",
      "since": "2026-12-06T05:18:03Z",
      "updated": "2026-12-06T05:18:03Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-05",
          "at": "2026-12-05T12:27:51Z",
          "findings": {
            "test": 8,
            "code": 2
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/3-phase-1-build-skeleton/ca070e8d/tests/index.html",
          "note": "Changes requested on four Rows: the workflows, the project site, the quality gates and the multi-module build. The CI workflow's check of the published artifacts counts every entry of the artifact folder, so the Maven Local metadata file beside the version folder fails it on every run. The project site links four modules' API pages that are never generated. No integration test drives the Java floor check's failure path through its real wiring, and three small cases are untested. Where the build-logic tests that read files, resolve a repository or test pure helpers belong, and the absence of gating tests for the new code, need a decision."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-05",
          "at": "2026-12-05T13:50:14Z",
          "findings": {
            "test": 3,
            "code": 2
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/3-phase-1-build-skeleton/949b5d33/tests/index.html",
          "note": "Changes requested on four Rows: the umbrella, the quality gates, the project site and the workflows. Every finding of the first review is resolved and the fixes brought no defect. Five smaller changes remain: the umbrella guards take every file under a module's source folder, not only its Kotlin files, so a stray file there would fail the umbrella's check; one line of the allowlist controls script lost a space; the umbrella's documentation check has no failing case in a real build and no case for its count of further violations; and the project site has no check of its accessibility."
        },
        {
          "pass": 3,
          "verdict": "changes-requested",
          "date": "2026-12-05",
          "at": "2026-12-05T14:24:52Z",
          "findings": {
            "test": 7,
            "code": 2
          },
          "route": "on-the-spot",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/3-phase-1-build-skeleton/dda89436/tests/index.html",
          "note": "Changes requested on five Rows, every one minor: the umbrella, the quality gates, the project site, the workflows and the toolchain. Every finding of the second review is resolved. Nine minor changes remain, fixed on the spot with no further review: the Java floor check counts any file in a module's source folder as source, so a placeholder file there would fail the build; the umbrella guards' filter of Kotlin files has no test, and the configuration-cache fixture lacks it; the published POM's metadata is not checked; the site check accepts any API link and checks neither headings nor the targets of aria-controls; no gating test ties the GitHub Pages workflow's published folders to the site check; three gating tests take their test annotation from another library than the plan names; and four tests of the test support classes are missing from the as-built record.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 61,
        "merge": "24d579d73e4191c581b318b95338f71532ab3ea0",
        "version": null,
        "date": "2026-12-05"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "landedWith": {
        "pr": 61,
        "issues": [
          29,
          33,
          57
        ]
      },
      "systemName": "Build and CI skeleton",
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
      "group": "1",
      "order": 2
    },
    {
      "issue": 4,
      "title": "Phase 2 — Core foundation: ids, failures, settings, storage ports and configuration",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 3,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-05T17:18:51Z",
          "build": "pre-built",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 5,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 6,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 7,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 8,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/4-phase-2-core-foundation/dashboard.html",
      "folder": "1-bottools-consolidation/4-phase-2-core-foundation/",
      "branch": null,
      "system": null,
      "step": "landed",
      "detail": "Landed: 9 of 9 units, the last #72 in PR #93.",
      "since": "2026-12-25T20:43:57Z",
      "updated": "2026-12-25T20:56:59Z",
      "qa": [],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 93,
        "merge": "9af37daa20231e69b41b8e7ef01e8dfc0a0eaeee",
        "version": null,
        "date": "2026-12-25"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": 9,
        "total": 9
      },
      "active": false,
      "chain": {
        "total": 9,
        "landed": 9,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": false,
        "done": true,
        "current": [],
        "next": null,
        "units": [
          {
            "n": 1,
            "issue": 64,
            "name": "Failure foundations",
            "state": "done"
          },
          {
            "n": 2,
            "issue": 65,
            "name": "Unpublished test fixtures",
            "state": "done"
          },
          {
            "n": 3,
            "issue": 66,
            "name": "Ids and names",
            "state": "done"
          },
          {
            "n": 4,
            "issue": 67,
            "name": "Text codecs",
            "state": "done"
          },
          {
            "n": 5,
            "issue": 68,
            "name": "Logging events",
            "state": "done"
          },
          {
            "n": 6,
            "issue": 69,
            "name": "Keyed stores",
            "state": "done"
          },
          {
            "n": 7,
            "issue": 70,
            "name": "Typed settings",
            "state": "done"
          },
          {
            "n": 8,
            "issue": 71,
            "name": "Subscriptions and erasure",
            "state": "done"
          },
          {
            "n": 9,
            "issue": 72,
            "name": "Configuration",
            "state": "done"
          }
        ]
      },
      "systemName": "KotlinBottools, Build and CI skeleton, Storage, Bot runtime, Failure model and Result helpers, Ids and names, Text parsing and codecs, Settings, Logging events",
      "run": null,
      "group": "1",
      "order": 3
    },
    {
      "issue": 5,
      "title": "Phase 3 — Command model: definitions, validation, typed invocation, dispatch and help",
      "state": "OPEN",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 68,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-23T21:20:11Z",
          "build": "pre-built",
          "locality": "local-repository"
        },
        {
          "issue": 70,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-25T06:48:35Z",
          "build": "pre-built",
          "locality": "local-repository"
        },
        {
          "issue": 4,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-25T20:43:58Z",
          "build": "pre-built",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 97,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 96,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 1,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 7,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": "1-bottools-consolidation/5-phase-3-command-model/dashboard.html",
      "folder": "1-bottools-consolidation/5-phase-3-command-model/",
      "branch": null,
      "system": null,
      "step": "implementation",
      "detail": "4 of 21 units landed; #114 complete, awaiting its landing; #115 up next.",
      "since": "2026-12-28T23:24:28Z",
      "updated": "2026-12-31T15:28:33Z",
      "qa": [],
      "qaMax": 3,
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "partial",
        "landed": 4,
        "total": 21
      },
      "active": false,
      "chain": {
        "total": 21,
        "landed": 4,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": false,
        "done": false,
        "current": [
          {
            "issue": 114,
            "slug": "command-access",
            "step": "document"
          }
        ],
        "next": {
          "issue": 115,
          "slug": "command-checks",
          "blockedBy": [
            {
              "issue": 114
            }
          ]
        },
        "units": [
          {
            "n": 1,
            "issue": 110,
            "name": "Command options",
            "state": "done"
          },
          {
            "n": 2,
            "issue": 111,
            "name": "Command definitions",
            "state": "done"
          },
          {
            "n": 3,
            "issue": 112,
            "name": "Open command classes",
            "state": "done"
          },
          {
            "n": 4,
            "issue": 113,
            "name": "Registration",
            "state": "done"
          },
          {
            "n": 5,
            "issue": 114,
            "name": "Access",
            "state": "current"
          },
          {
            "n": 6,
            "issue": 115,
            "name": "Checks and cooldown",
            "state": "todo"
          },
          {
            "n": 7,
            "issue": 116,
            "name": "Prefix, aliases and paths",
            "state": "todo"
          },
          {
            "n": 8,
            "issue": 117,
            "name": "Argument parser",
            "state": "todo"
          },
          {
            "n": 9,
            "issue": 118,
            "name": "Personal settings",
            "state": "todo"
          },
          {
            "n": 10,
            "issue": 119,
            "name": "Context and replies",
            "state": "todo"
          },
          {
            "n": 11,
            "issue": 120,
            "name": "Dispatcher",
            "state": "todo"
          },
          {
            "n": 12,
            "issue": 121,
            "name": "JDA adapters",
            "state": "todo"
          },
          {
            "n": 13,
            "issue": 122,
            "name": "Fake context",
            "state": "todo"
          },
          {
            "n": 14,
            "issue": 123,
            "name": "Help",
            "state": "todo"
          },
          {
            "n": 15,
            "issue": 124,
            "name": "Commands for a setting",
            "state": "todo"
          },
          {
            "n": 16,
            "issue": 125,
            "name": "Commands for a person's own setting",
            "state": "todo"
          },
          {
            "n": 17,
            "issue": 126,
            "name": "Suggestions",
            "state": "todo"
          },
          {
            "n": 18,
            "issue": 127,
            "name": "Context menus",
            "state": "todo"
          },
          {
            "n": 19,
            "issue": 128,
            "name": "Component routes",
            "state": "todo"
          },
          {
            "n": 20,
            "issue": 129,
            "name": "Stored state of a component",
            "state": "todo"
          },
          {
            "n": 21,
            "issue": 130,
            "name": "Channel reservation",
            "state": "todo"
          }
        ]
      },
      "systemName": "Command model, Settings, KotlinBottools, Bot runtime, Logging events, Build and CI skeleton, Outbound HTTP, Stats framework, Plugins",
      "run": null,
      "group": "1",
      "order": 4
    },
    {
      "issue": 6,
      "title": "Phase 4 — SQLite storage: migrations, erasure and backups",
      "state": "OPEN",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 68,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-23T21:20:11Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 71,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T15:34:42Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 4,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-25T20:43:58Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 97,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 96,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 1,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 5,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 4,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 2,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "storage",
      "step": null,
      "detail": "Filed as #6; its run has not started. It starts next.",
      "qa": [],
      "qaMax": null,
      "status": "next",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "next": true,
      "blockedBy": [],
      "systemName": "Storage",
      "run": null,
      "group": "1",
      "order": 5
    },
    {
      "issue": 7,
      "title": "Phase 5 — Bot runtime: plugins, events, gateway, jobs, registration and built-in commands",
      "state": "OPEN",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 70,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-25T06:48:35Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 71,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T15:34:42Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 72,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-25T20:43:58Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 5,
          "state": "OPEN",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 4,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-25T20:43:58Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 97,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 96,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 1,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 5,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 2,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 15,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 14,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 13,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 12,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 11,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 10,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "bot-runtime",
      "step": null,
      "detail": "Filed as #7; its run has not started. It starts once #5 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Bot runtime",
      "run": null,
      "group": "1",
      "order": 6
    },
    {
      "issue": 8,
      "title": "Phase 6a — HTTP call surface: the bottools-http API, endpoint vocabulary, failures and test fake",
      "state": "OPEN",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 65,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-22T14:50:39Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 64,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T09:31:46Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 4,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-25T20:43:58Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 97,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 96,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 1,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 2,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 15,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 14,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 10,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 9,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "outbound-http",
      "step": null,
      "detail": "Filed as #8; its run has not started. No other unit blocks it.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Outbound HTTP",
      "run": null,
      "group": "1",
      "order": 7
    },
    {
      "issue": 9,
      "title": "Phase 6b — WebTools adapter: the internal adapter, strict pins and alignment checks",
      "state": "OPEN",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 55,
          "repo": "SpartanLaboratories/WebTools",
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-07T04:54:24Z",
          "build": "clear",
          "locality": "local-organization"
        },
        {
          "issue": 8,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 2,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 97,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 96,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 1,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 3,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 15,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 14,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 10,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "kotlinbottools",
      "step": null,
      "detail": "Filed as #9; its run has not started. It starts once #8 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "KotlinBottools",
      "run": null,
      "group": "1",
      "order": 8
    },
    {
      "issue": 96,
      "title": "What MagicBot's design still needs from the library",
      "state": "OPEN",
      "created": "2026-12-26",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 9,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 8,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 7,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 6,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 5,
          "state": "OPEN",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 97,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "kotlinbottools",
      "step": null,
      "detail": "Filed as #96, a tracking issue; its run has not started. It starts once #5, #6, #7, #8 and #9 have landed, and comes after MagicBot's design.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "KotlinBottools",
      "run": null,
      "group": "1",
      "order": 9
    },
    {
      "issue": 10,
      "title": "Phase 7 — Stats provider framework: provider SPI, account links, match tracker and game news",
      "state": "OPEN",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 9,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 8,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 7,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 97,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 8,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 7,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 6,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 4,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 3,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "stats-framework",
      "step": null,
      "detail": "Filed as #10; its run has not started. It starts once #7, #8 and #9 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Stats framework",
      "run": null,
      "group": "1",
      "order": 10
    },
    {
      "issue": 11,
      "title": "Phase 8 — Reaction-roles plugin, with the default role and welcome message on join",
      "state": "OPEN",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 7,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 5,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 97,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 4,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "plugins",
      "step": null,
      "detail": "Filed as #11; its run has not started. It starts once #7 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Plugins",
      "run": null,
      "group": "1",
      "order": 11
    },
    {
      "issue": 12,
      "title": "Phase 9 — Math plugin",
      "state": "OPEN",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 7,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 5,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 97,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "plugins",
      "step": null,
      "detail": "Filed as #12; its run has not started. It starts once #7 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Plugins",
      "run": null,
      "group": "1",
      "order": 12
    },
    {
      "issue": 13,
      "title": "Phase 10 — Admin plugin: typed get and set over guild settings",
      "state": "OPEN",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 7,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 5,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 97,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "plugins",
      "step": null,
      "detail": "Filed as #13; its run has not started. It starts once #7 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Plugins",
      "run": null,
      "group": "1",
      "order": 13
    },
    {
      "issue": 14,
      "title": "Phase 11 — Weather plugin: conditions and forecast from Open-Meteo",
      "state": "OPEN",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 9,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 8,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 7,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 5,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 97,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "plugins",
      "step": null,
      "detail": "Filed as #14; its run has not started. It starts once #7, #8 and #9 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Plugins",
      "run": null,
      "group": "1",
      "order": 14
    },
    {
      "issue": 15,
      "title": "Phase 12 — Feeds plugin: RSS and Atom subscriptions with content safeguards",
      "state": "OPEN",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 9,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 8,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 7,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 5,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 97,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "plugins",
      "step": null,
      "detail": "Filed as #15; its run has not started. It starts once #7, #8 and #9 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Plugins",
      "run": null,
      "group": "1",
      "order": 15
    },
    {
      "issue": 97,
      "title": "Ready for 1.0.0: the tiers settled and `legacy/` removed",
      "state": "OPEN",
      "created": "2026-12-26",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 5,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 4,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 3,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 2,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 89,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-28T00:38:43Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 15,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 14,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 13,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 12,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 11,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 10,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 96,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 9,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 8,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 7,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 6,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 5,
          "state": "OPEN",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 10,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "kotlinbottools",
      "step": null,
      "detail": "Filed as #97; its run has not started. It starts once #5 to #15, #89 and #96 have landed, and SpartanLaboratories/MagicBot#2 to SpartanLaboratories/MagicBot#5 with them.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "KotlinBottools",
      "run": null,
      "group": "1",
      "order": 16
    },
    {
      "issue": 16,
      "title": "Phase 17 — Release 1.0.0 to Maven Central",
      "state": "OPEN",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 10,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 47,
          "repo": "SpartanLaboratories/.github",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 89,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-28T00:38:43Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 97,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 5,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 4,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 3,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 2,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 55,
          "repo": "SpartanLaboratories/WebTools",
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-07T04:54:24Z",
          "build": "clear",
          "locality": "local-organization"
        },
        {
          "issue": 15,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 14,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 13,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 12,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 11,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 10,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 9,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 8,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 7,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 6,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 5,
          "state": "OPEN",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 4,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-25T20:43:58Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 3,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-05T17:18:51Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 2,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-17T02:36:57Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 11,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 6,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 18,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 17,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "kotlinbottools",
      "step": null,
      "detail": "Filed as #16; its run has not started. It starts once #97 has landed with everything it waits for, and SpartanLaboratories/.github#47 and SpartanLaboratories/MagicBot#10, the live check, have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "KotlinBottools",
      "run": null,
      "group": "1",
      "order": 17
    },
    {
      "issue": 98,
      "title": "Archive the predecessor repositories",
      "state": "OPEN",
      "created": "2026-12-26",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 11,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        }
      ],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "kotlinbottools",
      "step": null,
      "detail": "Filed as #98; its run has not started. It starts once SpartanLaboratories/MagicBot#11, MagicBot `1.0.0`, has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "KotlinBottools",
      "run": null,
      "group": "1",
      "order": 18
    },
    {
      "issue": 17,
      "title": "Phase 18 — Published test fixtures for plugin and provider authors (Experimental)",
      "state": "OPEN",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 16,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 99,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "kotlinbottools",
      "step": null,
      "detail": "Filed as #17; its run has not started. It starts once #16 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "KotlinBottools",
      "run": null,
      "group": "1",
      "order": 19
    },
    {
      "issue": 99,
      "title": "Release the published test fixtures to Maven Central",
      "state": "OPEN",
      "created": "2026-12-26",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 17,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 12,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "kotlinbottools",
      "step": null,
      "detail": "Filed as #99; its run has not started. It starts once #17 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "KotlinBottools",
      "run": null,
      "group": "1",
      "order": 20
    },
    {
      "issue": 100,
      "title": "The economy and achievements capabilities leave Experimental",
      "state": "OPEN",
      "created": "2026-12-26",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 8,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 7,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        }
      ],
      "blocks": [
        {
          "issue": 101,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "stats-framework",
      "step": null,
      "detail": "Filed as #100; its run has not started. It starts once SpartanLaboratories/MagicBot#7 and SpartanLaboratories/MagicBot#8 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Stats framework",
      "run": null,
      "group": "1",
      "order": 21
    },
    {
      "issue": 18,
      "title": "Phase 19 — Poker plugin: playable Texas hold 'em (Experimental)",
      "state": "OPEN",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 16,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 101,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "plugins",
      "step": null,
      "detail": "Filed as #18; its run has not started. It starts once #16 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Plugins",
      "run": null,
      "group": "1",
      "order": 22
    },
    {
      "issue": 101,
      "title": "Release the poker plugin and the two settled capabilities to Maven Central",
      "state": "OPEN",
      "created": "2026-12-26",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 18,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 100,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 13,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "kotlinbottools",
      "step": null,
      "detail": "Filed as #101; its run has not started. It starts once #100 and #18 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "KotlinBottools",
      "run": null,
      "group": "1",
      "order": 23
    },
    {
      "issue": 110,
      "title": "Phase 3 · 1 — Command options: typed keys, their factories and the binding of one value",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 111,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-29T22:45:51Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/5-phase-3-command-model/110-command-options/dashboard.html",
      "folder": "1-bottools-consolidation/5-phase-3-command-model/110-command-options/",
      "branch": null,
      "system": "command-model",
      "step": "landed",
      "detail": "Landed in PR #132.",
      "since": "2026-12-29T05:04:21Z",
      "updated": "2026-12-29T05:04:21Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-29",
          "at": "2026-12-29T03:19:57Z",
          "findings": {
            "test": 5,
            "code": 0
          },
          "severity": {
            "minor": 4,
            "other": 1
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "note": "All 863 tests of `bottools-core` pass, and the code has no finding. The five findings are gaps in the tests, four of them minor: the gating set, the quick smoke check, covers too little; no case has a role id that is not equal, a choice name outside ASCII, or minus zero typed where zero is a choice; and some test names do not state the behaviour they check. They touch the tests of the options. A second review follows the fixes."
        },
        {
          "pass": 2,
          "verdict": "approved",
          "date": "2026-12-29",
          "at": "2026-12-29T03:27:34Z",
          "findings": {
            "test": 0,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 0
          },
          "note": "No finding, neither in the tests nor in the code. All 867 tests of `bottools-core` pass, and the changed tests fail when the behaviour they cover is broken."
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 132,
        "merge": "49de9f355a887e89abf6bb86895eeca8dbc98e00",
        "version": null,
        "date": "2026-12-29"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Command model",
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
      },
      "group": "5",
      "order": 1
    },
    {
      "issue": 111,
      "title": "Phase 3 · 2 — Command definitions: one description, the builder's scope, parts and the freeze",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 110,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-29T04:59:08Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 119,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 114,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-31T19:04:36Z",
          "hold": "enables"
        },
        {
          "issue": 112,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-30T23:50:49Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/5-phase-3-command-model/111-command-definition/dashboard.html",
      "folder": "1-bottools-consolidation/5-phase-3-command-model/111-command-definition/",
      "branch": null,
      "system": "command-model",
      "step": "landed",
      "detail": "Landed in PR #138.",
      "since": "2026-12-29T22:53:46Z",
      "updated": "2026-12-29T22:53:46Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-29",
          "at": "2026-12-29T20:55:30Z",
          "findings": {
            "test": 11,
            "code": 0
          },
          "severity": {
            "minor": 1,
            "other": 10
          },
          "route": "remediation",
          "note": "The code review has no finding, and all 1007 tests that ran passed, in 141 classes. The eleven findings, one of them minor, all ask for work on the tests: ready-made parts combined with inherited settings, with siblings and with other faults; guarantees that only the documentation states; and clearer names."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-29",
          "at": "2026-12-29T21:06:08Z",
          "findings": {
            "test": 0,
            "code": 2
          },
          "severity": {
            "minor": 0,
            "other": 2
          },
          "route": "remediation",
          "note": "The test audit is clean, and all eleven earlier findings are closed. The code review asks for two things, neither in the main code: the case in which many threads close one seal rarely notices a seal that is not atomic, and one sentence of the as-built record is not true of two gating cases. All 1024 tests that ran passed, in 143 classes."
        },
        {
          "pass": 3,
          "verdict": "approved",
          "date": "2026-12-29",
          "at": "2026-12-29T21:18:53Z",
          "findings": {
            "test": 0,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 0
          },
          "note": "Neither the test audit nor the code review has a finding. The seal case failed in 20 of 20 runs against each of two seals that are not atomic, and never against the real one. All 1024 tests of the changed module and the two that depend on it passed, in 143 classes."
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 138,
        "merge": "30b90acc6b837ca3fa5733ee4851781d65a39d6b",
        "version": null,
        "date": "2026-12-29"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Command model",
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
      },
      "group": "5",
      "order": 2
    },
    {
      "issue": 112,
      "title": "Phase 3 · 3 — The open command classes: groups, leaves and the one-function command",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 111,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-29T22:45:51Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 122,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 113,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-31T05:42:36Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/5-phase-3-command-model/112-command-classes/dashboard.html",
      "folder": "1-bottools-consolidation/5-phase-3-command-model/112-command-classes/",
      "branch": null,
      "system": "command-model",
      "step": "landed",
      "detail": "Landed in PR #140.",
      "since": "2026-12-30T23:56:45Z",
      "updated": "2026-12-30T23:56:45Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-30",
          "at": "2026-12-30T20:57:49Z",
          "findings": {
            "test": 5,
            "code": 0
          },
          "severity": {
            "minor": 1,
            "other": 4
          },
          "route": "re-plan-then-remediation",
          "note": "The code review has no finding, and all 1154 tests that ran passed, in 163 classes. The five findings, one of them minor, all ask for work on the tests: the server-only class in the gating set, and its freeze; one command shared by the trees of several threads; a handler called across modules; and clearer names. The plan is taken up again beside the fixes, to settle what a test across modules can show while nothing outside `bottools-core` can run a handler. A second review follows."
        },
        {
          "pass": 2,
          "verdict": "approved",
          "date": "2026-12-30",
          "at": "2026-12-30T21:12:36Z",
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
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 140,
        "merge": "7cabb6e9ac92b7c84a6c7e6854b464b94b353167",
        "version": null,
        "date": "2026-12-30"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Command model",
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
      },
      "group": "5",
      "order": 3
    },
    {
      "issue": 113,
      "title": "Phase 3 · 4 — Registration: Discord's rules as violations, and the projection to JDA's command data",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 112,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-30T23:50:49Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 127,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 126,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 116,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/5-phase-3-command-model/113-command-registration/dashboard.html",
      "folder": "1-bottools-consolidation/5-phase-3-command-model/113-command-registration/",
      "branch": null,
      "system": "command-model",
      "step": "landed",
      "detail": "Landed in PR #142.",
      "since": "2026-12-31T05:46:40Z",
      "updated": "2026-12-31T05:46:40Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-31",
          "at": "2026-12-31T04:19:55Z",
          "findings": {
            "documentation": 0,
            "test": 3,
            "code": 0
          },
          "severity": {
            "minor": 3,
            "other": 0
          },
          "route": "on-the-spot",
          "note": "The code review has no finding, and all 1116 tests pass. The three findings, all minor, are gaps in the tests. The limit of 8,000 characters had no case for a choice that a parser reads, nor for one of a number option. The test of a definition at every limit held no character outside Unicode's basic plane. The smoke test of the registration stated a level and never looked at it. They touch the tests of Discord's rules and the default permission. The fixes were made on the spot.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 142,
        "merge": "f6d7f94ebf20c86d4dcfcc38ccfb242213492b72",
        "version": null,
        "date": "2026-12-31"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Command model",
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
      },
      "group": "5",
      "order": 4
    },
    {
      "issue": 114,
      "title": "Phase 3 · 5 — Who may run a command: the decision, the lock and the grants seam",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 111,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-29T22:45:51Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 119,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 115,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/5-phase-3-command-model/114-command-access/dashboard.html",
      "folder": "1-bottools-consolidation/5-phase-3-command-model/114-command-access/",
      "branch": "feat/issue-114-command-access",
      "system": "command-model",
      "step": "document",
      "detail": "Document: 7 of 7 stages done; every stage done.",
      "since": "2026-12-31T18:27:02Z",
      "updated": "2026-12-31T18:52:44Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "approved",
          "date": "2026-12-31",
          "at": "2026-12-31T15:28:33Z",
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
      "status": "complete",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "planned",
        "landed": null,
        "total": null
      },
      "active": true,
      "systemName": "Command model",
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
      },
      "group": "5",
      "order": 5
    },
    {
      "issue": 115,
      "title": "Phase 3 · 6 — Checks before a handler: server only, the owner, the bot's permissions, the plugin's switch and the cooldown",
      "state": "OPEN",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 114,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-31T19:04:36Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 120,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "command-model",
      "step": null,
      "detail": "Filed as #115; its run has not started. It starts once #114 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "next",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "next": true,
      "blockedBy": [
        {
          "issue": 114
        }
      ],
      "systemName": "Command model",
      "run": null,
      "group": "5",
      "order": 6
    },
    {
      "issue": 116,
      "title": "Phase 3 · 7 — Typed commands: the prefix policy, aliases and path resolution",
      "state": "OPEN",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 113,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-31T05:42:36Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 117,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "command-model",
      "step": null,
      "detail": "Filed as #116; its run has not started. No other unit blocks it.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Command model",
      "run": null,
      "group": "5",
      "order": 7
    },
    {
      "issue": 117,
      "title": "Phase 3 · 8 — Typed commands: the argument parser",
      "state": "OPEN",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 116,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 120,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "command-model",
      "step": null,
      "detail": "Filed as #117; its run has not started. It starts once #116 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Command model",
      "run": null,
      "group": "5",
      "order": 8
    },
    {
      "issue": 118,
      "title": "Phase 3 · 9 — Typed access to a person's own value in the key-value store",
      "state": "OPEN",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 125,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "settings",
      "step": null,
      "detail": "Filed as #118; its run has not started. No other unit blocks it.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Settings",
      "run": null,
      "group": "5",
      "order": 9
    },
    {
      "issue": 119,
      "title": "Phase 3 · 10 — The command context: replies, and acknowledgement on a deadline",
      "state": "OPEN",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 114,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-31T19:04:36Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 111,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-29T22:45:51Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 120,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "command-model",
      "step": null,
      "detail": "Filed as #119; its run has not started. It starts once #114 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Command model",
      "run": null,
      "group": "5",
      "order": 10
    },
    {
      "issue": 120,
      "title": "Phase 3 · 11 — The dispatcher: one path from an invocation to its handler",
      "state": "OPEN",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 119,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 117,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 115,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 131,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 122,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 121,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "command-model",
      "step": null,
      "detail": "Filed as #120; its run has not started. It starts once #115, #117 and #119 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Command model",
      "run": null,
      "group": "5",
      "order": 11
    },
    {
      "issue": 121,
      "title": "Phase 3 · 12 — The JDA adapters: events in, replies out",
      "state": "OPEN",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 120,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 128,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 127,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 126,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "command-model",
      "step": null,
      "detail": "Filed as #121; its run has not started. It starts once #120 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Command model",
      "run": null,
      "group": "5",
      "order": 12
    },
    {
      "issue": 122,
      "title": "Phase 3 · 13 — The fake context, and the proof that invocations do not interfere",
      "state": "OPEN",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 120,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 112,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-30T23:50:49Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 130,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 128,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 127,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 126,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 124,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 123,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "command-model",
      "step": null,
      "detail": "Filed as #122; its run has not started. It starts once #120 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Command model",
      "run": null,
      "group": "5",
      "order": 13
    },
    {
      "issue": 123,
      "title": "Phase 3 · 14 — Help generated from the tree",
      "state": "OPEN",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 122,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "command-model",
      "step": null,
      "detail": "Filed as #123; its run has not started. It starts once #122 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Command model",
      "run": null,
      "group": "5",
      "order": 14
    },
    {
      "issue": 124,
      "title": "Phase 3 · 15 — Commands for a setting: the five verbs and the property command",
      "state": "OPEN",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 122,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 125,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "command-model",
      "step": null,
      "detail": "Filed as #124; its run has not started. It starts once #122 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Command model",
      "run": null,
      "group": "5",
      "order": 15
    },
    {
      "issue": 125,
      "title": "Phase 3 · 16 — Commands for a person's own setting",
      "state": "OPEN",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 124,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 118,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "command-model",
      "step": null,
      "detail": "Filed as #125; its run has not started. It starts once #118 and #124 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Command model",
      "run": null,
      "group": "5",
      "order": 16
    },
    {
      "issue": 126,
      "title": "Phase 3 · 17 — Suggestions while a person types",
      "state": "OPEN",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 122,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 121,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 113,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-31T05:42:36Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "command-model",
      "step": null,
      "detail": "Filed as #126; its run has not started. It starts once #121 and #122 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Command model",
      "run": null,
      "group": "5",
      "order": 17
    },
    {
      "issue": 127,
      "title": "Phase 3 · 18 — Context-menu entries: a person's and a message's menu",
      "state": "OPEN",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 122,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 121,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 113,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-31T05:42:36Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "command-model",
      "step": null,
      "detail": "Filed as #127; its run has not started. It starts once #121 and #122 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Command model",
      "run": null,
      "group": "5",
      "order": 18
    },
    {
      "issue": 128,
      "title": "Phase 3 · 19 — Component routes: buttons and select menus routed by id",
      "state": "OPEN",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 122,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 121,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 129,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "command-model",
      "step": null,
      "detail": "Filed as #128; its run has not started. It starts once #121 and #122 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Command model",
      "run": null,
      "group": "5",
      "order": 19
    },
    {
      "issue": 129,
      "title": "Phase 3 · 20 — Stored state for a component, with an expiry",
      "state": "OPEN",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 128,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "command-model",
      "step": null,
      "detail": "Filed as #129; its run has not started. It starts once #128 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Command model",
      "run": null,
      "group": "5",
      "order": 20
    },
    {
      "issue": 130,
      "title": "Phase 3 · 21 — Channel reservation: a typed shorthand for one group in one channel",
      "state": "OPEN",
      "created": "2026-12-28",
      "parent": 5,
      "waitsOn": [
        {
          "issue": 122,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "command-model",
      "step": null,
      "detail": "Filed as #130; its run has not started. It starts once #122 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Command model",
      "run": null,
      "group": "5",
      "order": 21
    },
    {
      "issue": 94,
      "title": "Roadmap: bottools and MagicBot",
      "state": "OPEN",
      "created": "2026-12-25",
      "parent": null,
      "spans": "repositories",
      "waitsOn": [
        {
          "issue": 9,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 1,
          "repo": "SpartanLaboratories/MagicBot",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 1,
          "state": "OPEN",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 89,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-28T00:38:43Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 83,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-27T17:57:01Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 91,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-27T07:09:50Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 67,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 47,
          "repo": "SpartanLaboratories/.github",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 36,
          "repo": "SpartanLaboratories/.github",
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T16:22:40Z",
          "build": "clear",
          "locality": "local-organization"
        }
      ],
      "blocks": [],
      "board": "94-bottools-and-magicbot/dashboard.html",
      "folder": "94-bottools-and-magicbot/",
      "branch": null,
      "system": null,
      "step": "implementation",
      "detail": "4 of 9 units landed; #1 in progress; SpartanLaboratories/.github#47 up next.",
      "since": "2026-12-26T16:22:39Z",
      "updated": "2026-12-28T00:40:30Z",
      "qa": [],
      "qaMax": 3,
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "partial",
        "landed": 4,
        "total": 9
      },
      "active": false,
      "chain": {
        "total": 9,
        "landed": 4,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": false,
        "done": false,
        "current": [
          {
            "issue": 1,
            "slug": "bottools",
            "step": "implementation"
          }
        ],
        "next": {
          "issue": 47,
          "repo": "SpartanLaboratories/.github",
          "slug": "snapshots",
          "blockedBy": []
        },
        "units": [
          {
            "n": 1,
            "issue": 36,
            "repo": "SpartanLaboratories/.github",
            "name": "The release process and the publishing plugin",
            "state": "done"
          },
          {
            "n": 2,
            "issue": 47,
            "repo": "SpartanLaboratories/.github",
            "name": "A library's snapshots, published on a schedule",
            "state": "todo"
          },
          {
            "n": 3,
            "issue": 67,
            "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
            "name": "The framework's plugin for a JVM application",
            "state": "todo"
          },
          {
            "n": 4,
            "issue": 91,
            "name": "`TextCodecs.list` and an item whose stored form is empty",
            "state": "done"
          },
          {
            "n": 5,
            "issue": 83,
            "name": "The logo and the version row on the site's dark headers",
            "state": "done"
          },
          {
            "n": 6,
            "issue": 89,
            "name": "The library's build on the framework",
            "state": "done"
          },
          {
            "n": 7,
            "issue": 1,
            "name": "The library: `bottools` to `1.0.0` and after",
            "state": "current"
          },
          {
            "n": 8,
            "issue": 1,
            "repo": "SpartanLaboratories/MagicBot",
            "name": "MagicBot: its design, its phases and its `1.0.0`",
            "state": "todo"
          },
          {
            "n": 9,
            "issue": 9,
            "repo": "SpartanLaboratories/MagicBot",
            "name": "MagicBot's one site",
            "state": "todo"
          }
        ]
      },
      "systemName": "KotlinBottools, Build and CI skeleton, Text parsing and codecs, Another repository",
      "run": null,
      "group": "94",
      "order": 0
    },
    {
      "issue": 21,
      "title": "Phase 0 · 1 — Preparation: pinned tools, workspace, backup mirrors, legacy data copy and manifests",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "parent": 2,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 22,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-10T00:15:13Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/2-phase-0-history-rewrite/21-preparation/dashboard.html",
      "folder": "1-bottools-consolidation/2-phase-0-history-rewrite/21-preparation/",
      "branch": null,
      "system": "kotlinbottools",
      "step": "landed",
      "detail": "Landed in PR #30.",
      "since": "2026-11-08T23:23:04Z",
      "updated": "2026-11-08T23:23:04Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-11-08",
          "at": "2026-11-08T22:40:00Z",
          "findings": {
            "test": 6,
            "code": 5
          },
          "severity": {
            "minor": 9,
            "other": 2
          },
          "route": "re-plan-then-remediation"
        },
        {
          "pass": 2,
          "verdict": "running",
          "date": "2026-11-08",
          "at": "2026-11-08T22:40:31Z",
          "findings": {}
        },
        {
          "pass": 3,
          "verdict": "changes-requested",
          "date": "2026-11-08",
          "at": "2026-11-08T22:57:17Z",
          "findings": {
            "test": 0,
            "code": 3
          },
          "severity": {
            "minor": 3,
            "other": 0
          },
          "route": "on-the-spot"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 30,
        "merge": "3b62b678be429c4a59ac0d08c5449a0bd6c50ea8",
        "version": null,
        "date": "2026-11-08"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "KotlinBottools",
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
      },
      "group": "other",
      "order": 0
    },
    {
      "issue": 22,
      "title": "Phase 0 · 2 — Transfer rehearsal on two throwaway repositories",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "parent": 2,
      "waitsOn": [
        {
          "issue": 21,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-08T23:23:05Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 23,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-11T16:05:45Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/2-phase-0-history-rewrite/22-transfer-rehearsal/dashboard.html",
      "folder": "1-bottools-consolidation/2-phase-0-history-rewrite/22-transfer-rehearsal/",
      "branch": null,
      "system": "repository-swap",
      "step": "landed",
      "detail": "Landed in PR #31.",
      "since": "2026-11-10T00:15:12Z",
      "updated": "2026-11-10T00:15:12Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-11-09",
          "at": "2026-11-09T07:17:29Z",
          "findings": {},
          "severity": {
            "minor": 13,
            "other": 3
          },
          "note": "Every acceptance criterion is met and no recorded result is untrue; the self-test leaves the result gate and the failure paths of the post checks unchecked. Test check: 14 findings, 3 of them not minor; code check: 2 minor; the 87 self-test checks passed."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-11-09",
          "at": "2026-11-09T07:47:51Z",
          "findings": {},
          "severity": {
            "minor": 6,
            "other": 0
          },
          "route": "on-the-spot",
          "note": "The tool is unchanged and its 87 self-test checks pass; the known-gaps record for the next unit needed six small wording additions, made in place. Test check: no findings; code check: 6 minor, all wording.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 31,
        "merge": "9af27b286ede1c153ff4e0d6f034fbc872996c15",
        "version": null,
        "date": "2026-11-10"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Repository swap",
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
      },
      "group": "other",
      "order": 1
    },
    {
      "issue": 23,
      "title": "Phase 0 · 3 — KotlinBottools: rewrite with path scrub, fresh repository, number-preserving swap and clone realignment",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "parent": 2,
      "waitsOn": [
        {
          "issue": 22,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-10T00:15:13Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 26,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-13T09:38:30Z",
          "hold": "enables"
        },
        {
          "issue": 24,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-12T04:10:04Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/2-phase-0-history-rewrite/23-kotlinbottools-rewrite-and-swap/dashboard.html",
      "folder": "1-bottools-consolidation/2-phase-0-history-rewrite/23-kotlinbottools-rewrite-and-swap/",
      "branch": null,
      "system": "kotlinbottools",
      "step": "landed",
      "detail": "Landed in PR #32.",
      "since": "2026-11-11T16:05:44Z",
      "updated": "2026-11-11T16:05:44Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-11-11",
          "at": "2026-11-11T14:08:08Z",
          "findings": {
            "test": 2,
            "code": 3
          },
          "severity": {
            "minor": 5,
            "other": 0
          },
          "route": "on-the-spot",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/2-phase-0-history-rewrite/23-kotlinbottools-rewrite-and-swap/ca070e8d/tests/index.html",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 32,
        "merge": "9e61aa5",
        "version": null,
        "date": "2026-11-11"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "KotlinBottools",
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
      },
      "group": "other",
      "order": 2
    },
    {
      "issue": 24,
      "title": "Phase 0 · 4 — KotlinBottools repository hygiene: .gitignore, gitleaks configuration and CI, README and CHANGELOG",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "parent": 2,
      "waitsOn": [
        {
          "issue": 23,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-11T16:05:45Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 25,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-13T02:36:15Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/2-phase-0-history-rewrite/24-repository-hygiene/dashboard.html",
      "folder": "1-bottools-consolidation/2-phase-0-history-rewrite/24-repository-hygiene/",
      "branch": null,
      "system": "repository-hygiene",
      "step": "landed",
      "detail": "Landed in PR #34.",
      "since": "2026-11-12T04:10:02Z",
      "updated": "2026-11-12T04:10:02Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-11-11",
          "at": "2026-11-11T20:46:16Z",
          "findings": {
            "test": 11,
            "code": 0
          },
          "severity": {
            "minor": 8,
            "other": 3
          },
          "route": "re-plan-then-remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/2-phase-0-history-rewrite/24-repository-hygiene/ca070e8d/tests/index.html",
          "note": "The code check found nothing: the six files hold their recorded bytes and nothing else changed. The 74 checks of the local checks, the scans and the privacy gate passed. The test check found 11 gaps in coverage, 3 not minor: no check reaches the scan wrapper's fail-closed branches (status 2); the allowlist table's negative controls exist only in the plan and scratch fixtures, with no committed repeatable check; and the two controls that must still be reported are never observed on the hosted Linux runner. The 8 minor ones: more ignore-list membership tests with an isolated user-level ignore file, an assertion that the clone holds no ignore file for findings, anchor fixtures for the table, a counts-only assertion over the scan output, assertions around the two reads of the hosted runs, optional shell-syntax checks of the workflow's run blocks, and one row of the test plan re-attributed. Every fix is in the plan's own procedure, so the plan is revised first and the revised checks then run."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-11-11",
          "at": "2026-11-11T22:22:42Z",
          "findings": {
            "test": 14,
            "code": 1
          },
          "severity": {
            "minor": 13,
            "other": 2
          },
          "route": "re-plan-then-remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/2-phase-0-history-rewrite/24-repository-hygiene/949b5d33/tests/index.html",
          "note": "All 202 checks passed, as in the build's own run, and the seven files hold the revised plan's recorded bytes; every finding of Quality Review 1 is answered. 15 findings (14 test, 1 code), 2 not minor. First, the code finding, in the controls script `.github/scripts/allowlist_controls.py`: its two fixtures meant to test the anchors of the table's pinned text put the extra character inside the quotes, which the pinned pattern includes, so both stay reported even if an anchor is dropped: a later edit removing an anchor would leave the controls green (found by evaluating the patterns, not by a run with the binary). Second, on the hosted runs the log's counts-only property is read through four marker counts only, so a line of another shape in a scan step would go unnoticed in a log that becomes public with the repository. The 13 minor ones: the controls script's own failure paths and three more table mutations as repeatable steps; three sub-cases of the scan wrapper; assertions on the workflow's timeout, names and concurrency group; a parse check of the two scripts; standard error asserted empty; the workflow's failing shell branches run locally; more not-ignored paths for five root-anchored patterns; a direct check of the pure functions; and wording in the plan (a count of 95 commits that should read 94, seven lines that should read six, two rows of the test plan table, some check labels). The plan is revised first, then the revised checks run."
        },
        {
          "pass": 3,
          "verdict": "changes-requested",
          "date": "2026-11-12",
          "at": "2026-11-12T00:38:33Z",
          "findings": {
            "test": 7,
            "code": 0
          },
          "severity": {
            "minor": 7,
            "other": 0
          },
          "route": "on-the-spot",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/2-phase-0-history-rewrite/24-repository-hygiene/dda89436/tests/index.html",
          "note": "The code check found nothing: the seven files hold the plan's recorded bytes, and the code finding of Quality Review 2 is answered: evaluated against the rule and the table themselves, the committed table fails none of the controls' eleven expectations, and each of the four de-anchorings of the pinned text fails exactly its own fixture in both modes. All 334 checks passed (local checks 130, scans 199, privacy gate 5), and 13 of Quality Review 2's 15 findings are answered in full. 7 findings remain, all minor test findings, each an edit to the plan's procedure or its wording and none to the seven files: one call at the end of the canary step leaves its standard error unasserted; in two places the verdict is asserted before the shape check; one case is filed under the component row of the test levels though it runs git; three failing-side cases lack a shape and standard-error value; the 22 control lines and the controls each mutation turns are asserted as counts only, and reading the document from the last commit has no case; three more uncaught exits of the scan wrapper have no case; and the generated word's form and two helpers have no check of their own. They touch the checks before the landing, the allowlist controls, and the scan wrapper with its workflow. They are fixed on the spot and the steps they touch run again; no further review follows.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 34,
        "merge": "3d1b89007f253d11bdee08174c1d7f21621cc386",
        "version": null,
        "date": "2026-11-12"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Repository hygiene",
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
      },
      "group": "other",
      "order": 3
    },
    {
      "issue": 25,
      "title": "Phase 0 · 5 — Make KotlinBottools public with secret scanning and push protection",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "parent": 2,
      "waitsOn": [
        {
          "issue": 24,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-12T04:10:04Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 28,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-17T01:13:13Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/2-phase-0-history-rewrite/25-kotlinbottools-publish/dashboard.html",
      "folder": "1-bottools-consolidation/2-phase-0-history-rewrite/25-kotlinbottools-publish/",
      "branch": null,
      "system": "kotlinbottools",
      "step": "landed",
      "detail": "Landed in PR #36.",
      "since": "2026-11-13T02:36:14Z",
      "updated": "2026-11-13T02:36:14Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-11-12",
          "at": "2026-11-12T23:59:25Z",
          "findings": {
            "test": 12,
            "code": 5
          },
          "severity": {
            "minor": 15,
            "other": 2
          },
          "route": "re-plan-then-remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/2-phase-0-history-rewrite/25-kotlinbottools-publish/ca070e8d/tests/index.html",
          "note": "The repository is in the intended state and the issue's three criteria are met: it reads public with secret scanning and push protection enabled, every pre-rewrite id probed answers as absent, the feeds list none, and all nineteen issue bodies equal the intended text. Nothing was run again: the recorded results read 171 passed, 0 failed and 224 without a stored result (155 self-test checks, 50 stage lines printed and not kept, 19 checks of the landing not yet due), as re-running the self-tests would remove the run's working sets. 17 findings (15 minor, 2 other; 12 test, 5 code). The 2 not minor: the totals of the six self-tests were never stored, and the second feed read came about three and a half minutes after the first where at least six were required, which the as-built record does not yet state. The 15 minor ones: the stale entry on the revisions count, a one-second error in the pre-flip gate's time and gap, no stored trace that the tools were checked after they were saved a second time (they equal their pins now), the wording on stage markers, and how the test plan files and records its checks. They touch the anonymous measurements, the third privacy gate and the pre-flip gate. The plan's wording is corrected first, then the as-built record."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-11-13",
          "at": "2026-11-13T00:43:53Z",
          "findings": {
            "test": 9,
            "code": 3
          },
          "severity": {
            "minor": 12,
            "other": 0
          },
          "route": "on-the-spot",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/2-phase-0-history-rewrite/25-kotlinbottools-publish/949b5d33/tests/index.html",
          "note": "Fifteen of Quality Review 1's seventeen findings are closed, the two that were not minor among them: the totals of five self-tests are kept (137 checks passed, 0 failed; the 18 stand-in cases of the anonymous helpers were not run again, a known gap), and the spacing of the feed reads is corrected in the plan, stated in the as-built record and answered by the third feed read. The issue's three criteria are met on fresh reads: the repository reads public with secret scanning and push protection enabled, all 87 pre-rewrite commits answer as absent, and nine feed reads list no pre-rewrite id. The closed record is untouched and the saved tools equal their pins. Nothing was run again in this pass: its test results are read from the run's kept results. 12 findings (12 minor; 9 test, 3 code), all wording: the anonymous REST budget still stated as about 45 calls in the consequences, the plan's summaries of the landing's reads naming three of its five steps, one requirement number cited for the revert trigger, test plan rows that claim slightly more than their checks reach, and three statements of the as-built record (the measurements of the issue-text stage, the refusals that left no stored reply, one time stamp that straddles a second). They touch the anonymous measurements and are fixed on the spot, with no further review.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 36,
        "merge": "96eba228ddd753f3b176f965c4ffa332f2187369",
        "version": null,
        "date": "2026-11-13"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "KotlinBottools",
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
      },
      "group": "other",
      "order": 4
    },
    {
      "issue": 26,
      "title": "Phase 0 · 6 — Rewrite GKB2 and GKB",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "parent": 2,
      "waitsOn": [
        {
          "issue": 23,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-11T16:05:45Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 27,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-16T20:40:45Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/2-phase-0-history-rewrite/26-gkb2-gkb-rewrite/dashboard.html",
      "folder": "1-bottools-consolidation/2-phase-0-history-rewrite/26-gkb2-gkb-rewrite/",
      "branch": null,
      "system": "rewrite-pipeline",
      "step": "landed",
      "detail": "Landed in PR #37.",
      "since": "2026-11-13T09:38:29Z",
      "updated": "2026-11-13T09:38:29Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-11-13",
          "at": "2026-11-13T07:10:24Z",
          "findings": {
            "test": 19,
            "code": 4
          },
          "severity": {
            "minor": 17,
            "other": 6
          },
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/2-phase-0-history-rewrite/26-gkb2-gkb-rewrite/ca070e8d/tests/index.html",
          "note": "Both rewrites are confirmed by an independent recount: every expected value holds on both fresh mirrors, both remotes show only the one branch moved, and each acceptance criterion is met by evidence read from the log, the records and the remotes. The tools' two self-tests passed again in isolation (191 checks: 59 and 132). 23 findings (17 minor, 6 other; 19 test, 4 code). For the as-built record: one departure from the output rule not yet listed (a passing self-test prints a traceback with a sandbox path) and three small differences between the plan's wording and the tools. Follow-ups for the next rewrite unit: the classifier's reading of a reply's form, a close-out step that is not safe to run twice, and an anonymous budget reading that is not explained. Test gaps in the tools, the main ones: no case with a reply in its real shape, none for the stop that keeps a push from being sent twice, none for the closing controls of a probe set, the output rule asserted for one step only, and one self-test script that cannot be run by test level. They touch the push, the residual probes, the tools handed on and the check of the inputs. The landing's four document checks are still to run. How the findings on the tools are handled is not settled yet.",
          "route": "remediation"
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-11-13",
          "at": "2026-11-13T08:10:40Z",
          "findings": {
            "test": 8,
            "code": 4
          },
          "severity": {
            "minor": 12,
            "other": 0
          },
          "route": "on-the-spot",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/2-phase-0-history-rewrite/26-gkb2-gkb-rewrite/949b5d33/tests/index.html",
          "note": "The rewrite, both pushes and every acceptance criterion stand, all nine recorded departures hold, and nothing outside the stated writes changed; `gdocs.sh` ran again with 22 passed. 12 findings (12 minor; 8 test, 4 code), every one small and on the records: three statements in the consequences that do not hold against the tools (when the classifier's gap lets a request be sent again, which probe stop a self-test case reaches, and the budget thresholds), a list of untested paths that is not complete, one departure not yet listed in the as-built record (each push request sent as a reference to its file with a checksum, asking for the one-shell run), and the document checks, which ran before the boards were last regenerated and run again before the documents are committed. They touch the push, the residual probes and the tools handed on. This review counts 20 test findings in Quality Review 1, where that pass's record holds 19.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 37,
        "merge": "416f36bda66c2050e320504d999a46e71ea18557",
        "version": null,
        "date": "2026-11-13"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Rewrite pipeline",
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
      },
      "group": "other",
      "order": 5
    },
    {
      "issue": 27,
      "title": "Phase 0 · 7 — Rewrite BotTools and the private repositories, and replace the private repository clone",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "parent": 2,
      "waitsOn": [
        {
          "issue": 26,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-13T09:38:30Z",
          "build": "pre-built",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 28,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-17T01:13:13Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/2-phase-0-history-rewrite/27-rewrite-bottools-and-the-private-repositories/dashboard.html",
      "folder": "1-bottools-consolidation/2-phase-0-history-rewrite/27-rewrite-bottools-and-the-private-repositories/",
      "branch": null,
      "system": null,
      "step": "landed",
      "detail": "Landed: 4 of 4 units, the last #42 in PR #48.",
      "since": "2026-11-16T20:36:53Z",
      "updated": "2026-11-16T20:36:53Z",
      "qa": [],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 48,
        "merge": "053288047b6410bf22fca990cafc17d55051bf6d",
        "version": null,
        "date": "2026-11-16"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": 4,
        "total": 4
      },
      "active": false,
      "chain": {
        "total": 4,
        "landed": 4,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": false,
        "done": true,
        "current": [],
        "next": null,
        "units": [
          {
            "n": 1,
            "issue": 39,
            "name": "Extend the workspace tools",
            "state": "done"
          },
          {
            "n": 2,
            "issue": 40,
            "name": "Rewrite BotTools and the private repositories",
            "state": "done"
          },
          {
            "n": 3,
            "issue": 41,
            "name": "Measure what GitHub still serves",
            "state": "done"
          },
          {
            "n": 4,
            "issue": 42,
            "name": "Replace the private repository clone",
            "state": "done"
          }
        ]
      },
      "systemName": "Internal Tooling",
      "run": null,
      "group": "other",
      "order": 6
    },
    {
      "issue": 28,
      "title": "Phase 0 · 8 — Residual-exposure report and workspace cleanup",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "parent": 2,
      "waitsOn": [
        {
          "issue": 27,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-16T20:40:45Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 25,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-13T02:36:15Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": "1-bottools-consolidation/2-phase-0-history-rewrite/28-residual-report-and-cleanup/dashboard.html",
      "folder": "1-bottools-consolidation/2-phase-0-history-rewrite/28-residual-report-and-cleanup/",
      "branch": null,
      "system": "residual-exposure",
      "step": "landed",
      "detail": "Landed in PR #49.",
      "since": "2026-11-17T01:13:11Z",
      "updated": "2026-11-17T01:13:11Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-11-17",
          "at": "2026-11-17T00:05:45Z",
          "findings": {
            "test": 7,
            "code": 9
          },
          "severity": {
            "minor": 5,
            "other": 11
          },
          "route": "re-plan-then-remediation",
          "note": "The sandbox tries passed again: the four sandbox scripts ran 79 cases, all passed (gating 41, component 22, integration 16), their output matching the recorded outputs line for line, and every stage's recorded results meet the plan. 16 findings (5 minor, 11 other; 7 test, 9 code). Open before the landing: the as-built record and the consequences are not yet reconciled with the run, the test plan claims more deletion-guard coverage than the sandbox tries hold, two reading scripts have no sandbox case, and the landing's document checks are still to run. They touch the workspace deletion, the report table, the data folder's re-verification and the follow-ups. The work itself is done; the fixes are to the unit's documents."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-11-17",
          "at": "2026-11-17T00:40:17Z",
          "findings": {
            "test": 5,
            "code": 3
          },
          "severity": {
            "minor": 8,
            "other": 0
          },
          "route": "on-the-spot",
          "note": "The sandbox tries passed again: the four sandbox scripts ran 79 cases, all passed (component 63, integration 16), and every point of Quality Review 1 is settled. 8 findings (8 minor; 5 test, 3 code), all wording fixes to the unit's documents, made in place with no additional review: more untested stops and two more failed-read gaps named, the test-set rows aligned with the sets' definitions, one more output-label deviation recorded, two phase notes worded as following the landing, and the landing's document checks run again over the final pending set. They touch the workspace's deletion, the residual-exposure report, the data folder's re-verification and the follow-ups.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 49,
        "merge": "3625163c1a1177afca20488e421a5f44778724e0",
        "version": null,
        "date": "2026-11-17"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Residual-exposure measurement",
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
      },
      "group": "other",
      "order": 7
    },
    {
      "issue": 39,
      "title": "Phase 0 · 7.1 — Extend the workspace tools for BotTools and the private repositories",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-13",
      "parent": 27,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 40,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-15T20:48:30Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/2-phase-0-history-rewrite/27-rewrite-bottools-and-the-private-repositories/39-workspace-tools/dashboard.html",
      "folder": "1-bottools-consolidation/2-phase-0-history-rewrite/27-rewrite-bottools-and-the-private-repositories/39-workspace-tools/",
      "branch": null,
      "system": "toolchain",
      "step": "landed",
      "detail": "Landed in PR #44.",
      "since": "2026-11-15T12:03:34Z",
      "updated": "2026-11-15T12:03:34Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-11-14",
          "at": "2026-11-14T08:21:15Z",
          "findings": {
            "test": 22,
            "code": 10
          },
          "severity": {
            "minor": 18,
            "other": 14
          },
          "route": "re-plan-then-remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/2-phase-0-history-rewrite/27-rewrite-bottools-and-the-private-repositories/39-workspace-tools/ca070e8d/tests/index.html",
          "note": "The run was green: all 637 checks passed (gating 49, deterministic 63, component 80, integration 420, nonfunctional 23, and 2 of the coverage check), with the tool folder proved equal to its pins first; a green run does not clear what the review found. 32 findings (18 minor, 14 other; 22 test, 10 code). Tests: four cases of the clone set run uncounted in a subshell (424 case lines against a total of 420); six stops of the push procedure, the private-repository probe selection and two arms of the push check have no case; the output-rule cases and the coverage figure prove less than the test plan says (278 distinct texts for 308 sites; 8 stop sites of the Python tools outside it). Tools: a failed read of the webhook count and a failed read of the pull-request refs pass as zero or empty; the rename retry can move the old clone inside the target; a failed web fetch prints a local path; the resend decision reads a stale class; a missing record compares equal; the carried folder’s name is matched as a pattern. Plan text: the class table against the flowchart, and a stop the documents tool does not hold. They touch the self-test, the clone set, the rewrite set, the residual set, the parameter table, the tool folder, the recorded gaps and the readiness reads. The fixes change the tools’ source held in the plan, so the plan is revised first, then the folder is saved again and the steps run again."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-11-14",
          "at": "2026-11-14T13:18:48Z",
          "findings": {
            "test": 15,
            "code": 3
          },
          "severity": {
            "minor": 16,
            "other": 2
          },
          "route": "re-plan-then-remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/2-phase-0-history-rewrite/27-rewrite-bottools-and-the-private-repositories/39-workspace-tools/949b5d33/tests/index.html",
          "note": "The run was green: all 744 checks passed (gating 68, deterministic 63, component 80, integration 504, nonfunctional 22, and 7 of the coverage check), every total as the plan records and no console line that is not a case, note or runner line; a green run does not clear what the review found. 18 findings (16 minor, 2 other; 15 test, 3 code). Of Quality Review 1's 32 findings, 28 are closed in the tools with their cases, and the landing's documents are left to the landing; three test findings stay open in one part each, all minor now. What stands: one site where the coverage check proves less than it says (a stop text shared by a helper and one arm of the clone tool is reached by one line); a wait line that prints the year 1970 as the reset time when the server sends no reset header; the Python tools' own tests writing to the system's temporary folder; two fault fixtures whose address the stand-in does not redirect; the console case missing output at its start and end; result lines and plain exits with no asserting case; labels that name a step and not a behaviour; and statements of the plan not carried through the moves of cases between test sets. They touch the self-test, the clone set, the rewrite set, the residual set, the tool folder and the recorded gaps. The tools change again, so the plan is revised first, then the folder is saved and every step run once more."
        },
        {
          "pass": 3,
          "verdict": "changes-requested",
          "date": "2026-11-14",
          "at": "2026-11-14T21:18:51Z",
          "findings": {
            "test": 14,
            "code": 8
          },
          "severity": {
            "minor": 20,
            "other": 2
          },
          "route": "re-plan-then-remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/2-phase-0-history-rewrite/27-rewrite-bottools-and-the-private-repositories/39-workspace-tools/dda89436/tests/index.html",
          "note": "The run was green: all 833 checks passed (gating 79, deterministic 63, component 91, integration 565, nonfunctional 28, and 7 of the coverage check), every total as the plan records, no stray console line and no label printed twice; a green run does not clear what the review found. 22 findings (20 minor, 2 other; 14 test, 8 code). Of Quality Review 2's 18 findings, 16 are closed. One defect of substance stands, found twice, in the self-test: the stamp a test set writes reads the run's id in a way that prints the shell's own missing-file line, with a local path, when the gating checks never ran in that scratch folder, and the set still ends with status 0; the later units run their quick check that way. The rest are small: in the self-test, a region comment that files two groups of cases under the wrong set, four lines and stops with no asserting case and five labels that name a step or state the opposite of their rule; in the tool folder, a file a staged rename moves into the documents folder not counted as outside it; in the rewrite set, the per-ref verification's baseline check run after the deliveries are written, and two error streams still open; in the clone set, one error stream and two statements of the plan; in the residual set, a convention that waits for a time a wait line may not print; in the readiness reads, three changed reads and one checksum write with no case. They touch the self-test, the tool folder, the rewrite set, the residual set, the clone set and the readiness reads. Next: every finding fixed, the folder saved and every step run again, then one more review limited to what changed."
        },
        {
          "pass": 4,
          "verdict": "changes-requested",
          "date": "2026-11-15",
          "at": "2026-11-15T06:52:02Z",
          "findings": {
            "test": 3,
            "code": 1
          },
          "severity": {
            "minor": 4,
            "other": 0
          },
          "route": "on-the-spot",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/2-phase-0-history-rewrite/27-rewrite-bottools-and-the-private-repositories/39-workspace-tools/f2745465/tests/index.html",
          "note": "This review was limited to the 15 tool files changed since Quality Review 3, and the five kinds were not run again: their totals (853 checks, none failed: gating 84, deterministic 63, component 92, integration 579, nonfunctional 28, and 7 of the coverage check), every last line as recorded, no stray console line and no label printed twice, were verified from the records the last run left, and only the coverage check was run, once (7 checks, 393 of 393 sites reached). 4 findings (4 minor; 3 test, 1 code). Every finding of Quality Review 3 is closed, the quick-check defect included: a kind run where no run was started now prints case lines only, and a case asserts it. The four left are all in the plan's wording, none in a tool: in the rewrite set, a sentence said the post-run step discards a message it does not, and now says the step checks its two records first; in the self-test, two limits were not stated (no case provokes the messages the post-run step discards behind checks that stop first; no fixture path holds a pattern character, so no case tells the residual close-out's literal strip from a pattern match), and two rounded run times were behind the recorded ones. They touch the self-test, the rewrite set and the residual set. All four were reworded in the plan, fixed in place with no additional review: no pin moved and nothing was run again.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 44,
        "merge": "ffb272c37c6c0dc50f58f0fd295142d15473a643",
        "version": null,
        "date": "2026-11-15"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Toolchain",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-11-13T21:05:13Z",
            "to": "2026-11-14T05:20:13Z",
            "ms": 29700000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-11-14T05:28:10Z",
            "to": "2026-11-14T07:07:04Z",
            "ms": 5934000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-11-14T07:07:04Z",
            "to": "2026-11-14T07:10:33Z",
            "ms": 209000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-11-14T07:10:33Z",
            "to": "2026-11-14T07:37:23Z",
            "ms": 1610000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-11-14T07:37:23Z",
            "to": "2026-11-14T08:21:15Z",
            "ms": 2632000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-11-14T08:21:15Z",
            "to": "2026-11-14T12:22:58Z",
            "ms": 14503000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-11-14T12:22:58Z",
            "to": "2026-11-14T13:18:48Z",
            "ms": 3350000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-11-14T13:18:48Z",
            "to": "2026-11-14T20:00:30Z",
            "ms": 24102000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-11-14T20:00:30Z",
            "to": "2026-11-14T21:18:51Z",
            "ms": 4701000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 3 · visit 1",
            "family": "checking",
            "shade": 100,
            "from": "2026-11-14T21:18:51Z",
            "to": "2026-11-14T21:19:36Z",
            "ms": 45000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 3 · visit 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-11-14T21:23:04Z",
            "to": "2026-11-15T05:43:30Z",
            "ms": 30026000
          },
          {
            "step": "qa",
            "label": "Quality Review 4",
            "family": "checking",
            "shade": 0,
            "from": "2026-11-15T05:43:30Z",
            "to": "2026-11-15T06:52:02Z",
            "ms": 4112000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 4",
            "family": "checking",
            "shade": 100,
            "from": "2026-11-15T06:52:02Z",
            "to": "2026-11-15T06:54:35Z",
            "ms": 153000
          },
          {
            "step": "document",
            "label": "Document · visit 1",
            "family": "landing",
            "shade": 0,
            "from": "2026-11-15T06:54:35Z",
            "to": "2026-11-15T07:00:28Z",
            "ms": 353000
          },
          {
            "step": "document",
            "label": "Document · visit 2",
            "family": "landing",
            "shade": 0,
            "from": "2026-11-15T10:12:32Z",
            "to": "2026-11-15T12:02:27Z",
            "ms": 6595000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-11-15T12:02:27Z",
            "to": "2026-11-15T12:03:29Z",
            "ms": 62000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-11-15T12:03:29Z",
            "to": "2026-11-15T12:03:34Z",
            "ms": 5000
          }
        ],
        "activeMs": 128092000,
        "untimed": 2,
        "rows": 11,
        "asBuilt": {
          "amended": 3,
          "as-planned": 8
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-11-14T08:21:15Z",
            "findings": {
              "test": 22,
              "code": 10
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-11-14T13:18:48Z",
            "findings": {
              "test": 15,
              "code": 3
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-11-14T21:18:51Z",
            "findings": {
              "test": 14,
              "code": 8
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 4,
            "verdict": "changes-requested",
            "at": "2026-11-15T06:52:02Z",
            "findings": {
              "test": 3,
              "code": 1
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-11-13T21:05:13Z",
        "merged": "2026-11-15T12:03:34Z"
      },
      "group": "other",
      "order": 8
    },
    {
      "issue": 40,
      "title": "Phase 0 · 7.2 — Rewrite BotTools and the private repositories",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-13",
      "parent": 27,
      "waitsOn": [
        {
          "issue": 39,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-15T12:03:35Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 42,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-16T20:36:55Z",
          "hold": "enables"
        },
        {
          "issue": 41,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-16T03:24:16Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/2-phase-0-history-rewrite/27-rewrite-bottools-and-the-private-repositories/40-rewrites/dashboard.html",
      "folder": "1-bottools-consolidation/2-phase-0-history-rewrite/27-rewrite-bottools-and-the-private-repositories/40-rewrites/",
      "branch": null,
      "system": "rewrite-pipeline",
      "step": "landed",
      "detail": "Landed in PR #45.",
      "since": "2026-11-15T20:48:29Z",
      "updated": "2026-11-15T20:48:29Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-11-15",
          "at": "2026-11-15T20:13:40Z",
          "findings": {
            "documentation": 0,
            "test": 7,
            "code": 0
          },
          "severity": {
            "minor": 7,
            "other": 0
          },
          "route": "on-the-spot",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/2-phase-0-history-rewrite/27-rewrite-bottools-and-the-private-repositories/40-rewrites/ca070e8d/tests/index.html",
          "note": "The run was confirmed independently from its stage markers, its log, its checksum lists and GitHub: 794 recorded checks, 789 passed and none failed, the other 5 not yet due (the landing's four document checks and the owner's reading of the as-built record); three histories rewritten, each pushed once and proven clean, every count at its expectation. 7 findings (7 minor; 7 test), none about what was pushed. Three typed checks (the earlier records, the earlier tool folder at its pins, the output rule over the unit's outputs) and the state read after the request service refused BotTools' first call leave no line in the run log, so the as-built record states their results; the plan's test table listed the grant read under two test sets and the input and record checks under none; the pin list's own checksum is to be stated at the start and at the close; and restoring the deny rule lifted for the push, with the allow lines removed, needs a follow-up. The procedure showed no defect: a first call refused is a case the plan provides for. They touch the outcome, the verification and the records, and in readiness the earlier records' check, the grant read and the pin list. The fixes are made in the documents: the plan's test table, the as-built record and the consequences.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 45,
        "merge": "9170254e888696dc0683701383c02bd455ecfdc2",
        "version": null,
        "date": "2026-11-15"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Rewrite pipeline",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-11-15T12:10:29Z",
            "to": "2026-11-15T12:49:38Z",
            "ms": 2349000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-11-15T18:25:11Z",
            "to": "2026-11-15T18:55:27Z",
            "ms": 1816000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-11-15T18:55:27Z",
            "to": "2026-11-15T18:57:24Z",
            "ms": 117000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 1",
            "family": "build",
            "shade": 100,
            "from": "2026-11-15T18:57:24Z",
            "to": "2026-11-15T19:07:42Z",
            "ms": 618000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 2",
            "family": "build",
            "shade": 100,
            "from": "2026-11-15T19:39:52Z",
            "to": "2026-11-15T19:55:06Z",
            "ms": 914000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-11-15T19:55:06Z",
            "to": "2026-11-15T20:13:40Z",
            "ms": 1114000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-11-15T20:13:40Z",
            "to": "2026-11-15T20:14:20Z",
            "ms": 40000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-11-15T20:14:20Z",
            "to": "2026-11-15T20:46:54Z",
            "ms": 1954000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-11-15T20:46:54Z",
            "to": "2026-11-15T20:48:23Z",
            "ms": 89000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-11-15T20:48:23Z",
            "to": "2026-11-15T20:48:29Z",
            "ms": 6000
          }
        ],
        "activeMs": 9017000,
        "untimed": 2,
        "rows": 11,
        "asBuilt": {
          "as-planned": 11
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-11-15T20:13:40Z",
            "findings": {
              "documentation": 0,
              "test": 7,
              "code": 0
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-11-15T12:10:29Z",
        "merged": "2026-11-15T20:48:29Z"
      },
      "group": "other",
      "order": 9
    },
    {
      "issue": 41,
      "title": "Phase 0 · 7.3 — Measure what GitHub still serves of BotTools and the private repositories",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-13",
      "parent": 27,
      "waitsOn": [
        {
          "issue": 40,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-15T20:48:30Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": "1-bottools-consolidation/2-phase-0-history-rewrite/27-rewrite-bottools-and-the-private-repositories/41-residual-measurement/dashboard.html",
      "folder": "1-bottools-consolidation/2-phase-0-history-rewrite/27-rewrite-bottools-and-the-private-repositories/41-residual-measurement/",
      "branch": null,
      "system": "residual-exposure",
      "step": "landed",
      "detail": "Landed in PR #46.",
      "since": "2026-11-16T03:24:15Z",
      "updated": "2026-11-16T03:24:15Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-11-16",
          "at": "2026-11-16T02:44:24Z",
          "findings": {
            "test": 4,
            "code": 4
          },
          "severity": {
            "minor": 8,
            "other": 0
          },
          "route": "on-the-spot",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/2-phase-0-history-rewrite/27-rewrite-bottools-and-the-private-repositories/41-residual-measurement/ca070e8d/tests/index.html",
          "note": "The run was found correct and complete: every stage and step ran once with the planned lines and counts, the issue's four conditions are met, and nothing was written to GitHub. The eight findings are five wording points in the as-built record and the consequences: the count of runner steps (19, not 18), the anonymous budget's readings stated beside the calls made, the pace between probes, an acceptance section, and the outcome of the plan's assumptions. They touch the anonymous probes and the report rows.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 46,
        "merge": "f11f7abecdc68f1153e5904c325ff6bfb0709ea0",
        "version": null,
        "date": "2026-11-16"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Residual-exposure measurement",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-11-15T20:55:34Z",
            "to": "2026-11-15T21:09:24Z",
            "ms": 830000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-11-15T21:11:19Z",
            "to": "2026-11-15T21:39:48Z",
            "ms": 1709000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-11-15T21:39:48Z",
            "to": "2026-11-15T21:42:41Z",
            "ms": 173000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-11-15T21:42:41Z",
            "to": "2026-11-16T02:21:47Z",
            "ms": 16746000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-11-16T02:21:47Z",
            "to": "2026-11-16T02:44:24Z",
            "ms": 1357000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-11-16T02:44:24Z",
            "to": "2026-11-16T02:50:34Z",
            "ms": 370000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-11-16T02:50:34Z",
            "to": "2026-11-16T03:23:06Z",
            "ms": 1952000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-11-16T03:23:06Z",
            "to": "2026-11-16T03:24:07Z",
            "ms": 61000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-11-16T03:24:07Z",
            "to": "2026-11-16T03:24:15Z",
            "ms": 8000
          }
        ],
        "activeMs": 23206000,
        "untimed": 2,
        "rows": 8,
        "asBuilt": {
          "as-planned": 6,
          "amended": 2
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-11-16T02:44:24Z",
            "findings": {
              "test": 4,
              "code": 4
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-11-15T20:55:34Z",
        "merged": "2026-11-16T03:24:15Z"
      },
      "group": "other",
      "order": 10
    },
    {
      "issue": 42,
      "title": "Phase 0 · 7.4 — Replace the private repository clone",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-13",
      "parent": 27,
      "waitsOn": [
        {
          "issue": 40,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-11-15T20:48:30Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": "1-bottools-consolidation/2-phase-0-history-rewrite/27-rewrite-bottools-and-the-private-repositories/42-clone-replacement/dashboard.html",
      "folder": "1-bottools-consolidation/2-phase-0-history-rewrite/27-rewrite-bottools-and-the-private-repositories/42-clone-replacement/",
      "branch": null,
      "system": "clone-realignment",
      "step": "landed",
      "detail": "Landed in PR #48.",
      "since": "2026-11-16T20:36:53Z",
      "updated": "2026-11-16T20:36:53Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-11-16",
          "at": "2026-11-16T20:03:47Z",
          "findings": {
            "test": 0,
            "code": 2
          },
          "severity": {
            "minor": 2,
            "other": 0
          },
          "route": "on-the-spot",
          "note": "Every item the issue asks was verified on the clone; the two fixes are wordings in the as-built record: the replacement reply's stored line count, and the reason the run went on past the request builder's defect.",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/2-phase-0-history-rewrite/27-rewrite-bottools-and-the-private-repositories/42-clone-replacement/ca070e8d/tests/index.html",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 48,
        "merge": "053288047b6410bf22fca990cafc17d55051bf6d",
        "version": null,
        "date": "2026-11-16"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Clone realignment",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-11-16T03:31:47Z",
            "to": "2026-11-16T04:31:50Z",
            "ms": 3603000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-11-16T04:31:50Z",
            "to": "2026-11-16T04:35:47Z",
            "ms": 237000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 1",
            "family": "build",
            "shade": 100,
            "from": "2026-11-16T04:35:47Z",
            "to": "2026-11-16T04:35:59Z",
            "ms": 12000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 2",
            "family": "build",
            "shade": 100,
            "from": "2026-11-16T05:57:48Z",
            "to": "2026-11-16T06:07:27Z",
            "ms": 579000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 3",
            "family": "build",
            "shade": 100,
            "from": "2026-11-16T19:23:43Z",
            "to": "2026-11-16T19:52:03Z",
            "ms": 1700000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-11-16T19:52:03Z",
            "to": "2026-11-16T20:03:47Z",
            "ms": 704000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-11-16T20:03:47Z",
            "to": "2026-11-16T20:04:58Z",
            "ms": 71000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-11-16T20:04:58Z",
            "to": "2026-11-16T20:35:16Z",
            "ms": 1818000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-11-16T20:35:16Z",
            "to": "2026-11-16T20:36:45Z",
            "ms": 89000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-11-16T20:36:45Z",
            "to": "2026-11-16T20:36:53Z",
            "ms": 8000
          }
        ],
        "activeMs": 8821000,
        "untimed": 2,
        "rows": 9,
        "asBuilt": {
          "as-planned": 8,
          "deviated": 1
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-11-16T20:03:47Z",
            "findings": {
              "test": 0,
              "code": 2
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-11-16T03:31:47Z",
        "merged": "2026-11-16T20:36:53Z"
      },
      "group": "other",
      "order": 11
    },
    {
      "issue": 64,
      "title": "Phase 2 · 1 — Failure base, Result helpers, suspendCatching and the inheritance marker",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 4,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 8,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 66,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-22T18:13:31Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/dashboard.html",
      "folder": "1-bottools-consolidation/4-phase-2-core-foundation/64-failure-foundations/",
      "branch": null,
      "system": "failure-and-result",
      "step": "landed",
      "detail": "Landed in PR #73.",
      "since": "2026-12-13T09:38:44Z",
      "updated": "2026-12-13T09:38:44Z",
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
          "note": "No defect in the code or the tests; all 120 tests of the modules the fixes touched pass, none is skipped, and every test set is compliant. Two sentences of the record documents were corrected on the spot: the consequences document now names one more build-logic call site left as it is, `PublishedJvmVersionAttributeIntegrationTest`, which touches no Row; and the as-built record's deviation 4.8 now names both tests `RecoverFailureTest` holds beyond the plan's row, under its new heading, which the Row for the `Result` helpers now refers to.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 73,
        "merge": "d08368e1ea900371c2d33e8df98bc4c5a1ee988e",
        "version": null,
        "date": "2026-12-13"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Failure model and Result helpers",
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
      "group": "other",
      "order": 12
    },
    {
      "issue": 65,
      "title": "Phase 2 · 2 — Unpublished test fixtures in the build conventions",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 4,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 8,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 69,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T04:13:21Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/dashboard.html",
      "folder": "1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/",
      "branch": null,
      "system": "build-and-ci-skeleton",
      "step": "landed",
      "detail": "Landed in PR #75.",
      "since": "2026-12-22T15:03:04Z",
      "updated": "2026-12-22T15:03:04Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-22",
          "at": "2026-12-22T01:49:41Z",
          "findings": {
            "test": 4,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 4
          },
          "route": "remediation",
          "startUnrecorded": true,
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/ca070e8d/tests/index.html",
          "note": "The tests this review ran passed: 161 tests in 21 build-logic classes, none failed or skipped. 4 findings (4 other; 4 test), none in the code. They touch the check of the `.module` file for test fixtures and the proofs on sample projects."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-22",
          "at": "2026-12-22T02:15:04Z",
          "findings": {
            "test": 1,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 1
          },
          "route": "re-plan-then-remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/949b5d33/tests/index.html",
          "note": "The tests this review ran passed: 168 tests in 21 build-logic classes, none failed or skipped. 1 finding (1 other; 1 test), none in the code. It touches the skip of the three test-fixtures variants and the proofs on sample projects; the plan is revised before the fixes."
        },
        {
          "pass": 3,
          "verdict": "changes-requested",
          "date": "2026-12-22",
          "at": "2026-12-22T02:51:22Z",
          "findings": {
            "test": 6,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 6
          },
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/dda89436/tests/index.html",
          "note": "The tests this review ran passed: 168 tests in 21 build-logic classes, none failed or skipped. 6 findings (6 other; 6 test), none in the code. They touch the skip of the three test-fixtures variants, the check of the `.module` file for test fixtures, the `testFixtures` excludes in detekt's configuration and the proofs on sample projects. This was the last review pass allowed, so how the findings are settled waits on you.",
          "route": "on-the-spot",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 75,
        "merge": "d2ad6104362d5219aa2f84bb39476ecb723f4aa1",
        "version": null,
        "date": "2026-12-22"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Build and CI skeleton",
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
      "group": "other",
      "order": 13
    },
    {
      "issue": 66,
      "title": "Phase 2 · 3 — Ids and validated names",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 4,
      "waitsOn": [
        {
          "issue": 64,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-13T09:31:46Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 69,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T04:13:21Z",
          "hold": "enables"
        },
        {
          "issue": 68,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-23T21:20:11Z",
          "hold": "enables"
        },
        {
          "issue": 67,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-22T22:07:42Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/4-phase-2-core-foundation/66-ids-and-names/dashboard.html",
      "folder": "1-bottools-consolidation/4-phase-2-core-foundation/66-ids-and-names/",
      "branch": null,
      "system": "ids-and-names",
      "step": "landed",
      "detail": "Landed in PR #77.",
      "since": "2026-12-22T18:17:50Z",
      "updated": "2026-12-22T18:17:50Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "approved",
          "date": "2026-12-22",
          "at": "2026-12-22T17:01:07Z",
          "findings": {
            "test": 0,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 0
          },
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/66-ids-and-names/ca070e8d/tests/index.html"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 77,
        "merge": "3a97b4a2a8de988f454c49c4bd7a98a143038309",
        "version": null,
        "date": "2026-12-22"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Ids and names",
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
      "group": "other",
      "order": 14
    },
    {
      "issue": 67,
      "title": "Phase 2 · 4 — The text parsing vocabulary: TextParser, TextCodec and the supplied codecs",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 4,
      "waitsOn": [
        {
          "issue": 66,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-22T18:13:31Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 72,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-25T20:43:58Z",
          "hold": "enables"
        },
        {
          "issue": 70,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-25T06:48:35Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/dashboard.html",
      "folder": "1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/",
      "branch": null,
      "system": "text-codecs",
      "step": "landed",
      "detail": "Landed in PR #78.",
      "since": "2026-12-22T22:11:03Z",
      "updated": "2026-12-22T22:11:03Z",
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
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 78,
        "merge": "a782cccedd6f705478107669cdbcb36bf5babee9",
        "version": null,
        "date": "2026-12-22"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Text parsing and codecs",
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
      "group": "other",
      "order": 15
    },
    {
      "issue": 68,
      "title": "Phase 2 · 5 — Named logging events and their emitter",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 4,
      "waitsOn": [
        {
          "issue": 66,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-22T18:13:31Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 6,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 5,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 72,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-25T20:43:58Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/dashboard.html",
      "folder": "1-bottools-consolidation/4-phase-2-core-foundation/68-logging-events/",
      "branch": null,
      "system": "logging-events",
      "step": "landed",
      "detail": "Landed in PR #80.",
      "since": "2026-12-23T21:42:06Z",
      "updated": "2026-12-23T21:42:06Z",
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
          "route": "on-the-spot",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 80,
        "merge": "685a367e103163bb9b69908a9f488fcdf9249663",
        "version": null,
        "date": "2026-12-23"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Logging events",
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
      "group": "other",
      "order": 16
    },
    {
      "issue": 69,
      "title": "Phase 2 · 6 — Storage failure kinds, the keyed stores, InMemoryStorage and the contract suite",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 4,
      "waitsOn": [
        {
          "issue": 66,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-22T18:13:31Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 65,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-22T14:50:39Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 71,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T15:34:42Z",
          "hold": "enables"
        },
        {
          "issue": 70,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-25T06:48:35Z",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/4-phase-2-core-foundation/69-storage-keyed-stores/dashboard.html",
      "folder": "1-bottools-consolidation/4-phase-2-core-foundation/69-storage-keyed-stores/",
      "branch": null,
      "system": "storage",
      "step": "landed",
      "detail": "Landed in PR #84.",
      "since": "2026-12-24T04:18:35Z",
      "updated": "2026-12-24T04:18:35Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-24",
          "at": "2026-12-24T02:37:58Z",
          "findings": {
            "test": 4,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 4
          },
          "route": "remediation",
          "note": "The code has no finding. All 457 tests of `bottools-core` ran in this review and passed. Asked for: four places where the tests are thin made stronger. The findings touch the contract suite, the in-memory store, the paging contract and the names of datasets."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-24",
          "at": "2026-12-24T02:46:11Z",
          "findings": {
            "test": 1,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 1
          },
          "route": "remediation",
          "note": "The code has no finding. The six test classes this review reports ran and passed, 46 cases. Asked for: the gating set made to cover more. Of the six kinds of `StorageException` it builds only `NotFound` and `Busy`, and it checks none of three refusals: a `Conflict` with a blank reason, a `Corrupt` with a blank detail and a `JobState` with a negative count of failures. The finding touches the storage failures and the job state store."
        },
        {
          "pass": 3,
          "verdict": "changes-requested",
          "date": "2026-12-24",
          "at": "2026-12-24T02:53:07Z",
          "findings": {
            "test": 4,
            "code": 1
          },
          "severity": {
            "minor": 1,
            "other": 4
          },
          "note": "No defect was found in the code. All 480 tests of `bottools-core` ran in this review and passed. Asked for: four gaps in the tests closed, chiefly in the gating set, and one sentence of the as-built record, which claims too much, narrowed. Gaps in the tests of paging, of a job's times and of the scan of a guild's entries are among them. The findings touch the storage failures, the contract suite, the paging contract and the job state store.",
          "route": "remediation"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 84,
        "merge": "beedfda1add0302d131269eed6a24b318e115ba7",
        "version": null,
        "date": "2026-12-24"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Storage",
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
      "group": "other",
      "order": 17
    },
    {
      "issue": 70,
      "title": "Phase 2 · 7 — Setting<T> and typed access to guild settings",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 4,
      "waitsOn": [
        {
          "issue": 69,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T04:13:21Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 67,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-22T22:07:42Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 7,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 5,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/4-phase-2-core-foundation/70-typed-settings/dashboard.html",
      "folder": "1-bottools-consolidation/4-phase-2-core-foundation/70-typed-settings/",
      "branch": null,
      "system": "settings",
      "step": "landed",
      "detail": "Landed in PR #92.",
      "since": "2026-12-25T06:54:23Z",
      "updated": "2026-12-25T06:54:23Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-25",
          "at": "2026-12-25T02:26:22Z",
          "findings": {},
          "severity": {
            "minor": 2,
            "other": 1
          },
          "route": "remediation",
          "note": "The code has no finding. All 722 tests of the three modules this review ran passed, and none was skipped. Asked for: three gaps in the tests closed. They are the refusals given to a caller that is already cancelled, the refusals in the gating set, and the message of a refused write. The findings touch the tests against `InMemoryStorage`."
        },
        {
          "pass": 2,
          "verdict": "approved",
          "date": "2026-12-25",
          "at": "2026-12-25T02:33:09Z",
          "findings": {},
          "severity": {
            "minor": 0,
            "other": 0
          }
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 92,
        "merge": "29de98e2d7ac7ab9bfe9e753ead0417dcbd087ef",
        "version": null,
        "date": "2026-12-25"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Settings",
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
      "group": "other",
      "order": 18
    },
    {
      "issue": 71,
      "title": "Phase 2 · 8 — Subscriptions, atomic erasure and the completed contract suite",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 4,
      "waitsOn": [
        {
          "issue": 69,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-24T04:13:21Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 7,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 6,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/dashboard.html",
      "folder": "1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/",
      "branch": null,
      "system": "storage",
      "step": "landed",
      "detail": "Landed in PR #90.",
      "since": "2026-12-24T15:39:37Z",
      "updated": "2026-12-24T15:39:37Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-24",
          "at": "2026-12-24T06:53:40Z",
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
          "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/ca070e8d/tests/index.html",
          "note": "No fault in the code. Asked for: three more cases in the gating set, for the order of texts by their UTF-8 bytes, for a paused subscription that stays paused whatever is recorded for it, and for the cut of a stored time to its millisecond; and a load case that also times the pages read after a position, not only the first page of a scan."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-24",
          "at": "2026-12-24T07:01:19Z",
          "findings": {
            "test": 2,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 2
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/949b5d33/tests/index.html",
          "note": "No fault in the code. Asked for: the load case also times the pages read after a position that stands deep in the data, for the two subscription reads, due and by guild, and for the two entry scans, by plugin and by guild."
        },
        {
          "pass": 3,
          "verdict": "changes-requested",
          "date": "2026-12-24",
          "at": "2026-12-24T07:13:33Z",
          "findings": {
            "test": 2,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 2
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-bottools-consolidation/4-phase-2-core-foundation/71-storage-subscriptions-and-erasure/dda89436/tests/index.html",
          "note": "No fault in the code. Asked for: cases for the page helpers, on a collection that throws and on one that is buffered; and a case on the cost of a due read behind paused rows."
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 90,
        "merge": "8224a777693f7773dc284231bf987d31f00798c0",
        "version": null,
        "date": "2026-12-24"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Storage",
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
      "group": "other",
      "order": 19
    },
    {
      "issue": 72,
      "title": "Phase 2 · 9 — Configuration reader, Secret and BotConfig",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "parent": 4,
      "waitsOn": [
        {
          "issue": 68,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-23T21:20:11Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 67,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-22T22:07:42Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 7,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/dashboard.html",
      "folder": "1-bottools-consolidation/4-phase-2-core-foundation/72-configuration/",
      "branch": null,
      "system": "bot-runtime",
      "step": "landed",
      "detail": "Landed in PR #93.",
      "since": "2026-12-25T20:56:59Z",
      "updated": "2026-12-25T20:56:59Z",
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
          "note": "All 817 tests this review ran, in 112 classes of three modules, passed, and none was skipped. It had 3 findings, all minor, one of them counted under code though the review found no defect there. Two test cases were missing: one for the checks that a schema made from another keeps, and one for reading a properties file. They touch the declared keys, where a value comes from, and the configuration tests, and were to be added on the spot, with no further review.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 93,
        "merge": "9af37daa20231e69b41b8e7ef01e8dfc0a0eaeee",
        "version": null,
        "date": "2026-12-25"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Bot runtime",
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
      },
      "group": "other",
      "order": 20
    },
    {
      "issue": 83,
      "title": "The word \"SPARTAN\" in the current logo cannot be read on the site's and the API reference's dark headers",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-24",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 94,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/3-phase-1-build-skeleton/29-dokka-and-project-site/83-site-headers/dashboard.html",
      "folder": "1-bottools-consolidation/3-phase-1-build-skeleton/29-dokka-and-project-site/83-site-headers/",
      "branch": null,
      "system": "build-and-ci-skeleton",
      "step": "landed",
      "detail": "Landed in PR #105.",
      "since": "2026-12-27T18:03:12Z",
      "updated": "2026-12-27T18:03:12Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "approved",
          "date": "2026-12-27",
          "at": "2026-12-27T17:16:38Z",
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
      "status": "landed",
      "fixOf": 29,
      "landed": {
        "pr": 105,
        "merge": "576a1bda22baf54300d46401f62c2e2deb00a9df",
        "version": null,
        "date": "2026-12-27"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "landedWith": {
        "pr": 105,
        "issues": [
          85
        ]
      },
      "systemName": "Build and CI skeleton",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-27T14:41:09Z",
            "to": "2026-12-27T14:57:27Z",
            "ms": 978000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-27T16:59:28Z",
            "to": "2026-12-27T17:02:08Z",
            "ms": 160000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-27T17:02:08Z",
            "to": "2026-12-27T17:04:25Z",
            "ms": 137000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-27T17:04:25Z",
            "to": "2026-12-27T17:14:00Z",
            "ms": 575000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 50,
            "from": "2026-12-27T17:14:00Z",
            "to": "2026-12-27T17:16:38Z",
            "ms": 158000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-27T17:16:38Z",
            "to": "2026-12-27T17:44:33Z",
            "ms": 1675000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-27T17:44:33Z",
            "to": "2026-12-27T17:45:20Z",
            "ms": 47000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-27T17:45:20Z",
            "to": "2026-12-27T17:57:00Z",
            "ms": 700000
          }
        ],
        "activeMs": 4430000,
        "untimed": 1,
        "rows": 7,
        "asBuilt": {
          "as-planned": 7
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "approved",
            "at": "2026-12-27T17:16:38Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-27T14:41:09Z",
        "merged": "2026-12-27T17:57:00Z"
      },
      "group": "other",
      "order": 21
    },
    {
      "issue": 89,
      "title": "Move the build onto the organization's JVM build framework (SpartanLabsBuildFramework 1.0.0)",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-24",
      "parent": null,
      "waitsOn": [
        {
          "issue": 36,
          "repo": "SpartanLaboratories/.github",
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T16:22:40Z",
          "build": "pre-built",
          "locality": "local-organization"
        }
      ],
      "blocks": [
        {
          "issue": 16,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 97,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 94,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 65,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "89-library-on-the-framework/dashboard.html",
      "folder": "89-library-on-the-framework/",
      "branch": null,
      "system": "build-and-ci-skeleton",
      "step": "landed",
      "detail": "Landed in PR #106.",
      "since": "2026-12-28T00:43:50Z",
      "updated": "2026-12-28T00:43:50Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-27",
          "at": "2026-12-27T23:05:36Z",
          "findings": {
            "test": 5,
            "code": 1
          },
          "severity": {
            "minor": 1,
            "other": 5
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "note": "All 980 tests pass. Asked for: tests that hold five things none holds yet. They are the umbrella's check settings, one group and version for all modules, two lines of the Release workflow, the version pins in the umbrella's POM, and that the umbrella's checks run in the configuration-cache test. The finding counted under code: the record of the published files leaves out some differences in the API pages. The findings touch the checks of published output, the publication and its POM, the release workflow and the build's own tests. A second review follows the fixes."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-27",
          "at": "2026-12-27T23:32:59Z",
          "findings": {
            "test": 0,
            "code": 1
          },
          "severity": {
            "minor": 1,
            "other": 0
          },
          "route": "on-the-spot",
          "report": "build/reports/tests/index.html",
          "note": "All 986 tests pass, and every gap that Quality Review 1 found is closed. The one finding, a minor one counted under code: a sentence of the consequences did not name `StrictPinConsumerEndToEndTest`, which now reads the umbrella's POM. It is corrected in place, with no further review.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 106,
        "merge": "92bb51decd1e8f04283b8542684d6207888ef5f5",
        "version": null,
        "date": "2026-12-28"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "landedWith": {
        "pr": 106,
        "issues": [
          79,
          102
        ]
      },
      "systemName": "Build and CI skeleton",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-27T19:37:13Z",
            "to": "2026-12-27T21:06:48Z",
            "ms": 5375000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-27T21:06:48Z",
            "to": "2026-12-27T21:06:48Z",
            "ms": 0
          },
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-27T21:06:48Z",
            "to": "2026-12-27T22:11:43Z",
            "ms": 3895000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-27T22:11:44Z",
            "to": "2026-12-27T22:19:57Z",
            "ms": 493000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-27T22:19:57Z",
            "to": "2026-12-27T22:19:57Z",
            "ms": 0
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-27T22:19:57Z",
            "to": "2026-12-27T22:51:05Z",
            "ms": 1868000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-27T22:51:05Z",
            "to": "2026-12-27T23:05:36Z",
            "ms": 871000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-27T23:05:36Z",
            "to": "2026-12-27T23:25:31Z",
            "ms": 1195000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-27T23:25:31Z",
            "to": "2026-12-27T23:32:59Z",
            "ms": 448000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-27T23:32:59Z",
            "to": "2026-12-27T23:32:59Z",
            "ms": 0
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-27T23:32:59Z",
            "to": "2026-12-28T00:29:35Z",
            "ms": 3396000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-28T00:29:35Z",
            "to": "2026-12-28T00:30:11Z",
            "ms": 36000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-28T00:30:11Z",
            "to": "2026-12-28T00:38:42Z",
            "ms": 511000
          }
        ],
        "activeMs": 18088000,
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
            "at": "2026-12-27T23:05:36Z",
            "findings": {
              "test": 5,
              "code": 1
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-27T23:32:59Z",
            "findings": {
              "test": 0,
              "code": 1
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-27T19:37:13Z",
        "merged": "2026-12-28T00:38:42Z"
      },
      "group": "other",
      "order": 22
    },
    {
      "issue": 91,
      "title": "TextCodecs.list: parse accepts an item whose stored form is empty, which encode then refuses",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-25",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 94,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/91-list-codec/dashboard.html",
      "folder": "1-bottools-consolidation/4-phase-2-core-foundation/67-text-codecs/91-list-codec/",
      "branch": null,
      "system": "text-codecs",
      "step": "landed",
      "detail": "Landed in PR #103.",
      "since": "2026-12-27T07:31:08Z",
      "updated": "2026-12-27T07:31:08Z",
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
      "status": "landed",
      "fixOf": 67,
      "landed": {
        "pr": 103,
        "merge": "14b0a0eecb8cff15ae8774fa3258577ebc136162",
        "version": null,
        "date": "2026-12-27"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Text parsing and codecs",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-27T06:12:55Z",
            "to": "2026-12-27T06:26:35Z",
            "ms": 820000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-27T06:26:35Z",
            "to": "2026-12-27T06:27:50Z",
            "ms": 75000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-27T06:27:50Z",
            "to": "2026-12-27T06:29:00Z",
            "ms": 70000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-27T06:29:00Z",
            "to": "2026-12-27T06:32:40Z",
            "ms": 220000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-27T06:32:40Z",
            "to": "2026-12-27T06:34:08Z",
            "ms": 88000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-27T06:34:08Z",
            "to": "2026-12-27T06:36:11Z",
            "ms": 123000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-27T06:36:11Z",
            "to": "2026-12-27T07:00:10Z",
            "ms": 1439000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-27T07:00:10Z",
            "to": "2026-12-27T07:00:58Z",
            "ms": 48000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-27T07:00:58Z",
            "to": "2026-12-27T07:09:49Z",
            "ms": 531000
          }
        ],
        "activeMs": 3414000,
        "untimed": 1,
        "rows": 4,
        "asBuilt": {
          "as-planned": 3,
          "amended": 1
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-27T06:32:40Z",
            "findings": {
              "test": 1,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "approved",
            "at": "2026-12-27T06:36:11Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-27T06:12:55Z",
        "merged": "2026-12-27T07:09:49Z"
      },
      "group": "other",
      "order": 23
    }
  ],
  "roadmap": [
    {
      "issue": 1,
      "title": "BotTools consolidation & MagicBot (tracking)",
      "state": "OPEN",
      "board": "1-bottools-consolidation/dashboard.html",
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
          "state": "CLOSED",
          "stateReason": "COMPLETED"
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
          "title": "Phase 6b — WebTools adapter: the internal adapter, strict pins and alignment checks",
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
          "title": "Phase 17 — Release 1.0.0 to Maven Central",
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
          "issue": 96,
          "title": "What MagicBot's design still needs from the library",
          "state": "OPEN"
        },
        {
          "issue": 97,
          "title": "Ready for 1.0.0: the tiers settled and `legacy/` removed",
          "state": "OPEN"
        },
        {
          "issue": 98,
          "title": "Archive the predecessor repositories",
          "state": "OPEN"
        },
        {
          "issue": 99,
          "title": "Release the published test fixtures to Maven Central",
          "state": "OPEN"
        },
        {
          "issue": 100,
          "title": "The economy and achievements capabilities leave Experimental",
          "state": "OPEN"
        },
        {
          "issue": 101,
          "title": "Release the poker plugin and the two settled capabilities to Maven Central",
          "state": "OPEN"
        }
      ]
    },
    {
      "issue": 5,
      "title": "Phase 3 — Command model: definitions, validation, typed invocation, dispatch and help",
      "state": "OPEN",
      "board": "1-bottools-consolidation/5-phase-3-command-model/dashboard.html",
      "items": [
        {
          "issue": 110,
          "title": "Phase 3 · 1 — Command options: typed keys, their factories and the binding of one value",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 111,
          "title": "Phase 3 · 2 — Command definitions: one description, the builder's scope, parts and the freeze",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 112,
          "title": "Phase 3 · 3 — The open command classes: groups, leaves and the one-function command",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 113,
          "title": "Phase 3 · 4 — Registration: Discord's rules as violations, and the projection to JDA's command data",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 114,
          "title": "Phase 3 · 5 — Who may run a command: the decision, the lock and the grants seam",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 115,
          "title": "Phase 3 · 6 — Checks before a handler: server only, the owner, the bot's permissions, the plugin's switch and the cooldown",
          "state": "OPEN"
        },
        {
          "issue": 116,
          "title": "Phase 3 · 7 — Typed commands: the prefix policy, aliases and path resolution",
          "state": "OPEN"
        },
        {
          "issue": 117,
          "title": "Phase 3 · 8 — Typed commands: the argument parser",
          "state": "OPEN"
        },
        {
          "issue": 118,
          "title": "Phase 3 · 9 — Typed access to a person's own value in the key-value store",
          "state": "OPEN"
        },
        {
          "issue": 119,
          "title": "Phase 3 · 10 — The command context: replies, and acknowledgement on a deadline",
          "state": "OPEN"
        },
        {
          "issue": 120,
          "title": "Phase 3 · 11 — The dispatcher: one path from an invocation to its handler",
          "state": "OPEN"
        },
        {
          "issue": 121,
          "title": "Phase 3 · 12 — The JDA adapters: events in, replies out",
          "state": "OPEN"
        },
        {
          "issue": 122,
          "title": "Phase 3 · 13 — The fake context, and the proof that invocations do not interfere",
          "state": "OPEN"
        },
        {
          "issue": 123,
          "title": "Phase 3 · 14 — Help generated from the tree",
          "state": "OPEN"
        },
        {
          "issue": 124,
          "title": "Phase 3 · 15 — Commands for a setting: the five verbs and the property command",
          "state": "OPEN"
        },
        {
          "issue": 125,
          "title": "Phase 3 · 16 — Commands for a person's own setting",
          "state": "OPEN"
        },
        {
          "issue": 126,
          "title": "Phase 3 · 17 — Suggestions while a person types",
          "state": "OPEN"
        },
        {
          "issue": 127,
          "title": "Phase 3 · 18 — Context-menu entries: a person's and a message's menu",
          "state": "OPEN"
        },
        {
          "issue": 128,
          "title": "Phase 3 · 19 — Component routes: buttons and select menus routed by id",
          "state": "OPEN"
        },
        {
          "issue": 129,
          "title": "Phase 3 · 20 — Stored state for a component, with an expiry",
          "state": "OPEN"
        },
        {
          "issue": 130,
          "title": "Phase 3 · 21 — Channel reservation: a typed shorthand for one group in one channel",
          "state": "OPEN"
        }
      ]
    },
    {
      "issue": 94,
      "title": "Roadmap: bottools and MagicBot",
      "state": "OPEN",
      "spans": "repositories",
      "board": "94-bottools-and-magicbot/dashboard.html",
      "items": [
        {
          "issue": 9,
          "repo": "SpartanLaboratories/MagicBot",
          "title": "Adopt the organization's Dokka and project site standard",
          "state": "OPEN"
        },
        {
          "issue": 1,
          "repo": "SpartanLaboratories/MagicBot",
          "title": "MagicBot: a public game-stats bot on bottools (tracking)",
          "state": "OPEN"
        },
        {
          "issue": 1,
          "title": "BotTools consolidation & MagicBot (tracking)",
          "state": "OPEN"
        },
        {
          "issue": 89,
          "title": "Move the build onto the organization's JVM build framework (SpartanLabsBuildFramework 1.0.0)",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 83,
          "title": "The word \"SPARTAN\" in the current logo cannot be read on the site's and the API reference's dark headers",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 91,
          "title": "TextCodecs.list: parse accepts an item whose stored form is empty, which encode then refuses",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 67,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "title": "Conventions for a JVM application",
          "state": "OPEN"
        },
        {
          "issue": 47,
          "repo": "SpartanLaboratories/.github",
          "title": "Automatic snapshots of a library's default branch",
          "state": "OPEN"
        },
        {
          "issue": 36,
          "repo": "SpartanLaboratories/.github",
          "title": "The release process recognises a module the publishing plugin publishes",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        }
      ]
    },
    {
      "issue": 96,
      "title": "What MagicBot's design still needs from the library",
      "state": "OPEN",
      "board": null,
      "items": []
    }
  ],
  "unscheduled": [
    {
      "issue": 136,
      "title": "Three links in the Kotlin 2.5 consumers research lead to files that are not there",
      "labels": [],
      "created": "2026-12-29",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 134,
      "title": "Core: a mapFailure helper in com.spartanlabs.bottools.result",
      "labels": [
        "type: feature"
      ],
      "created": "2026-12-29",
      "system": "failure-and-result"
    },
    {
      "issue": 131,
      "title": "Per-server command permissions: grant a command to a role or to a Discord permission",
      "labels": [
        "type: feature"
      ],
      "created": "2026-12-28",
      "system": "command-model"
    },
    {
      "issue": 108,
      "title": "Ignore docs/plans/.live/ in git",
      "labels": [
        "type: bug"
      ],
      "created": "2026-12-28",
      "system": "repository-hygiene"
    },
    {
      "issue": 104,
      "title": "Below 900 px the API reference's header cuts the logo's top edge and starts the version at the screen's edge",
      "labels": [
        "type: bug"
      ],
      "created": "2026-12-27",
      "system": "build-and-ci-skeleton"
    },
    {
      "issue": 76,
      "title": "The failure message of verifyNoPublishedTestFixtures credits java-test-fixtures with all three variants",
      "labels": [
        "type: bug"
      ],
      "created": "2026-12-22",
      "system": "build-and-ci-skeleton"
    },
    {
      "issue": 74,
      "title": "Record the system type and adoption state of each system",
      "labels": [
        "type: feature"
      ],
      "created": "2026-12-13",
      "system": "kotlinbottools"
    },
    {
      "issue": 60,
      "title": "Planning documents name commits from before the history rewrite",
      "labels": [
        "type: bug"
      ],
      "created": "2026-12-05",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 58,
      "title": "Group imports as the Commenting page sets out",
      "labels": [
        "type: bug"
      ],
      "created": "2026-11-21",
      "system": "kotlinbottools"
    },
    {
      "issue": 56,
      "title": "Log through kotlin-logging instead of slf4j directly",
      "labels": [
        "type: bug"
      ],
      "created": "2026-11-21",
      "system": "kotlinbottools"
    },
    {
      "issue": 19,
      "title": "Phase 23 — Desktop manager on SpartanUI and SpartanGraphics (unscheduled)",
      "labels": [
        "type: feature"
      ],
      "created": "2026-10-20",
      "system": "kotlinbottools"
    }
  ],
  "issues": [
    {
      "issue": 1,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 2,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-10-20",
      "closedAt": "2026-11-17"
    },
    {
      "issue": 3,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-10-20",
      "closedAt": "2026-12-05"
    },
    {
      "issue": 4,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-10-20",
      "closedAt": "2026-12-25"
    },
    {
      "issue": 5,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 6,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 7,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 8,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 9,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 10,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 11,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 12,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 13,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 14,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 15,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 16,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 17,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 18,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 19,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 20,
      "state": "CLOSED",
      "stateReason": "NOT_PLANNED",
      "created": "2026-11-11",
      "closedAt": "2026-11-11",
      "title": "Placeholder for pull request 20: docs: add the consolidation plans and the Phase 0 history-rewrite design"
    },
    {
      "issue": 21,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "closedAt": "2026-11-08"
    },
    {
      "issue": 22,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "closedAt": "2026-11-10"
    },
    {
      "issue": 23,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "closedAt": "2026-11-11"
    },
    {
      "issue": 24,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "closedAt": "2026-11-12"
    },
    {
      "issue": 25,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "closedAt": "2026-11-13"
    },
    {
      "issue": 26,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "closedAt": "2026-11-13"
    },
    {
      "issue": 27,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "closedAt": "2026-11-16"
    },
    {
      "issue": 28,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "closedAt": "2026-11-17"
    },
    {
      "issue": 29,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "closedAt": "2026-12-05",
      "title": "Adopt the organization's Dokka and project site standard"
    },
    {
      "issue": 30,
      "state": "CLOSED",
      "stateReason": "NOT_PLANNED",
      "created": "2026-11-11",
      "closedAt": "2026-11-11",
      "title": "Placeholder for pull request 30: docs: record the Phase 0 preparation unit"
    },
    {
      "issue": 31,
      "state": "CLOSED",
      "stateReason": "NOT_PLANNED",
      "created": "2026-11-11",
      "closedAt": "2026-11-11",
      "title": "Placeholder for pull request 31: docs: record the transfer rehearsal unit"
    },
    {
      "issue": 33,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-11",
      "closedAt": "2026-12-05",
      "title": "Library ships a logging backend: logback-classic is an implementation dependency"
    },
    {
      "issue": 39,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-13",
      "closedAt": "2026-11-15"
    },
    {
      "issue": 40,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-13",
      "closedAt": "2026-11-15"
    },
    {
      "issue": 41,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-13",
      "closedAt": "2026-11-16"
    },
    {
      "issue": 42,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-13",
      "closedAt": "2026-11-16"
    },
    {
      "issue": 47,
      "state": "CLOSED",
      "stateReason": "NOT_PLANNED",
      "created": "2026-11-16",
      "closedAt": "2026-12-26",
      "title": "Workspace clone tools: the deletion and move-back requests carry the replacement's check sentences"
    },
    {
      "issue": 56,
      "state": "OPEN",
      "created": "2026-11-21"
    },
    {
      "issue": 57,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-21",
      "closedAt": "2026-12-05",
      "title": "Set a Java floor apart from the toolchain"
    },
    {
      "issue": 58,
      "state": "OPEN",
      "created": "2026-11-21"
    },
    {
      "issue": 60,
      "state": "OPEN",
      "created": "2026-12-05"
    },
    {
      "issue": 64,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-13"
    },
    {
      "issue": 65,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-22"
    },
    {
      "issue": 66,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-22"
    },
    {
      "issue": 67,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-22"
    },
    {
      "issue": 68,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-23"
    },
    {
      "issue": 69,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-24"
    },
    {
      "issue": 70,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-25"
    },
    {
      "issue": 71,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-24"
    },
    {
      "issue": 72,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-25"
    },
    {
      "issue": 74,
      "state": "OPEN",
      "created": "2026-12-13"
    },
    {
      "issue": 76,
      "state": "OPEN",
      "created": "2026-12-22"
    },
    {
      "issue": 79,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-23",
      "closedAt": "2026-12-28",
      "title": "The published POM's SCM connection uses git://, which GitHub no longer serves"
    },
    {
      "issue": 83,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-24",
      "closedAt": "2026-12-27"
    },
    {
      "issue": 85,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-24",
      "closedAt": "2026-12-27",
      "title": "The Dokka theme leaves the version row black in the API reference's header on narrow screens"
    },
    {
      "issue": 89,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-24",
      "closedAt": "2026-12-28"
    },
    {
      "issue": 91,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-25",
      "closedAt": "2026-12-27"
    },
    {
      "issue": 94,
      "state": "OPEN",
      "created": "2026-12-25"
    },
    {
      "issue": 96,
      "state": "OPEN",
      "created": "2026-12-26"
    },
    {
      "issue": 97,
      "state": "OPEN",
      "created": "2026-12-26"
    },
    {
      "issue": 98,
      "state": "OPEN",
      "created": "2026-12-26"
    },
    {
      "issue": 99,
      "state": "OPEN",
      "created": "2026-12-26"
    },
    {
      "issue": 100,
      "state": "OPEN",
      "created": "2026-12-26"
    },
    {
      "issue": 101,
      "state": "OPEN",
      "created": "2026-12-26"
    },
    {
      "issue": 102,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-26",
      "closedAt": "2026-12-28",
      "title": "verifyJavaFloor skips versioned classes that the floor's own Java release loads"
    },
    {
      "issue": 104,
      "state": "OPEN",
      "created": "2026-12-27"
    },
    {
      "issue": 108,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 110,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-28",
      "closedAt": "2026-12-29"
    },
    {
      "issue": 111,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-28",
      "closedAt": "2026-12-29"
    },
    {
      "issue": 112,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-28",
      "closedAt": "2026-12-30"
    },
    {
      "issue": 113,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-28",
      "closedAt": "2026-12-31"
    },
    {
      "issue": 114,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-28",
      "closedAt": "2026-12-31"
    },
    {
      "issue": 115,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 116,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 117,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 118,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 119,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 120,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 121,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 122,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 123,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 124,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 125,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 126,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 127,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 128,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 129,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 130,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 131,
      "state": "OPEN",
      "created": "2026-12-28"
    },
    {
      "issue": 134,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 136,
      "state": "OPEN",
      "created": "2026-12-29"
    }
  ]
}
);
